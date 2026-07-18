"use client";

import { PhoneIncoming } from "lucide-react";
import Link from "next/link";

export function HeroCTA() {
  return (
    <>
      <style>{`
        /* ---- Mesh Blob Movement Keyframes ---- */
        @keyframes blob-move-1 {
          0%, 100% {
            transform: translate(0, 0) scale(1) rotate(0deg);
          }
          33% {
            transform: translate(15%, -15%) scale(1.1) rotate(120deg);
          }
          66% {
            transform: translate(-10%, 10%) scale(0.9) rotate(240deg);
          }
        }

        @keyframes blob-move-2 {
          0%, 100% {
            transform: translate(0, 0) scale(1.05) rotate(0deg);
          }
          33% {
            transform: translate(-15%, 10%) scale(0.95) rotate(-120deg);
          }
          66% {
            transform: translate(10%, -15%) scale(1.15) rotate(-240deg);
          }
        }

        @keyframes blob-move-3 {
          0%, 100% {
            transform: translate(0, 0) scale(1) rotate(0deg);
          }
          50% {
            transform: translate(20%, 15%) scale(1.1) rotate(180deg);
          }
        }

        /* Phone icon breathing glow */
        @keyframes icon-glow-breathe {
          0%, 100% {
            filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.4)) 
                    drop-shadow(0 0 16px rgba(4, 0, 218, 0.3));
          }
          50% {
            filter: drop-shadow(0 0 12px rgba(255, 255, 255, 0.6)) 
                    drop-shadow(0 0 24px rgba(4, 0, 218, 0.5));
          }
        }

        .aurora-cta-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          padding: 1rem 3rem 1rem 1.5rem;
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
          text-decoration: none;
          min-width: 300px;
          transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease;
          box-shadow:
            0 0 0 1.5px rgba(4, 0, 218, 0.2),
            0 10px 40px rgba(2, 4, 20, 0.6),
            0 0 20px rgba(4, 0, 218, 0.15);
        }

        /* Animated Background Container */
        .aurora-bg-container {
          position: absolute;
          inset: 0;
          border-radius: 12px;
          overflow: hidden;
          z-index: 0;
          background: linear-gradient(135deg, var(--brand) 0%, var(--accent) 100%);
        }

        /* Blurry liquid blobs that move and create a wavy gradient effect */
        .aurora-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(28px);
          opacity: 0.85;
          will-change: transform;
        }

        .aurora-blob-1 {
          top: -20%;
          left: -10%;
          width: 90%;
          height: 90%;
          background: var(--brand); /* moves over to the brand/blue side */
          animation: blob-move-1 9s infinite ease-in-out;
        }

        .aurora-blob-2 {
          bottom: -30%;
          right: -10%;
          width: 90%;
          height: 90%;
          background: var(--accent); /* moves over to the accent/red side */
          animation: blob-move-2 11s infinite ease-in-out;
        }

        .aurora-blob-3 {
          top: 10%;
          right: 20%;
          width: 60%;
          height: 60%;
          background: var(--brand);
          opacity: 0.5;
          animation: blob-move-3 7s infinite ease-in-out;
        }

        /* Phone icon */
        .aurora-phone-icon {
          position: relative;
          color: #fff;
          animation: icon-glow-breathe 4s ease-in-out infinite;
          display: block;
        }

        /* Transparent Circle Container */
        .aurora-icon-circle {
          position: relative;
          z-index: 15;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          border: 1.5px solid #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        
        .aurora-text-layer {
          position: relative;
          z-index: 15;
          display: flex;
          flex-direction: column;
        }

        /* Mobile responsive */
        @media (max-width: 640px) {
          .aurora-cta-btn {
            padding: 1.15rem 2.25rem 1.15rem 1.75rem;
            gap: 1rem;
            min-width: 340px;
          }
        }
      `}</style>

      <Link
        href="/try-us"
        className="aurora-cta-btn group"
        aria-label="Call us at +1 (424) 460 7084"
      >
        <div className="aurora-bg-container">
          <div className="aurora-blob aurora-blob-1" />
          <div className="aurora-blob aurora-blob-2" />
          <div className="aurora-blob aurora-blob-3" />
        </div>

        <div className="aurora-warm-overlay" />

        {/* Phone Icon inside transparent circle */}
        <div className="aurora-icon-circle">
          <PhoneIncoming
            className="aurora-phone-icon"
            size={26}
            strokeWidth={2}
            aria-hidden="true"
          />
        </div>

        {/* Text */}
        <div className="aurora-text-layer text-left pl-4">
          <span className="text-xl font-bold text-white leading-tight tracking-wide">
            Hear it Answer Your Call
          </span>
          <span className="text-xl sm:text-3xl font-extrabold text-white leading-none tracking-tight mt-0.5">
            +1 (424) 460 7084
          </span>
        </div>
      </Link>

      {/* Secondary Action */}
      <p className="mt-6 md:mt-8 text-base sm:text-lg text-main font-medium leading-snug">
        Like what you hear? Let's see if it fits your business.
        <br />
        Book a{" "}
        <Link
          href="/book-a-call"
          className="underline decoration-muted decoration-1 hover:decoration-brand hover:text-brand transition-colors duration-200 underline-offset-4"
        >
          30-minute intake call.
        </Link>
      </p>
    </>
  );
}
