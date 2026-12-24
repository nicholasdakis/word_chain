import pytest
from fastapi.testclient import TestClient
from main import app

@pytest.fixture
def client():
    with TestClient(app) as c:
        yield c

def test_missing_room_returns_404(client):
    result = client.get("/rooms/fakeRoomId123456")
    assert result.status_code == 404
    assert result.json() == {"detail": "Room not found"}

def test_existing_room_returns_200(client):
    room_id = client.post("/rooms").json()
    result = client.get(f"/rooms/{room_id}")
    assert result.status_code == 200
    assert result.json() == {"exists": True}