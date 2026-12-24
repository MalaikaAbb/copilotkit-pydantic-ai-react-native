# ADDED: stand-in for the showcase's `tools` package. The Tool Call Rendering page imports these names
# but never shows the package. Only get_weather_impl is called by the page's code.
def get_weather_impl(location: str) -> dict:
    return {"city": location, "temperature": 68, "humidity": 55, "wind_speed": 10, "conditions": "Sunny"}


def _not_shown(*args, **kwargs):
    raise NotImplementedError("the docs page never shows this helper")


query_data_impl = manage_sales_todos_impl = get_sales_todos_impl = _not_shown
schedule_meeting_impl = search_flights_impl = build_a2ui_operations_from_tool_call = _not_shown
