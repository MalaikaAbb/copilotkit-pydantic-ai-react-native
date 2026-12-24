# ADDED: one server for every guide page's Pydantic AI agent, each mounted at /<page-id>/. Pages that show
# their own Starlette `app` are mounted as published; the others are served the way the HITL and Shared
# State pages do it (AGUIAdapter.dispatch_request in a Starlette route). Port 8713 (harness port).
from pydantic_ai import Agent
from pydantic_ai.ui import StateDeps
from pydantic_ai.ui.ag_ui import AGUIAdapter
from starlette.applications import Starlette
from starlette.requests import Request
from starlette.responses import PlainTextResponse, Response
from starlette.routing import Mount, Route

import app_context
import chart_agent
import hitl_agent
import interrupt_agent
import shared_state
import subagents
import tool_rendering


def serve(agent: Agent, state=None) -> Starlette:
    async def run_agent(request: Request) -> Response:
        if state is None:
            return await AGUIAdapter.dispatch_request(request, agent=agent)
        return await AGUIAdapter.dispatch_request(request, agent=agent, deps=StateDeps(state()))

    return Starlette(routes=[Route("/", run_agent, methods=["POST"])])


# Programmatic Control is a frontend-only page: a plain agent, model id as on the other pages.
programmatic_agent = Agent("openai:gpt-6-luna", instructions="You are a helpful, concise assistant.")


async def health(_: Request) -> Response:
    return PlainTextResponse("ok")


app = Starlette(
    routes=[
        Route("/health", health),
        Mount("/frontend-tools", app=serve(chart_agent.agent)),
        Mount("/tool-based", app=serve(chart_agent.agent)),
        Mount("/tool-rendering", app=serve(tool_rendering.agent, tool_rendering.SalesTodosState)),
        Mount("/shared-state", app=shared_state.app),
        Mount("/agent-readonly", app=app_context.app),
        Mount("/human-in-the-loop", app=hitl_agent.app),
        Mount("/use-interrupt", app=serve(interrupt_agent.agent)),
        Mount("/headless-interrupts", app=serve(interrupt_agent.agent)),
        Mount("/subagents", app=serve(subagents.agent, subagents.SubagentsState)),
        Mount("/programmatic-control", app=serve(programmatic_agent)),
    ]
)
