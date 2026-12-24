# Doc: human-in-the-loop (react-native/pydantic-ai), agent.py verbatim.
from pydantic_ai import Agent
from pydantic_ai.ui.ag_ui import AGUIAdapter
from starlette.applications import Starlette
from starlette.requests import Request
from starlette.responses import Response
from starlette.routing import Route

agent = Agent(
    "openai:gpt-6-luna",
    instructions=(
        "When the user asks for an essay, call the write_essay tool with the full draft. "
        "Wait for the user's answer before you continue."
    ),
)


async def run_agent(request: Request) -> Response:
    return await AGUIAdapter.dispatch_request(request, agent=agent)


app = Starlette(routes=[Route("/", run_agent, methods=["POST"])])
