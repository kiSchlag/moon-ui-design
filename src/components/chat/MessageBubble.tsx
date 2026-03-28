interface MessageBubbleProps {
  role: "user" | "assistant";
  timestamp?: string;
  children: React.ReactNode;
}

export function MessageBubble({ role, timestamp, children }: MessageBubbleProps) {
  if (role === "user") {
    return (
      <div className="flex flex-col items-end gap-1.5 pl-20">
        <div className="bg-[#1A1F36] text-white/90 rounded-[22px] rounded-br-md px-5 py-3.5 text-[14.5px] leading-[1.75]">
          {children}
        </div>
        {timestamp && (
          <span className="text-[11px] text-[#1A1F36]/30 mr-1">{timestamp}</span>
        )}
      </div>
    );
  }

  return (
    <div className="flex gap-3.5 items-start pr-16">
      <div className="flex flex-col gap-1.5 min-w-0">
        <div className="text-[#1A1F36]/80 text-[14.5px] leading-[1.8]">
          {children}
        </div>
        {timestamp && (
          <span className="text-[11px] text-[#1A1F36]/30">{timestamp}</span>
        )}
      </div>
    </div>
  );
}
