import { useState } from "react";

type Status = "researched" | "planned" | "applied" | "interviewing" | "offered" | "rejected" | "withdrawn";

interface PipelineRowProps {
  company: string;
  position: string;
  status: Status;
  deadline?: string;
  deadlineWarning?: boolean;
  documents: string[];
  even: boolean;
}

const statusConfig: Record<Status, { label: string; cls: string }> = {
  researched:   { label: "Researched",   cls: "bg-[#1A1F36]/[0.05] text-[#1A1F36]/40" },
  planned:      { label: "Planned",      cls: "bg-blue-100/50 text-blue-600/70" },
  applied:      { label: "Applied",      cls: "bg-teal-100/50 text-teal-600/70" },
  interviewing: { label: "Interviewing", cls: "bg-violet-100/50 text-violet-600/70" },
  offered:      { label: "Offered",      cls: "bg-emerald-100/50 text-emerald-600/70" },
  rejected:     { label: "Rejected",     cls: "bg-rose-100/50 text-rose-500/70" },
  withdrawn:    { label: "Withdrawn",    cls: "bg-transparent text-[#1A1F36]/25 ring-1 ring-[#1A1F36]/[0.06]" },
};

export function PipelineRow({ company, position, status, deadline, deadlineWarning = false, documents, even }: PipelineRowProps) {
  const [expanded, setExpanded] = useState(false);
  const config = statusConfig[status];

  return (
    <>
      <tr
        className={`cursor-pointer transition-all duration-200 ${
          even ? "bg-[#1A1F36]/[0.015]" : ""
        } hover:bg-teal-50/30`}
        onClick={() => setExpanded(!expanded)}
      >
        <td className="px-4 py-3 text-[14px] font-medium text-[#1A1F36]/85">{company}</td>
        <td className="px-4 py-3 text-[14px] text-[#1A1F36]/50">{position}</td>
        <td className="px-4 py-3">
          <span className={`inline-block px-3 py-[3px] rounded-full text-[11px] font-medium ${config.cls}`}>
            {config.label}
          </span>
        </td>
        <td className="px-4 py-3 text-[13px]">
          {deadline && (
            <span className={`flex items-center gap-1.5 ${deadlineWarning ? "text-amber-500" : "text-[#1A1F36]/25"}`}>
              {deadlineWarning && <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-breathe" />}
              {deadline}
            </span>
          )}
        </td>
        <td className="px-4 py-3">
          {documents.length > 0 && (
            <span className="text-[12px] text-[#1A1F36]/20">{documents.length}</span>
          )}
        </td>
      </tr>
      {expanded && documents.length > 0 && (
        <tr>
          <td colSpan={5} className="px-4 pb-4 pt-0">
            <div className="flex gap-4 pl-1">
              {documents.map((doc) => (
                <button key={doc} className="flex items-center gap-1.5 text-[12px] text-teal-500 hover:text-teal-600 transition-colors duration-200">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  {doc}
                </button>
              ))}
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
