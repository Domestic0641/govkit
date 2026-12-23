def read_orders():
    """Stands in for the real source (a warehouse table, a file, a service)."""
    return [
        {"id": 1, "status": "open", "updated": 1},
        {"id": 2, "status": "open", "updated": 1},
        {"id": 2, "status": "cancelled", "updated": 2},
    ]
