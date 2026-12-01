"use client";

import { useState } from "react";
import Image from "next/image";
import { Film, X, ZoomIn } from "lucide-react";
import type { ProductImage } from "@/types/database";

export function ProductInteractiveGallery({
  images,
  videoUrl,
  productName,
  sku,
}: {
  images: ProductImage[];
  videoUrl?: string | null;
  productName: string;
  sku: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  const currentUrl = images[activeIndex]?.url ?? images[0]?.url;

  return (
    <div className="space-y-2.5">
      <div className="relative h-[62vh] min-h-[400px] max-h-[620px] w-full overflow-hidden rounded-3xl border border-[var(--gold-muted)]/40 bg-black">
        {showVideo && videoUrl ? (
          <video
            src={videoUrl}
            controls
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full bg-black object-contain"
          />
        ) : currentUrl ? (
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label="Ampliar fotografía"
            className="group relative h-full w-full text-left"
          >
            <Image
              src={currentUrl}
              alt={productName}
              fill
              priority
              sizes="(max-width: 672px) 100vw, 672px"
              className="object-contain transition duration-300 group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border border-[var(--gold-primary)]/40 bg-black/75 px-2.5 py-1 text-[11px] font-medium text-[var(--gold-light)] backdrop-blur-sm">
              <ZoomIn className="h-3.5 w-3.5 text-[var(--gold-primary)]" />
              Ampliar
            </span>
          </button>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(229,184,59,0.2),transparent_68%)] p-6">
            <div className="relative h-44 w-52 overflow-hidden rounded-3xl border border-[var(--gold-primary)]/45 bg-black shadow-[0_0_30px_-10px_var(--gold-primary)]">
              <Image
                src="/logo-la-s.png"
                alt={productName}
                fill
                sizes="208px"
                className="object-contain p-2"
              />
            </div>
            <span className="mt-3 font-mono text-xs tracking-widest text-[var(--gold-light)]/75">
              {sku}
            </span>
          </div>
        )}
      </div>

      {(images.length > 1 || videoUrl) ? (
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {images.map((img, i) => (
            <button
              key={img.url + i}
              type="button"
              onClick={() => {
                setShowVideo(false);
                setActiveIndex(i);
              }}
              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border transition ${
                !showVideo && i === activeIndex
                  ? "border-[var(--gold-primary)]"
                  : "border-white/10 opacity-65"
              }`}
            >
              <Image
                src={img.url}
                alt={img.alt || `${productName} vista ${i + 1}`}
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}

          {videoUrl ? (
            <button
              type="button"
              onClick={() => setShowVideo(true)}
              className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center gap-1 rounded-xl border bg-black/70 text-[10px] font-semibold transition ${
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

      {/* Lightbox Zoom táctil */}
      {zoomOpen && currentUrl ? (
        <div
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-3 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Cerrar zoom"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="relative h-[82vh] w-full max-w-2xl">
            <Image
              src={currentUrl}
              alt={productName}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
