interface MemoryItemProps {
  label: string;
  content: string;
  confidence?: number;
  tier: "automatic" | "saved";
}

export function MemoryItem({ label, content, confidence, tier }: MemoryItemProps) {
  return (
    <div className="flex items-start gap-3 py-4 border-b border-[#1a1f36]/[0.04] group">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2.5 mb-1">
          <p className="text-[14px] font-medium text-[#1a1f36]">{label}</p>
          {tier === "automatic" && confidence !== undefined && (
            <span className="text-[10px] text-[#1a1f36]/20 bg-[#1a1f36]/[0.03] px-2 py-0.5 rounded-full">
              {Math.round(confidence * 100)}%
            </span>
          )}
        </div>
        <p className="text-[14px] text-[#1a1f36]/45 leading-relaxed">{content}</p>
      </div>
      <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-all duration-200 shrink-0 pt-1">
        <button className="p-2 text-[#1a1f36]/15 hover:text-[#1a1f36]/40 rounded-lg hover:bg-[#1a1f36]/[0.03] transition-all duration-200" title="Edit">
          <svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
          </svg>
        </button>
        <button className="p-2 text-[#1a1f36]/15 hover:text-rose-400 rounded-lg hover:bg-rose-50/50 transition-all duration-200" title="Delete">
          <svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
          </svg>
        </button>
      </div>
    </div>
  );
}
