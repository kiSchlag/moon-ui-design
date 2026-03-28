import { useState, useRef, useEffect } from "react";

type Tab = "chat" | "pipeline" | "memory" | "projects";

interface TopBarProps {
  projectName: string;
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  onNewProject: () => void;
  onOpenSettings: () => void;
  onOpenSubscription: () => void;
}

const tabs: { id: Tab; label: string }[] = [
  { id: "chat", label: "Chat" },
  { id: "pipeline", label: "Pipeline" },
  { id: "memory", label: "Memory" },
  { id: "projects", label: "Projects" },
];

export function TopBar({ projectName, activeTab, onTabChange, onNewProject, onOpenSettings, onOpenSubscription }: TopBarProps) {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="flex items-center gap-6 px-6 h-14 bg-[#F4F2ED]">
      {/* User avatar — opens dropdown */}
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="w-8 h-8 rounded-full bg-[#1A1F36]/[0.08] flex items-center justify-center hover:bg-[#1A1F36]/[0.12] transition-colors duration-200"
        >
          <span className="text-[12px] font-medium text-[#1A1F36]/60">FH</span>
        </button>

        {showMenu && (
          <div className="absolute top-10 left-0 w-48 bg-white/90 backdrop-blur-md rounded-xl ring-1 ring-[#1A1F36]/[0.06] shadow-lg shadow-[#1A1F36]/[0.06] py-1.5 z-50">
            <div className="px-3 py-2 border-b border-[#1A1F36]/[0.04] mb-1">
              <p className="text-[13px] font-medium text-[#1A1F36]">Fawzi Hatem</p>
              <p className="text-[11px] text-[#1A1F36]/30">Moon Pro</p>
            </div>
            <button
              onClick={() => { setShowMenu(false); onOpenSettings(); }}
              className="w-full text-left px-3 py-2 text-[13px] text-[#1A1F36]/60 hover:bg-[#1A1F36]/[0.04] hover:text-[#1A1F36]/80 transition-colors duration-150"
            >
              Settings
            </button>
            <button
              onClick={() => { setShowMenu(false); onOpenSubscription(); }}
              className="w-full text-left px-3 py-2 text-[13px] text-[#1A1F36]/60 hover:bg-[#1A1F36]/[0.04] hover:text-[#1A1F36]/80 transition-colors duration-150"
            >
              Subscription
            </button>
          </div>
        )}
      </div>

      {/* Project name */}
      <span className="text-[15px] font-semibold text-[#1A1F36]">{projectName}</span>

      {/* Tabs */}
      <div className="flex gap-5 ml-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`text-[13px] py-1 border-b-[2px] transition-all duration-200 ${
              activeTab === tab.id
                ? "border-teal-500 text-teal-600 font-medium"
                : "border-transparent text-[#1A1F36]/40 hover:text-[#1A1F36]/60"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* New project */}
      <button
        onClick={onNewProject}
        className="w-8 h-8 rounded-full bg-[#1A1F36]/[0.06] flex items-center justify-center hover:bg-teal-500/10 hover:text-teal-500 text-[#1A1F36]/30 transition-all duration-200"
        title="New project"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
      </button>
    </div>
  );
}
