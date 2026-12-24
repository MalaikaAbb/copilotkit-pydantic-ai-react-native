/**
 * One entry per tested page of https://docs.copilotkit.ai/react-native/pydantic-ai, in sidebar
 * order (in-content pages last). docUrl, demoUrl and the filename are derived from project.config.ts.
 * The route is the mirror's query (`?page=<id>`): actions/android.actions.ts opens that page's screen
 * on the emulator (pyaiqa://page/<id>) and the demo window (actions/android-mirror.ts) shows it.
 * Prompts, send labels and extra steps come from tools/probe-prompts.json at take time.
 */
import { definePages } from '../core/types';

/** Registered but not recorded, with the reason printed on every run. */
export const SKIP_RECORDING: Record<string, string> = {};

export const PAGES = definePages([
  {
    id: 'quickstart', name: 'Quickstart', videoName: 'Quickstart',
    docPath: 'quickstart', route: '?page=quickstart',
    ideFile: 'MyCopilotApp/package.json', startLine: 1, endLine: 68,
    extraTabs: [
      { filePath: 'MyCopilotApp/index.js', startLine: 1, endLine: 8 },
      { filePath: 'MyCopilotApp/server.ts', startLine: 1, endLine: 26 },
      { filePath: 'MyCopilotApp/pages/quickstart/App.tsx', startLine: 1, endLine: 16 },
      { filePath: 'MyCopilotApp/pages/quickstart/src/ChatScreen.tsx', startLine: 1, endLine: 82 },
    ],
    prompt: 'Tell me in one sentence what you can help with.',
  },
  {
    id: 'prebuilt-components', name: 'Prebuilt Components', videoName: 'PrebuiltComponents',
    docPath: 'prebuilt-components', route: '?page=prebuilt-components',
    ideFile: 'MyCopilotApp/pages/prebuilt-components/App.tsx', startLine: 1, endLine: 19,
    prompt: 'What can you do? Answer in one sentence.',
  },
  {
    id: 'markdown', name: 'Markdown Rendering', videoName: 'Markdown',
    docPath: 'custom-look-and-feel/markdown', route: '?page=markdown',
    ideFile: 'MyCopilotApp/pages/markdown/src/AssistantBubble.tsx', startLine: 1, endLine: 18,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/markdown/src/ChatScreen.tsx', startLine: 1, endLine: 92 },
      { filePath: 'MyCopilotApp/pages/markdown/App.tsx', startLine: 1, endLine: 17 },
    ],
    prompt: 'Give me a short markdown list of three fruits with one bold word.',
  },
  {
    id: 'headless-ui', name: 'Headless UI', videoName: 'HeadlessUI',
    docPath: 'custom-look-and-feel/headless-ui', route: '?page=headless-ui',
    ideFile: 'MyCopilotApp/pages/headless-ui/src/ChatScreen.tsx', startLine: 1, endLine: 130,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/headless-ui/src/Suggestions.tsx', startLine: 1, endLine: 13 },
      { filePath: 'MyCopilotApp/pages/headless-ui/App.tsx', startLine: 1, endLine: 19 },
    ],
    prompt: 'Say hello in one short sentence.',
  },
  {
    id: 'multimodal', name: 'Multimodal Attachments', videoName: 'MultimodalAttachments',
    docPath: 'multimodal-attachments', route: '?page=multimodal',
    ideFile: 'MyCopilotApp/pages/multimodal/src/ChatScreen.tsx', startLine: 1, endLine: 89,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/multimodal/App.tsx', startLine: 1, endLine: 17 },
    ],
    prompt: 'What is in this picture?',
  },
  {
    id: 'frontend-tools', name: 'Frontend Tools', videoName: 'FrontendTools',
    docPath: 'frontend-tools', route: '?page=frontend-tools',
    ideFile: 'MyCopilotApp/pages/frontend-tools/src/TaskScreen.tsx', startLine: 1, endLine: 26,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/frontend-tools/App.tsx', startLine: 1, endLine: 18 },
      { filePath: 'backend/chart_agent.py', startLine: 1, endLine: 20 },
    ],
    prompt: 'Show only open tasks.',
  },
  {
    id: 'tool-based', name: 'Components as Tools', videoName: 'ComponentsAsTools',
    docPath: 'generative-ui/tool-based', route: '?page=tool-based',
    ideFile: 'MyCopilotApp/pages/tool-based/src/BarChart.tsx', startLine: 1, endLine: 39,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/tool-based/src/ChatScreen.tsx', startLine: 1, endLine: 14 },
      { filePath: 'backend/chart_agent.py', startLine: 1, endLine: 20 },
    ],
    prompt: 'Show me a bar chart of quarterly sales. Use sample numbers for Q1 to Q4.',
  },
  {
    id: 'tool-rendering', name: 'Tool Call Rendering', videoName: 'ToolCallRendering',
    docPath: 'generative-ui/tool-rendering', route: '?page=tool-rendering',
    ideFile: 'MyCopilotApp/pages/tool-rendering/src/WeatherCard.tsx', startLine: 1, endLine: 34,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/tool-rendering/src/ToolCallCard.tsx', startLine: 1, endLine: 20 },
      { filePath: 'backend/tool_rendering.py', startLine: 1, endLine: 73 },
    ],
    prompt: 'What is the weather in San Francisco?',
  },
  {
    id: 'shared-state', name: 'Shared State', videoName: 'SharedState',
    docPath: 'shared-state', route: '?page=shared-state',
    ideFile: 'MyCopilotApp/pages/shared-state/src/NotesCard.tsx', startLine: 1, endLine: 34,
    extraTabs: [
      { filePath: 'backend/shared_state.py', startLine: 1, endLine: 77 },
    ],
    prompt: 'Remember that I like hiking.',
  },
  {
    id: 'rendering-in-app', name: 'Render agent state in your app', videoName: 'RenderingInApp',
    docPath: 'shared-state/rendering-in-app', route: '?page=rendering-in-app',
    ideFile: 'MyCopilotApp/pages/rendering-in-app/src/TaskBoard.tsx', startLine: 1, endLine: 59,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/rendering-in-app/App.tsx', startLine: 1, endLine: 24 },
    ],
    prompt: 'Add a task called "Write the launch post".',
  },
  {
    id: 'agent-readonly', name: 'Agent Read-Only Context', videoName: 'AgentReadonly',
    docPath: 'shared-state/agent-readonly', route: '?page=agent-readonly',
    ideFile: 'MyCopilotApp/pages/agent-readonly/src/ProfileScreen.tsx', startLine: 1, endLine: 28,
    extraTabs: [
      { filePath: 'backend/app_context.py', startLine: 1, endLine: 45 },
    ],
    prompt: 'What is my name?',
  },
  {
    id: 'human-in-the-loop', name: 'HITL Overview', videoName: 'HumanInTheLoop',
    docPath: 'human-in-the-loop', route: '?page=human-in-the-loop',
    ideFile: 'MyCopilotApp/pages/human-in-the-loop/src/MeetingApproval.tsx', startLine: 1, endLine: 44,
    extraTabs: [
      { filePath: 'backend/hitl_agent.py', startLine: 1, endLine: 22 },
    ],
    prompt: 'Book a meeting with Alex about the launch.',
  },
  {
    id: 'use-interrupt', name: 'Pausing the Agent for Input', videoName: 'PausingForInput',
    docPath: 'human-in-the-loop/useInterrupt', route: '?page=use-interrupt',
    ideFile: 'MyCopilotApp/pages/use-interrupt/src/MeetingChat.tsx', startLine: 1, endLine: 25,
    extraTabs: [
      { filePath: 'backend/interrupt_agent.py', startLine: 1, endLine: 32 },
      { filePath: 'MyCopilotApp/pages/use-interrupt/App.tsx', startLine: 1, endLine: 12 },
    ],
    prompt: 'Book a call with sales.',
  },
  {
    id: 'headless-interrupts', name: 'Headless Interrupts', videoName: 'HeadlessInterrupts',
    docPath: 'human-in-the-loop/headless', route: '?page=headless-interrupts',
    ideFile: 'MyCopilotApp/pages/headless-interrupts/src/MeetingRequestPanel.tsx', startLine: 1, endLine: 50,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/headless-interrupts/App.tsx', startLine: 1, endLine: 17 },
      { filePath: 'backend/interrupt_agent.py', startLine: 1, endLine: 32 },
    ],
    prompt: 'Book a call with sales.',
  },
  {
    id: 'governed-actions', name: 'Governed Action Approval UI', videoName: 'GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: '?page=governed-actions',
    ideFile: 'MyCopilotApp/pages/governed-actions/src/GovernedActionTool.tsx', startLine: 1, endLine: 37,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/governed-actions/src/GovernedActionCard.tsx', startLine: 1, endLine: 56 },
    ],
    prompt: 'Send an email to alex@example.com saying the launch moved to Friday. Ask for my approval first.',
  },
  {
    id: 'multi-agent-flows', name: 'Multi-Agent Flows', videoName: 'MultiAgentFlows',
    docPath: 'multi-agent-flows', route: '?page=multi-agent-flows',
    ideFile: 'MyCopilotApp/pages/multi-agent-flows/App.tsx', startLine: 1, endLine: 16,
    prompt: 'Say hello in one short sentence.',
  },
  {
    id: 'subagents', name: 'Sub-agents', videoName: 'Subagents',
    docPath: 'multi-agent/subagents', route: '?page=subagents',
    ideFile: 'backend/subagents.py', startLine: 1, endLine: 251,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/subagents/src/DelegationLog.tsx', startLine: 1, endLine: 26 },
    ],
    prompt: 'Write a short paragraph about solar power.',
  },
  {
    id: 'programmatic-control', name: 'Programmatic Control', videoName: 'ProgrammaticControl',
    docPath: 'programmatic-control', route: '?page=programmatic-control',
    ideFile: 'MyCopilotApp/pages/programmatic-control/src/AgentTrigger.tsx', startLine: 1, endLine: 37,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/programmatic-control/src/useMeetingRequest.ts', startLine: 1, endLine: 30 },
      { filePath: 'backend/agent_server.py', startLine: 1, endLine: 52 },
    ],
    prompt: "Run agent (the page button sends the doc message)",
  },
]);
