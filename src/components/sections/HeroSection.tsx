import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { HeroMasonry } from "./HeroMasonry";

export async function HeroSection() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations()]);
  const isOdia = locale === "or";

  return (
    <section className="relative px-6 sm:px-10 lg:px-12 py-6 sm:py-8 lg:py-8 xl:py-10 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)] overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          {/* Left Column: Regal Display H1, Sacred Zari Rule & CTAs */}
          <div className="lg:col-span-6 min-w-0 flex flex-col justify-center items-start text-left lg:pl-2 xl:pl-4">
            <h1 className="text-[2.15rem] sm:text-5xl lg:text-[2.85rem] xl:text-[3.45rem] font-display font-normal tracking-tight leading-[1.1]">
              <span className="block text-[var(--color-highlight)]">
                {t("hero.titleLine1")}
              </span>
              <span className="block text-[var(--color-accent)] mt-1.5 sm:mt-2">
                {t("hero.titleLine2")}
              </span>
            </h1>

            {/* Minimalist Sacred Mandap Zari Rule */}
            <div className="mt-4 sm:mt-5 flex items-center gap-2.5" aria-hidden="true">
              <span className="block h-[1.5px] w-12 sm:w-16 bg-[var(--color-accent)]" />
              <span className="block w-1.5 h-1.5 rotate-45 bg-[var(--color-highlight)]" />
            </div>

            {/* Meaningful Editorial Subheading */}
            <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16.5px] text-[var(--color-text-muted)] font-body leading-[1.68] max-w-[42ch]">
              {t("hero.subheading")}
            </p>

            {/* Primary & Secondary Booking Action Buttons */}
            <div className="mt-6 sm:mt-7 w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              <Link
                href="#inquire"
                className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] font-body font-semibold whitespace-nowrap transition-all duration-300 border border-[var(--color-accent)] hover:border-[var(--color-accent-hover)] shadow-xs hover:shadow-sm ${
                  isOdia
                    ? "text-xs tracking-normal"
                    : "text-[11px] uppercase tracking-[0.15em]"
                }`}
              >
                <span>{t("hero.ctaExplore")}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
              <Link
                href="#investment"
                className={`inline-flex items-center justify-center px-5 py-3.5 border border-[var(--color-border)] hover:border-[var(--color-accent)] text-[var(--color-highlight)] hover:text-[var(--color-accent)] font-body whitespace-nowrap transition-all duration-300 bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-tertiary)] ${
                  isOdia
                    ? "text-xs tracking-normal"
                    : "text-[11px] uppercase tracking-[0.15em]"
                }`}
              >
                {t("hero.ctaInquire")}
              </Link>
            </div>
          </div>

          {/* Right Column: 5-Frame Mixed-Orientation Editorial Bento */}
          <div className="lg:col-span-6 min-w-0 w-full">
            <HeroMasonry />
          </div>
        </div>
      </div>
    </section>
  );
}
