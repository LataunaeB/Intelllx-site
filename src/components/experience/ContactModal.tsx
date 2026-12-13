
"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowUpRight,
  X,
  CheckCircle2,
  Loader2,
} from "lucide-react";

type ContactModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function ContactModal({
  open,
  onClose,
}: ContactModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const [error, setError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }

    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function handleClose() {
    if (status === "sending") return;

    setStatus("idle");
    setError("");
    onClose();
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: String(data.get("name") || "").trim(),
          email: String(data.get("email") || "").trim(),
          phone: String(data.get("phone") || "").trim(),
          message: String(data.get("message") || "").trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("Message delivery failed.");
      }

      form.reset();
      setStatus("success");
    } catch {
      setError(
        "We couldn't send your inquiry. Please try again or email hello@intelllx.com directly."
      );

      setStatus("error");
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="contact-dialog"
      aria-labelledby="contact-title"
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div className="contact-panel">
        <div className="ambient-glow" aria-hidden="true" />

        <button
          type="button"
          className="close-button"
          aria-label="Close contact form"
          disabled={status === "sending"}
          onClick={handleClose}
        >
          <X size={21} />
        </button>

        <div className="modal-brand">
          INTELLLX<span>.</span>
        </div>

        {status === "success" ? (
          <div className="success-content" role="status">
            <CheckCircle2 size={58} />

            <div className="modal-eyebrow">
              Inquiry received
            </div>

            <h2 id="contact-title">
              This is just the beginning.
            </h2>

            <p>
              Thank you for reaching out to INTELLLX.
              Your message has been sent successfully.
              We look forward to connecting with you.
            </p>

            <button
              type="button"
              className="submit-button"
              onClick={handleClose}
            >
              Return to experience
              <ArrowUpRight size={18} />
            </button>
          </div>
        ) : (
          <>
            <div className="modal-eyebrow">
              The beginning of something extraordinary
            </div>

            <h2 id="contact-title">
              Let&apos;s build
              <br />
              <em>what&apos;s next.</em>
            </h2>

            <p className="modal-description">
              Exceptional ideas deserve exceptional
              execution. Tell us what you have in mind.
            </p>

            <div className="modal-divider" />

            <form
              onSubmit={handleSubmit}
              aria-busy={status === "sending"}
            >
              <fieldset disabled={status === "sending"}>
                <label htmlFor="contact-name">
                  Full name *
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  autoComplete="name"
                  maxLength={100}
                  required
                />

                <label htmlFor="contact-email">
                  Email address *
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  maxLength={254}
                  required
                />

                <label htmlFor="contact-phone">
                  Phone number (optional)
                </label>

                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="Your phone number"
                  autoComplete="tel"
                  maxLength={30}
                />

                <label htmlFor="contact-message">
                  Tell us about your vision *
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="What are you looking to create?"
                  rows={4}
                  maxLength={5000}
                  required
                />

                {error && (
                  <p className="error-message" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="submit-button"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? (
                    <>
                      <Loader2
                        size={18}
                        className="spinner"
                      />
                      Sending inquiry...
                    </>
                  ) : (
                    <>
                      Send inquiry
                      <ArrowUpRight size={19} />
                    </>
                  )}
                </button>
              </fieldset>
            </form>
          </>
        )}

        <div className="modal-footer">
          Designed with purpose.
          Engineered for possibility.
        </div>
      </div>

      <style jsx>{`
        .contact-dialog {
          position: fixed;
          inset: 0;
          margin: auto;
          width: min(540px, calc(100% - 32px));
          max-height: 92vh;
          max-height: 92dvh;
          padding: 0;
          border: 1px solid rgba(145, 210, 225, 0.22);
          border-radius: 22px;
          background: #090e15;
          color: #f1f5f9;
          overflow-y: auto;
          box-shadow:
            0 30px 100px rgba(0, 0, 0, 0.7),
            0 0 50px rgba(73, 183, 210, 0.08);
          font-family: "Manrope", Arial, sans-serif;
          color-scheme: dark;
        }

        .contact-dialog[open] {
          animation: modalReveal 0.45s
            cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .contact-dialog::backdrop {
          background: rgba(0, 3, 8, 0.78);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        .contact-panel {
          position: relative;
          isolation: isolate;
          padding: 34px;
          overflow: hidden;
          text-align: left;
        }

        .ambient-glow {
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          background:
            radial-gradient(
              ellipse at 0% 0%,
              rgba(44, 170, 195, 0.12),
              transparent 45%
            ),
            radial-gradient(
              ellipse at 100% 100%,
              rgba(159, 70, 192, 0.12),
              transparent 45%
            );
        }

        .close-button {
          position: absolute;
          top: 20px;
          right: 20px;
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.04);
          color: #c5d2dc;
          cursor: pointer;
          transition: background 0.25s ease;
        }

        .close-button:hover {
          background: rgba(255, 255, 255, 0.12);
        }

        .modal-brand {
          margin-bottom: 28px;
          font-size: 15px;
          font-weight: 600;
          letter-spacing: 0.28em;
        }

        .modal-brand span {
          color: #d478e3;
        }

        .modal-eyebrow {
          margin-bottom: 12px;
          font-size: 10px;
          font-weight: 600;
          line-height: 1.7;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #8ed6e1;
        }

        h2 {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(30px, 5vw, 42px);
          font-weight: 400;
          line-height: 1.12;
          color: #f5f5f5;
        }

        h2 em {
          color: #b4cbd5;
          font-weight: 400;
        }

        .modal-description,
        .success-content p {
          margin: 16px 0 0;
          color: #aebdca;
          font-size: 14px;
          line-height: 1.8;
        }

        .modal-divider {
          height: 1px;
          margin: 24px 0;
          background: linear-gradient(
            90deg,
            rgba(98, 201, 220, 0.5),
            rgba(182, 107, 212, 0.3),
            transparent
          );
        }

        fieldset {
          min-width: 0;
          margin: 0;
          padding: 0;
          border: 0;
        }

        label {
          display: block;
          margin: 0 0 8px;
          color: #d4dfe8;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        input,
        textarea {
          display: block;
          box-sizing: border-box;
          width: 100%;
          margin: 0 0 18px;
          padding: 13px 15px;
          border: 1px solid rgba(159, 190, 210, 0.2);
          border-radius: 8px;
          background: rgba(0, 0, 0, 0.25);
          color: #edf4f8;
          font-family: inherit;
          font-size: 16px;
          transition:
            border-color 0.25s ease,
            box-shadow 0.25s ease;
        }

        input::placeholder,
        textarea::placeholder {
          color: #8493a3;
        }

        input:focus,
        textarea:focus {
          outline: none;
          border-color: #79d6e4;
          box-shadow: 0 0 18px rgba(90, 204, 225, 0.1);
        }

        textarea {
          resize: vertical;
          min-height: 100px;
        }

        .submit-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          width: 100%;
          min-height: 52px;
          margin-top: 10px;
          padding: 15px;
          border: 0;
          border-radius: 8px;
          background: linear-gradient(
            110deg,
            #a5e3ec,
            #d3b7ed
          );
          color: #08121c;
          font-family: inherit;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          cursor: pointer;
          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .submit-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 30px rgba(105, 203, 225, 0.2);
        }

        button:focus-visible {
          outline: 2px solid #81e4ed;
          outline-offset: 4px;
        }

        button:disabled {
          opacity: 0.6;
          cursor: wait;
        }

        .error-message {
          margin: 0 0 16px;
          padding: 12px;
          border: 1px solid rgba(255, 130, 130, 0.2);
          border-radius: 8px;
          background: rgba(255, 100, 100, 0.06);
          color: #ffb8b8;
          font-size: 13px;
          line-height: 1.6;
        }

        .success-content {
          padding: 30px 0;
          text-align: center;
        }

        .success-content :global(svg) {
          color: #8ed6e1;
          margin-bottom: 24px;
        }

        .success-content .submit-button {
          margin-top: 28px;
        }

        .success-content .submit-button :global(svg) {
          color: #08121c;
          margin: 0;
        }

        .modal-footer {
          margin-top: 25px;
          text-align: center;
          color: #91a1b1;
          font-size: 9px;
          line-height: 1.8;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .submit-button :global(.spinner) {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes modalReveal {
          from {
            opacity: 0;
            transform: translateY(16px) scale(0.97);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 640px) {
          .contact-panel {
            padding: 26px 22px;
          }

          .modal-brand {
            margin-bottom: 24px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation: none !important;
            transition: none !important;
          }

          .submit-button :global(.spinner) {
            animation: none !important;
          }
        }
      `}</style>
    </dialog>
  );
}
