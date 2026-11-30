import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Gem,
  Ruler,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getProductBySlug, getRelatedProducts, getSiteSettings } from "@/lib/data";
import { getSiteUrl } from "@/lib/supabase/config";
import { formatPrice, formatWeight } from "@/lib/whatsapp";
import { ProductInteractiveGallery } from "@/components/store/ProductInteractiveGallery";
import { ProductDetailActions } from "@/components/store/ProductDetailActions";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: "Joya no encontrada" };
  }

  const weight = formatWeight(product.weight_grams);
  const description = [
    product.material,
    weight ? `Peso ${weight}` : null,
    product.dimensions,
    product.description,
  ]
    .filter(Boolean)
    .join(" • ");

  return {
    title: product.name,
    description,
    openGraph: {
      title: product.name,
      description,
      images: product.images[0]?.url ? [product.images[0].url] : [],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, settings] = await Promise.all([
    getProductBySlug(slug),
    getSiteSettings(),
  ]);

  if (!product) {
    notFound();
  }

  const related = await getRelatedProducts(product, 3);
  const siteUrl = getSiteUrl();
  const weight = formatWeight(product.weight_grams);

  return (
    <article className="mx-auto w-full max-w-2xl px-4 pb-28 pt-4">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-[var(--gold-light)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al catálogo
      </Link>

      <div className="mt-4">
        <ProductInteractiveGallery
          images={product.images}
          videoUrl={product.video_url}
          productName={product.name}
          sku={product.sku}
        />
      </div>

      <div className="mt-5 space-y-4">
        <div className="flex items-center justify-between text-xs uppercase tracking-widest">
          <span className="text-[var(--gold-primary)]">
            {product.category?.name ?? "Joyería La S"}
          </span>
          <span className="font-mono text-zinc-500">Ref: {product.sku}</span>
        </div>

        <div>
          <h1 className="font-editorial text-3xl font-bold text-white">
            {product.name}
          </h1>
          <p className="mt-2 text-2xl font-bold royal-gold-text">
            {formatPrice(product.price, product.show_price)}
          </p>
        </div>

        {product.description ? (
          <p className="text-sm leading-relaxed text-zinc-300">
            {product.description}
          </p>
        ) : null}

        <div className="rounded-2xl border border-[var(--gold-muted)]/35 bg-[var(--bg-surface)] p-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--gold-primary)]">
            Especificaciones de la pieza
          </h2>
          <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="flex items-center gap-1 text-xs text-zinc-400">
                <Gem className="h-3.5 w-3.5 text-[var(--gold-primary)]" />
                Material
              </dt>
              <dd className="mt-0.5 font-semibold text-white">
                {product.material}
                {product.purity ? ` (Ley ${product.purity})` : ""}
              </dd>
            </div>

            <div>
              <dt className="flex items-center gap-1 text-xs text-zinc-400">
                <Scale className="h-3.5 w-3.5 text-[var(--gold-primary)]" />
                Peso
              </dt>
              <dd className="mt-0.5 font-semibold text-white">
                {weight ?? "Por confirmar"}
              </dd>
            </div>

            <div>
              <dt className="flex items-center gap-1 text-xs text-zinc-400">
                <Ruler className="h-3.5 w-3.5 text-[var(--gold-primary)]" />
                Medidas / Talla
              </dt>
              <dd className="mt-0.5 font-semibold text-white">
                {product.dimensions || "A medida"}
              </dd>
            </div>

            <div>
              <dt className="flex items-center gap-1 text-xs text-zinc-400">
                <Sparkles className="h-3.5 w-3.5 text-[var(--gold-primary)]" />
                Piedra
              </dt>
              <dd className="mt-0.5 font-semibold text-white">
                {product.stone || "Sin piedra"}
              </dd>
            </div>
          </dl>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 p-3 text-xs text-zinc-300">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--gold-primary)]" />
          <span>
            Garantía de autenticidad en material y peso. Confirmamos disponibilidad en tiempo real por WhatsApp.
          </span>
        </div>

        <ProductDetailActions
          product={product}
          settings={settings}
          siteUrl={siteUrl}
        />
      </div>

      {/* También te puede gustar */}
      {related.length > 0 ? (
        <section className="mt-10 border-t border-[var(--gold-muted)]/30 pt-6">
          <h2 className="font-editorial text-xl font-bold royal-gold-text">
            También te puede gustar
          </h2>
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/joya/${item.slug}`}
                className="diamond-card overflow-hidden rounded-2xl p-2 transition hover:border-[var(--gold-primary)]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-black">
                  <Image
                    src={item.images[0]?.url || "/logo-la-s.png"}
                    alt={item.name}
                    fill
                    sizes="180px"
                    className={
                      item.images[0]?.url
                        ? "object-cover"
                        : "object-contain p-2"
                    }
                  />
                </div>
                <p className="mt-2 truncate font-editorial text-xs font-semibold text-white">
                  {item.name}
                </p>
                <p className="truncate text-[11px] font-bold text-[var(--gold-light)]">
                  {formatPrice(item.price, item.show_price)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
