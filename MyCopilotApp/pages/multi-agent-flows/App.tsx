// Doc: multi-agent-flows, "How does CopilotKit support this?": the page's one snippet, verbatim apart from
// the two placeholders. No import is shown.
// ADDED: the import (the root barrel; @copilotkit/react-native exports no `CopilotKit`, FINDINGS.md #17),
// and a chat inside the provider so the agent can be used.
import { CopilotKit } from "@copilotkit/react-native";
import { CopilotChat } from "@copilotkit/react-native/components";

export default function App() {
  return (
    // CHANGED: placeholders filled in (doc: runtimeUrl="<copilot-runtime-url>" agent="<the-name-of-the-agent>")
    <CopilotKit runtimeUrl="http://10.0.2.2:8711/api/copilotkit" agent="default">
      {/* Your application components */}
      <CopilotChat />
    </CopilotKit>
  );
}
