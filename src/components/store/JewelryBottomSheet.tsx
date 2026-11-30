"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  MessageCircle,
  Scale,
  Gem,
  Ruler,
  Sparkles,
  Plus,
  Check,
  ExternalLink,
  Film,
} from "lucide-react";
import type { Product, SiteSettings } from "@/types/database";
import {
  buildProductWhatsAppUrl,
  formatPrice,
  formatWeight,
  trackProductInquiry,
} from "@/lib/whatsapp";
import { useInquiryBag } from "./InquiryBagContext";
import { DiamondFacet, FiligreeDivider } from "./LuxuryOrnaments";
import { ShareButton } from "./ShareButton";
import { SizeGuideModal } from "./SizeGuideModal";

interface JewelryBottomSheetProps {
  product: Product | null;
  settings: SiteSettings;
  siteUrl: string;
  onClose: () => void;
}

export function JewelryBottomSheet({
  product,
  settings,
  siteUrl,
  onClose,
}: JewelryBottomSheetProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const { hasItem, toggleItem } = useInquiryBag();

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(
    () => {
      const init: Record<string, string> = {};
      (product?.options ?? []).forEach((opt) => {
        if (opt.values[0]) init[opt.label] = opt.values[0];
      });
      return init;
    }
  );

  if (!product) return null;

  const images = product.images ?? [];
  const options = product.options ?? [];
  const currentUrl = images[activeImage]?.url ?? images[0]?.url;
  const inBag = hasItem(product.id);
  const weight = formatWeight(product.weight_grams);
  const whatsappUrl = buildProductWhatsAppUrl(
    product,
    settings,
    siteUrl,
    selectedOptions
  );
  const shareUrl = siteUrl ? `${siteUrl}/joya/${product.slug}` : "";

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-sm"
        />

        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 28, stiffness: 280 }}
          className="diamond-card relative z-10 flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-[var(--gold-muted)]/30 px-4 py-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[var(--gold-primary)]">
              <DiamondFacet className="h-3.5 w-3.5" glow />
              {product.sku}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar detalle"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-zinc-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="overflow-y-auto px-4 pb-6 pt-4 space-y-4">
            <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-2xl border border-[var(--gold-muted)]/40 bg-black">
              {showVideo && product.video_url ? (
                <video
                  src={product.video_url}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : currentUrl ? (
                <Image
                  src={currentUrl}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 512px"
                  className="object-contain p-1"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(229,184,59,0.2),transparent_70%)]">
                  <div className="relative h-28 w-36 overflow-hidden rounded-2xl border border-[var(--gold-primary)]/40 bg-black">
                    <Image
                      src="/logo-la-s.png"
                      alt={product.name}
                      fill
                      sizes="144px"
                      className="object-contain p-1.5"
                    />
                  </div>
                  <span className="mt-2 text-xs text-zinc-500">
                    Fotografía próximamente
                  </span>
                </div>
              )}
            </div>

            {(images.length > 1 || product.video_url) ? (
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {images.map((img, index) => (
                  <button
                    key={img.url + index}
                    type="button"
                    onClick={() => {
                      setShowVideo(false);
                      setActiveImage(index);
                    }}
                    className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border transition ${
                      !showVideo && index === activeImage
                        ? "border-[var(--gold-primary)]"
                        : "border-white/10 opacity-60"
                    }`}
                  >
                    <Image
                      src={img.url}
                      alt={img.alt || product.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </button>
                ))}
                {product.video_url ? (
                  <button
                    type="button"
                    onClick={() => setShowVideo(true)}
                    className={`flex h-14 w-14 shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl border bg-black/70 text-[10px] font-semibold ${
                      showVideo
                        ? "border-[var(--gold-primary)] text-[var(--gold-light)]"
                        : "border-white/15 text-zinc-300"
                    }`}
                  >
                    <Film className="h-4 w-4 text-[var(--gold-primary)]" />
                    Video
                  </button>
                ) : null}
              </div>
            ) : null}

            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--gold-primary)]">
                {product.category?.name ?? "Colección Joyería La S"}
              </p>
              <h2 className="mt-1 font-editorial text-2xl font-bold text-[var(--text-primary)]">
                {product.name}
              </h2>
              <p className="mt-1.5 text-xl font-bold royal-gold-text">
                {formatPrice(product.price, product.show_price)}
              </p>
            </div>

            <FiligreeDivider />

            {product.description ? (
              <p className="text-sm leading-relaxed text-zinc-300">
                {product.description}
              </p>
            ) : null}

            {/* Selector de variantes */}
            {options.length > 0 ? (
              <div className="space-y-2.5 rounded-2xl border border-[var(--gold-muted)]/35 bg-black/45 p-3">
                {options.map((opt) => (
                  <div key={opt.label}>
                    <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[var(--gold-primary)]">
                      {opt.label}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {opt.values.map((val) => {
                        const active = selectedOptions[opt.label] === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() =>
                              setSelectedOptions((prev) => ({
                                ...prev,
                                [opt.label]: val,
                              }))
                            }
                            className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                              active
                                ? "border-[var(--gold-primary)] bg-[var(--gold-primary)] text-black"
                                : "border-white/15 bg-white/5 text-zinc-200"
                            }`}
                          >
                            {val}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            <div className="grid grid-cols-2 gap-2.5 rounded-2xl border border-[var(--gold-muted)]/35 bg-black/50 p-3.5 text-xs">
              <div className="space-y-0.5">
                <span className="flex items-center gap-1 text-zinc-400">
                  <Gem className="h-3.5 w-3.5 text-[var(--gold-primary)]" />
                  Material
                </span>
                <p className="font-semibold text-white">
                  {product.material}
                  {product.purity ? ` (${product.purity})` : ""}
                </p>
              </div>

              <div className="space-y-0.5">
                <span className="flex items-center gap-1 text-zinc-400">
                  <Scale className="h-3.5 w-3.5 text-[var(--gold-primary)]" />
                  Peso aprox.
                </span>
                <p className="font-semibold text-white">
                  {weight ?? "Por confirmar"}
                </p>
              </div>

              <div className="space-y-0.5">
                <span className="flex items-center gap-1 text-zinc-400">
                  <Ruler className="h-3.5 w-3.5 text-[var(--gold-primary)]" />
                  Medidas / Talla
                </span>
                <p className="font-semibold text-white">
                  {product.dimensions || "A medida"}
                </p>
              </div>

              <div className="space-y-0.5">
                <span className="flex items-center gap-1 text-zinc-400">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--gold-primary)]" />
                  Piedra / Detalle
                </span>
                <p className="font-semibold text-white">
                  {product.stone || "Sin piedra"}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackProductInquiry(product.id)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl gold-button px-4 py-3 text-sm font-bold"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Consultar esta joya por WhatsApp</span>
              </a>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => toggleItem(product)}
                  className={`flex min-h-[42px] items-center justify-center gap-1 rounded-xl border px-2 text-xs font-semibold transition ${
                    inBag
                      ? "border-[var(--gold-primary)] bg-[var(--gold-primary)]/15 text-[var(--gold-light)]"
                      : "border-white/15 bg-white/5 text-zinc-200"
                  }`}
                >
                  {inBag ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> En bolsa
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" /> Bolsa
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setGuideOpen(true)}
                  className="flex min-h-[42px] items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2 text-xs font-semibold text-zinc-200 hover:border-[var(--gold-primary)]/40"
                >
                  <Ruler className="h-3.5 w-3.5 text-[var(--gold-primary)]" />
                  Tallas
                </button>

                <ShareButton
                  title={product.name}
                  text={`${product.name} — ${settings.store_name}`}
                  url={shareUrl}
                  className="px-2"
                />
              </div>

              <Link
                href={`/joya/${product.slug}`}
                className="inline-flex items-center justify-center gap-1.5 py-1 text-xs text-zinc-400 hover:text-[var(--gold-light)]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Ver ficha completa
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      <SizeGuideModal
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        initialTab={
          product.category?.slug === "anillos"
            ? "anillos"
            : product.category?.slug === "cadenas"
              ? "cadenas"
              : "pulseras"
        }
      />
    </AnimatePresence>
  );
}
