interface Project {
  id: string;
  name: string;
  active: boolean;
}

const projects: Project[] = [
  { id: "1", name: "Berlin Software Engineer", active: true },
  { id: "2", name: "Munich Data Science", active: true },
  { id: "3", name: "Hamburg Frontend Remote", active: true },
  { id: "4", name: "Freelance Consulting", active: false },
];

interface ProjectsListProps {
  activeProjectId: string;
  onSelectProject: (id: string) => void;
}

export function ProjectsList({ activeProjectId, onSelectProject }: ProjectsListProps) {
  return (
    <div className="h-full overflow-y-auto bg-[#F4F2ED]">
      <div className="max-w-2xl mx-auto px-8 py-8">
        <div className="space-y-2">
          {projects.map((project) => {
            const isSelected = project.id === activeProjectId;
            return (
              <button
                key={project.id}
                onClick={() => onSelectProject(project.id)}
                className={`w-full text-left px-5 py-4 rounded-2xl flex items-center gap-4 transition-all duration-200 ${
                  isSelected
                    ? "bg-white/80 ring-1 ring-teal-500/20 shadow-sm"
                    : "bg-white/40 ring-1 ring-[#1A1F36]/[0.03] hover:bg-white/60"
                }`}
              >
                <span className={`w-2 h-2 rounded-full shrink-0 ${
                  project.active ? "bg-teal-400" : "bg-[#1A1F36]/15"
                }`} />
                <div className="flex-1 min-w-0">
                  <p className={`text-[14.5px] truncate ${
                    isSelected ? "text-[#1A1F36] font-medium" : "text-[#1A1F36]/60"
                  }`}>
                    {project.name}
                  </p>
                </div>
                {isSelected && (
                  <span className="text-[11px] text-teal-500 font-medium">Active</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
