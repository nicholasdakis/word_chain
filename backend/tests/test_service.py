from service import validate_word, validate_turn, WORDS

# validate_word tests
def test_reject_invalid_word():
    junk_word = "!@#$%^"
    assert junk_word not in WORDS
    result = validate_word(junk_word, None, set())
    assert result == {"valid": False, "reason": "invalid_word"}

def test_reject_duplicate_word():
    word = "apple"
    seen = {"apple", "banana"}
    result = validate_word(word, None, seen)
    assert result == {"valid": False, "reason": "already_used"}

def test_new_word_starts_with_previous_word_last_letter():
    new = "apple"
    old = "banana"
    result = validate_word(new, old, set())
    assert result == {"valid": True}

def test_new_word_does_not_start_with_previous_word_last_letter():
    new = "apple"
    old = "pear"
    result = validate_word(new, old, set())
    assert result == {"valid": False, "reason": "wrong_starting_letter"}


# validate_turn tests
def test_correct_player_turn():
    result = validate_turn("player_1","player_1")
    assert result == {"valid": True}

def test_incorrect_player_turn():
    result = validate_turn("player_1","player_2")
    assert result == {"valid": False, "reason": "not_your_turn"}