"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Crown, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import type { Product, SiteSettings } from "@/types/database";
import { formatPrice, formatWeight, normalizeSocialUrl } from "@/lib/whatsapp";
import {
  DiamondFacet,
  DiamondSparkles,
  FiligreeDivider,
} from "./LuxuryOrnaments";

interface HeroShowcaseProps {
  settings: SiteSettings;
  featuredProducts: Product[];
}

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
    </svg>
  );
}

function TikTokIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.16Z" />
    </svg>
  );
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
  const instagramHref = normalizeSocialUrl(
    settings.theme_config.instagramUrl,
    "instagram"
  );
  const tiktokHref = normalizeSocialUrl(
    settings.theme_config.tiktokUrl,
    "tiktok"
  );

  const activeHeroImage = heroImages[bgIndex % heroImages.length];

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden border-b border-[var(--gold-muted)]/25 bg-black pb-6 pt-5"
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
          className="mt-3 font-editorial text-2xl sm:text-4xl font-bold tracking-wide royal-gold-text"
        >
          {heroTitle}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          className="mt-2 max-w-md text-xs sm:text-sm leading-relaxed text-zinc-200/90"
        >
          {heroSubtitle}
        </motion.p>

        {/* Pilares de confianza */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] text-zinc-200">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gold-muted)]/45 bg-black/70 px-3 py-1 backdrop-blur-sm">
            <Crown className="h-3.5 w-3.5 text-[var(--gold-primary)]" />
            Oro &amp; Plata Certificada
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gold-muted)]/45 bg-black/70 px-3 py-1 backdrop-blur-sm">
            <DiamondFacet className="h-3.5 w-3.5" />
            Piedras &amp; Peso Exacto
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gold-muted)]/45 bg-black/70 px-3 py-1 backdrop-blur-sm">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--gold-primary)]" />
            Asesoría WhatsApp
          </span>
        </div>

        {/* Botones de Instagram y TikTok configurables desde el admin */}
        {(instagramHref || tiktokHref) ? (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            {instagramHref ? (
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[var(--gold-primary)]/50 bg-black/75 px-4 py-1.5 text-xs font-semibold text-[var(--gold-light)] shadow-[0_0_20px_-10px_var(--gold-primary)] backdrop-blur-sm transition hover:border-[var(--gold-primary)] hover:bg-[var(--gold-primary)]/15"
              >
                <InstagramIcon className="h-4 w-4 text-[var(--gold-primary)]" />
                <span>Instagram</span>
              </a>
            ) : null}

            {tiktokHref ? (
              <a
                href={tiktokHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[var(--gold-primary)]/50 bg-black/75 px-4 py-1.5 text-xs font-semibold text-[var(--gold-light)] shadow-[0_0_20px_-10px_var(--gold-primary)] backdrop-blur-sm transition hover:border-[var(--gold-primary)] hover:bg-[var(--gold-primary)]/15"
              >
                <TikTokIcon className="h-4 w-4 text-[var(--gold-primary)]" />
                <span>TikTok</span>
              </a>
            ) : null}
          </div>
        ) : null}

        {/* Tira horizontal dinámica de Joyas Destacadas */}
        {featuredProducts.length > 0 ? (
          <div className="mt-6 w-full text-left">
            <div className="mb-2.5 flex items-center justify-between px-0.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--gold-light)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--gold-primary)]" />
                Selección Real
              </span>
              <span className="text-[11px] text-zinc-400">
                Desliza →
              </span>
            </div>

            <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
              {featuredProducts.map((item) => (
                <a
                  key={item.id}
                  href={`/joya/${item.slug}`}
                  className="diamond-card gold-shimmer-border flex w-60 shrink-0 items-center gap-3 rounded-2xl p-2.5 transition hover:border-[var(--gold-primary)]"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[var(--gold-muted)]/40 bg-black">
                    <Image
                      src={item.images[0]?.url || "/logo-la-s.png"}
                      alt={item.name}
                      fill
                      sizes="56px"
                      className={
                        item.images[0]?.url
                          ? "object-cover"
                          : "object-contain p-1"
                      }
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-editorial text-xs font-semibold text-white">
                      {item.name}
                    </p>
                    <p className="truncate text-[10px] text-zinc-400">
                      {item.material}
                      {formatWeight(item.weight_grams)
                        ? ` • ${formatWeight(item.weight_grams)}`
                        : ""}
                    </p>
                    <p className="mt-0.5 flex items-center justify-between text-[11px] font-bold text-[var(--gold-light)]">
                      <span>{formatPrice(item.price, item.show_price)}</span>
                      <MessageCircle className="h-3 w-3 text-[var(--gold-primary)]" />
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
