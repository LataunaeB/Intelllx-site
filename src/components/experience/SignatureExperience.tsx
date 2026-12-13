
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import ContactModal from "./ContactModal";

const LiquidMetalScene = dynamic(
  () => import("./LiquidMetalScene"),
  { ssr: false }
);

export default function SignatureExperience() {
  const scene = useRef<HTMLDivElement>(null);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div
      ref={scene}
      className="signature-experience"
      onPointerMove={(event) => {
        const bounds =
          event.currentTarget.getBoundingClientRect();

        scene.current?.style.setProperty(
          "--mouse-x",
          `${((event.clientX - bounds.left) / bounds.width) * 100}%`
        );

        scene.current?.style.setProperty(
          "--mouse-y",
          `${((event.clientY - bounds.top) / bounds.height) * 100}%`
        );
      }}
    >
      <div className="atmosphere" aria-hidden="true" />

      <div className="metal-stage" aria-hidden="true">
        <LiquidMetalScene />
      </div>

      <div className="cinematic-shade" aria-hidden="true" />
      <div className="interactive-light" aria-hidden="true" />

      <header className="signature-header">
        <span className="header-brand">
          INTELLLX<span>.</span>
        </span>

        <div className="header-status">
          <span className="status-dot" />
          The next evolution
        </div>
      </header>

      <section className="signature-content">
        <div className="eyebrow">
          <span />
          A new era of digital innovation
          <span />
        </div>

        <div className="logo-stage">
          <div className="logo-aura" />
          <div className="halo-outer" />
          <div className="halo-inner" />

          <div className="logo-art">
            <Image
              src="/images/logo/Intelllxherologo.png"
              alt="INTELLLX original brand emblem"
              width={600}
              height={600}
              priority
              className="original-logo"
            />
          </div>
        </div>

        <div className="brand-copy">
          <h1 className="signature-wordmark">
            INTELLLX
          </h1>

          <div className="brand-pillars">
            <span>Design</span>
            <i />
            <span>Intelligence</span>
            <i />
            <span>Innovation</span>
          </div>

          <div className="signature-divider" />

          <h2 className="launch-message">
            The extraordinary
            <br />
            <em>is taking shape.</em>
          </h2>

          <p className="brand-description">
            Where exceptional design meets intelligent technology.
            <br />
            A new experience is coming.
          </p>

          <button
            type="button"
            className="signature-contact"
            onClick={() => setContactOpen(true)}
            aria-haspopup="dialog"
            style={{
              background: "transparent",
              borderTop: 0,
              borderLeft: 0,
              borderRight: 0,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            <span>Get in Touch</span>
            <ArrowUpRight size={19} />
          </button>

          <ContactModal
            open={contactOpen}
            onClose={() => setContactOpen(false)}
          />
        </div>
      </section>

      <footer className="signature-footer">
        <div className="footer-status">
          <span className="status-dot" />
          Experience in development
        </div>

        <span className="footer-center">
          Designed with purpose. Engineered for possibility.
        </span>

        <span>
          © {new Date().getFullYear()} INTELLLX
        </span>
      </footer>

      <style jsx>{`
        .signature-experience {
          --mouse-x: 50%;
          --mouse-y: 40%;
          position: relative;
          isolation: isolate;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: #030507;
          color: #f4f4f5;
          font-family: "Manrope", Arial, sans-serif;
        }

        .atmosphere {
          position: absolute;
          inset: 0;
          z-index: -5;
          background:
            radial-gradient(
              ellipse at 50% 35%,
              rgba(18, 45, 59, 0.42),
              transparent 42%
            ),
            radial-gradient(
              ellipse at 15% 75%,
              rgba(0, 102, 130, 0.12),
              transparent 40%
            ),
            radial-gradient(
              ellipse at 85% 70%,
              rgba(111, 38, 144, 0.12),
              transparent 40%
            ),
            #030507;
        }

        .metal-stage {
          position: absolute;
          inset: 0;
          z-index: -4;
          opacity: 0.85;
          animation: environmentReveal 3s ease both;
        }

        .cinematic-shade {
          position: absolute;
          inset: 0;
          z-index: -3;
          pointer-events: none;
          background:
            radial-gradient(
              ellipse at 50% 55%,
              rgba(3, 5, 7, 0.85) 0%,
              rgba(3, 5, 7, 0.5) 24%,
              transparent 60%
            ),
            linear-gradient(
              180deg,
              rgba(0, 0, 0, 0.5),
              transparent 30%,
              transparent 75%,
              rgba(0, 0, 0, 0.85)
            );
        }

        .interactive-light {
          position: absolute;
          inset: 0;
          z-index: -2;
          pointer-events: none;
          background: radial-gradient(
            400px circle at var(--mouse-x) var(--mouse-y),
            rgba(112, 218, 235, 0.055),
            transparent 75%
          );
        }

        .signature-header {
          position: relative;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 28px clamp(24px, 5vw, 90px);
          animation: fadeIn 2s ease both;
        }

        .header-brand {
          font-size: 16px;
          font-weight: 600;
          letter-spacing: 0.25em;
          color: #f5f6f8;
        }

        .header-brand span {
          color: #d478e3;
        }

        .header-status,
        .footer-status {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #d2dbe3;
        }

        .status-dot {
          width: 6px;
          height: 6px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #78dce8;
          box-shadow: 0 0 12px #78dce8;
          animation: statusPulse 4s ease-in-out infinite;
        }

        .signature-content {
          position: relative;
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 18px 24px 45px;
        }

        .eyebrow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #d2e0e9;
          animation: copyReveal 1.5s 0.3s ease both;
        }

        .eyebrow span {
          width: 24px;
          height: 1px;
          background: #5b9eaa;
          opacity: 0.5;
        }

        .logo-stage {
          position: relative;
          display: grid;
          place-items: center;
          width: clamp(260px, 34vw, 390px);
          aspect-ratio: 1;
          animation: logoReveal 2s 0.15s ease both;
        }

        .logo-aura {
          position: absolute;
          inset: -5%;
          border-radius: 50%;
          background: conic-gradient(
            from 40deg,
            #007c9c,
            transparent 30%,
            #9c38b9 55%,
            transparent 80%,
            #007c9c
          );
          filter: blur(65px);
          opacity: 0.2;
          animation: auraBreath 9s ease-in-out infinite;
        }

        .halo-outer {
          position: absolute;
          inset: 5%;
          border-radius: 50%;
          border: 1px solid rgba(160, 220, 235, 0.12);
          box-shadow:
            0 0 35px rgba(40, 170, 200, 0.06),
            inset 0 0 35px rgba(160, 65, 200, 0.05);
        }

        .halo-inner {
          position: absolute;
          inset: 8%;
          border-radius: 50%;
          background: conic-gradient(
            transparent 0%,
            #65d5e5 15%,
            transparent 28%,
            transparent 50%,
            #b968d8 65%,
            transparent 78%
          );
          padding: 1px;
          mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          mask-composite: exclude;
          animation: haloRotation 35s linear infinite;
          opacity: 0.7;
        }

        .logo-art {
          position: relative;
          width: 100%;
          animation: logoFloat 8s ease-in-out infinite;
        }

        .logo-art :global(.original-logo) {
          display: block;
          width: 100%;
          height: auto;
          object-fit: contain;
          filter:
            drop-shadow(
              -5px 0 16px rgba(0, 180, 210, 0.18)
            )
            drop-shadow(
              5px 0 16px rgba(175, 45, 210, 0.18)
            );
        }

        .brand-copy {
          position: relative;
          z-index: 2;
          animation: copyReveal 1.6s 0.7s ease both;
        }

        .signature-wordmark {
          margin: 0;
          padding-left: 0.24em;
          font-size: clamp(38px, 6vw, 94px);
          font-weight: 400;
          letter-spacing: 0.24em;
          line-height: 1.15;
          background: linear-gradient(
            180deg,
            #ffffff 5%,
            #e1e8ed 40%,
            #93a5b3 70%,
            #e8eef3 100%
          );
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .brand-pillars {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: clamp(12px, 2vw, 26px);
          margin-top: 15px;
          color: #e0e6ec;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.17em;
          text-transform: uppercase;
        }

        .brand-pillars i {
          width: 4px;
          height: 4px;
          flex-shrink: 0;
          background: #bd80d3;
          transform: rotate(45deg);
        }

        .signature-divider {
          width: 110px;
          height: 1px;
          margin: 24px auto;
          background: linear-gradient(
            90deg,
            transparent,
            #67b7c8,
            #b979ce,
            transparent
          );
        }

        .launch-message {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(29px, 3.5vw, 48px);
          font-weight: 400;
          line-height: 1.15;
          letter-spacing: -0.025em;
          color: #f1f0ee;
        }

        .launch-message em {
          font-weight: 400;
          color: #b5c7d1;
        }

        .brand-description {
          margin: 18px auto 0;
          max-width: 600px;
          color: #d9e0e7;
          font-size: 17px;
          font-weight: 400;
          line-height: 1.8;
          letter-spacing: 0.015em;
          text-shadow: 0 2px 12px rgba(0, 0, 0, 0.8);
        }

        .signature-contact {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 24px;
          margin-top: 25px;
          padding: 14px 4px;
          color: #f1f7fa !important;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          transition: color 0.4s ease;
        }

        .signature-contact::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(
            90deg,
            #62c9dc,
            #b66bd4
          );
          transform-origin: left;
          transition: transform 0.4s ease;
        }

        .signature-contact:hover {
          color: #81e4ed !important;
        }

        .signature-contact:hover::after {
          transform: scaleX(1.1);
        }

        .signature-contact:focus-visible {
          outline: 2px solid #81e4ed;
          outline-offset: 6px;
        }

        .signature-footer {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 22px clamp(24px, 5vw, 90px);
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          color: #c3cdd6;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          animation: fadeIn 2s 1s ease both;
        }

        .footer-status {
          font-size: 12px;
          letter-spacing: 0.08em;
        }

        @keyframes environmentReveal {
          from { opacity: 0; }
          to { opacity: 0.85; }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes logoReveal {
          from {
            opacity: 0;
            transform: scale(0.94);
            filter: blur(12px);
          }
          to {
            opacity: 1;
            transform: scale(1);
            filter: blur(0);
          }
        }

        @keyframes copyReveal {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes logoFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-6px);
          }
        }

        @keyframes haloRotation {
          to { transform: rotate(360deg); }
        }

        @keyframes auraBreath {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.28; }
        }

        @keyframes statusPulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        @media (max-width: 640px) {
          .signature-header {
            padding: 22px 20px;
          }

          .header-brand {
            font-size: 13px;
            letter-spacing: 0.18em;
          }

          .header-status {
            font-size: 11px;
            letter-spacing: 0.07em;
          }

          .signature-content {
            padding: 25px 20px 40px;
          }

          .eyebrow {
            font-size: 11px;
            letter-spacing: 0.1em;
            gap: 8px;
          }

          .eyebrow span {
            width: 12px;
            flex-shrink: 0;
          }

          .logo-stage {
            width: min(80vw, 340px);
          }

          .signature-wordmark {
            font-size: clamp(30px, 9vw, 50px);
            letter-spacing: 0.15em;
            padding-left: 0.15em;
          }

          .brand-pillars {
            font-size: 11px;
            letter-spacing: 0.08em;
            gap: 10px;
          }

          .brand-description {
            font-size: 15px;
            line-height: 1.8;
          }

          .signature-contact {
            font-size: 13px;
          }

          .metal-stage {
            opacity: 0.5;
          }

          .footer-center {
            display: none;
          }

          .signature-footer {
            flex-wrap: wrap;
            justify-content: center;
            padding: 20px;
            font-size: 11px;
          }

          .footer-status {
            font-size: 11px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation: none !important;
            transition: none !important;
          }

          .interactive-light {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
