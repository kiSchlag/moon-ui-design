import { useState, useRef, useEffect } from "react";

export function ChatInput() {
  const [text, setText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const hasText = text.trim().length > 0;

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [text]);

  return (
    <div className="px-8 pb-7 pt-4 bg-[#F4F2ED]">
      <div className="max-w-3xl mx-auto">
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Message Moon..."
            rows={1}
            className="w-full resize-none text-[14.5px] leading-[1.75] bg-[#FDFCFA]/70 backdrop-blur-sm pl-5 pr-24 py-4 rounded-2xl ring-1 ring-[#1A1F36]/[0.06] focus:ring-teal-500/30 focus:bg-white/90 focus:outline-none transition-all duration-300 placeholder:text-[#1A1F36]/30 focus:shadow-[0_0_0_4px_rgba(20,184,166,0.05)]"
          />

          <div className="absolute right-3 bottom-3 flex items-center gap-1">
            <label
              className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer text-[#1A1F36]/20 hover:text-teal-500 hover:bg-teal-50/50 transition-all duration-200"
              title="Attach file"
            >
              <input type="file" className="hidden" />
              <svg className="w-[16px] h-[16px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32m.009-.01l-.01.01m5.699-9.941l-7.81 7.81a1.5 1.5 0 002.112 2.13" />
              </svg>
            </label>

            <button
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                hasText
                  ? "bg-[#1A1F36] hover:bg-[#2A3050] text-white"
                  : "text-[#1A1F36]/20 hover:text-teal-500 hover:bg-teal-50/50"
              }`}
              title={hasText ? "Send" : "Voice"}
            >
              {hasText ? (
                <svg className="w-[14px] h-[14px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />
                </svg>
              ) : (
                <svg className="w-[16px] h-[16px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
