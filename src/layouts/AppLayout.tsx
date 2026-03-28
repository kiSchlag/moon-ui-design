import { useState } from "react";
import { TopBar } from "../components/topbar/TopBar";
import { ChatView } from "../components/chat/ChatView";
import { PipelineList } from "../components/pipeline/PipelineList";
import { ProjectMemory } from "../components/memory/ProjectMemory";
import { ProjectsList } from "../components/topbar/ProjectsList";
import { EmptyWelcome } from "../components/project/EmptyWelcome";
import { SettingsModal } from "../components/modal/SettingsModal";
import { SubscriptionModal } from "../components/modal/SubscriptionModal";

type Tab = "chat" | "pipeline" | "memory" | "projects";

const projectNames: Record<string, string> = {
  "1": "Berlin Software Engineer",
  "2": "Munich Data Science",
  "3": "Hamburg Frontend Remote",
  "4": "Freelance Consulting",
};

export function AppLayout() {
  const [activeProjectId, setActiveProjectId] = useState("1");
  const [activeTab, setActiveTab] = useState<Tab>("chat");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [subscriptionOpen, setSubscriptionOpen] = useState(false);

  const projectName = projectNames[activeProjectId] ?? "Project";

  function handleSelectProject(id: string) {
    setActiveProjectId(id);
    setActiveTab("chat");
  }

  if (!activeProjectId) {
    return (
      <div className="h-screen bg-[#F4F2ED]">
        <EmptyWelcome />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-[#F4F2ED]">
      <TopBar
        projectName={projectName}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onNewProject={() => {}}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenSubscription={() => setSubscriptionOpen(true)}
      />
      <main className="flex-1 overflow-hidden">
        {activeTab === "chat" && <ChatView />}
        {activeTab === "pipeline" && <PipelineList />}
        {activeTab === "memory" && <ProjectMemory />}
        {activeTab === "projects" && (
          <ProjectsList
            activeProjectId={activeProjectId}
            onSelectProject={handleSelectProject}
          />
        )}
      </main>

      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <SubscriptionModal open={subscriptionOpen} onClose={() => setSubscriptionOpen(false)} />
    </div>
  );
}
