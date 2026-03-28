export function VerificationCode() {
  return (
    <div className="w-full max-w-[420px] bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg shadow-[#1A1F36]/[0.04] ring-1 ring-[#1A1F36]/[0.04] p-8 text-center">
      <div className="w-10 h-10 rounded-xl bg-[#1A1F36]/[0.06] flex items-center justify-center mx-auto mb-5">
        <svg className="w-5 h-5 text-teal-500/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
      </div>
      <p className="text-[16px] font-semibold text-[#1A1F36] mb-1">Check your email</p>
      <p className="text-[13px] text-[#1A1F36]/35 mb-6">We sent a code to your inbox</p>
      <div className="flex gap-2 justify-center mb-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <input
            key={i}
            type="text"
            maxLength={1}
            className="w-11 h-12 text-center text-[18px] font-mono bg-[#F4F2ED]/60 ring-1 ring-[#1A1F36]/[0.04] rounded-xl focus:ring-teal-500/30 focus:bg-white focus:outline-none transition-all duration-200"
          />
        ))}
      </div>
      <button type="button" className="w-full h-12 bg-[#1A1F36] text-white text-[14px] font-medium rounded-xl hover:bg-[#2A3050] transition-all duration-200">
        Verify
      </button>
      <p className="text-[12px] text-[#1A1F36]/25 mt-4">
        Didn't receive it?{" "}
        <button className="text-teal-500 hover:text-teal-600 transition-colors duration-200">Resend</button>
      </p>
    </div>
  );
}
