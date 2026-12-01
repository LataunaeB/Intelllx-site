
"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { site } from "@/config/site";

const SignatureSculpture = dynamic(
  () => import("@/components/experience/SignatureSculpture"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[420px] items-center justify-center">
        <span className="text-xs uppercase tracking-[0.3em] text-white/30">
          Creating the experience
        </span>
      </div>
    ),
  }
);

export default function Home() {
  const reducedMotion = useReducedMotion();

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#08090b] text-[#f2f0e9]">

      {/* Atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,#14202c_0%,#08090b_60%)]" />

        <motion.div
          className="absolute right-[-20%] top-[10%] h-[65vw] w-[65vw] rounded-full bg-cyan-500/[0.06] blur-[110px]"
          animate={
            reducedMotion
              ? undefined
              : {
                  x: [0, -80, 30, 0],
                  y: [0, 60, -30, 0],
                }
          }
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-[-25%] left-[10%] h-[55vw] w-[55vw] rounded-full bg-violet-600/[0.05] blur-[120px]"
          animate={
            reducedMotion
              ? undefined
              : {
                  x: [0, 60, -30, 0],
                  y: [0, -50, 20, 0],
                }
          }
          transition={{
            duration: 32,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Header */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 py-8 sm:px-12 lg:px-20">

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4"
        >
          <span
            className="text-xl font-bold tracking-[-0.06em]"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            INTELLLX<span className="text-cyan-300">.</span>
          </span>

          <span className="hidden h-5 w-px bg-white/20 sm:block" />

          <span className="hidden text-[9px] uppercase tracking-[0.22em] text-white/40 sm:block">
            Digital Innovation Studio
          </span>
        </motion.div>

        <a
          href={`mailto:${site.email}?subject=INTELLLX%20Project%20Inquiry`}
          className="group inline-flex items-center gap-2 border-b border-white/40 pb-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#f2f0e9] transition-colors hover:border-cyan-300 hover:text-cyan-300"
        >
          Start a Conversation

          <ArrowUpRight
            size={16}
            className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </a>
      </header>

      {/* Main experience */}
      <section className="relative z-10 mx-auto grid min-h-[calc(100svh-170px)] w-full max-w-[1600px] items-center gap-8 px-6 pb-16 pt-10 sm:px-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-0 lg:px-20">

        {/* Editorial content */}
        <div className="relative z-10">

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-9 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-cyan-300" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/50">
              A New Digital Era Is Coming
            </span>
          </motion.div>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 55 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.35,
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-[720px] text-[clamp(3.8rem,7vw,8rem)] font-bold leading-[0.92] tracking-[-0.075em]"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            BEYOND
            <br />
            THE
            <br />
            <span className="text-[#92e4e9]">
              EXPECTED.
            </span>
          </motion.h1>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-9 max-w-[450px]"
          >
            <p className="text-sm leading-8 text-white/60 sm:text-base">
              A new expression of design, intelligence, and
              possibility is taking shape.
              We&apos;re reimagining the INTELLLX experience.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">

              <a
                href={`mailto:${site.email}?subject=Let's%20Build%20Something%20Exceptional`}
                className="group inline-flex items-center gap-5 bg-[#f2f0e9] px-7 py-4 text-xs font-bold uppercase tracking-[0.12em] !text-[#08090b] transition-colors hover:bg-cyan-200"
              >
                <span className="!text-[#08090b]">
                  Build With INTELLLX
                </span>

                <MoveUpRight
                  size={18}
                  className="text-[#08090b] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              <span className="text-[10px] uppercase tracking-[0.18em] text-white/35">
                Full Experience Coming Soon
              </span>
            </div>
          </motion.div>
        </div>

        {/* Custom interactive 3D sculpture */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 0.45,
            duration: 1.2,
          }}
          className="relative min-h-[420px] w-full lg:min-h-[650px]"
        >
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.09),transparent_65%)]" />

          <SignatureSculpture />

          <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
            <span className="text-[9px] uppercase tracking-[0.28em] text-white/35">
              Interactive Digital Sculpture
            </span>
          </div>
        </motion.div>
      </section>

      {/* Bottom signature strip */}
      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-5 px-6 py-7 sm:px-12 lg:flex-row lg:items-center lg:justify-between lg:px-20">

          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(103,232,249,.6)]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
              Innovation In Progress
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Image
              src="/images/logo/Intelllxherologo.png"
              alt="INTELLLX"
              width={35}
              height={35}
              className="h-9 w-9 object-contain"
            />

            <span className="text-[10px] uppercase tracking-[0.18em] text-white/40">
              Designed for What&apos;s Next
            </span>
          </div>

          <span className="text-[10px] uppercase tracking-[0.16em] text-white/35">
            © {new Date().getFullYear()} INTELLLX
          </span>
        </div>
      </footer>
    </main>
  );
}
