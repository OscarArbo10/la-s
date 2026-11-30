"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Ruler, X } from "lucide-react";

type GuideTab = "pulseras" | "anillos" | "cadenas";

export function SizeGuideModal({
  open,
  onClose,
  initialTab = "pulseras",
}: {
  open: boolean;
  onClose: () => void;
  initialTab?: GuideTab;
}) {
  const [tab, setTab] = useState<GuideTab>(initialTab);

  return (
    <AnimatePresence>
      {open ? (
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
            className="diamond-card relative z-10 w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--gold-muted)]/30 pb-3">
              <div className="flex items-center gap-2">
                <Ruler className="h-4 w-4 text-[var(--gold-primary)]" />
                <h3 className="font-editorial text-lg font-bold royal-gold-text">
                  Guía de Tallas y Medidas
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar guía"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-zinc-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl border border-white/10 bg-black/50 p-1 text-xs">
              {(
                [
                  { id: "pulseras", label: "Pulseras" },
                  { id: "anillos", label: "Anillos" },
                  { id: "cadenas", label: "Cadenas" },
                ] as { id: GuideTab; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`rounded-lg py-1.5 font-semibold transition ${
                    tab === item.id
                      ? "bg-[var(--gold-primary)] text-black"
                      : "text-zinc-300"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-4 space-y-3 text-xs leading-relaxed text-zinc-300">
              {tab === "pulseras" ? (
                <>
                  <p>
                    Rodea tu muñeca con una cinta métrica (o un hilo y mídelo en una regla) justo debajo del hueso.
                  </p>
                  <div className="grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-black/40 p-3">
                    <div>
                      <span className="text-zinc-400">Muñeca fina:</span>
                      <p className="font-semibold text-white">15 – 16.5 cm</p>
                    </div>
                    <div>
                      <span className="text-zinc-400">Estándar dama:</span>
                      <p className="font-semibold text-white">17 – 18.5 cm</p>
                    </div>
                    <div>
                      <span className="text-zinc-400">Caballero:</span>
                      <p className="font-semibold text-white">19 – 21 cm</p>
                    </div>
                    <div>
                      <span className="text-zinc-400">Tejido macramé:</span>
                      <p className="font-semibold text-[var(--gold-light)]">
                        Ajustable 15–21 cm
                      </p>
                    </div>
                  </div>
                </>
              ) : null}

              {tab === "anillos" ? (
                <>
                  <p>
                    Mide la circunferencia de tu dedo con una tira de papel sin apretar y compárala con la tabla:
                  </p>
                  <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-black/40 p-3 text-center">
                    <div>
                      <span className="text-zinc-400">Talla 6</span>
                      <p className="font-semibold text-white">51.9 mm</p>
                    </div>
                    <div>
                      <span className="text-zinc-400">Talla 7</span>
                      <p className="font-semibold text-white">54.4 mm</p>
                    </div>
                    <div>
                      <span className="text-zinc-400">Talla 8</span>
                      <p className="font-semibold text-white">57.0 mm</p>
                    </div>
                    <div>
                      <span className="text-zinc-400">Talla 9</span>
                      <p className="font-semibold text-white">59.5 mm</p>
                    </div>
                    <div>
                      <span className="text-zinc-400">Talla 10</span>
                      <p className="font-semibold text-white">62.1 mm</p>
                    </div>
                    <div>
                      <span className="text-zinc-400">Talla 11</span>
                      <p className="font-semibold text-white">64.6 mm</p>
                    </div>
                  </div>
                </>
              ) : null}

              {tab === "cadenas" ? (
                <>
                  <p>
                    Referencia visual de caída según el largo de la cadena:
                  </p>
                  <ul className="space-y-1.5 rounded-xl border border-white/10 bg-black/40 p-3">
                    <li>
                      <strong className="text-white">40 – 45 cm:</strong> Cerca de la clavícula (ideal con dije pequeño).
                    </li>
                    <li>
                      <strong className="text-white">50 cm:</strong> Estándar clásico sobre el pecho.
                    </li>
                    <li>
                      <strong className="text-white">55 – 60 cm:</strong> Caída media-larga para uso diario.
                    </li>
                  </ul>
                </>
              ) : null}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
