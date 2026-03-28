import { MessageBubble } from "./MessageBubble";
import { AskUserQuestion } from "./AskUserQuestion";
import { DocumentCard } from "./DocumentCard";
import { MoonPresence } from "./MoonPresence";

export function MessageThread() {
  return (
    <div className="flex-1 overflow-y-auto px-8 py-10 bg-[#F4F2ED]">
      <div className="max-w-3xl mx-auto space-y-7">
        <MessageBubble role="user" timestamp="2:30 PM">
          Can you review my Lebenslauf and suggest improvements for software
          engineering roles in Berlin?
        </MessageBubble>

        <MessageBubble role="assistant" timestamp="2:31 PM">
          <div className="space-y-3">
            <p>I've reviewed your Lebenslauf. Here are my suggestions:</p>
            <p className="font-semibold text-[#1A1F36] mt-5 mb-1.5">Strengths</p>
            <ul className="space-y-2 text-[#1A1F36]/65">
              <li className="flex gap-2.5">
                <span className="text-teal-400 mt-[2px] shrink-0">&bull;</span>
                Strong technical skills section with relevant technologies
              </li>
              <li className="flex gap-2.5">
                <span className="text-teal-400 mt-[2px] shrink-0">&bull;</span>
                Good project descriptions with measurable outcomes
              </li>
              <li className="flex gap-2.5">
                <span className="text-teal-400 mt-[2px] shrink-0">&bull;</span>
                Clean formatting that follows German CV conventions
              </li>
            </ul>
            <p className="font-semibold text-[#1A1F36] mt-6 mb-1.5">Suggested improvements</p>
            <ul className="space-y-2 text-[#1A1F36]/65">
              <li className="flex gap-2.5">
                <span className="text-teal-400 mt-[2px] shrink-0">&bull;</span>
                <span>
                  Add a <strong className="text-[#1A1F36] font-medium">Berufsziel</strong> (career objective) tailored to each application
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="text-teal-400 mt-[2px] shrink-0">&bull;</span>
                <span>
                  Include your <strong className="text-[#1A1F36] font-medium">Sprachkenntnisse</strong> — German proficiency is critical
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="text-teal-400 mt-[2px] shrink-0">&bull;</span>
                <span>
                  Quantify achievements: "Reduced API latency by 40%" instead of "Improved performance"
                </span>
              </li>
            </ul>
          </div>
        </MessageBubble>

        <MessageBubble role="user" timestamp="2:33 PM">
          Great, please update the Lebenslauf with those changes. Also search
          for matching React/TypeScript positions in Berlin.
        </MessageBubble>

        <MessageBubble role="assistant" timestamp="2:34 PM">
          <div className="space-y-2">
            <p>I've updated your Lebenslauf with the improvements:</p>
            <ul className="space-y-2 mt-3 text-[#1A1F36]/65">
              <li className="flex gap-2.5">
                <span className="text-teal-400 mt-[2px] shrink-0">&bull;</span>
                Added a career objective targeting full-stack roles
              </li>
              <li className="flex gap-2.5">
                <span className="text-teal-400 mt-[2px] shrink-0">&bull;</span>
                Listed German (B2) and English (C1) under Sprachkenntnisse
              </li>
              <li className="flex gap-2.5">
                <span className="text-teal-400 mt-[2px] shrink-0">&bull;</span>
                Quantified three key achievements with metrics
              </li>
            </ul>
          </div>
        </MessageBubble>

        <DocumentCard name="Fawzi_Hatem_Lebenslauf_v2.pdf" type="Lebenslauf" />

        <MessageBubble role="assistant" timestamp="2:35 PM">
          <span>
            I'm searching for React/TypeScript positions in Berlin now. I've found{" "}
            <strong className="text-[#1A1F36] font-medium">12 matches</strong> so far.
            A few quick questions to help me narrow things down:
          </span>
        </MessageBubble>

        <AskUserQuestion
          question="What's your preferred work model?"
          options={["Remote", "Hybrid", "On-site"]}
          hasTextInput
        />

        <MoonPresence activity="Researching React/TypeScript positions in Berlin..." />
      </div>
    </div>
  );
}
