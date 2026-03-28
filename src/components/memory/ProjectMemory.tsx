import { MemoryTabs } from "./MemoryTabs";

export function ProjectMemory() {
  return (
    <div className="h-full overflow-y-auto bg-[#F4F2ED]">
      <div className="max-w-2xl mx-auto px-6 py-5">
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search memories..."
            className="w-full px-4 py-2.5 text-[14px] bg-white/70 backdrop-blur-sm ring-1 ring-[#1A1F36]/[0.06] rounded-xl focus:ring-teal-500/25 focus:bg-white/90 focus:outline-none transition-all duration-200 placeholder:text-[#1A1F36]/30"
          />
        </div>
        <MemoryTabs />
      </div>
    </div>
  );
}
