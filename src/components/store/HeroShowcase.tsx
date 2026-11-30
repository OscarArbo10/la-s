"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import type { Product, SiteSettings } from "@/types/database";
import {
  DiamondFacet,
  DiamondSparkles,
  FiligreeDivider,
} from "./LuxuryOrnaments";

interface HeroShowcaseProps {
  settings: SiteSettings;
  featuredProducts: Product[];
}

export function HeroShowcase({
  settings,
  featuredProducts,
}: HeroShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const logoY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  const heroImages = useMemo(() => {
    const base = [
      "/hero/hero-jewelry-1.jpg",
      "/hero/hero-jewelry-2.jpg",
    ];
    const productUrls = featuredProducts
      .map((p) => p.images[0]?.url)
      .filter((u): u is string => Boolean(u));
    return Array.from(new Set([...base, ...productUrls]));
  }, [featuredProducts]);

  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    if (heroImages.length <= 1) return;
    const timer = window.setInterval(() => {
      setBgIndex((prev) => (prev + 1) % heroImages.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [heroImages.length]);

  const { heroEyebrow, heroTitle, heroSubtitle } = settings.theme_config;
  const activeHeroImage = heroImages[bgIndex % heroImages.length];

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden border-b border-[var(--gold-muted)]/25 bg-black pb-7 pt-5"
    >
      {/* Fondo dinámico de joyas reales con crossfade y Ken Burns */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={activeHeroImage}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 0.42, scale: 1.11 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.4, ease: "easeInOut" },
              scale: { duration: 6.5, ease: "easeOut" },
            }}
            className="absolute inset-0"
          >
            <Image
              src={activeHeroImage}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Viñeta negra y halo dorado para legibilidad total */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-[var(--bg-primary)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(229,184,59,0.16),transparent_65%)]" />
      </div>

      <DiamondSparkles />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-4 text-center">
        {/* Eyebrow con diamantes */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--gold-primary)]/45 bg-black/75 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--gold-light)] shadow-[0_0_24px_-8px_var(--gold-primary)] backdrop-blur-sm"
        >
          <DiamondFacet className="h-3 w-3" glow />
          <span>{heroEyebrow}</span>
          <DiamondFacet className="h-3 w-3" glow />
        </motion.div>

        {/* Logo Oficial PNG sin fondo ni recuadro */}
        <motion.div
          style={{ y: logoY }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative mt-4 flex items-center justify-center"
        >
          <div className="relative h-48 w-40 sm:h-56 sm:w-48">
            <Image
              src="/logo-la-s.png"
              alt={settings.store_name}
              fill
              priority
              sizes="(max-width: 640px) 160px, 192px"
              className="object-contain drop-shadow-[0_10px_28px_rgba(0,0,0,0.9)] drop-shadow-[0_0_22px_rgba(229,184,59,0.45)]"
            />
          </div>
        </motion.div>

        <FiligreeDivider className="mt-4 w-full" />

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-3 font-editorial text-2xl sm:text-4xl font-bold italic tracking-wide royal-gold-text"
        >
          {heroTitle}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          className="mt-2.5 max-w-md whitespace-pre-line text-xs sm:text-sm italic leading-relaxed text-zinc-100/95"
        >
          {heroSubtitle}
        </motion.p>
      </div>
    </section>
  );
}
