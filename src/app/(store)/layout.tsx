import { getSiteSettings } from "@/lib/data";
import { getSiteUrl } from "@/lib/supabase/config";
import { normalizeSocialUrl } from "@/lib/whatsapp";
import { InquiryBagProvider } from "@/components/store/InquiryBagContext";
import { Header } from "@/components/store/Header";
import { WhatsAppFAB } from "@/components/store/WhatsAppFAB";
import { FiligreeDivider } from "@/components/store/LuxuryOrnaments";

function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
    </svg>
  );
}

function TikTokIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.16Z" />
    </svg>
  );
}

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();
  const siteUrl = getSiteUrl();
  const instagramHref = normalizeSocialUrl(
    settings.theme_config.instagramUrl,
    "instagram"
  );
  const tiktokHref = normalizeSocialUrl(
    settings.theme_config.tiktokUrl,
    "tiktok"
  );

  return (
    <InquiryBagProvider>
      <div className="flex min-h-screen flex-col">
        <Header settings={settings} />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[var(--gold-muted)]/30 bg-black/75 px-4 py-8 pb-24 text-center text-xs text-zinc-500">
          <FiligreeDivider className="mb-4" />
          <p className="font-editorial text-sm tracking-widest uppercase royal-gold-text">
            {settings.store_name}
          </p>
          <p className="mt-1">
            Alta Joyería • Catálogo digital móvil &amp; asesoría por WhatsApp
          </p>

          {(instagramHref || tiktokHref) ? (
            <div className="mt-4 flex items-center justify-center gap-3">
              {instagramHref ? (
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--gold-primary)]/50 bg-[var(--bg-surface)] text-[var(--gold-light)] shadow-[0_0_20px_-8px_var(--gold-primary)] transition hover:scale-105 hover:border-[var(--gold-primary)] hover:bg-[var(--gold-primary)]/15"
                >
                  <InstagramIcon className="h-5 w-5 text-[var(--gold-primary)]" />
                </a>
              ) : null}

              {tiktokHref ? (
                <a
                  href={tiktokHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--gold-primary)]/50 bg-[var(--bg-surface)] text-[var(--gold-light)] shadow-[0_0_20px_-8px_var(--gold-primary)] transition hover:scale-105 hover:border-[var(--gold-primary)] hover:bg-[var(--gold-primary)]/15"
                >
                  <TikTokIcon className="h-5 w-5 text-[var(--gold-primary)]" />
                </a>
              ) : null}
            </div>
          ) : null}
        </footer>
        <WhatsAppFAB settings={settings} siteUrl={siteUrl} />
      </div>
    </InquiryBagProvider>
  );
}
