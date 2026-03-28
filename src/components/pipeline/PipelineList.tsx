import { PipelineRow } from "./PipelineRow";

const applications = [
  { company: "SoundCloud", position: "Senior Frontend Engineer", status: "interviewing" as const, deadline: "Interview Apr 5", deadlineWarning: true, documents: ["Lebenslauf", "Cover Letter", "Take-home"] },
  { company: "Contentful", position: "Staff Frontend Engineer", status: "offered" as const, documents: ["Lebenslauf", "Cover Letter", "Contract"] },
  { company: "Personio", position: "Senior React Developer", status: "applied" as const, deadline: "Applied Mar 25", documents: ["Lebenslauf", "Cover Letter", "Portfolio"] },
  { company: "Ecosia", position: "TypeScript Engineer", status: "applied" as const, deadline: "Applied Mar 22", documents: ["Lebenslauf", "Cover Letter"] },
  { company: "Delivery Hero", position: "Staff Engineer", status: "planned" as const, deadline: "Apr 10", deadlineWarning: true, documents: ["Lebenslauf", "Cover Letter"] },
  { company: "Auto1 Group", position: "Frontend Lead", status: "planned" as const, deadline: "Apr 8", deadlineWarning: true, documents: ["Lebenslauf"] },
  { company: "SAP SE", position: "Senior Frontend Engineer", status: "researched" as const, deadline: "Apr 15", documents: ["Lebenslauf"] },
  { company: "Zalando", position: "Full-Stack Developer", status: "researched" as const, documents: ["Lebenslauf"] },
  { company: "N26", position: "React Engineer", status: "researched" as const, deadline: "Apr 20", documents: [] },
  { company: "Stripe DE", position: "Frontend Engineer", status: "rejected" as const, deadline: "Rejected Mar 20", documents: ["Lebenslauf"] },
];

export function PipelineList() {
  return (
    <div className="h-full overflow-y-auto pt-5 bg-[#F4F2ED]">
      <div className="px-8">
        <p className="text-[12px] text-[#1A1F36]/40 mb-4">{applications.length} applications</p>
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl ring-1 ring-[#1A1F36]/[0.04] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1A1F36]/[0.04]">
                <th className="text-left px-4 py-3 text-[11px] font-medium text-[#1A1F36]/40 tracking-wide">Company</th>
                <th className="text-left px-4 py-3 text-[11px] font-medium text-[#1A1F36]/40 tracking-wide">Position</th>
                <th className="text-left px-4 py-3 text-[11px] font-medium text-[#1A1F36]/40 tracking-wide">Status</th>
                <th className="text-left px-4 py-3 text-[11px] font-medium text-[#1A1F36]/40 tracking-wide">Deadline</th>
                <th className="text-left px-4 py-3 text-[11px] font-medium text-[#1A1F36]/40 tracking-wide">Docs</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app, i) => (
                <PipelineRow key={`${app.company}-${app.position}`} {...app} even={i % 2 === 1} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
