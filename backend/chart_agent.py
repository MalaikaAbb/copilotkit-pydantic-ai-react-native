# Doc: generative-ui/tool-based and frontend-tools (react-native/pydantic-ai), src/agents/chart_agent.py: both blocks verbatim.
# CHANGED: the SYSTEM_PROMPT block (shown second on the page) comes first, since the agent block reads
# SYSTEM_PROMPT at import time.
SYSTEM_PROMPT = """
You are a data visualization assistant.

When the user asks for a chart, call `render_bar_chart` with a concise
title and a `data` array of `{label, value}` items.

Keep chat responses brief — let the chart do the talking.
"""


from pydantic_ai import Agent
from pydantic_ai.models.openai import OpenAIResponsesModel

agent = Agent(
    model=OpenAIResponsesModel("gpt-6-luna"),
    system_prompt=SYSTEM_PROMPT,
)
