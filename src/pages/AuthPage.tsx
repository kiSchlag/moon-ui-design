import { useState } from "react";
import { AuthTabs } from "../components/auth/AuthTabs";
import { VerificationCode } from "../components/auth/VerificationCode";

export function AuthPage() {
  const [showVerification, setShowVerification] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F2ED] flex items-center justify-center p-4">
      <div className="flex flex-col items-center gap-6">
        {showVerification ? <VerificationCode /> : <AuthTabs />}
        <button
          onClick={() => setShowVerification(!showVerification)}
          className="text-[11px] text-[#1A1F36]/15 hover:text-[#1A1F36]/30 transition-colors duration-200"
        >
          {showVerification ? "back to login" : "preview verification"}
        </button>
      </div>
    </div>
  );
}
