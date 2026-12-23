from app.core.orders import current_orders


def test_the_newest_copy_wins_and_a_cancelled_order_is_left_out():
    rows = [
        {"id": 2, "status": "cancelled", "updated": 2},
        {"id": 2, "status": "open", "updated": 1},
        {"id": 1, "status": "open", "updated": 1},
    ]
    assert current_orders(rows) == [{"id": 1, "status": "open", "updated": 1}]
