interface PlanCardProps {
  isSubscribed: boolean;
}

export function PlanCard({ isSubscribed }: PlanCardProps) {
  if (isSubscribed) {
    return (
      <div className="w-full max-w-[380px] bg-white border border-black/[0.04] rounded-2xl shadow-sm p-7">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400/15 to-teal-500/15 ring-1 ring-teal-500/10 flex items-center justify-center">
            <svg className="w-[17px] h-[17px] text-teal-500/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-[15px] font-semibold text-[#1a1f36]">Moon Pro</p>
            <p className="text-[12px] text-[#1a1f36]/30">Active</p>
          </div>
        </div>

        <div className="h-px bg-[#1a1f36]/[0.04] my-4" />

        <div className="space-y-3 text-[14px]">
          {[
            ["Plan", "Monthly"],
            ["Price", "€19/month"],
            ["Next billing", "April 28, 2026"],
            ["Payment", "Visa •••• 4242"],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between">
              <span className="text-[#1a1f36]/30">{label}</span>
              <span className="text-[#1a1f36]">{value}</span>
            </div>
          ))}
        </div>

        <div className="h-px bg-[#1a1f36]/[0.04] my-4" />
        <button className="text-[13px] text-teal-500 hover:text-teal-600 transition-colors duration-200">Manage subscription</button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[380px] bg-white border border-black/[0.04] rounded-2xl shadow-sm p-7">
      <p className="text-[17px] font-semibold text-[#1a1f36]">Moon Pro</p>
      <p className="text-[13px] text-[#1a1f36]/30 mt-1 mb-5">Everything you need for your job search</p>

      <p className="text-[36px] font-semibold text-[#1a1f36]">
        €19<span className="text-[14px] font-normal text-[#1a1f36]/30">/month</span>
      </p>

      <div className="h-px bg-[#1a1f36]/[0.04] my-5" />

      <ul className="space-y-3 text-[14px] text-[#1a1f36]/50 mb-6">
        {[
          "Unlimited conversations",
          "AI-generated Lebenslauf & cover letters",
          "Full pipeline tracking",
          "Smart position matching",
          "Interview preparation",
          "Memory & context across sessions",
        ].map((feature) => (
          <li key={feature} className="flex items-center gap-2.5">
            <span className="w-1 h-1 rounded-full bg-teal-400/60 shrink-0" />
            {feature}
          </li>
        ))}
      </ul>

      <button className="w-full h-12 bg-teal-500 text-white text-[14px] font-medium rounded-xl hover:bg-teal-600 transition-all duration-200 shadow-sm shadow-teal-500/10 hover:shadow-md hover:shadow-teal-500/15">
        Subscribe
      </button>

      <p className="text-center text-[11px] text-[#1a1f36]/15 mt-3">Cancel anytime</p>
    </div>
  );
}
