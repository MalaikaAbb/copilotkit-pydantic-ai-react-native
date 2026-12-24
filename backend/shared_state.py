# Doc: shared-state (react-native/pydantic-ai), the three src/agents/shared_state_read_write.py blocks and the agent.py block,
# verbatim, in page order. ADDED: _BASE_SYSTEM_PROMPT and _build_prefs_block, used but never defined on the page.
from pydantic import BaseModel, Field
from pydantic_ai import Agent, RunContext
from pydantic_ai.ui import StateDeps
from pydantic_ai.models.openai import OpenAIResponsesModel


class Preferences(BaseModel):
    name: str = ""
    tone: str = "casual"
    language: str = "English"
    interests: list[str] = Field(default_factory=list)


class SharedStateRWState(BaseModel):
    preferences: Preferences = Field(default_factory=Preferences)
    notes: list[str] = Field(default_factory=list)


# ADDED: stand-in prompt (the page never gives one; NameError as published)
_BASE_SYSTEM_PROMPT = (
    "You are a helpful, concise assistant. When the user asks you to remember something, "
    "call set_notes with the FULL updated list of short notes."
)


def _build_prefs_block(prefs: Preferences) -> str:  # ADDED: stand-in helper (the page never gives one)
    lines = [f"- {k}: {v}" for k, v in prefs.model_dump().items() if v]
    return ("The user's preferences:\n" + "\n".join(lines)) if lines else ""


agent = Agent(
    model=OpenAIResponsesModel("gpt-6-luna"),
    deps_type=StateDeps[SharedStateRWState],
    system_prompt=_BASE_SYSTEM_PROMPT,
)


@agent.system_prompt
def _inject_preferences(
    ctx: RunContext[StateDeps[SharedStateRWState]],
) -> str:
    block = _build_prefs_block(ctx.deps.state.preferences)
    return block or ""


from ag_ui.core import EventType, StateSnapshotEvent


@agent.tool
async def set_notes(
    ctx: RunContext[StateDeps[SharedStateRWState]],
    notes: list[str],
) -> StateSnapshotEvent:
    """Replace the notes array in shared state with the full updated list."""
    ctx.deps.state.notes = list(notes)
    return StateSnapshotEvent(
        type=EventType.STATE_SNAPSHOT,
        snapshot=ctx.deps.state.model_dump(),
    )


from pydantic_ai.ui.ag_ui import AGUIAdapter
from starlette.applications import Starlette
from starlette.requests import Request
from starlette.responses import Response
from starlette.routing import Route


async def run_agent(request: Request) -> Response:
    return await AGUIAdapter.dispatch_request(
        request, agent=agent, deps=StateDeps(SharedStateRWState())
    )


app = Starlette(routes=[Route("/", run_agent, methods=["POST"])])
