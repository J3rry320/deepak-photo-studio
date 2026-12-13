import { getTranslations } from 'next-intl/server';
import { Reveal, RoyalRule } from '@/components/ui/Reveal';

export async function ProcessStepsGrid() {
  const t = await getTranslations();

  const steps = [
    {
      num: t('process.step1Num'),
      title: t('process.step1Title'),
      desc: t('process.step1Desc'),
    },
    {
      num: t('process.step2Num'),
      title: t('process.step2Title'),
      desc: t('process.step2Desc'),
    },
    {
      num: t('process.step3Num'),
      title: t('process.step3Title'),
      desc: t('process.step3Desc'),
    },
    {
      num: t('process.step4Num'),
      title: t('process.step4Title'),
      desc: t('process.step4Desc'),
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
      {steps.map((step, idx) => (
        <Reveal
          key={step.num}
          delay={idx * 0.06}
          className="space-y-3 border-t-2 border-[var(--color-border)] pt-5"
        >
          <span className="font-display text-3xl sm:text-4xl text-[var(--color-accent)] font-medium block">
            {step.num}
          </span>
          <h3 className="font-display text-lg sm:text-xl text-[var(--color-highlight)] leading-snug">
            {step.title}
          </h3>
          <p className="font-body text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
            {step.desc}
          </p>
        </Reveal>
      ))}
    </div>
  );
}

export async function ProcessSection() {
  const t = await getTranslations();

  return (
    <section className="px-6 sm:px-10 lg:px-12 py-14 sm:py-18 lg:py-22 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
        <Reveal className="max-w-2xl space-y-3">
          <h2 className="font-display text-2xl sm:text-4xl text-[var(--color-highlight)] leading-tight">
            {t('process.title')}
          </h2>
          <RoyalRule />
          <p className="font-body text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed pt-1">
            {t('process.lead')}
          </p>
        </Reveal>

        <ProcessStepsGrid />
      </div>
    </section>
  );
}
