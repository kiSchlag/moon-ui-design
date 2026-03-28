export function RegisterForm() {
  return (
    <form className="space-y-4">
      <div>
        <label className="block text-[13px] text-[#1A1F36]/40 mb-2">Email</label>
        <input
          type="email"
          placeholder="you@example.com"
          className="w-full px-4 py-3 text-[14px] bg-[#F4F2ED]/60 ring-1 ring-[#1A1F36]/[0.04] rounded-xl focus:ring-teal-500/30 focus:bg-white focus:outline-none transition-all duration-200 placeholder:text-[#1A1F36]/25"
        />
      </div>
      <div>
        <label className="block text-[13px] text-[#1A1F36]/40 mb-2">Password</label>
        <input
          type="password"
          placeholder="Create a password"
          className="w-full px-4 py-3 text-[14px] bg-[#F4F2ED]/60 ring-1 ring-[#1A1F36]/[0.04] rounded-xl focus:ring-teal-500/30 focus:bg-white focus:outline-none transition-all duration-200 placeholder:text-[#1A1F36]/25"
        />
      </div>
      <div>
        <label className="block text-[13px] text-[#1A1F36]/40 mb-2">Confirm password</label>
        <input
          type="password"
          placeholder="Confirm your password"
          className="w-full px-4 py-3 text-[14px] bg-[#F4F2ED]/60 ring-1 ring-[#1A1F36]/[0.04] rounded-xl focus:ring-teal-500/30 focus:bg-white focus:outline-none transition-all duration-200 placeholder:text-[#1A1F36]/25"
        />
      </div>
      <button type="button" className="w-full h-12 bg-[#1A1F36] text-white text-[14px] font-medium rounded-xl hover:bg-[#2A3050] transition-all duration-200 mt-2">
        Create account
      </button>
    </form>
  );
}
