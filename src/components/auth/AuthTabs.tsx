import { useState } from "react";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";

export function AuthTabs() {
  const [mode, setMode] = useState<"login" | "register">("login");

  return (
    <div className="w-full max-w-[380px] bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg shadow-[#1A1F36]/[0.04] ring-1 ring-[#1A1F36]/[0.04] p-8">
      <div className="flex items-center justify-center gap-2.5 mb-8">
        <div className="w-8 h-8 rounded-xl bg-[#1A1F36]/[0.06] flex items-center justify-center">
          <svg className="w-[17px] h-[17px] text-teal-500/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
          </svg>
        </div>
        <span className="text-[20px] font-semibold text-[#1A1F36]">Moon</span>
      </div>

      {mode === "login" ? <LoginForm /> : <RegisterForm />}

      <p className="text-center text-[13px] text-[#1A1F36]/30 mt-5">
        {mode === "login" ? (
          <>
            New here?{" "}
            <button onClick={() => setMode("register")} className="text-teal-500 hover:text-teal-600 transition-colors duration-200">
              Create an account
            </button>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <button onClick={() => setMode("login")} className="text-teal-500 hover:text-teal-600 transition-colors duration-200">
              Sign in
            </button>
          </>
        )}
      </p>
    </div>
  );
}
