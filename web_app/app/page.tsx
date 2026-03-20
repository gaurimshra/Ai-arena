"use client";

import Link from "next/link";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { ArrowRight, Activity, Brain, Sparkles } from "lucide-react";
import { MotionBackground } from "@/components/motion-background";
import { GradientButton } from "@/components/ui/gradient-button";
import { GlassCard } from "@/components/ui/glass-card";
import { useLocomotiveScroll } from "@/hooks/use-locomotive-scroll";
import { HAS_CLERK } from "@/lib/auth-config";

const features = [
  { title: "Adaptive workout intelligence", text: "Live cues, rep counting, and form scoring tuned for consistency and recovery." },
  { title: "Women-first health layer", text: "Cycle-aware planning, pregnancy support, postpartum transitions, and hormonal context." },
  { title: "Memory-driven coaching", text: "Aurora retrieves your patterns, goals, and habits to personalize every response." },
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  useLocomotiveScroll(true);
  const hasClerk = HAS_CLERK;

  useEffect(() => {
    if (!heroRef.current) {
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".reveal-up",
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, stagger: 0.12, duration: 1, ease: "power3.out" },
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <main data-scroll-container className="relative min-h-screen overflow-hidden">
      <MotionBackground />
      <div className="page-grid relative z-10">
        <div ref={heroRef} className="space-y-8">
          <header className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-aurora-gradient shadow-neon">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Aurora</p>
                <p className="text-xs uppercase tracking-[0.24em] text-white/50">AI Fitness Coach</p>
              </div>
            </div>
            {hasClerk ? (
              <SignedIn>
                <div className="flex items-center gap-3">
                  <Link href="/dashboard">
                    <GradientButton variant="ghost">Open Dashboard</GradientButton>
                  </Link>
                  <UserButton afterSignOutUrl="/" />
                </div>
              </SignedIn>
            ) : (
              <Link href="/dashboard">
                <GradientButton variant="ghost">Open Demo</GradientButton>
              </Link>
            )}
          </header>

          <section className="grid min-h-[82vh] items-center gap-10 lg:grid-cols-[1.15fr,0.85fr]">
            <div className="space-y-8">
              <p className="reveal-up section-label">Future-facing fitness intelligence</p>
              <div className="space-y-6">
                <h1 className="reveal-up max-w-4xl text-5xl font-semibold leading-[1.02] md:text-7xl">
                  Your
                  <span className="bg-aurora-gradient bg-clip-text text-transparent"> AI Fitness Coach</span>
                  {" "}that feels alive.
                </h1>
                <p className="reveal-up max-w-2xl text-lg text-white/70">
                  Premium motion, memory-aware coaching, women-centric health intelligence, and a workout experience that feels like a real product.
                </p>
              </div>

              <div className="reveal-up flex flex-wrap items-center gap-4">
                {hasClerk ? (
                  <>
                    <SignedOut>
                      <SignInButton mode="modal" forceRedirectUrl="/dashboard">
                        <button className="inline-flex items-center gap-3 rounded-full bg-aurora-gradient px-6 py-4 text-sm font-semibold text-white shadow-neon transition hover:scale-[1.03]">
                          Continue with Google
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </SignInButton>
                    </SignedOut>
                    <SignedIn>
                      <Link href="/dashboard">
                        <GradientButton>
                          Launch Aurora
                          <ArrowRight className="h-4 w-4" />
                        </GradientButton>
                      </Link>
                    </SignedIn>
                  </>
                ) : (
                  <Link href="/dashboard">
                    <GradientButton>
                      Launch Demo Experience
                      <ArrowRight className="h-4 w-4" />
                    </GradientButton>
                  </Link>
                )}
                <Link href="/workout">
                  <GradientButton variant="ghost">See Workout Mode</GradientButton>
                </Link>
              </div>

              <div className="reveal-up grid gap-4 sm:grid-cols-3">
                {[
                  ["Smart plans", "Workout + recovery + diet"],
                  ["Body awareness", "Form cues in real time"],
                  ["Behavior memory", "Patterns that improve over time"],
                ].map(([label, value]) => (
                  <GlassCard key={label} className="p-5">
                    <p className="section-label">{label}</p>
                    <p className="mt-3 text-base text-white/70">{value}</p>
                  </GlassCard>
                ))}
              </div>
            </div>

            <div className="reveal-up relative">
              <GlassCard className="relative overflow-hidden p-7">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(94,242,255,0.16),transparent_34%)]" />
                <div className="relative space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="section-label">Live intelligence</p>
                      <h2 className="mt-2 text-3xl font-semibold">Aurora Core</h2>
                    </div>
                    <div className="h-3 w-3 animate-pulse rounded-full bg-emerald-300 shadow-[0_0_20px_rgba(140,255,122,0.65)]" />
                  </div>

                  <div className="grid gap-4">
                    {features.map((feature, index) => (
                      <motion.div
                        key={feature.title}
                        data-scroll
                        data-scroll-speed={index + 1}
                        className="rounded-[24px] border border-white/10 bg-white/5 p-5"
                        whileHover={{ y: -4 }}
                      >
                        <h3 className="text-lg font-medium text-white">{feature.title}</h3>
                        <p className="mt-2 text-white/60">{feature.text}</p>
                      </motion.div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { icon: Activity, label: "Motion" },
                      { icon: Brain, label: "Memory" },
                      { icon: Sparkles, label: "Coach" },
                    ].map(({ icon: Icon, label }) => (
                      <div key={label} className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-4">
                        <Icon className="h-5 w-5 text-cyan-300" />
                        <span className="mt-2 text-xs uppercase tracking-[0.18em] text-white/50">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
