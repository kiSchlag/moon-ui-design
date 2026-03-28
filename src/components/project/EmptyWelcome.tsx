export function EmptyWelcome() {
  return (
    <div className="flex items-center justify-center h-full bg-[#F4F2ED]">
      <div className="text-center max-w-sm" style={{ marginBottom: "8%" }}>
        <div className="w-12 h-12 rounded-2xl bg-white/70 ring-1 ring-[#1A1F36]/[0.04] flex items-center justify-center mx-auto mb-6">
          <svg className="w-6 h-6 text-teal-500/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
          </svg>
        </div>
        <p className="text-[15px] text-[#1A1F36]/40 mb-8 leading-relaxed">
          Your journey starts with a project — give it a name and Moon will guide you from there.
        </p>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder='e.g. "UX Design in Berlin"'
            className="flex-1 px-4 py-3 text-[14px] bg-white/70 ring-1 ring-[#1A1F36]/[0.06] rounded-xl focus:ring-teal-500/25 focus:bg-white/90 focus:outline-none transition-all duration-200 placeholder:text-[#1A1F36]/15"
          />
          <button className="px-5 py-3 bg-[#1A1F36] text-white text-[14px] font-medium rounded-xl hover:bg-[#2A3050] transition-all duration-200 shrink-0">
            Begin
          </button>
        </div>
      </div>
    </div>
  );
}
