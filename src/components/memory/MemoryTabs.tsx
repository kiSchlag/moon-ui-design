import { useState } from "react";
import { MemoryItem } from "./MemoryItem";

const automaticMemories = [
  { label: "Target location", content: "User is focused on job opportunities in Berlin, Germany.", confidence: 0.95 },
  { label: "Tech stack", content: "Primary skills: React, TypeScript, Node.js. Interested in full-stack roles.", confidence: 0.92 },
  { label: "German proficiency", content: "German language level is B2. English is C1.", confidence: 0.88 },
  { label: "Visa status", content: "Holds EU Blue Card, valid work permit for Germany.", confidence: 0.85 },
  { label: "Experience level", content: "5+ years of professional software engineering experience.", confidence: 0.9 },
];

const savedMemories = [
  { label: "Salary expectation", content: "Target salary range: €70,000 – €85,000 per year." },
  { label: "Preferred companies", content: "Interested in: SoundCloud, Zalando, Personio, Ecosia. Prefers product companies over consulting." },
  { label: "Work model preference", content: "Strongly prefers hybrid (2-3 days in office). Open to full remote." },
  { label: "Notice period", content: "Current notice period is 3 months (German standard)." },
];

export function MemoryTabs() {
  const [tab, setTab] = useState<"automatic" | "saved">("automatic");

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <button
          className={`text-[14px] pb-1.5 border-b-2 transition-colors duration-150 ${
            tab === "automatic"
              ? "border-teal-500 text-teal-600 font-medium"
              : "border-transparent text-[#1A1F36]/40 hover:text-[#1A1F36]/60"
          }`}
          onClick={() => setTab("automatic")}
        >
          Automatic
        </button>
        <button
          className={`text-[14px] pb-1.5 border-b-2 transition-colors duration-150 ${
            tab === "saved"
              ? "border-teal-500 text-teal-600 font-medium"
              : "border-transparent text-[#1A1F36]/40 hover:text-[#1A1F36]/60"
          }`}
          onClick={() => setTab("saved")}
        >
          Saved
        </button>
      </div>

      <div className="space-y-2">
        {tab === "automatic"
          ? automaticMemories.map((m) => (
              <MemoryItem key={m.label} label={m.label} content={m.content} confidence={m.confidence} tier="automatic" />
            ))
          : savedMemories.map((m) => (
              <MemoryItem key={m.label} label={m.label} content={m.content} tier="saved" />
            ))}
      </div>

      {tab === "automatic" && automaticMemories.length === 0 && (
        <p className="text-[14px] text-[#1A1F36]/40 text-center py-8">
          Moon hasn't learned anything about you yet. Start a conversation.
        </p>
      )}
    </div>
  );
}
