import Link from "next/link";
import {
  Gem,
  Palette,
  Plus,
  Tags,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  TrendingUp,
} from "lucide-react";
import { getCategories, getProducts, getSiteSettings } from "@/lib/data";

export default async function AdminDashboardPage() {
  const [products, categories, settings] = await Promise.all([
    getProducts(true),
    getCategories(true),
    getSiteSettings(),
  ]);

  const activeCount = products.filter((p) => p.is_active).length;
  const soldOutCount = products.filter((p) => p.status === "sold_out").length;
  const totalInquiries = products.reduce(
    (sum, p) => sum + (p.inquiry_count ?? 0),
    0
  );

  const topProducts = [...products]
    .sort((a, b) => (b.inquiry_count ?? 0) - (a.inquiry_count ?? 0))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold-primary)]">
          Resumen del Catálogo
        </p>
        <h1 className="mt-1 font-editorial text-2xl sm:text-3xl font-bold text-white">
          Bienvenido, {settings.store_name}
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-[var(--bg-surface)] p-4">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs">Total Joyas</span>
            <Gem className="h-4 w-4 text-[var(--gold-primary)]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">{products.length}</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[var(--bg-surface)] p-4">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs">Publicadas</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">{activeCount}</p>
        </div>

        <div className="rounded-2xl border border-[var(--gold-muted)]/40 bg-[var(--bg-surface)] p-4">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs">Consultas WA</span>
            <MessageCircle className="h-4 w-4 text-[var(--gold-light)]" />
          </div>
          <p className="mt-2 text-2xl font-bold royal-gold-text">
            {totalInquiries}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[var(--bg-surface)] p-4">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs">Agotadas</span>
            <AlertCircle className="h-4 w-4 text-zinc-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">{soldOutCount}</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Link
          href="/admin/productos?new=1"
          className="flex items-center justify-between rounded-2xl border border-[var(--gold-primary)]/40 bg-gradient-to-br from-[var(--gold-primary)]/15 to-[var(--bg-surface)] p-4 transition hover:border-[var(--gold-primary)]"
        >
          <div>
            <p className="font-semibold text-[var(--gold-light)]">
              Agregar nueva joya
            </p>
            <p className="mt-0.5 text-xs text-zinc-400">
              Sube foto con recorte 4:5, video y variantes
            </p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-full gold-button">
            <Plus className="h-5 w-5" />
          </span>
        </Link>

        <Link
          href="/admin/categorias"
          className="flex items-center justify-between rounded-2xl border border-white/10 bg-[var(--bg-surface)] p-4 transition hover:border-[var(--gold-primary)]/40"
        >
          <div>
            <p className="font-semibold text-white">Categorías</p>
            <p className="mt-0.5 text-xs text-zinc-400">
              {categories.length} categorías configuradas
            </p>
          </div>
          <Tags className="h-5 w-5 text-[var(--gold-primary)]" />
        </Link>

        <Link
          href="/admin/apariencia"
          className="flex items-center justify-between rounded-2xl border border-white/10 bg-[var(--bg-surface)] p-4 transition hover:border-[var(--gold-primary)]/40"
        >
          <div>
            <p className="font-semibold text-white">Estilos y Redes</p>
            <p className="mt-0.5 text-xs text-zinc-400">
              WhatsApp, Instagram, TikTok y tonos dorados
            </p>
          </div>
          <Palette className="h-5 w-5 text-[var(--gold-primary)]" />
        </Link>
      </div>

      {/* Analítica de joyas más consultadas */}
      {topProducts.length > 0 ? (
        <section className="rounded-2xl border border-white/10 bg-[var(--bg-surface)] p-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[var(--gold-primary)]" />
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-light)]">
              Joyas más consultadas por WhatsApp
            </h2>
          </div>

          <div className="mt-3 divide-y divide-white/10">
            {topProducts.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0 text-xs"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-white">
                    {item.name}
                  </p>
                  <p className="font-mono text-[11px] text-zinc-400">
                    {item.sku} • {item.material}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--gold-primary)]/40 bg-black/60 px-2.5 py-1 font-bold text-[var(--gold-light)]">
                  <MessageCircle className="h-3 w-3 text-[var(--gold-primary)]" />
                  {item.inquiry_count ?? 0}
                </span>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
