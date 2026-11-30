"use client";

import { useState } from "react";
import { Check, MessageCircle, Plus, Ruler } from "lucide-react";
import type { Product, SiteSettings } from "@/types/database";
import {
  buildProductWhatsAppUrl,
  trackProductInquiry,
} from "@/lib/whatsapp";
import { useInquiryBag } from "./InquiryBagContext";
import { ShareButton } from "./ShareButton";
import { SizeGuideModal } from "./SizeGuideModal";

export function ProductDetailActions({
  product,
  settings,
  siteUrl,
}: {
  product: Product;
  settings: SiteSettings;
  siteUrl: string;
}) {
  const { hasItem, toggleItem } = useInquiryBag();
  const [guideOpen, setGuideOpen] = useState(false);

  const options = product.options ?? [];
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(
    () => {
      const init: Record<string, string> = {};
      options.forEach((opt) => {
        if (opt.values[0]) init[opt.label] = opt.values[0];
      });
      return init;
    }
  );

  const inBag = hasItem(product.id);
  const whatsappUrl = buildProductWhatsAppUrl(
    product,
    settings,
    siteUrl,
    selectedOptions
  );
  const shareUrl = siteUrl ? `${siteUrl}/joya/${product.slug}` : "";

  return (
    <div className="space-y-4">
      {options.length > 0 ? (
        <div className="space-y-3 rounded-2xl border border-[var(--gold-muted)]/35 bg-black/45 p-3.5">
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
                          : "border-white/15 bg-white/5 text-zinc-200 hover:border-[var(--gold-primary)]/50"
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

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackProductInquiry(product.id)}
        className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl gold-button px-5 text-sm font-bold"
      >
        <MessageCircle className="h-5 w-5" />
        <span>Consultar por WhatsApp</span>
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
          className="flex min-h-[42px] items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2 text-xs font-semibold text-zinc-200 hover:border-[var(--gold-primary)]/50"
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
    </div>
  );
}
