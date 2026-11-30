"use client";

import { motion } from "framer-motion";

export function DiamondFacet({
  className = "h-4 w-4",
  glow = false,
}: {
  className?: string;
  glow?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`${className} ${
        glow ? "drop-shadow-[0_0_8px_rgba(255,240,179,0.7)]" : ""
      }`}
    >
      <polygon
        points="8,5 24,5 30,13 16,28 2,13"
        fill="url(#diamondFill)"
        stroke="url(#diamondStroke)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <polyline
        points="2,13 30,13"
        stroke="rgba(255,255,255,0.65)"
        strokeWidth="1"
      />
      <polyline
        points="8,5 12,13 16,28 20,13 24,5"
        stroke="rgba(255,240,179,0.55)"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <polyline
        points="12,13 16,5 20,13"
        stroke="rgba(255,255,255,0.75)"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="diamondFill" x1="2" y1="5" x2="30" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="45%" stopColor="#FFF0B3" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#E5B83B" stopOpacity="0.32" />
        </linearGradient>
        <linearGradient id="diamondStroke" x1="2" y1="5" x2="30" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#FFF0B3" />
          <stop offset="100%" stopColor="#E5B83B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function HeroJewelryBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-start justify-center overflow-hidden pt-4 sm:pt-6"
    >
      {/* Resplandor dorado radial suave */}
      <motion.div
        animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-6 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-[radial-gradient(circle,rgba(229,184,59,0.22)_0%,rgba(229,184,59,0.06)_45%,transparent_72%)] blur-2xl"
      />

      {/* Rayos de luz giratorios muy sutiles */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className="absolute -top-6 h-80 w-80 sm:h-[420px] sm:w-[420px] opacity-25"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, rgba(255,240,179,0.22) 15deg, transparent 35deg, transparent 90deg, rgba(229,184,59,0.2) 108deg, transparent 130deg, transparent 180deg, rgba(255,240,179,0.22) 195deg, transparent 215deg, transparent 270deg, rgba(229,184,59,0.2) 288deg, transparent 310deg)",
          maskImage: "radial-gradient(circle, black 20%, transparent 68%)",
          WebkitMaskImage: "radial-gradient(circle, black 20%, transparent 68%)",
        }}
      />

      {/* Gran Joya (Diamante Solitario Facetado) animada en el fondo */}
      <motion.svg
        viewBox="0 0 260 240"
        fill="none"
        animate={{
          y: [0, -10, 0],
          scale: [1, 1.035, 1],
          rotate: [-1.5, 1.5, -1.5],
        }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-64 w-72 sm:h-80 sm:w-88 opacity-25 drop-shadow-[0_0_24px_rgba(229,184,59,0.35)]"
      >
        {/* Anillo orbital exterior */}
        <circle
          cx="130"
          cy="118"
          r="102"
          stroke="url(#heroRingGrad)"
          strokeWidth="0.75"
          strokeDasharray="3 6"
          opacity="0.55"
        />
        <circle
          cx="130"
          cy="118"
          r="84"
          stroke="url(#heroRingGrad)"
          strokeWidth="0.6"
          opacity="0.35"
        />

        {/* Silueta de Diamante Talla Brillante */}
        <polygon
          points="72,56 188,56 226,102 130,206 34,102"
          fill="url(#heroDiamondFill)"
          stroke="url(#heroDiamondStroke)"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />

        {/* Corona y facetas internas */}
        <line x1="34" y1="102" x2="226" y2="102" stroke="rgba(255,240,179,0.75)" strokeWidth="1" />
        <polyline
          points="72,56 98,102 130,206 162,102 188,56"
          stroke="rgba(255,240,179,0.65)"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <polyline
          points="98,102 130,56 162,102"
          stroke="rgba(255,255,255,0.8)"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <polyline
          points="72,56 58,102 130,206 202,102 188,56"
          stroke="rgba(229,184,59,0.5)"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />

        {/* Destellos cristalinos en vértices */}
        <motion.g
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "188px 56px" }}
        >
          <path d="M188 44V68M176 56H200" stroke="#FFF8D6" strokeWidth="1.5" strokeLinecap="round" />
        </motion.g>
        <motion.g
          animate={{ opacity: [0.2, 0.95, 0.2], scale: [0.85, 1.15, 0.85] }}
          transition={{ duration: 3.6, delay: 1.1, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "34px 102px" }}
        >
          <path d="M34 92V112M24 102H44" stroke="#FFF0B3" strokeWidth="1.3" strokeLinecap="round" />
        </motion.g>

        <defs>
          <linearGradient id="heroDiamondFill" x1="34" y1="56" x2="226" y2="206" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF8D6" stopOpacity="0.28" />
            <stop offset="45%" stopColor="#E5B83B" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#8C6214" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="heroDiamondStroke" x1="34" y1="56" x2="226" y2="206" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#FFF0B3" />
            <stop offset="100%" stopColor="#E5B83B" />
          </linearGradient>
          <linearGradient id="heroRingGrad" x1="28" y1="16" x2="232" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF0B3" />
            <stop offset="100%" stopColor="#8C6214" />
          </linearGradient>
        </defs>
      </motion.svg>
    </div>
  );
}

export function FiligreeDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <div className="h-[1px] flex-1 max-w-[110px] bg-gradient-to-r from-transparent via-[var(--gold-muted)] to-[var(--gold-primary)]" />
      <svg viewBox="0 0 28 16" className="h-3.5 w-6 text-[var(--gold-primary)]" fill="none">
        <path
          d="M2 8C6 8 8 2 12 4C14 5 14 8 14 8C14 8 14 5 16 4C20 2 22 8 26 8C22 8 20 14 16 12C14 11 14 8 14 8C14 8 14 11 12 12C8 14 6 8 2 8Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <DiamondFacet className="h-4 w-4 shrink-0" glow />
      <svg viewBox="0 0 28 16" className="h-3.5 w-6 text-[var(--gold-primary)]" fill="none">
        <path
          d="M2 8C6 8 8 2 12 4C14 5 14 8 14 8C14 8 14 5 16 4C20 2 22 8 26 8C22 8 20 14 16 12C14 11 14 8 14 8C14 8 14 11 12 12C8 14 6 8 2 8Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <div className="h-[1px] flex-1 max-w-[110px] bg-gradient-to-l from-transparent via-[var(--gold-muted)] to-[var(--gold-primary)]" />
    </div>
  );
}

const SPARKLE_POINTS = [
  { top: "10%", left: "12%", delay: 0, size: "h-3 w-3" },
  { top: "18%", left: "84%", delay: 0.7, size: "h-3.5 w-3.5" },
  { top: "48%", left: "8%", delay: 1.4, size: "h-2.5 w-2.5" },
  { top: "55%", left: "90%", delay: 0.4, size: "h-3 w-3" },
  { top: "82%", left: "18%", delay: 1.1, size: "h-3.5 w-3.5" },
  { top: "78%", left: "80%", delay: 1.8, size: "h-2.5 w-2.5" },
];

export function DiamondSparkles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {SPARKLE_POINTS.map((pt, idx) => (
        <motion.div
          key={idx}
          style={{ top: pt.top, left: pt.left }}
          animate={{
            opacity: [0.2, 0.95, 0.2],
            scale: [0.8, 1.15, 0.8],
            y: [0, -5, 0],
          }}
          transition={{
            duration: 3.4,
            delay: pt.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute"
        >
          <DiamondFacet className={pt.size} glow />
        </motion.div>
      ))}
    </div>
  );
}
