import { SignIn } from "@clerk/nextjs";
import { MotionBackground } from "@/components/motion-background";
import { HAS_CLERK } from "@/lib/auth-config";

export default function SignInPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <MotionBackground />
      <div className="page-grid relative z-10 flex min-h-screen items-center justify-center">
        <div className="glass-card gradient-border w-full max-w-md p-6">
          <p className="section-label">Welcome back</p>
          <h1 className="mt-3 text-4xl font-semibold">Sign in to Aurora</h1>
          <p className="mt-3 text-white/60">Your AI Fitness Coach, now with a premium motion-first interface.</p>
          <div className="mt-6">
            {HAS_CLERK ? (
              <SignIn
                appearance={{
                  elements: {
                    card: "shadow-none bg-transparent",
                    rootBox: "w-full",
                    headerTitle: "hidden",
                    headerSubtitle: "hidden",
                    socialButtonsBlockButton:
                      "bg-white/10 border border-white/10 text-white hover:bg-white/15 rounded-2xl h-12",
                    formButtonPrimary:
                      "bg-[linear-gradient(135deg,#865DFF,#3B82F6,#5EF2FF)] text-white shadow-[0_0_30px_rgba(94,242,255,0.2)] rounded-2xl",
                    formFieldInput:
                      "bg-white/10 border border-white/10 text-white rounded-2xl h-12 focus:ring-cyan-300/30",
                    footerActionLink: "text-cyan-200 hover:text-cyan-100",
                    formFieldLabel: "text-white/60",
                  },
                }}
              />
            ) : (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/70">
                Clerk keys are not configured yet. Add `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` to enable real authentication.
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
