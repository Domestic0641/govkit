import dagster as dg

from app.defs.orders import defs


def test_all_definitions_load():
    dg.Definitions.validate_loadable(defs)
