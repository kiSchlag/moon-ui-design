import { useState } from "react";

interface AskUserQuestionProps {
  question: string;
  options?: string[];
  hasTextInput?: boolean;
}

export function AskUserQuestion({ question, options = [], hasTextInput = false }: AskUserQuestionProps) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="flex gap-3.5 items-start pr-16">
      <div className="w-6 h-6 rounded-full bg-white/60 flex items-center justify-center shrink-0 mt-[3px]">
        <svg className="w-[13px] h-[13px] text-teal-500/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
        </svg>
      </div>
      <div className="space-y-4 min-w-0">
        <p className="text-[14.5px] font-medium text-[#1A1F36]">{question}</p>

        {options.length > 0 && (
          <div className="flex flex-wrap gap-2.5">
            {options.map((opt) => (
              <button
                key={opt}
                onClick={() => setSelected(opt)}
                className={`px-5 py-2.5 rounded-full text-[13.5px] transition-all duration-200 ease-out ${
                  selected === opt
                    ? "bg-[#1A1F36] text-white"
                    : "bg-white/70 text-[#1A1F36]/55 ring-1 ring-[#1A1F36]/[0.06] hover:ring-teal-500/25 hover:text-[#1A1F36]/75"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {hasTextInput && (
          <input
            type="text"
            placeholder="Or type something else..."
            className="w-full px-4 py-2.5 text-[14px] bg-white/70 ring-1 ring-[#1A1F36]/[0.06] rounded-xl focus:ring-teal-500/25 focus:bg-white/90 focus:outline-none transition-all duration-200 placeholder:text-[#1A1F36]/20"
          />
        )}

        <div className="flex items-center gap-5">
          <button className="px-5 py-2 bg-[#1A1F36] text-white text-[13px] font-medium rounded-xl hover:bg-[#2A3050] transition-all duration-200 ease-out">
            Continue
          </button>
          <button className="text-[11.5px] text-[#1A1F36]/25 hover:text-[#1A1F36]/40 transition-colors duration-200">
            skip
          </button>
        </div>
      </div>
    </div>
  );
}
