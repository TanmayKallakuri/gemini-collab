"use client";

import { createClient } from "@/lib/supabase/client";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function LoginForm() {
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?redirect=${encodeURIComponent(redirect)}`,
      },
    });
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-gray-950">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950" />

      {/* Floating gradient orbs */}
      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-[100px] animate-float-slow" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[120px] animate-float-medium" />
      <div className="absolute top-[40%] right-[10%] w-[300px] h-[300px] rounded-full bg-violet-500/8 blur-[80px] animate-float-fast" />
      <div className="absolute bottom-[20%] left-[15%] w-[250px] h-[250px] rounded-full bg-indigo-500/8 blur-[80px] animate-float-medium" />

      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Main card */}
      <div className="relative z-10 w-full max-w-[420px] mx-4">
        <div
          className="login-card rounded-2xl border border-white/[0.08] bg-white/[0.04] p-8 sm:p-10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] animate-fade-in-up"
        >
          {/* Logo with animated ring */}
          <div className="flex justify-center mb-6" style={{ animationDelay: "0.1s" }}>
            <div className="relative">
              <div className="absolute inset-[-6px] rounded-2xl animate-pulse-ring" />
              <img
                src="/logo.svg"
                alt="Gemini Collab"
                className="w-[72px] h-[72px] rounded-2xl relative z-10"
              />
            </div>
          </div>

          {/* Title & subtitle */}
          <div className="text-center mb-8 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
            <h1 className="text-[28px] font-bold text-white tracking-tight">
              Gemini Collab
            </h1>
            <p className="text-gray-400 mt-2 text-[15px] leading-relaxed">
              Real-time group chat powered by Gemini&nbsp;AI
            </p>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6 animate-fade-in" style={{ animationDelay: "0.25s" }}>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <span className="text-xs text-gray-500 uppercase tracking-widest font-medium">
              Sign in
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          {/* Google sign-in button */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <button
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="btn-google w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-white text-gray-800 rounded-xl font-semibold text-[15px] hover:bg-gray-50 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.08)]"
            >
              {isLoading ? (
                <svg
                  className="w-5 h-5 animate-spin text-gray-500"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
              ) : (
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
              )}
              {isLoading ? "Signing in..." : "Continue with Google"}
            </button>
          </div>

          {/* Terms text */}
          <p
            className="text-center text-[11px] text-gray-600 mt-6 leading-relaxed animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            By continuing, you agree to our Terms of Service and Privacy&nbsp;Policy
          </p>
        </div>

        {/* Bottom attribution */}
        <div
          className="text-center mt-6 animate-fade-in"
          style={{ animationDelay: "0.5s" }}
        >
          <p className="text-[12px] text-gray-600 flex items-center justify-center gap-1.5">
            <svg
              className="w-3.5 h-3.5 text-gray-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0110 0v4" />
            </svg>
            Secured with Supabase Auth
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
