
"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";

const IntelllxMonogram3D = dynamic(
  () => import("@/components/experience/IntelllxMonogram3D"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[450px] items-center justify-center">
        <span className="text-xs uppercase tracking-[0.3em] text-white/40">
          Initializing INTELLLX
        </span>
      </div>
    ),
  }
);

export default function Home() {
  const reducedMotion = useReducedMotion();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07080b] text-[#f4f1ea]">

      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_45%,#15202b_0%,#07080b_65%)]" />

        <motion.div
          className="absolute right-[-15%] top-[5%] h-[65vw] w-[65vw] rounded-full bg-cyan-400/[0.06] blur-[130px]"
          animate={
            reducedMotion
              ? undefined
              : {
                  x: [0, -80, 20, 0],
                  y: [0, 50, -20, 0],
                }
          }
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Header */}
      <header className="relative z-20 mx-auto flex max-w-[1500px] items-center justify-between px-6 py-8 sm:px-12 lg:px-20">

        <span
          className="text-xl font-bold tracking-[-0.06em]"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          INTELLLX<span className="text-cyan-300">.</span>
        </span>

        <a
          href={`mailto:${site.email}?subject=INTELLLX%20Project%20Inquiry`}
          className="group inline-flex items-center gap-2 border-b border-white/40 pb-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:border-cyan-300 hover:text-cyan-300"
        >
          Start a Conversation
          <ArrowUpRight
            size={16}
            className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </a>
      </header>

      {/* Main experience */}
      <section className="relative z-10 mx-auto grid min-h-[calc(100svh-150px)] max-w-[1500px] items-center gap-8 px-6 pb-12 sm:px-12 lg:grid-cols-[0.85fr_1.15fr] lg:px-20">

        {/* Editorial message */}
        <div className="relative z-10">

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-cyan-300" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
              The Next Chapter
            </span>
          </motion.div>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="text-[clamp(3.6rem,6vw,7rem)] font-bold leading-[0.95] tracking-[-0.075em]"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            BEYOND
            <br />
            THE
            <br />
            <span className="text-[#91e4e9]">
              EXPECTED.
            </span>
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="mt-8 max-w-md text-sm leading-8 text-white/60 sm:text-base"
          >
            We&apos;re reimagining INTELLLX.
            A new digital experience is taking shape,
            where design, intelligence, and innovation converge.
          </motion.p>

          <motion.a
            href={`mailto:${site.email}?subject=INTELLLX%20Project%20Inquiry`}
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8 }}
            className="mt-9 inline-flex items-center gap-5 bg-[#f4f1ea] px-7 py-4 text-xs font-bold uppercase tracking-[0.12em] !text-[#07080b] transition-colors hover:bg-cyan-200"
          >
            <span className="!text-[#07080b]">
              Build With INTELLLX
            </span>
            <ArrowUpRight size={18} className="text-[#07080b]" />
          </motion.a>
        </div>

        {/* New 3D INTELLLX monogram */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1.1 }}
          className="relative min-h-[450px] w-full lg:min-h-[650px]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(34,211,238,0.08),transparent_65%)]" />

          <IntelllxMonogram3D />

          <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-[9px] uppercase tracking-[0.25em] text-white/35">
            INTELLLX — Identity in Motion
          </span>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-5 px-6 py-6 sm:px-12 lg:px-20">

          <div className="flex items-center gap-3">
            <Image
              src="/images/logo/Intelllxherologo.png"
              alt="Original INTELLLX logo"
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
            />
            <span className="text-[10px] uppercase tracking-[0.18em] text-white/40">
              A New Experience Is Coming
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
