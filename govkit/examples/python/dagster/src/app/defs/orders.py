import dagster as dg

from app.core.orders import current_orders
from app.io.orders import read_orders


@dg.asset
def orders():
    return current_orders(read_orders())


# A fact about the data is checked on the real table, not in a fixture test.
@dg.asset_check(asset=orders)
def order_ids_are_unique_and_present(orders):
    ids = [row["id"] for row in orders]
    return dg.AssetCheckResult(passed=None not in ids and len(ids) == len(set(ids)))


defs = dg.Definitions(assets=[orders], asset_checks=[order_ids_are_unique_and_present])
