'use client';

import { useState, useSyncExternalStore } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { navigationConfig } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { WhatsAppIcon } from '@/components/SocialIcons';
import { Reveal, RoyalRule } from '@/components/ui/Reveal';
import { LocalizedPackage } from '@/types/service';
import { publicApiClient } from '@/lib/api/public-client';
import {
  BookingErrorAlert,
  BookingSubmittingOverlay,
  BookingSuccessReceipt,
  BookingSummaryDetails,
} from './BookingFeedback';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';

interface InquirySectionProps {
  id?: string;
  initialService?: string;
  initialTier?: string;
  packages?: LocalizedPackage[];
}

let selectedPackageFromEvent = '';
let selectedTierFromEvent = '';

function subscribeExternalService(callback: () => void) {
  const handlePackageSelect = (event: Event) => {
    const customEvent = event as CustomEvent<{ slug?: string; tier?: string }>;
    if (customEvent.detail?.slug) {
      selectedPackageFromEvent = customEvent.detail.slug;
      selectedTierFromEvent = customEvent.detail.tier || '';
      callback();
    }
  };
  window.addEventListener('dpf:select-package', handlePackageSelect);
  window.addEventListener('popstate', callback);
  return () => {
    window.removeEventListener('dpf:select-package', handlePackageSelect);
    window.removeEventListener('popstate', callback);
  };
}

function getExternalCitySnapshot() {
  return new URLSearchParams(window.location.search).get('city') || '';
}

function getExternalServiceSnapshot() {
  if (selectedPackageFromEvent) return selectedPackageFromEvent;
  return new URLSearchParams(window.location.search).get('service') || '';
}

function getExternalTierSnapshot() {
  if (selectedTierFromEvent) return selectedTierFromEvent;
  return new URLSearchParams(window.location.search).get('tier') || '';
}

function getExternalServerSnapshot() {
  return '';
}

const CITY_PRESETS = [
  'Cuttack',
  'Bhubaneswar',
  'Puri',
  'Sambalpur',
  'Rourkela',
  'Berhampur',
] as const;

const SEASON_PRESETS_EN = [
  'Nov – Dec 2026',
  'Jan – Mar 2027',
  'Apr – Jun 2027',
  'Late 2027',
] as const;

const SEASON_PRESETS_OR = [
  'ନଭେମ୍ବର – ଡିସେମ୍ବର ୨୦୨୬',
  'ଜାନୁଆରୀ – ମାର୍ଚ୍ଚ ୨୦୨୭',
  'ଏପ୍ରିଲ – ଜୁନ୍ ୨୦୨୭',
  '୨୦୨୭ ଶେଷ ଭାଗ',
] as const;

const CEREMONY_OPTIONS = [
  { id: 'haldi', en: 'Haldi', or: 'ହଳଦୀ' },
  { id: 'mehendi_sangeet', en: 'Mehendi / Sangeet', or: 'ମେହେନ୍ଦି / ସଙ୍ଗୀତ' },
  { id: 'mandap', en: 'Mangala Krutya & Mandap', or: 'ମଙ୍ଗଳକୃତ୍ୟ ଓ ବେଦୀ' },
  { id: 'reception', en: 'Reception', or: 'ରିସେପ୍ସନ୍' },
  { id: 'prewedding', en: 'Pre-Wedding Shoot', or: 'ପ୍ରି-ୱେଡିଂ ସୁଟ୍' },
] as const;

const SIDE_OPTIONS = [
  { id: 'both', en: 'Both Families Together', or: 'ଉଭୟ ପକ୍ଷ ଏକାଠି' },
  { id: 'bride', en: "Bride's Family", or: 'କନ୍ୟା ପକ୍ଷ' },
  { id: 'groom', en: "Groom's Family", or: 'ବର ପକ୍ଷ' },
] as const;

const GUEST_SCALES = [
  { id: 120, en: 'Intimate (<150)', or: 'ଛୋଟ (<୧୫୦)' },
  { id: 300, en: 'Classic (150–400)', or: 'ମଧ୍ୟମ (୧୫୦–୪୦୦)' },
  { id: 550, en: 'Grand (400+)', or: 'ବଡ଼ (୪୦୦+)' },
] as const;

const ADDON_OPTIONS = [
  { id: 'drone', en: '4K Aerial Drone', or: '4K ଡ୍ରୋନ୍ ସୁଟ୍' },
  { id: 'analog35mm', en: '35mm Analog Film', or: '୩୫mm ଫିଲ୍ମ ରୋଲ୍' },
  { id: 'parentAlbums', en: 'Extra Parent Albums', or: 'ଅତିରିକ୍ତ ଆଲବମ୍' },
] as const;

export function InquirySection({
  id = 'inquire',
  initialService,
  initialTier,
  packages = [],
}: InquirySectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isOr = locale === 'or';

  const [mode, setMode] = useState<'guided' | 'quick'>('guided');
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [highestStep, setHighestStep] = useState<1 | 2 | 3 | 4>(1);

  const [submittedSummary, setSubmittedSummary] = useState<BookingSummaryDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [copiedType, setCopiedType] = useState<'phone' | 'email' | null>(null);

  const [manualService, setManualService] = useState<string | null>(null);
  const [manualTier, setManualTier] = useState<string | null>(null);
  const [manualCity, setManualCity] = useState<string | null>(null);

  const externalService = useSyncExternalStore(
    subscribeExternalService,
    getExternalServiceSnapshot,
    getExternalServerSnapshot
  );

  const externalTier = useSyncExternalStore(
    subscribeExternalService,
    getExternalTierSnapshot,
    getExternalServerSnapshot
  );

  const externalCity = useSyncExternalStore(
    subscribeExternalService,
    getExternalCitySnapshot,
    getExternalServerSnapshot
  );

  const defaultService = initialService || (packages[0]?.slug ?? 'both');
  const activeService = manualService ?? (externalService || defaultService);
  const activeTier = manualTier ?? (externalTier || initialTier || '');
  const activeLocation = manualCity ?? externalCity;

  const [formData, setFormData] = useState({
    names: '',
    email: '',
    phone: '',
    weddingDate: '',
    weddingEndDate: '',
    isFlexibleDate: false,
    flexibleDateLabel: '',
    coverageDays: '2 Days',
    venue: '',
    celebrationSide: 'Both Families Together',
    estimatedGuests: 300,
    ceremonies: ['Mangala Krutya & Mandap'] as string[],
    addOns: [] as string[],
    notes: '',
  });

  const todayIso = new Date().toISOString().split('T')[0];

  const selectedPkg = packages.find((p) => p.slug === activeService);
  const customServiceLabels: Record<string, string> = {
    both: t('inquiry.serviceOptionBoth'),
    photo: t('inquiry.serviceOptionPhoto'),
    cinema: t('inquiry.serviceOptionCinema'),
    prewed: t('inquiry.serviceOptionPreWed'),
  };
  const selectedLabel = selectedPkg
    ? selectedPkg.title
    : customServiceLabels[activeService] || activeService;

  const dateDisplay = formData.isFlexibleDate
    ? formData.flexibleDateLabel || (isOr ? 'ତାରିଖ ସ୍ଥିର ହୋଇନାହିଁ' : 'Flexible / Dates TBD')
    : formData.weddingDate
      ? formData.weddingEndDate
        ? `${formData.weddingDate} → ${formData.weddingEndDate}`
        : `${formData.weddingDate} (${formData.coverageDays})`
      : isOr
        ? 'ତାରିଖ ବାଛନ୍ତୁ'
        : 'Date TBD';

  const phoneRaw = navigationConfig.contact.whatsapp.replace(/\D/g, '');
  const waPreFill = encodeURIComponent(
    `Hello Deepak Photo Films, we are inquiring about "${selectedLabel}${
      activeTier ? ` (${activeTier})` : ''
    }" for our wedding (${dateDisplay}) at ${
      activeLocation || '[City/Venue]'
    }. Ceremonies: ${
      formData.ceremonies.join(', ') || 'Wedding'
    }. Names: ${formData.names || '[Names]'}.`
  );
  const whatsappDirectUrl = `https://wa.me/${phoneRaw}?text=${waPreFill}`;
  const phoneCallUrl = `tel:${siteConfig.contact.phoneRaw}`;

  const handleCopy = async (type: 'phone' | 'email', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2000);
    } catch {
      // Fallback: ignore if clipboard API unavailable
    }
  };

  const toggleArrayItem = (field: 'ceremonies' | 'addOns', label: string) => {
    setFormData((prev) => {
      const exists = prev[field].includes(label);
      return {
        ...prev,
        [field]: exists
          ? prev[field].filter((item) => item !== label)
          : [...prev[field], label],
      };
    });
  };

  const goToStep = (target: 1 | 2 | 3 | 4) => {
    setErrorMsg(null);
    setFieldErrors({});
    setStep(target);
    if (target > highestStep) setHighestStep(target);
  };

  const handleNextStep = () => {
    setErrorMsg(null);
    setFieldErrors({});

    if (step === 1) {
      if (!formData.isFlexibleDate && !formData.weddingDate) {
        setFieldErrors({
          weddingDate: isOr
            ? 'ଦୟାକରି ବାହାଘର ତାରିଖ ବାଛନ୍ତୁ କିମ୍ବା "ତାରିଖ ସ୍ଥିର ହୋଇନାହିଁ" ବିକଳ୍ପ ଚୟନ କରନ୍ତୁ।'
            : 'Please pick a wedding date or select "Dates are flexible / TBD".',
        });
        return;
      }
      if (formData.isFlexibleDate && !formData.flexibleDateLabel) {
        setFieldErrors({
          weddingDate: isOr
            ? 'ଦୟାକରି ଗୋଟିଏ ସମ୍ଭାବ୍ୟ ମାସ ବା ସିଜିନ୍ ବାଛନ୍ତୁ।'
            : 'Please choose a preferred season or month window.',
        });
        return;
      }
      goToStep(2);
      return;
    }

    if (step === 2) {
      if (!activeLocation.trim()) {
        setFieldErrors({
          location: isOr
            ? 'ଦୟାକରି ବାହାଘର ସହର କିମ୍ବା ଜିଲ୍ଲାର ନାମ ଲେଖନ୍ତୁ।'
            : 'Please select or enter your wedding city or district.',
        });
        return;
      }
      goToStep(3);
      return;
    }

    if (step === 3) {
      goToStep(4);
    }
  };

  const submitInquiry = async () => {
    const errors: Record<string, string> = {};
    if (!formData.names.trim()) {
      errors.names = isOr ? 'ଦୟାକରି ନାମ ଲେଖନ୍ତୁ।' : 'Please enter couple or contact name.';
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 7) {
      errors.phone = isOr
        ? 'ଦୟାକରି ସଠିକ୍ ଫୋନ୍ / ହ୍ୱାଟ୍ସଆପ୍ ନମ୍ବର ଦିଅନ୍ତୁ।'
        : 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = isOr
        ? 'ଦୟାକରି ସଠିକ୍ ଇମେଲ୍ ଠିକଣା ଦିଅନ୍ତୁ।'
        : 'Please enter a valid email address.';
    }
    if (mode === 'quick' && !activeLocation.trim()) {
      errors.location = isOr ? 'ସହର ନାମ ଆବଶ୍ୟକ।' : 'Please enter your wedding city.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setErrorMsg(Object.values(errors)[0]);
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setFieldErrors({});

    const res = await publicApiClient.inquiries.submit({
      names: formData.names.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      weddingDate: formData.isFlexibleDate ? undefined : formData.weddingDate || undefined,
      weddingEndDate:
        !formData.isFlexibleDate && formData.weddingEndDate
          ? formData.weddingEndDate
          : undefined,
      flexibleDateLabel: formData.isFlexibleDate ? formData.flexibleDateLabel : undefined,
      location: activeLocation.trim() || 'Odisha',
      venue: formData.venue.trim() || undefined,
      services: activeService,
      selectedTier: activeTier || undefined,
      ceremonies: formData.ceremonies,
      celebrationSide: formData.celebrationSide,
      estimatedGuests: formData.estimatedGuests,
      addOns: formData.addOns,
      notes: formData.notes.trim() || undefined,
    });

    setLoading(false);

    if (res.success) {
      setSubmittedSummary({
        names: formData.names.trim(),
        dateDisplay,
        location: formData.venue
          ? `${activeLocation.trim()} (${formData.venue.trim()})`
          : activeLocation.trim() || 'Odisha',
        packageLabel: selectedLabel,
        tierName: activeTier || undefined,
        ceremonies: formData.ceremonies,
        referenceId: res.referenceId,
      });
    } else {
      if (res.fieldErrors) {
        setFieldErrors(res.fieldErrors);
      }
      setErrorMsg(
        res.error ||
          (isOr
            ? 'ମେସେଜ୍ ପଠାଇବାରେ ଅସୁବିଧା ହୋଇଛି। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ କିମ୍ବା ହ୍ୱାଟ୍ସଆପ୍‌ରେ କଥା ହୁଅନ୍ତୁ।'
            : 'Failed to submit inquiry. Please try again or chat via WhatsApp.')
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitInquiry();
  };

  const handleReset = () => {
    setSubmittedSummary(null);
    setErrorMsg(null);
    setFieldErrors({});
    setStep(1);
    setHighestStep(1);
  };

  const stepsMeta = [
    { num: 1 as const, label: t('inquiry.step1Short') },
    { num: 2 as const, label: t('inquiry.step2Short') },
    { num: 3 as const, label: t('inquiry.step3Short') },
    { num: 4 as const, label: t('inquiry.step4Short') },
  ];

  const seasonPresets = isOr ? SEASON_PRESETS_OR : SEASON_PRESETS_EN;

  return (
    <section
      id={id}
      className="px-6 sm:px-10 lg:px-12 py-14 sm:py-18 lg:py-22 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Intuitive Studio Concierge & Direct Channels */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[var(--color-accent)]/40 bg-[var(--color-bg-primary)] text-[11px] font-body uppercase tracking-[0.16em] text-[var(--color-accent)] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('inquiry.badgeAvailability')}</span>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-2xl sm:text-4xl text-[var(--color-highlight)] leading-tight">
                {t('inquiry.title')}
              </h2>
              <RoyalRule />
              <p className="font-body text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed pt-1">
                {t('inquiry.lead')}
              </p>
            </div>

            {/* Studio Reassurance & Response Expectations */}
            <div className="p-5 sm:p-6 border border-[var(--color-border)] bg-[var(--color-bg-primary)] space-y-4 text-xs font-body">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[var(--color-highlight)]">
                    {isOr ? '୨୪ ଘଣ୍ଟା ଭିତରେ ଉତ୍ତର' : '24-Hour Calendar Reply'}
                  </p>
                  <p className="text-[var(--color-text-muted)] mt-0.5 leading-relaxed">
                    {siteConfig.contact.officeHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-[var(--color-border)]/70">
                <ShieldCheck className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[var(--color-highlight)]">
                    {isOr ? 'ବିନା କୌଣସି ବାଧ୍ୟତାରେ ସ୍ପଷ୍ଟ କୋଟେସନ୍' : 'Clear Custom Quote • Zero Pressure'}
                  </p>
                  <p className="text-[var(--color-text-muted)] mt-0.5 leading-relaxed">
                    {isOr
                      ? 'କେବଳ ଆପଣଙ୍କ ତାରିଖ ଓ କାର୍ଯ୍ୟକ୍ରମ ହିସାବରେ ସଠିକ୍ ମୂଲ୍ୟ।'
                      : 'Receive transparent pricing tailored to your ceremonies before making any commitment.'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-[var(--color-border)]/70">
                <MapPin className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[var(--color-highlight)]">
                    {isOr ? 'କଟକ ଓ ଭୁବନେଶ୍ୱର ଷ୍ଟୁଡିଓ' : 'Cuttack HQ & Bhubaneswar Desk'}
                  </p>
                  <p className="text-[var(--color-text-muted)] mt-0.5 leading-relaxed">
                    {siteConfig.locations.headquarters.streetAddress},{' '}
                    {siteConfig.locations.headquarters.addressLocality} •{' '}
                    {siteConfig.locations.bhubaneswarPoint.streetAddress},{' '}
                    {siteConfig.locations.bhubaneswarPoint.addressLocality}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Instant Contact Buttons & Copy Helpers */}
            <div className="space-y-3">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 border border-[var(--color-accent)] bg-[var(--color-bg-primary)] hover:bg-[var(--color-accent)] text-[var(--color-highlight)] hover:text-[var(--color-bg-primary)] text-xs font-body uppercase tracking-[0.18em] transition-all shadow-2xs"
              >
                <WhatsAppIcon className="w-4 h-4 text-[var(--color-accent)] group-hover:text-[var(--color-bg-primary)] transition-colors" />
                <span>{t('inquiry.whatsappAction')}</span>
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={phoneCallUrl}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-[var(--color-border)] hover:border-[var(--color-accent)] bg-[var(--color-bg-primary)] text-[var(--color-highlight)] text-xs font-body tracking-[0.12em] transition-all"
                >
                  <Phone className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
                  <span className="truncate">{siteConfig.contact.phone}</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('email', siteConfig.contact.email)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-[var(--color-border)] hover:border-[var(--color-accent)] bg-[var(--color-bg-primary)] text-[var(--color-text-muted)] hover:text-[var(--color-highlight)] text-xs font-body tracking-[0.08em] transition-all cursor-pointer"
                >
                  {copiedType === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
                      <span className="text-[var(--color-accent)] font-semibold">
                        {isOr ? 'କପି ହେଲା!' : 'Email Copied!'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
                      <span className="truncate">{siteConfig.contact.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right Column: 4-Step Guided Wedding Date Questionnaire (with Quick Mode Bypass) */}
          <Reveal
            delay={0.08}
            className="lg:col-span-7 relative p-5 sm:p-8 lg:p-9 border border-[var(--color-border)] bg-[var(--color-bg-primary)] shadow-sm overflow-hidden"
          >
            {loading && (
              <BookingSubmittingOverlay
                label={t('inquiry.submitting')}
                sublabel={
                  isOr
                    ? 'ଆମେ ଆପଣଙ୍କ ତାରିଖ ଓ ବିବରଣୀ ସୁରକ୍ଷିତ ଭାବେ ପଠାଉଛୁ...'
                    : 'Checking our studio calendar & saving your celebration details...'
                }
              />
            )}

            {submittedSummary ? (
              <BookingSuccessReceipt
                title={t('inquiry.successTitle')}
                description={t('inquiry.successDesc')}
                summary={submittedSummary}
                whatsappUrl={whatsappDirectUrl}
                whatsappLabel={t('inquiry.sendSummaryWhatsapp')}
                resetLabel={t('inquiry.checkAnotherDate')}
                exploreStoriesLabel={t('common.exploreArchive')}
                onReset={handleReset}
                isOr={isOr}
              />
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6 font-body">
                {/* Card Header: Selected Package Pill + Guided/Quick Toggle */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--color-border)]">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-faint)] font-semibold block">
                      {mode === 'guided'
                        ? t('inquiry.guidedEyebrow')
                        : t('inquiry.quickEyebrow')}
                    </span>
                    <div className="inline-flex flex-wrap items-center gap-1.5 text-xs text-[var(--color-highlight)] font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                      <span>{selectedLabel}</span>
                      {activeTier && (
                        <span className="px-2 py-0.5 bg-[var(--color-bg-secondary)] border border-[var(--color-accent)]/40 text-[10px] uppercase tracking-wider text-[var(--color-accent)] font-semibold">
                          {activeTier}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg(null);
                      setFieldErrors({});
                      setMode(mode === 'guided' ? 'quick' : 'guided');
                    }}
                    className="self-start sm:self-auto text-[11px] uppercase tracking-[0.14em] text-[var(--color-accent)] hover:text-[var(--color-highlight)] underline underline-offset-4 cursor-pointer transition-colors"
                  >
                    {mode === 'guided'
                      ? t('inquiry.switchToQuick')
                      : t('inquiry.switchToGuided')}
                  </button>
                </div>

                {/* Guided Mode Stepper Bar */}
                {mode === 'guided' && (
                  <div className="space-y-2.5">
                    <div className="grid grid-cols-4 gap-2">
                      {stepsMeta.map((s) => {
                        const isActive = step === s.num;
                        const isCompleted = step > s.num;
                        const canJump = s.num <= highestStep;
                        return (
                          <button
                            key={s.num}
                            type="button"
                            disabled={!canJump}
                            onClick={() => canJump && goToStep(s.num)}
                            className={`text-left p-2 border transition-colors ${
                              isActive
                                ? 'border-[var(--color-accent)] bg-[var(--color-bg-secondary)]'
                                : isCompleted
                                  ? 'border-[var(--color-accent)]/45 bg-[var(--color-bg-secondary)]/45 cursor-pointer hover:border-[var(--color-accent)]'
                                  : 'border-[var(--color-border)] bg-[var(--color-bg-primary)] opacity-65 cursor-default'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span
                                className={`text-[10px] font-mono font-semibold ${
                                  isActive || isCompleted
                                    ? 'text-[var(--color-accent)]'
                                    : 'text-[var(--color-text-faint)]'
                                }`}
                              >
                                0{s.num}
                              </span>
                              {isCompleted && (
                                <CheckCircle2 className="w-3 h-3 text-[var(--color-accent)] shrink-0" />
                              )}
                            </div>
                            <span className="block text-[10px] sm:text-[11px] text-[var(--color-highlight)] font-medium truncate mt-0.5">
                              {s.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* ==================== GUIDED MODE STEPS ==================== */}
                {mode === 'guided' && step === 1 && (
                  <div className="space-y-5">
                    <div className="space-y-1">
                      <h3 className="font-display text-xl sm:text-2xl text-[var(--color-highlight)]">
                        {t('inquiry.step1Title')}
                      </h3>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {t('inquiry.step1Desc')}
                      </p>
                    </div>

                    {/* Exact Date vs Flexible Season Toggle */}
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({ ...prev, isFlexibleDate: false }))
                        }
                        className={`px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                          !formData.isFlexibleDate
                            ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-bg-primary)] font-semibold'
                            : 'border-[var(--color-border)] bg-[var(--color-bg-secondary)]/50 text-[var(--color-text-muted)]'
                        }`}
                      >
                        {isOr ? 'ନିର୍ଦ୍ଦିଷ୍ଟ ତାରିଖ ଅଛି' : 'I Have Specific Date(s)'}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({ ...prev, isFlexibleDate: true }))
                        }
                        className={`px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                          formData.isFlexibleDate
                            ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-bg-primary)] font-semibold'
                            : 'border-[var(--color-border)] bg-[var(--color-bg-secondary)]/50 text-[var(--color-text-muted)]'
                        }`}
                      >
                        {isOr ? 'ତାରିଖ ସ୍ଥିର ହୋଇନାହିଁ / ସମ୍ଭାବ୍ୟ ମାସ' : 'Dates Flexible / Exploring Seasons'}
                      </button>
                    </div>

                    {!formData.isFlexibleDate ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                              {t('inquiry.dateLabel')} *
                            </label>
                            <input
                              type="date"
                              min={todayIso}
                              value={formData.weddingDate}
                              onChange={(e) =>
                                setFormData({ ...formData, weddingDate: e.target.value })
                              }
                              className="w-full px-3.5 py-3 bg-[var(--color-bg-secondary)]/50 border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] text-sm outline-hidden transition-colors"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                              {isOr ? 'କେତେ ଦିନର କାର୍ଯ୍ୟକ୍ରମ?' : 'Celebration Span'}
                            </label>
                            <div className="grid grid-cols-3 gap-2">
                              {['1 Day', '2 Days', '3+ Days'].map((span) => (
                                <button
                                  key={span}
                                  type="button"
                                  onClick={() =>
                                    setFormData({ ...formData, coverageDays: span })
                                  }
                                  className={`py-3 text-xs border transition-colors cursor-pointer ${
                                    formData.coverageDays === span
                                      ? 'border-[var(--color-accent)] bg-[var(--color-bg-secondary)] text-[var(--color-highlight)] font-semibold'
                                      : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)]/60'
                                  }`}
                                >
                                  {span}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        {formData.coverageDays !== '1 Day' && (
                          <div className="space-y-1.5">
                            <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                              {isOr ? 'ଶେଷ ତାରିଖ (ଇଚ୍ଛାଧୀନ)' : 'Final Event / Reception Date (Optional)'}
                            </label>
                            <input
                              type="date"
                              min={formData.weddingDate || todayIso}
                              value={formData.weddingEndDate}
                              onChange={(e) =>
                                setFormData({ ...formData, weddingEndDate: e.target.value })
                              }
                              className="w-full sm:w-1/2 px-3.5 py-3 bg-[var(--color-bg-secondary)]/50 border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] text-sm outline-hidden transition-colors"
                            />
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                          {isOr ? 'ସମ୍ଭାବ୍ୟ ମାସ ବାଛନ୍ତୁ *' : 'Preferred Wedding Window *'}
                        </label>
                        <div className="grid grid-cols-2 gap-2.5">
                          {seasonPresets.map((season) => (
                            <button
                              key={season}
                              type="button"
                              onClick={() =>
                                setFormData({ ...formData, flexibleDateLabel: season })
                              }
                              className={`px-3.5 py-3 text-xs text-left border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                                formData.flexibleDateLabel === season
                                  ? 'border-[var(--color-accent)] bg-[var(--color-bg-secondary)] text-[var(--color-highlight)] font-semibold'
                                  : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)]/60'
                              }`}
                            >
                              <span>{season}</span>
                              {formData.flexibleDateLabel === season && (
                                <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Ceremony Multi-Select Chips */}
                    <div className="space-y-2 pt-1">
                      <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {isOr ? 'କେଉଁ କେଉଁ କାର୍ଯ୍ୟକ୍ରମ କଭର୍ କରିବାକୁ ଚାହୁଁଛନ୍ତି?' : 'Ceremonies to Document'}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {CEREMONY_OPTIONS.map((cer) => {
                          const label = isOr ? cer.or : cer.en;
                          const isSelected = formData.ceremonies.includes(label);
                          return (
                            <button
                              key={cer.id}
                              type="button"
                              onClick={() => toggleArrayItem('ceremonies', label)}
                              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs border transition-colors cursor-pointer ${
                                isSelected
                                  ? 'border-[var(--color-accent)] bg-[var(--color-bg-secondary)] text-[var(--color-highlight)] font-semibold'
                                  : 'border-[var(--color-border)] bg-[var(--color-bg-primary)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)]/60'
                              }`}
                            >
                              {isSelected && (
                                <Check className="w-3 h-3 text-[var(--color-accent)]" />
                              )}
                              <span>{label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {fieldErrors.weddingDate && (
                      <p className="text-xs text-[var(--color-highlight)] font-medium">
                        {fieldErrors.weddingDate}
                      </p>
                    )}

                    <div className="pt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
                      >
                        <span>{t('inquiry.nextStep')}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {mode === 'guided' && step === 2 && (
                  <div className="space-y-5">
                    <div className="space-y-1">
                      <h3 className="font-display text-xl sm:text-2xl text-[var(--color-highlight)]">
                        {t('inquiry.step2Title')}
                      </h3>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {t('inquiry.step2Desc')}
                      </p>
                    </div>

                    {/* Quick City Presets */}
                    <div className="space-y-2">
                      <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {t('inquiry.locationLabel')} *
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {CITY_PRESETS.map((city) => {
                          const isSelected =
                            activeLocation.toLowerCase() === city.toLowerCase();
                          return (
                            <button
                              key={city}
                              type="button"
                              onClick={() => setManualCity(city)}
                              className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                                isSelected
                                  ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-bg-primary)] font-semibold'
                                  : 'border-[var(--color-border)] bg-[var(--color-bg-secondary)]/50 text-[var(--color-text-muted)] hover:border-[var(--color-accent)]'
                              }`}
                            >
                              {city}
                            </button>
                          );
                        })}
                      </div>

                      <input
                        type="text"
                        value={activeLocation}
                        onChange={(e) => setManualCity(e.target.value)}
                        placeholder={t('inquiry.locationPlaceholder')}
                        className="w-full px-3.5 py-3 bg-[var(--color-bg-secondary)]/50 border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-faint)] text-sm outline-hidden transition-colors"
                      />
                    </div>

                    {/* Optional Venue */}
                    <div className="space-y-1.5">
                      <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {isOr ? 'ମଣ୍ଡପ / ହୋଟେଲ୍ ନାମ (ଇଚ୍ଛାଧୀନ)' : 'Venue or Mandap Name (Optional)'}
                      </label>
                      <input
                        type="text"
                        value={formData.venue}
                        onChange={(e) =>
                          setFormData({ ...formData, venue: e.target.value })
                        }
                        placeholder={
                          isOr
                            ? 'ଯଥା: ମାୟାଫେୟାର୍, ସ୍ୟାଣ୍ଡିସ୍ ଟାୱାର୍, କିମ୍ବା ଘର ମଣ୍ଡପ...'
                            : 'e.g. Mayfair Lagoon, Pramod Convention, Home Mandap...'
                        }
                        className="w-full px-3.5 py-3 bg-[var(--color-bg-secondary)]/50 border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-faint)] text-sm outline-hidden transition-colors"
                      />
                    </div>

                    {/* Side & Guest Scale */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                          {isOr ? 'କେଉଁ ପକ୍ଷରୁ ବୁକିଂ?' : 'Booking For Which Side?'}
                        </label>
                        <div className="space-y-1.5">
                          {SIDE_OPTIONS.map((side) => {
                            const label = isOr ? side.or : side.en;
                            return (
                              <button
                                key={side.id}
                                type="button"
                                onClick={() =>
                                  setFormData({ ...formData, celebrationSide: label })
                                }
                                className={`w-full px-3 py-2 text-xs text-left border transition-colors cursor-pointer flex items-center justify-between ${
                                  formData.celebrationSide === label
                                    ? 'border-[var(--color-accent)] bg-[var(--color-bg-secondary)] text-[var(--color-highlight)] font-semibold'
                                    : 'border-[var(--color-border)] text-[var(--color-text-muted)]'
                                }`}
                              >
                                <span>{label}</span>
                                {formData.celebrationSide === label && (
                                  <Check className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                          {isOr ? 'ଅତିଥି ସଂଖ୍ୟା (ଆନୁମାନିକ)' : 'Estimated Guest Scale'}
                        </label>
                        <div className="space-y-1.5">
                          {GUEST_SCALES.map((scale) => (
                            <button
                              key={scale.id}
                              type="button"
                              onClick={() =>
                                setFormData({ ...formData, estimatedGuests: scale.id })
                              }
                              className={`w-full px-3 py-2 text-xs text-left border transition-colors cursor-pointer flex items-center justify-between ${
                                formData.estimatedGuests === scale.id
                                  ? 'border-[var(--color-accent)] bg-[var(--color-bg-secondary)] text-[var(--color-highlight)] font-semibold'
                                  : 'border-[var(--color-border)] text-[var(--color-text-muted)]'
                              }`}
                            >
                              <span>{isOr ? scale.or : scale.en}</span>
                              {formData.estimatedGuests === scale.id && (
                                <Check className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {fieldErrors.location && (
                      <p className="text-xs text-[var(--color-highlight)] font-medium">
                        {fieldErrors.location}
                      </p>
                    )}

                    <div className="pt-2 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => goToStep(1)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[var(--color-border)] hover:border-[var(--color-accent)] text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)] hover:text-[var(--color-highlight)] cursor-pointer transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>{t('inquiry.prevStep')}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
                      >
                        <span>{t('inquiry.nextStep')}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {mode === 'guided' && step === 3 && (
                  <div className="space-y-5">
                    <div className="space-y-1">
                      <h3 className="font-display text-xl sm:text-2xl text-[var(--color-highlight)]">
                        {t('inquiry.step3Title')}
                      </h3>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {t('inquiry.step3Desc')}
                      </p>
                    </div>

                    {/* Visual Selectable Packages */}
                    {packages.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {packages.map((pkg) => {
                          const isSelected = activeService === pkg.slug;
                          return (
                            <button
                              key={pkg.slug}
                              type="button"
                              onClick={() => {
                                setManualService(pkg.slug);
                                if (pkg.slug !== activeService) {
                                  setManualTier('');
                                }
                              }}
                              className={`p-3.5 text-left border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                                isSelected
                                  ? 'border-[var(--color-accent)] ring-1 ring-[var(--color-accent)]/40 bg-[var(--color-bg-secondary)]'
                                  : 'border-[var(--color-border)] bg-[var(--color-bg-primary)] hover:border-[var(--color-accent)]/70'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <span className="font-display text-base text-[var(--color-highlight)] leading-snug">
                                  {pkg.title}
                                </span>
                                {isSelected && (
                                  <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)] shrink-0" />
                                )}
                              </div>

                              <div className="flex items-baseline justify-between gap-2 text-xs">
                                <span className="text-[var(--color-accent)] font-semibold">
                                  {pkg.formattedStartingPrice}
                                </span>
                                {pkg.duration && (
                                  <span className="text-[11px] text-[var(--color-text-faint)] truncate inline-flex items-center gap-1">
                                    <Users className="w-3 h-3" />
                                    <span>{pkg.duration}</span>
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Custom Coverage Options */}
                    <div className="space-y-2">
                      <span className="block text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {isOr ? 'କିମ୍ବା କଷ୍ଟମ୍ ବିକଳ୍ପ ବାଛନ୍ତୁ' : 'Or Choose Custom Coverage'}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {Object.entries(customServiceLabels).map(([key, label]) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => {
                              setManualService(key);
                              setManualTier('');
                            }}
                            className={`px-3 py-2.5 text-xs text-left border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                              activeService === key
                                ? 'border-[var(--color-accent)] bg-[var(--color-bg-secondary)] text-[var(--color-highlight)] font-semibold'
                                : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)]/60'
                            }`}
                          >
                            <span className="truncate">{label}</span>
                            {activeService === key && (
                              <Check className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Optional Add-Ons */}
                    <div className="space-y-2 pt-1">
                      <span className="block text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {isOr ? 'ଅତିରିକ୍ତ ସୁବିଧା (ଇଚ୍ଛାଧୀନ)' : 'Optional Add-Ons'}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {ADDON_OPTIONS.map((addon) => {
                          const label = isOr ? addon.or : addon.en;
                          const isSelected = formData.addOns.includes(label);
                          return (
                            <button
                              key={addon.id}
                              type="button"
                              onClick={() => toggleArrayItem('addOns', label)}
                              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs border transition-colors cursor-pointer ${
                                isSelected
                                  ? 'border-[var(--color-accent)] bg-[var(--color-bg-secondary)] text-[var(--color-highlight)] font-semibold'
                                  : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)]/60'
                              }`}
                            >
                              {isSelected && (
                                <Check className="w-3 h-3 text-[var(--color-accent)]" />
                              )}
                              <span>{label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => goToStep(2)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[var(--color-border)] hover:border-[var(--color-accent)] text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)] hover:text-[var(--color-highlight)] cursor-pointer transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>{t('inquiry.prevStep')}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
                      >
                        <span>{t('inquiry.nextStep')}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {mode === 'guided' && step === 4 && (
                  <div className="space-y-5">
                    <div className="space-y-1">
                      <h3 className="font-display text-xl sm:text-2xl text-[var(--color-highlight)]">
                        {t('inquiry.step4Title')}
                      </h3>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {t('inquiry.step4Desc')}
                      </p>
                    </div>

                    {/* At-a-Glance Review Strip */}
                    <div className="p-3.5 border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/65 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="block text-[9px] uppercase tracking-[0.16em] text-[var(--color-text-faint)]">
                            {isOr ? 'ତାରିଖ' : 'Date'}
                          </span>
                          <span className="font-medium text-[var(--color-highlight)] inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-[var(--color-accent)]" />
                            {dateDisplay}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => goToStep(1)}
                          className="text-[10px] uppercase tracking-wider text-[var(--color-accent)] underline cursor-pointer"
                        >
                          {isOr ? 'ବଦଳାନ୍ତୁ' : 'Edit'}
                        </button>
                      </div>

                      <div className="flex items-start justify-between gap-2 sm:border-l sm:border-[var(--color-border)] sm:pl-3">
                        <div>
                          <span className="block text-[9px] uppercase tracking-[0.16em] text-[var(--color-text-faint)]">
                            {isOr ? 'ସହର' : 'City'}
                          </span>
                          <span className="font-medium text-[var(--color-highlight)]">
                            {activeLocation}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => goToStep(2)}
                          className="text-[10px] uppercase tracking-wider text-[var(--color-accent)] underline cursor-pointer"
                        >
                          {isOr ? 'ବଦଳାନ୍ତୁ' : 'Edit'}
                        </button>
                      </div>

                      <div className="flex items-start justify-between gap-2 sm:border-l sm:border-[var(--color-border)] sm:pl-3">
                        <div className="min-w-0">
                          <span className="block text-[9px] uppercase tracking-[0.16em] text-[var(--color-text-faint)]">
                            {isOr ? 'ପ୍ୟାକେଜ୍' : 'Collection'}
                          </span>
                          <span className="font-medium text-[var(--color-highlight)] block truncate">
                            {selectedLabel}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => goToStep(3)}
                          className="text-[10px] uppercase tracking-wider text-[var(--color-accent)] underline cursor-pointer shrink-0"
                        >
                          {isOr ? 'ବଦଳାନ୍ତୁ' : 'Edit'}
                        </button>
                      </div>
                    </div>

                    {/* Names */}
                    <div className="space-y-1.5">
                      <label className="block text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {t('inquiry.nameLabel')} *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.names}
                        onChange={(e) =>
                          setFormData({ ...formData, names: e.target.value })
                        }
                        placeholder={t('inquiry.namePlaceholder')}
                        className="w-full px-4 py-3 bg-[var(--color-bg-secondary)]/50 border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-faint)] text-sm outline-hidden transition-colors"
                      />
                    </div>

                    {/* Phone & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                          {t('inquiry.phoneLabel')} *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder={t('inquiry.phonePlaceholder')}
                          className="w-full px-4 py-3 bg-[var(--color-bg-secondary)]/50 border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-faint)] text-sm outline-hidden transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                          {t('inquiry.emailLabel')} *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder={t('inquiry.emailPlaceholder')}
                          className="w-full px-4 py-3 bg-[var(--color-bg-secondary)]/50 border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-faint)] text-sm outline-hidden transition-colors"
                        />
                      </div>
                    </div>

                    {/* Notes */}
                    <div className="space-y-1.5">
                      <label className="block text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {t('inquiry.notesLabel')}
                      </label>
                      <textarea
                        rows={2}
                        value={formData.notes}
                        onChange={(e) =>
                          setFormData({ ...formData, notes: e.target.value })
                        }
                        placeholder={t('inquiry.notesPlaceholder')}
                        className="w-full px-4 py-3 bg-[var(--color-bg-secondary)]/50 border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-faint)] text-sm outline-hidden transition-colors resize-none"
                      />
                    </div>

                    {errorMsg && (
                      <BookingErrorAlert
                        message={errorMsg}
                        onRetry={submitInquiry}
                        whatsappUrl={whatsappDirectUrl}
                        retryLabel={isOr ? 'ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ' : 'Retry Request'}
                        whatsappLabel={t('inquiry.whatsappAction')}
                      />
                    )}

                    <div className="pt-1 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => goToStep(3)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[var(--color-border)] hover:border-[var(--color-accent)] text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)] hover:text-[var(--color-highlight)] cursor-pointer transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>{t('inquiry.prevStep')}</span>
                      </button>

                      <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 py-4 px-6 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 shadow-xs"
                      >
                        <span>
                          {loading ? t('inquiry.submitting') : t('inquiry.submitBtn')}
                        </span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* ==================== QUICK 1-PAGE FALLBACK MODE ==================== */}
                {mode === 'quick' && (
                  <div className="space-y-5">
                    <div className="space-y-1.5">
                      <label className="block text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {t('inquiry.nameLabel')} *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.names}
                        onChange={(e) =>
                          setFormData({ ...formData, names: e.target.value })
                        }
                        placeholder={t('inquiry.namePlaceholder')}
                        className="w-full px-4 py-3 bg-[var(--color-bg-secondary)]/50 border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-faint)] text-sm outline-hidden transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                          {t('inquiry.emailLabel')} *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder={t('inquiry.emailPlaceholder')}
                          className="w-full px-4 py-3 bg-[var(--color-bg-secondary)]/50 border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-faint)] text-sm outline-hidden transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                          {t('inquiry.phoneLabel')} *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder={t('inquiry.phonePlaceholder')}
                          className="w-full px-4 py-3 bg-[var(--color-bg-secondary)]/50 border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-faint)] text-sm outline-hidden transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                          {t('inquiry.dateLabel')}
                        </label>
                        <input
                          type="date"
                          min={todayIso}
                          value={formData.weddingDate}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              weddingDate: e.target.value,
                              isFlexibleDate: false,
                            })
                          }
                          className="w-full px-4 py-3 bg-[var(--color-bg-secondary)]/50 border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] text-sm outline-hidden transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                          {t('inquiry.locationLabel')} *
                        </label>
                        <input
                          type="text"
                          required
                          value={activeLocation}
                          onChange={(e) => setManualCity(e.target.value)}
                          placeholder={t('inquiry.locationPlaceholder')}
                          className="w-full px-4 py-3 bg-[var(--color-bg-secondary)]/50 border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-faint)] text-sm outline-hidden transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {t('inquiry.servicesLabel')}
                      </label>
                      <select
                        value={activeService}
                        onChange={(e) => {
                          setManualService(e.target.value);
                          setManualTier('');
                        }}
                        className="w-full px-4 py-3 bg-[var(--color-bg-secondary)]/50 border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] text-sm outline-hidden transition-colors"
                      >
                        {packages.map((pkg) => (
                          <option key={pkg.slug} value={pkg.slug}>
                            {pkg.title} ({pkg.formattedStartingPrice})
                          </option>
                        ))}
                        <option value="both">{t('inquiry.serviceOptionBoth')}</option>
                        <option value="photo">{t('inquiry.serviceOptionPhoto')}</option>
                        <option value="cinema">{t('inquiry.serviceOptionCinema')}</option>
                        <option value="prewed">{t('inquiry.serviceOptionPreWed')}</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {t('inquiry.notesLabel')}
                      </label>
                      <textarea
                        rows={3}
                        value={formData.notes}
                        onChange={(e) =>
                          setFormData({ ...formData, notes: e.target.value })
                        }
                        placeholder={t('inquiry.notesPlaceholder')}
                        className="w-full px-4 py-3 bg-[var(--color-bg-secondary)]/50 border border-[var(--color-border)] focus:border-[var(--color-accent)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-faint)] text-sm outline-hidden transition-colors resize-none"
                      />
                    </div>

                    {errorMsg && (
                      <BookingErrorAlert
                        message={errorMsg}
                        onRetry={submitInquiry}
                        whatsappUrl={whatsappDirectUrl}
                        retryLabel={isOr ? 'ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ' : 'Retry Request'}
                        whatsappLabel={t('inquiry.whatsappAction')}
                      />
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-bg-primary)] text-xs font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <span>
                        {loading ? t('inquiry.submitting') : t('inquiry.submitBtn')}
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
