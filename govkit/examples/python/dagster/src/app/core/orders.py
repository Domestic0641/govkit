def current_orders(rows):
    """The newest copy of each order, leaving out cancelled ones, sorted by id."""
    newest = {}
    for row in sorted(rows, key=lambda row: row["updated"]):
        newest[row["id"]] = row
    return [row for _, row in sorted(newest.items()) if row["status"] != "cancelled"]
