import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { SacredZariDivider } from "@/components/ui/PageHeaderArt";
import { HeroMasonry } from "./HeroMasonry";

interface HeroSectionProps {
  startingPrice?: string;
}

export async function HeroSection({ startingPrice }: HeroSectionProps) {
  const [locale, t] = await Promise.all([getLocale(), getTranslations()]);
  const isOdia = locale === "or";

  const trustItems = [
    t("hero.trustExp"),
    t("hero.trustWeddings"),
    t("hero.trustDistricts"),
    ...(startingPrice
      ? [`${t("hero.trustStartingPrefix")} ${startingPrice}`]
      : []),
  ];

  return (
    <section className="relative min-h-[calc(100svh-4rem)] flex items-center px-6 sm:px-10 lg:px-12 py-8 sm:py-10 lg:py-10 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)] overflow-x-clip">
      <div className="max-w-7xl w-full mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          {/* Left Column: Regal Display H1, Sacred Zari Rule, CTAs & Trust Strip */}
          <div className="lg:col-span-6 min-w-0 flex flex-col justify-center items-start text-left lg:pl-2 xl:pl-4">
            <h1 className="text-[2.15rem] sm:text-5xl lg:text-[2.85rem] xl:text-[3.45rem] font-display font-normal tracking-tight leading-[1.1]">
              <span className="block text-[var(--color-highlight)]">
                {t("hero.titleLine1")}
              </span>
              <span className="block text-[var(--color-accent)] mt-1.5 sm:mt-2">
                {t("hero.titleLine2")}
              </span>
            </h1>

            {/* Integrated Sacred Mandap Zari Divider */}
            <SacredZariDivider className="mt-4 sm:mt-5 w-full" />

            {/* Meaningful Editorial Subheading */}
            <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16.5px] text-[var(--color-text-muted)] font-body leading-[1.68] max-w-[44ch]">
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

            {/* Minimal Conversion Trust & Price Strip */}
            <ul className="mt-6 pt-5 border-t border-[var(--color-border)]/70 w-full flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] sm:text-xs font-body text-[var(--color-text-muted)]">
              {trustItems.map((item, idx) => (
                <li key={item} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="w-1 h-1 rounded-full bg-[var(--color-accent)]/70"
                    />
                  )}
                  <span className={idx === trustItems.length - 1 && startingPrice ? "text-[var(--color-highlight)] font-medium" : ""}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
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
