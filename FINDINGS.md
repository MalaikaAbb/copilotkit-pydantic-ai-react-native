# Findings: CopilotKit docs, Pydantic AI + React Native

Open doc defects for https://docs.copilotkit.ai/react-native/pydantic-ai, found by following each page verbatim in this harness. Page statuses and the reasons for ⚠️/❌ follow the team QA doc (Guides (React Native) table, Pydantic AI); each is checked with the CI probe on an Android emulator (`mode=probe`, 2 runs for a failing page).

Stack: `@copilotkit/react-native` ^1.93.1, `@copilotkit/runtime` ^1.93.1, `@ag-ui/client` ^1.0.7 (CI installs the latest), React Native 0.88.1 (React Native CLI), React 19.3.0, Expo ~58.0, `react-native-streamdown` ^0.3.0, `react-native-worklets` ^0.14.0, `@babel/core` 7.29.13 (pinned, see #14) · `pydantic-ai-slim[ag-ui,openai]` 2.84.0, `ag-ui-protocol` 1.0.0, Starlette 1.11.2 · Python 3.13 in CI · Android emulator (x86_64) · docs snapshot 2026-12-24.

## Dev blockers

### [Sub-agents](https://docs.copilotkit.ai/react-native/pydantic-ai/multi-agent/subagents)

**#2** The page has no React Native frontend, and its agent never sends the delegation log to the app.
- **Doc:** "On the frontend, the delegation log is a reactive render of the `delegations` slot." (no code follows). The backend says "PydanticAI's AG-UI bridge syncs those back to the frontend at end-of-turn".
- **Result:** the supervisor delegates and answers, but the run carries no `STATE_SNAPSHOT` or `STATE_DELTA`, so `delegations` stays empty in the app. The delegation tools return a plain `str`; the Shared State page says a tool must return a `StateSnapshotEvent`.

### [Agent Read-Only Context](https://docs.copilotkit.ai/react-native/pydantic-ai/shared-state/agent-readonly)

**#3** The page's agent does not read what the page's app shares.
- **Doc:** the agent's only tool returns the entry whose description is `"The current user's colleagues"`; `ProfileScreen` shares the user's name, timezone and recent activity, never colleagues.
- **Result:** asked "What is my name?", the agent calls `colleagues`, gets `[]`, and says it does not know the name.

### [Multi-Agent Flows](https://docs.copilotkit.ai/react-native/pydantic-ai/multi-agent-flows)

**#17** The page's only snippet is React web code.
- **Doc:** `<CopilotKit runtimeUrl="<copilot-runtime-url>" agent="<the-name-of-the-agent>">`, with no import.
- **Result:** no entry point of `@copilotkit/react-native` 1.93.1 exports `CopilotKit` (it is `CopilotKitProvider`, which has no `agent` prop), so the element type is `undefined` and the screen crashes.

## Minor notes

### [Quickstart](https://docs.copilotkit.ai/react-native/pydantic-ai/quickstart) (⚠️)

- **#1** The quickstart never connects a Pydantic AI agent: `server.ts` registers CopilotKit's built-in agent. The chat works, against the built-in agent.

### [Render agent state in your app](https://docs.copilotkit.ai/react-native/pydantic-ai/shared-state/rendering-in-app) (⚠️)

- **#12** The agent state is rendered, but the agent does not answer according to the state that is set (team QA doc).

### [Governed Action Approval UI](https://docs.copilotkit.ai/react-native/pydantic-ai/human-in-the-loop/governed-actions) (⚠️)

- **#13** The interrupt path's only backend is LangChain / LangGraph Python (`from langgraph.types import interrupt`), not Pydantic AI; the page is run with its `useHumanInTheLoop` path on the quickstart agent.

### Other pages

- **#5** Frontend Tools: the agent shown is the Components as Tools chart agent; its system prompt names `render_bar_chart`, which this page never defines, and never names the page's own tool.
- **#6** Components as Tools / Frontend Tools: `chart_agent.py` is shown in two blocks, the agent first; pasted in that order it raises `NameError: SYSTEM_PROMPT`.
- **#7** Tool Call Rendering: the agent imports a `tools` package the page never shows. Harness: stand-in `backend/tools/` (`ADDED:`).
- **#8** Shared State: `_BASE_SYSTEM_PROMPT` and `_build_prefs_block` are used but never defined.
- **#9** HITL Overview: the agent's instructions are about a `write_essay` tool; the page's frontend registers `schedule_meeting`.
- **#10** Pausing the Agent for Input: `interrupt_agent.py` is shown without its imports. Headless Interrupts imports `./src/ChatScreen` and an agent, and shows neither.
- **#11** No React Native page gives the Python install command, or shows how to register a Pydantic AI agent in the runtime outside the Backend section.
- **#14** A fresh install resolves `@babel/core` 7.29.16, which crashes replies rendered with `@copilotkit/react-native/components` (`[Worklets] Tried to synchronously call a Remote Function`); pinned to 7.29.13 in the harness (carried over from the reference harness).
- **#15** Dead link: Shared State, Render agent state in your app, Agent Read-Only Context and Sub-agents link to `/react-native/pydantic-ai/shared-state/streaming`, which does not exist for Pydantic AI (redirects to Shared State). Generative UI's overview links `generative-ui/state-rendering`, which likewise redirects.
- **#16** Guide pages set `runtimeUrl = "http://localhost:8200/api/copilotkit"`; on the Android emulator `localhost` is the device (the quickstart's comment points to `10.0.2.2`).
- **#18** Intermittent crash in the rendered chat from `/components` (seen once, on Components as Tools): red screen from `react-native-enriched-markdown` 1.2.0, "Attempt to read from field 'int android.view.ViewGroup$LayoutParams.width' on a null object reference". The same page passes on other runs.
