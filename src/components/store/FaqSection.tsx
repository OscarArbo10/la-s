"use client";

import { useState } from "react";
import { ChevronDown, ShieldCheck } from "lucide-react";
import { DiamondFacet } from "./LuxuryOrnaments";

const FAQ_ITEMS = [
  {
    q: "¿El oro de 18k es auténtico y certificado?",
    a: "Sí. Todas nuestras piezas en oro de 18k italiano (Ley 750) cuentan con garantía de autenticidad en material y peso exacto.",
  },
  {
    q: "¿Cómo realizan los envíos nacionales e internacionales?",
    a: "Hacemos envíos asegurados a todo el país y despachos internacionales. El tiempo de entrega y el costo exacto se confirman al momento de tu consulta por WhatsApp.",
  },
  {
    q: "¿Puedo personalizar el color del hilo o la talla?",
    a: "Sí, en pulseras tejidas puedes elegir el color de hilo y ajustar la medida entre 15 cm y 21 cm. En anillos y cadenas te asesoramos con tu talla ideal.",
  },
  {
    q: "¿Cómo cuidar mis joyas para conservar su brillo?",
    a: "Evita el contacto directo con perfumes, cremas o cloro de piscina y guárdalas por separado en su estuche o bolsa individual.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mx-auto w-full max-w-3xl px-3.5 pb-28 sm:px-4">
      <div className="diamond-card rounded-3xl p-4 sm:p-6">
        <div className="flex items-center gap-2">
          <DiamondFacet className="h-4 w-4" glow />
          <h2 className="font-editorial text-lg sm:text-xl font-bold royal-gold-text">
            Garantía &amp; Preguntas Frecuentes
          </h2>
        </div>

        <div className="mt-4 divide-y divide-white/10">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-2.5 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-3 py-1 text-left text-xs sm:text-sm font-semibold text-white"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--gold-primary)] transition ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen ? (
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {item.a}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-[var(--gold-muted)]/35 bg-black/50 p-3 text-[11px] text-zinc-300">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--gold-primary)]" />
          <span>
            Respaldo directo de Joyería La S en cada pieza enviada.
          </span>
        </div>
      </div>
    </section>
  );
}
