interface DocumentCardProps {
  name: string;
  type: string;
}

export function DocumentCard({ name, type }: DocumentCardProps) {
  return (
    <div className="flex gap-3.5 items-start pr-16">
      <div className="w-6 h-6 rounded-full bg-white/60 flex items-center justify-center shrink-0 mt-[3px]">
        <svg className="w-[13px] h-[13px] text-teal-500/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
        </svg>
      </div>
      <div className="flex items-center gap-3.5 bg-white/60 backdrop-blur-sm ring-1 ring-[#1A1F36]/[0.04] rounded-2xl pl-3 pr-4 py-2.5 hover:bg-white/80 hover:ring-teal-500/15 transition-all duration-200 group cursor-pointer">
        <div className="w-9 h-9 rounded-xl bg-teal-500/[0.08] flex items-center justify-center shrink-0">
          <svg className="w-[17px] h-[17px] text-teal-500/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="text-[13.5px] font-medium text-[#1A1F36]/80 truncate">{name}</p>
          <p className="text-[11px] text-[#1A1F36]/30">{type}</p>
        </div>
        <svg className="w-4 h-4 text-[#1A1F36]/15 group-hover:text-teal-500 ml-1 shrink-0 transition-colors duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
        </svg>
      </div>
    </div>
  );
}
