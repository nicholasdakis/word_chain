import random
import string
from fastapi import FastAPI, WebSocket, Query, HTTPException, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
import json
from service import validate_word, validate_turn, countdown_data
import asyncio
import time

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

rooms = {} # rooms is stored in-memory for now

@app.get("/")
def root():
    return {"message": "WordChain backend is running"}

@app.websocket("/ws/{room_id}")
async def websocket_endpoint(websocket: WebSocket, room_id: str, username: str = Query(default="")):
    await websocket.accept()
    join_count = len(rooms[room_id]["players"]) + 1
    username = username if username else f"Player {join_count}"
    new_player = {"ws": websocket, "id": f"player_{join_count}", "username": username}
    rooms[room_id]["players"].append(new_player)
    usernames_list = [p["username"] for p in rooms[room_id]["players"]]
    await websocket.send_text(json.dumps({"type": "user_info", "id": new_player["id"], "username": new_player["username"]}))
    for player in rooms[room_id]["players"]:
        await player["ws"].send_text(json.dumps({"type": "player_joined", "usernames_list": usernames_list, "username": username, "count": len(rooms[room_id]["players"])}))

    if len(rooms[room_id]["players"]) == 2:
       rooms[room_id]["turn"] = rooms[room_id]["players"][0]["id"] # Player 1 starts
       for player in rooms[room_id]["players"]:
            await player["ws"].send_text(json.dumps({"type": "game_start"}))

    try:
        while True:
            end_time = rooms[room_id].get("end_time")
            if end_time is not None:
                remaining = end_time - time.time()
                try:
                    data = await asyncio.wait_for(websocket.receive_text(), timeout=remaining)
                except asyncio.TimeoutError:
                    for player in rooms[room_id]["players"]:
                        await player["ws"].send_text(json.dumps({"type": "game_over", "reason": "timeout"}))
                    # Set end_time to None to stay in the while loop in case the user wants to play again
                    rooms[room_id]["end_time"] = None
                    continue
            else:
                data = await websocket.receive_text()

            msg = json.loads(data)

            if msg["type"] == "game_ready":
                countdown = countdown_data(5)
                rooms[room_id]["end_time"] = countdown["end_time"]
                for player in rooms[room_id]["players"]:
                    await player["ws"].send_text(json.dumps(countdown))
                continue

            if msg["type"] == "request_players":
                print(f"[BACKEND] request_players from {new_player['username']} (id={new_player['id']}), players={[p['username'] for p in rooms[room_id]['players']]}")
                usernames = [p["username"] for p in rooms[room_id]["players"]]
                await websocket.send_text(json.dumps({"type": "player_list", "usernames": usernames}))
                continue

            if msg["type"] == "submitted_word":
                turn_response = validate_turn(msg["submitted_by"], rooms[room_id]["turn"])
                if not turn_response["valid"]:
                        # inform only the user who tried to submit when it was not their turn
                        await websocket.send_text(json.dumps(turn_response))
                        continue
                    
                word_response = validate_word(msg["submitted_word"], rooms[room_id]["latest_word"], rooms[room_id]["used_words"])
                if not word_response["valid"]:
                    # inform only the user who tried to submit an invalid word
                    await websocket.send_text(json.dumps(word_response))

                else:
                    # send the countdown info to each user
                    countdown = countdown_data(10)
                    rooms[room_id]["end_time"] = countdown["end_time"]
                    for player in rooms[room_id]["players"]:
                        await player["ws"].send_text(json.dumps(countdown))

                    # update the turn now that the correct player submitted a valid word
                    current_index = next(i for i, p in enumerate(rooms[room_id]["players"]) if p["id"] == rooms[room_id]["turn"])
                    rooms[room_id]["turn"] = rooms[room_id]["players"][(current_index + 1) % len(rooms[room_id]["players"])]["id"]

                    rooms[room_id]["latest_word"] = msg["submitted_word"]
                    rooms[room_id]["used_words"].add(msg["submitted_word"])
                    for player in rooms[room_id]["players"]:
                        await player["ws"].send_text(json.dumps({"valid": True, "word": msg["submitted_word"]}))

    except WebSocketDisconnect:
        rooms[room_id]["players"].remove(new_player)
        remaining = [p["username"] for p in rooms[room_id]["players"]]
        for player in rooms[room_id]["players"]:
            try:
                await player["ws"].send_text(json.dumps({"type": "player_left", "usernames_list": remaining}))
            except Exception:
                pass
        
@app.post("/rooms")
def create_room():
    while True:
        room_id = "".join(random.choices(string.ascii_letters + string.digits, k=6))
        if room_id not in rooms:
            rooms[room_id] = {"players": [], "used_words": set(), "latest_word": None, "turn": None, "end_time": None, "ready_to_restart": set()}
            break
    return room_id

@app.get("/rooms/{room_id}")
def get_room(room_id: str):
    if room_id not in rooms:
        raise HTTPException(status_code=404, detail="Room not found")
    return {"exists": True}

@app.post("/rooms/{room_id}/reset")
async def reset_room(room_id: str, id: str):
    if room_id not in rooms:
        return {"status": "cannot_restart", "reason": "room_not_found"}

    if len(rooms[room_id]["players"]) < 2:
        return {"status": "cannot_restart", "reason": "not_enough_players"}

    rooms[room_id]["ready_to_restart"].add(id)

    if len(rooms[room_id]["ready_to_restart"]) < len(rooms[room_id]["players"]):
        return {"status": "waiting"}

    players_snapshot = rooms[room_id]["players"]
    rooms[room_id] = {"players": players_snapshot, "used_words": set(), "latest_word": None, "turn": players_snapshot[0]["id"], "end_time": None, "ready_to_restart": set()}
    for player in rooms[room_id]["players"]:
        await player["ws"].send_text(json.dumps({"type": "game_start"}))
    return {"status": "started"}