import { useId, useMemo, useState } from 'react';
import { OriasAvatar } from '../../AvatarTag/OriasAvatar';
import { OriasBadge } from '../../AvatarTag/OriasBadge';
import { OriasButton } from '../../Buttons/OriasButton';
import { OriasInput } from '../../Forms/OriasInput';
import { OriasModal } from '../../Modals/OriasModal';
import { OriasTabs } from '../../Tabs/OriasTabs';
import {
  DEFAULT_ORIAS_PAYMENT_METHODS,
  DEFAULT_ORIAS_TOPUP_PACKAGES,
  computeTopUpCheckout,
  formatRupiah,
  type OriasPaymentGroup,
  type OriasTopUpCheckoutSummary,
  type OriasTopUpPackage,
  type OriasTopUpPaymentMethod,
} from '../../../tokens/skinShopUtils';
import { ArcaneCornerBracket, Star4Svg } from '../Profile/ecosystemShared';

export interface OriasTopUpCompletePayload {
  packageItem: OriasTopUpPackage;
  paymentMethod: OriasTopUpPaymentMethod;
  summary: OriasTopUpCheckoutSummary;
  orderId: string;
}

export interface OriasTopUpLayoutProps {
  /** Current currency balance */
  balance?: number;
  /** Currency display name (default `'Kristal'`) */
  currencyName?: string;
  /** Target account display name */
  accountName?: string;
  /** Target account handle */
  accountHandle?: string;
  /** Optional target account avatar URL */
  accountAvatarSrc?: string;
  /** Custom top-up packages (defaults to 6 standard Orias packages) */
  packages?: readonly OriasTopUpPackage[];
  /** Custom payment methods (defaults to QRIS, E-Wallet, Virtual Account) */
  paymentMethods?: readonly OriasTopUpPaymentMethod[];
  /** Triggered when user clicks confirm to enter the live Payment status page */
  onProceedToPayment?: (payload: OriasTopUpCompletePayload) => void;
  /** Triggered when a simulated or live payment completes */
  onCompleteTopUp?: (payload: OriasTopUpCompletePayload) => void;
  /** Triggered when user clicks shortcut to Skin Shop */
  onOpenShop?: () => void;
  className?: string;
  testId?: string;
}

const INK = '#1E1148';

/** Progressive Orias magical charm crystal illustrations across 6 top-up tiers */
function CrystalTierCharm({ tier, size = 48 }: { tier: number; size?: number }) {
  const uid = useId().replace(/:/g, '');
  const clamped = Math.max(0, Math.min(5, tier));

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" className="shrink-0">
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={clamped >= 4 ? '#FDE047' : '#A78BFA'} stopOpacity="0.45" />
          <stop offset="100%" stopColor="#6F44EB" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-gem`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#93D2FF" />
          <stop offset="48%" stopColor="#7C5CFF" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={`${uid}-ice`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="60%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="25" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="55" rx="16" ry="3.2" fill={INK} opacity="0.14" />

      {clamped === 0 && (
        <g>
          <path d="M32 10L44 26L32 53L20 26L32 10Z" fill={`url(#${uid}-ice)`} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M20 26H44M32 10L26.5 26L32 53L37.5 26L32 10Z" stroke={INK} strokeWidth="1.4" opacity="0.4" />
          <path d="M26 21L32 14" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />
        </g>
      )}

      {clamped === 1 && (
        <g>
          <g transform="rotate(-14 23 36)">
            <path d="M23 18L31 30L23 50L15 30L23 18Z" fill={`url(#${uid}-ice)`} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          </g>
          <g transform="rotate(8 38 33)">
            <path d="M38 11L48 26L38 52L28 26L38 11Z" fill={`url(#${uid}-gem)`} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
            <path d="M33 22L38 15" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.9" />
          </g>
        </g>
      )}

      {clamped === 2 && (
        <g>
          <g transform="rotate(-22 18 39)">
            <path d="M18 22L25 33L18 50L11 33L18 22Z" fill={`url(#${uid}-ice)`} stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
          </g>
          <g transform="rotate(22 46 39)">
            <path d="M46 22L53 33L46 50L39 33L46 22Z" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
          </g>
          <path d="M32 10L44 26L32 52L20 26L32 10Z" fill={`url(#${uid}-gem)`} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M25.5 22L32 14" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.92" />
        </g>
      )}

      {clamped === 3 && (
        <g>
          <g transform="rotate(-24 16 38)">
            <path d="M16 20L24 32L16 50L8 32L16 20Z" fill={`url(#${uid}-ice)`} stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
          </g>
          <g transform="rotate(24 48 38)">
            <path d="M48 20L56 32L48 50L40 32L48 20Z" fill={`url(#${uid}-ice)`} stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
          </g>
          <path d="M32 11L45 27L32 53L19 27L32 11Z" fill={`url(#${uid}-gem)`} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M32 18L38 27L32 42L26 27L32 18Z" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M24 22L30 15" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.92" />
        </g>
      )}

      {clamped === 4 && (
        <g>
          {/* Bursting gems above pouch */}
          <path d="M23 14L29 24L23 34L17 24L23 14Z" fill={`url(#${uid}-ice)`} stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M41 13L47 23L41 33L35 23L41 13Z" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M32 9L40 22L32 35L24 22L32 9Z" fill={`url(#${uid}-gem)`} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
          {/* Plush crystal satchel */}
          <path d="M18 28H46L51 44C51 50 44 53 32 53C20 53 13 50 13 44L18 28Z" fill={`url(#${uid}-gem)`} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="17" y="25" width="30" height="6" rx="3" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="2" />
          <circle cx="32" cy="40" r="4.5" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="1.8" />
        </g>
      )}

      {clamped === 5 && (
        <g>
          {/* Overflowing royal crystal chest */}
          <path d="M22 14L28 24L22 33L16 24L22 14Z" fill={`url(#${uid}-ice)`} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M42 14L48 24L42 33L36 24L42 14Z" fill={`url(#${uid}-ice)`} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M32 8L40 21L32 33L24 21L32 8Z" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
          <rect x="12" y="27" width="40" height="25" rx="6" fill={`url(#${uid}-gem)`} stroke={INK} strokeWidth="2.4" />
          <rect x="11" y="25" width="42" height="7" rx="3.5" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="2.2" />
          <rect x="27.5" y="27" width="9" height="12" rx="3" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="2" />
          <circle cx="32" cy="34" r="2" fill={INK} />
        </g>
      )}

      {/* Twinkling magical star accent */}
      <path
        d="M52 10L53.2 13.6L56.8 14.8L53.2 16L52 19.6L50.8 16L47.2 14.8L50.8 13.6L52 10Z"
        fill="#FFD426"
        stroke={INK}
        strokeWidth="1"
      />
    </svg>
  );
}

/** Tactile color-coded payment emblem badge */
function PaymentBrandCharm({ method }: { method: OriasTopUpPaymentMethod }) {
  const palette: Record<string, { bg: string; fg: string; label: string }> = {
    qris: { bg: 'linear-gradient(135deg, #6F44EB, #49A6F2)', fg: '#FFFFFF', label: 'QR' },
    gopay: { bg: 'linear-gradient(135deg, #00AED6, #0284C7)', fg: '#FFFFFF', label: 'GP' },
    ovo: { bg: 'linear-gradient(135deg, #6D28D9, #4C1D95)', fg: '#FFFFFF', label: 'OV' },
    dana: { bg: 'linear-gradient(135deg, #38BDF8, #0284C7)', fg: '#FFFFFF', label: 'DN' },
    shopeepay: { bg: 'linear-gradient(135deg, #FB923C, #EA580C)', fg: '#FFFFFF', label: 'SP' },
    'va-bca': { bg: 'linear-gradient(135deg, #1D4ED8, #1E3A8A)', fg: '#FFFFFF', label: 'BCA' },
    'va-mandiri': { bg: 'linear-gradient(135deg, #0F2E6E, #1D4ED8)', fg: '#FFD426', label: 'MDR' },
    'va-bni': { bg: 'linear-gradient(135deg, #F97316, #C2410C)', fg: '#FFFFFF', label: 'BNI' },
  };
  const spec = palette[method.id] ?? {
    bg: 'linear-gradient(135deg, #6F44EB, #49A6F2)',
    fg: '#FFFFFF',
    label: method.name.slice(0, 2).toUpperCase(),
  };

  return (
    <span
      className="relative inline-flex items-center justify-center w-10 h-10 rounded-[13px] border-[1.8px] border-[#1E1148] font-display text-[11px] font-extrabold tracking-tight shrink-0 shadow-[0_2px_0_rgba(30,17,72,0.22)]"
      style={{ background: spec.bg, color: spec.fg }}
      aria-hidden="true"
    >
      <span className="pointer-events-none absolute top-1 left-1.5 right-1.5 h-[3px] rounded-full bg-white/40" />
      {spec.label}
    </span>
  );
}

type PaymentGroupFilter = 'all' | OriasPaymentGroup;

/**
 * OriasTopUpLayout — Magical Playful Orias Crystal Top Up Template
 * Features progressive crystal tier SVG charms, tactile payment brand tiles,
 * Orias sculpted badges (cloud, crystal, ticket, ribbon), and live promo receipt.
 */
export function OriasTopUpLayout({
  balance = 1250,
  currencyName = 'Kristal',
  accountName = 'Bayu Harlan',
  accountHandle = '@bayuharlan',
  accountAvatarSrc,
  packages = DEFAULT_ORIAS_TOPUP_PACKAGES,
  paymentMethods = DEFAULT_ORIAS_PAYMENT_METHODS,
  onProceedToPayment,
  onCompleteTopUp,
  onOpenShop,
  className = '',
  testId = 'orias-topup-layout',
}: OriasTopUpLayoutProps) {
  const [selectedPkgId, setSelectedPkgId] = useState<string>(
    packages[2]?.id ?? packages[0]?.id ?? 'pack-750'
  );
  const [paymentTab, setPaymentTab] = useState<PaymentGroupFilter>('all');
  const [selectedMethodId, setSelectedMethodId] = useState<string>(
    paymentMethods[0]?.id ?? 'qris'
  );
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [receipt, setReceipt] = useState<OriasTopUpCompletePayload | null>(null);

  const selectedPkgIndex = Math.max(
    0,
    packages.findIndex((p) => p.id === selectedPkgId)
  );
  const selectedPkg = packages[selectedPkgIndex] ?? packages[0];

  const selectedMethod = useMemo(
    () => paymentMethods.find((m) => m.id === selectedMethodId) ?? paymentMethods[0],
    [paymentMethods, selectedMethodId]
  );

  const visibleMethods = useMemo(
    () =>
      paymentTab === 'all'
        ? paymentMethods
        : paymentMethods.filter((m) => m.group === paymentTab),
    [paymentMethods, paymentTab]
  );

  const summary = useMemo(
    () => computeTopUpCheckout(selectedPkg, selectedMethod, appliedPromo),
    [selectedPkg, selectedMethod, appliedPromo]
  );

  const handleApplyPromo = () => {
    const trimmed = promoInput.trim();
    if (!trimmed) {
      setAppliedPromo('');
      setPromoError(null);
      return;
    }
    const probe = computeTopUpCheckout(selectedPkg, selectedMethod, trimmed);
    if (probe.promoApplied) {
      setAppliedPromo(trimmed);
      setPromoError(null);
    } else {
      setAppliedPromo('');
      setPromoError('Coba kode ORIAS10 atau STARLIGHT.');
    }
  };

  const handleConfirmPayment = () => {
    const orderId = `ORS-${Date.now().toString().slice(-6)}`;
    const payload: OriasTopUpCompletePayload = {
      packageItem: selectedPkg,
      paymentMethod: selectedMethod,
      summary,
      orderId,
    };
    setCheckoutModalOpen(false);
    if (onProceedToPayment) {
      onProceedToPayment(payload);
      return;
    }
    onCompleteTopUp?.(payload);
    setReceipt(payload);
  };

  return (
    <div
      data-testid={testId}
      className={`relative w-full rounded-[28px] bg-white border border-[#DCE5F5] shadow-[0_24px_60px_-34px_rgba(82,39,204,0.24)] overflow-hidden ${className}`}
    >
      {/* 1. Light Pearlescent Orias Header */}
      <div
        className="relative px-5 sm:px-8 py-5 border-b border-[#E6EEF9] overflow-hidden"
        style={{
          background: 'linear-gradient(155deg, #FFFFFF 0%, #FAF7FF 52%, #FFFDF4 100%)',
        }}
      >
        <ArcaneCornerBracket position="tl" stroke="#6F44EB" />
        <ArcaneCornerBracket position="tr" stroke="#D97706" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-2">
          <div className="flex items-center gap-3.5">
            <CrystalTierCharm tier={3} size={46} />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-2xl font-extrabold text-[#1A1429] tracking-tight">
                  Top Up {currencyName}
                </h2>
                <OriasBadge shape="cloud" tone="citrine" size="sm" sparkle>
                  Instan
                </OriasBadge>
              </div>
              <p className="font-mono text-[11px] font-semibold text-[#64748B] mt-0.5">
                Pilih paket, bayar, saldo langsung masuk
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Compact Light Satin Account Tile */}
            <div className="inline-flex items-center gap-2.5 rounded-[16px] bg-white border border-[#DCE5F5] px-3 py-1.5 shadow-[0_2.5px_0_rgba(212,219,230,0.65)]">
              <OriasAvatar name={accountName} src={accountAvatarSrc} size="xs" />
              <span className="font-display text-xs font-extrabold text-[#1A1429]">
                {accountHandle}
              </span>
              <span data-testid={`${testId}-balance`}>
                <OriasBadge shape="crystal" tone="citrine" size="sm" sparkle>
                  {balance.toLocaleString('id-ID')}
                </OriasBadge>
              </span>
            </div>

            {onOpenShop && (
              <OriasButton variant="outline" size="sm" onClick={onOpenShop}>
                <span>← Toko Skin</span>
              </OriasButton>
            )}
          </div>
        </div>
      </div>

      {/* 2. Main 2-Column Checkout Stage */}
      <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-7">
          {/* Step 01: Progressive Crystal Tier Cards */}
          <section aria-label="Pilih paket top up" className="space-y-3.5">
            <div className="flex items-center gap-2">
              <Star4Svg size={11} color="#6F44EB" />
              <h3 className="font-display text-base font-extrabold text-[#1A1429]">
                01. Paket {currencyName}
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5" data-testid={`${testId}-packages`}>
              {packages.map((pkg, idx) => {
                const isSelected = pkg.id === selectedPkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPkgId(pkg.id)}
                    data-testid={`${testId}-pkg-${pkg.id}`}
                    className={`group relative text-left rounded-[20px] p-4 transition-all duration-200 flex flex-col justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'orias-card-prism orias-card-prism-active -translate-y-0.5'
                        : 'bg-white border border-[#DCE5F5] shadow-[0_3px_0_rgba(212,219,230,0.72)] hover:-translate-y-0.5 hover:border-[#93D2FF] hover:shadow-[0_4px_0_rgba(147,210,255,0.6),0_12px_20px_-14px_rgba(82,39,204,0.22)] active:translate-y-0'
                    }`}
                  >
                    {pkg.tag && (
                      <span className="absolute -top-2.5 right-3 z-10">
                        <OriasBadge
                          size="sm"
                          shape="ribbon"
                          tone={
                            pkg.tag === 'Terlaris'
                              ? 'citrine'
                              : pkg.tag === 'Terhemat'
                                ? 'emerald'
                                : 'amethyst'
                          }
                        >
                          {pkg.tag}
                        </OriasBadge>
                      </span>
                    )}

                    <div className="flex items-center gap-2.5 pt-1">
                      <CrystalTierCharm tier={idx} size={50} />
                      <div className="min-w-0">
                        <p className="font-display text-xl font-extrabold text-[#1A1429] tabular-nums leading-none">
                          {pkg.amount.toLocaleString('id-ID')}
                        </p>
                        <p className="font-mono text-[9.5px] font-bold text-[#64748B] mt-1">
                          {currencyName}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EFF4FC]">
                      <p className="font-display text-sm font-extrabold text-[#5227CC] tabular-nums">
                        {formatRupiah(pkg.priceIdr)}
                      </p>
                      {pkg.bonus > 0 && (
                        <OriasBadge shape="ticket" tone="emerald" size="sm">
                          +{pkg.bonus}
                        </OriasBadge>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 02: Tactile Payment Tiles with Brand Charm Emblems */}
          <section aria-label="Pilih metode pembayaran" className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Star4Svg size={11} color="#1E88E5" />
                <h3 className="font-display text-base font-extrabold text-[#1A1429]">
                  02. Pembayaran
                </h3>
              </div>

              <OriasTabs<PaymentGroupFilter>
                ariaLabel="Filter metode pembayaran"
                value={paymentTab}
                onChange={setPaymentTab}
                size="xs"
                tabs={[
                  { id: 'all', label: 'Semua' },
                  { id: 'qris', label: 'QRIS' },
                  { id: 'ewallet', label: 'E-Wallet' },
                  { id: 'va', label: 'Virtual Account' },
                ]}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {visibleMethods.map((method) => {
                const isSelected = method.id === selectedMethod.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setSelectedMethodId(method.id)}
                    data-testid={`${testId}-method-${method.id}`}
                    className={`relative text-left rounded-[16px] px-3.5 py-3 flex items-center justify-between gap-3 transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'orias-card-prism orias-card-prism-active -translate-y-0.5'
                        : 'bg-white border border-[#DCE5F5] shadow-[0_2.5px_0_rgba(212,219,230,0.68)] hover:-translate-y-0.5 hover:border-[#93D2FF]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <PaymentBrandCharm method={method} />
                      <div className="min-w-0">
                        <p className="font-display text-xs font-extrabold text-[#1A1429] truncate">
                          {method.name}
                        </p>
                        <p className="font-mono text-[9.5px] font-bold text-[#64748B] mt-0.5">
                          {method.badge}
                        </p>
                      </div>
                    </div>

                    {method.feeIdr === 0 ? (
                      <OriasBadge shape="ticket" tone="emerald" size="sm">
                        Rp 0
                      </OriasBadge>
                    ) : (
                      <OriasBadge shape="cloud" tone="ice" size="sm">
                        +{formatRupiah(method.feeIdr)}
                      </OriasBadge>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Step 03: Sculpted Arcane Receipt Summary */}
        <aside
          className="relative lg:col-span-4 rounded-[24px] p-5 space-y-5 overflow-hidden"
          style={{
            background: 'linear-gradient(155deg, #FFFFFF 0%, #FAF8FF 56%, #F3F8FF 100%)',
            border: '1.5px solid rgba(111, 68, 235, 0.28)',
            boxShadow: '0 20px 44px -30px rgba(82, 39, 204, 0.32)',
          }}
        >
          <ArcaneCornerBracket position="tl" stroke="#6F44EB" />
          <ArcaneCornerBracket position="br" stroke="#D97706" />

          <div className="relative z-10 flex items-center justify-between gap-2 pt-1">
            <h3 className="font-display text-base font-extrabold text-[#1A1429]">
              Ringkasan
            </h3>
            <OriasBadge shape="ticket" tone="prism" size="sm" sparkle>
              Instan
            </OriasBadge>
          </div>

          {/* Selected Tier Preview Chip */}
          <div className="relative z-10 rounded-[16px] bg-white border border-[#DCE5F5] p-3 flex items-center gap-3 shadow-[0_2.5px_0_rgba(212,219,230,0.65)]">
            <CrystalTierCharm tier={selectedPkgIndex} size={44} />
            <div className="min-w-0">
              <p className="font-display text-base font-extrabold text-[#5227CC] tabular-nums leading-tight">
                ✦ {summary.totalCurrency.toLocaleString('id-ID')} {currencyName}
              </p>
              <p className="font-mono text-[10px] font-bold text-[#64748B] truncate mt-0.5">
                {selectedMethod.name}
              </p>
            </div>
          </div>

          {/* Promo Input */}
          <div className="relative z-10 space-y-1.5">
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <OriasInput
                  label="Kode Promo"
                  placeholder="ORIAS10 / STARLIGHT"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                />
              </div>
              <OriasButton variant="outline" size="sm" onClick={handleApplyPromo} className="!h-9">
                <span>Pakai</span>
              </OriasButton>
            </div>
            {promoError && (
              <p className="font-mono text-[10px] font-bold text-[#E11D48]">{promoError}</p>
            )}
            {summary.promoApplied && summary.promoLabel && (
              <OriasBadge shape="ticket" tone="emerald" size="sm">
                ✓ {summary.promoLabel}
              </OriasBadge>
            )}
          </div>

          {/* Clean Breakdown */}
          <div className="relative z-10 rounded-[16px] bg-white border border-[#E4ECF8] p-4 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Paket</span>
              <span className="font-mono font-bold text-[#1A1429] tabular-nums">
                ✦ {summary.baseAmount.toLocaleString('id-ID')}
              </span>
            </div>
            {summary.packageBonus > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-[#64748B]">Bonus</span>
                <span className="font-mono font-bold text-[#047857] tabular-nums">
                  +✦ {summary.packageBonus.toLocaleString('id-ID')}
                </span>
              </div>
            )}
            {summary.promoBonus > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-[#64748B]">Promo</span>
                <span className="font-mono font-bold text-[#D97706] tabular-nums">
                  +✦ {summary.promoBonus.toLocaleString('id-ID')}
                </span>
              </div>
            )}

            <div className="pt-2 border-t border-dashed border-[#DCE5F5] space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[#64748B]">Harga</span>
                <span className="font-mono font-bold text-[#1A1429] tabular-nums">
                  {formatRupiah(summary.subtotalIdr)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#64748B]">Biaya</span>
                <span className="font-mono font-bold text-[#1A1429] tabular-nums">
                  {formatRupiah(summary.feeIdr)}
                </span>
              </div>
            </div>

            <div className="pt-2.5 border-t border-[#E4ECF8] flex items-baseline justify-between">
              <span className="font-display text-sm font-extrabold text-[#1A1429]">
                Total
              </span>
              <span
                data-testid={`${testId}-total-idr`}
                className="font-display text-xl font-extrabold text-[#5227CC] tabular-nums"
              >
                {formatRupiah(summary.totalIdr)}
              </span>
            </div>
          </div>

          <div className="relative z-10">
            <OriasButton
              variant="primary"
              size="md"
              onClick={() => setCheckoutModalOpen(true)}
              data-testid={`${testId}-pay-btn`}
              className="w-full"
            >
              <span>Bayar {formatRupiah(summary.totalIdr)}</span>
            </OriasButton>
          </div>
        </aside>
      </div>

      {/* Payment Confirmation Modal */}
      <OriasModal
        open={checkoutModalOpen}
        onClose={() => setCheckoutModalOpen(false)}
        title={selectedMethod.name}
        subtitle={`${formatRupiah(summary.totalIdr)} · ✦ ${summary.totalCurrency.toLocaleString('id-ID')} ${currencyName}`}
        size="sm"
        footer={
          <div className="flex items-center justify-end gap-2">
            <OriasButton variant="outline" size="sm" onClick={() => setCheckoutModalOpen(false)}>
              <span>Batal</span>
            </OriasButton>
            <OriasButton
              variant="primary"
              size="sm"
              onClick={handleConfirmPayment}
              data-testid={`${testId}-confirm-pay-btn`}
            >
              <span>Konfirmasi</span>
            </OriasButton>
          </div>
        }
      >
        <div className="rounded-[18px] bg-[#FAFBFD] border border-[#E4ECF8] p-5 flex flex-col items-center gap-2 text-center orias-draft-grid">
          <CrystalTierCharm tier={selectedPkgIndex} size={58} />
          <p className="font-display text-xl font-extrabold text-[#5227CC] tabular-nums">
            +✦ {summary.totalCurrency.toLocaleString('id-ID')} {currencyName}
          </p>
          <p className="font-mono text-[11px] font-bold text-[#64748B]">
            {accountName} ({accountHandle})
          </p>
        </div>
      </OriasModal>

      {/* Success Receipt Modal */}
      <OriasModal
        open={receipt !== null}
        onClose={() => setReceipt(null)}
        title="Top Up Berhasil"
        subtitle={receipt ? receipt.orderId : undefined}
        size="sm"
        footer={
          <div className="flex items-center justify-end gap-2">
            <OriasButton variant="outline" size="sm" onClick={() => setReceipt(null)}>
              <span>Tutup</span>
            </OriasButton>
            {onOpenShop && (
              <OriasButton
                variant="primary"
                size="sm"
                onClick={() => {
                  setReceipt(null);
                  onOpenShop();
                }}
              >
                <span>Ke Toko Skin →</span>
              </OriasButton>
            )}
          </div>
        }
      >
        {receipt && (
          <div className="rounded-[16px] bg-[#ECFDF5] border border-[#A7F3D0] p-4 space-y-1.5 text-xs text-[#065F46]">
            <p className="font-display text-base font-extrabold">
              +✦ {receipt.summary.totalCurrency.toLocaleString('id-ID')} {currencyName}
            </p>
            <p className="font-mono text-[11px]">
              {receipt.paymentMethod.name} · {formatRupiah(receipt.summary.totalIdr)}
            </p>
            <p className="font-mono text-[11px] font-bold">
              Saldo: ✦ {balance.toLocaleString('id-ID')} {currencyName}
            </p>
          </div>
        )}
      </OriasModal>
    </div>
  );
}
