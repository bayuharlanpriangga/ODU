import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  Landmark,
  QrCode,
  RotateCcw,
} from 'lucide-react';
import { OriasAvatar } from '../AvatarTag/OriasAvatar';
import { OriasBadge } from '../AvatarTag/Badge/OriasBadge';
import { OriasButton } from '../Buttons/OriasButton';
import { OriasBloopIcon } from '../Icons/UIIcons/OriasBloopIcon';
import { OriasTabs } from '../Tabs/OriasTabs';
import {
  DEFAULT_ORIAS_PAYMENT_METHODS,
  DEFAULT_ORIAS_TOPUP_PACKAGES,
  computeTopUpCheckout,
  formatRupiah,
  type OriasTopUpCheckoutSummary,
  type OriasTopUpPackage,
  type OriasTopUpPaymentMethod,
} from '../../lib/utils/TemplatePages/skinShop';
import {
  ORIAS_PAYMENT_STAGES,
  buildQrisPayloadString,
  formatPaymentClock,
  formatPaymentCountdown,
  formatSegmentedVa,
  generateQrMatrix,
  generateVirtualAccountDigits,
  getPaymentInstructions,
  getPaymentStageIndex,
  getVaBankMethods,
  resolveCredentialMode,
  type OriasPaymentStatus,
} from '../../lib/utils/TemplatePages/payment';
import type { OriasTopUpCompletePayload } from './OriasTopUpLayout';
import { ArcaneCornerBracket, Star4Svg } from './Profile/ecosystemShared';

export interface OriasPaymentLayoutProps {
  /** Transaction order ID */
  orderId?: string;
  /** Selected Top Up package */
  packageItem?: OriasTopUpPackage;
  /** Selected payment method (QRIS, E-Wallet, or Virtual Account) */
  paymentMethod?: OriasTopUpPaymentMethod;
  /** Precomputed checkout breakdown (auto-computed if omitted) */
  summary?: OriasTopUpCheckoutSummary;
  /** Available payment methods for in-page switching */
  paymentMethods?: readonly OriasTopUpPaymentMethod[];
  /** Currency display label (default `'Bloop'`) */
  currencyName?: string;
  /** Recipient display name */
  accountName?: string;
  /** Recipient handle */
  accountHandle?: string;
  /** Recipient avatar image URL */
  accountAvatarSrc?: string;
  /** Current live balance shown after settlement */
  balance?: number;
  /** Controlled real-time payment stage */
  status?: OriasPaymentStatus;
  /** Initial stage for uncontrolled usage (default `'waiting'`) */
  initialStatus?: OriasPaymentStatus;
  /** Payment expiry countdown duration in seconds (default `900` = 15 min) */
  countdownSeconds?: number;
  /** Fired whenever the payment stage updates */
  onStatusChange?: (status: OriasPaymentStatus) => void;
  /** Fired once when transaction reaches `'success'` */
  onPaymentSuccess?: (payload: OriasTopUpCompletePayload) => void;
  /** Optional navigation handler back to Top Up package selection */
  onBackToTopUp?: () => void;
  /** Optional navigation handler to Skin Shop after success */
  onOpenShop?: () => void;
  className?: string;
  testId?: string;
}

const INK = '#1E1148';

/** Magical Playful Crystal Seal Charm for Payment Header & Package Preview */
function PaymentCrystalCharm({
  size = 46,
  success = false,
}: {
  size?: number;
  success?: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop
            offset="0%"
            stopColor={success ? '#34D399' : '#A78BFA'}
            stopOpacity="0.45"
          />
          <stop offset="100%" stopColor="#6F44EB" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-gem`} x1="12" y1="8" x2="44" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={success ? '#6EE7B7' : '#93D2FF'} />
          <stop offset="50%" stopColor={success ? '#10B981' : '#7C5CFF'} />
          <stop offset="100%" stopColor={success ? '#047857' : '#4C1D95'} />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="20" y1="16" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="60%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      <circle cx="28" cy="28" r="24" fill={`url(#${uid}-aura)`} />
      <ellipse cx="28" cy="49" rx="14" ry="2.8" fill={INK} opacity="0.14" />

      {/* Outer Faceted Arcane Shield */}
      <path
        d="M28 7L44 18.5L39.5 41.5L28 47.5L16.5 41.5L12 18.5L28 7Z"
        fill={`url(#${uid}-gem)`}
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M12 18.5H44M28 7L21.5 18.5L28 47.5L34.5 18.5L28 7Z"
        stroke={INK}
        strokeWidth="1.2"
        opacity="0.35"
      />
      {/* Inner Citrine Star Core */}
      <path
        d="M28 19.5L30.8 26.2L37.5 29L30.8 31.8L28 38.5L25.2 31.8L18.5 29L25.2 26.2L28 19.5Z"
        fill={`url(#${uid}-gold)`}
        stroke={INK}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M18.5 15L25.5 10.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.9" />

      {/* Floating Sparkle */}
      <path
        d="M46 8L47.1 11.2L50.3 12.3L47.1 13.4L46 16.6L44.9 13.4L41.7 12.3L44.9 11.2L46 8Z"
        fill="#FFD426"
        stroke={INK}
        strokeWidth="0.9"
      />
    </svg>
  );
}

/** Tactile color-coded payment emblem badge matching OriasTopUpLayout */
function PaymentBrandCharm({
  method,
  size = 'md',
}: {
  method: OriasTopUpPaymentMethod;
  size?: 'sm' | 'md';
}) {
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

  const dims = size === 'sm' ? 'w-7 h-7 rounded-[9px] text-[9px]' : 'w-10 h-10 rounded-[13px] text-[11px]';

  return (
    <span
      className={`relative inline-flex items-center justify-center border-[1.8px] border-[#1E1148] font-display font-extrabold tracking-tight shrink-0 shadow-[0_2px_0_rgba(30,17,72,0.28)] ${dims}`}
      style={{ background: spec.bg, color: spec.fg }}
      aria-hidden="true"
    >
      <span className="pointer-events-none absolute top-0.5 left-1 right-1 h-[2.5px] rounded-full bg-white/40" />
      {spec.label}
    </span>
  );
}

/** Deterministic SVG Vector QRIS Renderer with Quiet Center Seal */
function QrisMatrixSvg({
  payload,
  size = 204,
}: {
  payload: string;
  size?: number;
}) {
  const matrix = useMemo(() => generateQrMatrix(payload, 25), [payload]);
  const cells = matrix.length;
  const pad = 2;
  const vb = cells + pad * 2;
  const mid = Math.floor(cells / 2);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${vb} ${vb}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Kode QRIS Pembayaran Orias"
      className="block"
    >
      <rect x="0" y="0" width={vb} height={vb} fill="#FFFFFF" />
      {matrix.map((row, r) =>
        row.map((on, c) =>
          on ? (
            <rect
              key={`${r}-${c}`}
              x={c + pad}
              y={r + pad}
              width="1"
              height="1"
              fill="#110B22"
            />
          ) : null
        )
      )}
      {/* Center Orias Diamond Emblem inside Quiet 5x5 Window */}
      <g transform={`translate(${mid + pad + 0.5}, ${mid + pad + 0.5})`}>
        <rect x="-2.1" y="-2.1" width="4.2" height="4.2" rx="0.8" fill="#FFFFFF" />
        <path d="M 0 -1.6 L 1.6 0 L 0 1.6 L -1.6 0 Z" fill="#5227CC" />
        <circle cx="0" cy="0" r="0.52" fill="#FFD426" />
      </g>
    </svg>
  );
}

/** Precision Animated Settlement Conduit SVG for 'Proses' Phase */
function SettlementConduitSvg({
  methodLabel,
  accountHandle,
  currencyDelta,
}: {
  methodLabel: string;
  accountHandle: string;
  currencyDelta: string;
}) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 420 132"
      fill="none"
      className="w-full max-w-[420px] h-auto"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-beam`} x1="68" y1="56" x2="352" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
      </defs>

      {/* Subtle Constellation Sparkles */}
      <path d="M135 20L136.6 24.4L141 26L136.6 27.6L135 32L133.4 27.6L129 26L133.4 24.4L135 20Z" fill="#93D2FF" opacity="0.8" />
      <path d="M286 18L287.5 22L291.5 23.5L287.5 25L286 29L284.5 25L280.5 23.5L284.5 22L286 18Z" fill="#FFD426" opacity="0.85" />

      {/* Conduit Rail */}
      <line x1="74" y1="56" x2="346" y2="56" stroke="rgba(255,255,255,0.16)" strokeWidth="3.5" strokeLinecap="round" />
      <line
        x1="74"
        y1="56"
        x2="346"
        y2="56"
        stroke={`url(#${uid}-beam)`}
        strokeWidth="3.5"
        strokeDasharray="10 8"
        strokeLinecap="round"
      />

      {/* Left Node: Payment Gateway */}
      <circle cx="62" cy="56" r="24" fill="rgba(56,189,248,0.16)" stroke="#38BDF8" strokeWidth="1.8" />
      <circle cx="62" cy="56" r="8" fill="#38BDF8" />
      <text x="62" y="102" textAnchor="middle" fill="rgba(255,255,255,0.78)" fontSize="10" fontFamily="monospace">
        {methodLabel.slice(0, 14)}
      </text>

      {/* Center Node: Active Minting Crystal */}
      <circle cx="210" cy="56" r="30" fill="rgba(167,139,250,0.2)" stroke="#A78BFA" strokeWidth="1.8" />
      <path d="M 210 36 L 224 56 L 210 76 L 196 56 Z" fill="#FFD426" stroke="#FFFFFF" strokeWidth="1.6" strokeLinejoin="round" />
      <text x="210" y="106" textAnchor="middle" fill="#FFD426" fontSize="11.5" fontWeight="700" fontFamily="monospace">
        {currencyDelta}
      </text>

      {/* Right Node: Recipient Ledger */}
      <circle cx="358" cy="56" r="24" fill="rgba(52,211,153,0.16)" stroke="#34D399" strokeWidth="1.8" />
      <circle cx="358" cy="56" r="8" fill="#34D399" />
      <text x="358" y="102" textAnchor="middle" fill="rgba(255,255,255,0.78)" fontSize="10" fontFamily="monospace">
        {accountHandle}
      </text>
    </svg>
  );
}

/**
 * OriasPaymentLayout — Magical Playful Orias Real-Time Checkout & Transaction Tracker
 * Features a 4-stage live progress rail (Menunggu Pembayaran -> Pembayaran Diterima ->
 * Proses -> Berhasil), Arcane Cosmic Credential Vault (VA & QRIS), and Sculpted Receipt.
 */
export function OriasPaymentLayout({
  orderId = 'ORS-884102',
  packageItem = DEFAULT_ORIAS_TOPUP_PACKAGES[3],
  paymentMethod: propMethod,
  summary: propSummary,
  paymentMethods = DEFAULT_ORIAS_PAYMENT_METHODS,
  currencyName = 'Bloop',
  accountName = 'Bayu Harlan',
  accountHandle = '@bayuharlan',
  accountAvatarSrc,
  balance = 1250,
  status: controlledStatus,
  initialStatus = 'waiting',
  countdownSeconds = 900,
  onStatusChange,
  onPaymentSuccess,
  onBackToTopUp,
  onOpenShop,
  className = '',
  testId = 'orias-payment-layout',
}: OriasPaymentLayoutProps) {
  const defaultMethod = useMemo(
    () =>
      propMethod ??
      paymentMethods.find((m) => m.id === 'va-bca') ??
      paymentMethods[0],
    [propMethod, paymentMethods]
  );

  const [activeMethodId, setActiveMethodId] = useState<string>(defaultMethod.id);
  const [uncontrolledStatus, setUncontrolledStatus] =
    useState<OriasPaymentStatus>(initialStatus);
  const [secondsLeft, setSecondsLeft] = useState<number>(countdownSeconds);
  const [createdClock, setCreatedClock] = useState<string>(() => formatPaymentClock());
  const [stageTimes, setStageTimes] = useState<Partial<Record<OriasPaymentStatus, string>>>(() => ({
    waiting: formatPaymentClock(),
  }));

  const [copiedField, setCopiedField] = useState<'va' | 'amount' | 'qris' | null>(null);
  const [instructionTab, setInstructionTab] = useState<string>('');
  const [isSimulatingFlow, setIsSimulatingFlow] = useState(false);

  const timersRef = useRef<number[]>([]);
  const successNotifiedRef = useRef(false);

  const currentStatus = controlledStatus ?? uncontrolledStatus;
  const activeStageIndex = getPaymentStageIndex(currentStatus);

  const activeMethod = useMemo(
    () => paymentMethods.find((m) => m.id === activeMethodId) ?? defaultMethod,
    [paymentMethods, activeMethodId, defaultMethod]
  );

  const summary = useMemo(
    () =>
      propSummary && activeMethod.id === defaultMethod.id
        ? propSummary
        : computeTopUpCheckout(packageItem, activeMethod),
    [propSummary, activeMethod, defaultMethod.id, packageItem]
  );

  const credentialMode = resolveCredentialMode(activeMethod);
  const vaDigits = useMemo(
    () => generateVirtualAccountDigits(activeMethod.id, orderId),
    [activeMethod.id, orderId]
  );
  const formattedVa = useMemo(() => formatSegmentedVa(vaDigits), [vaDigits]);
  const formattedTotal = useMemo(
    () => formatRupiah(summary.totalIdr),
    [summary.totalIdr]
  );
  const qrisPayload = useMemo(
    () => buildQrisPayloadString(orderId, summary.totalIdr),
    [orderId, summary.totalIdr]
  );

  const instructionGroups = useMemo(
    () => getPaymentInstructions(activeMethod, formattedVa, formattedTotal),
    [activeMethod, formattedVa, formattedTotal]
  );

  const activeInstructionGroup =
    instructionGroups.find((g) => g.id === instructionTab) ?? instructionGroups[0];

  const vaBanks = useMemo(() => getVaBankMethods(paymentMethods), [paymentMethods]);
  const qrisMethod = useMemo(
    () => paymentMethods.find((m) => m.id === 'qris') ?? paymentMethods[0],
    [paymentMethods]
  );

  const clearPipelineTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  // Reset cleanly when incoming orderId or propMethod changes
  useEffect(() => {
    clearPipelineTimers();
    setActiveMethodId(defaultMethod.id);
    setUncontrolledStatus(initialStatus);
    setSecondsLeft(countdownSeconds);
    const now = formatPaymentClock();
    setCreatedClock(now);
    setStageTimes({ waiting: now });
    setIsSimulatingFlow(false);
    successNotifiedRef.current = initialStatus === 'success';
    return clearPipelineTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderId, defaultMethod.id]);

  // Real-time countdown ticker while waiting for payment
  useEffect(() => {
    if (currentStatus !== 'waiting') return undefined;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [currentStatus]);

  const applyStageTransition = useCallback(
    (nextStatus: OriasPaymentStatus) => {
      const now = formatPaymentClock();
      if (controlledStatus === undefined) {
        setUncontrolledStatus(nextStatus);
      }
      onStatusChange?.(nextStatus);

      setStageTimes((prev) => ({
        ...prev,
        [nextStatus]: prev[nextStatus] ?? now,
      }));

      if (nextStatus === 'success' && !successNotifiedRef.current) {
        successNotifiedRef.current = true;
        onPaymentSuccess?.({
          packageItem,
          paymentMethod: activeMethod,
          summary,
          orderId,
        });
      }
    },
    [
      activeMethod,
      controlledStatus,
      onPaymentSuccess,
      onStatusChange,
      orderId,
      packageItem,
      summary,
    ]
  );

  const handleStartLiveVerification = () => {
    if (currentStatus !== 'waiting' || isSimulatingFlow) return;
    clearPipelineTimers();
    setIsSimulatingFlow(true);

    const t1 = window.setTimeout(() => {
      applyStageTransition('received');
    }, 900);
    const t2 = window.setTimeout(() => {
      applyStageTransition('processing');
    }, 2400);
    const t3 = window.setTimeout(() => {
      applyStageTransition('success');
      setIsSimulatingFlow(false);
    }, 4100);

    timersRef.current = [t1, t2, t3];
  };

  const handleJumpStage = (target: OriasPaymentStatus) => {
    clearPipelineTimers();
    setIsSimulatingFlow(false);
    const now = formatPaymentClock();
    const targetIdx = getPaymentStageIndex(target);

    if (targetIdx === 0) {
      if (controlledStatus === undefined) setUncontrolledStatus('waiting');
      onStatusChange?.('waiting');
      setSecondsLeft(countdownSeconds);
      setStageTimes({ waiting: now });
      successNotifiedRef.current = false;
      return;
    }

    const stagesToRecord = ORIAS_PAYMENT_STAGES.slice(1, targetIdx + 1);
    const nextStageTimes: Partial<Record<OriasPaymentStatus, string>> = {
      waiting: stageTimes.waiting ?? createdClock,
    };
    stagesToRecord.forEach((s) => {
      nextStageTimes[s.id] = now;
    });
    setStageTimes(nextStageTimes);
    applyStageTransition(target);
  };

  const handleSwitchMethod = (nextMethod: OriasTopUpPaymentMethod) => {
    if (nextMethod.id === activeMethod.id || currentStatus !== 'waiting') return;
    setActiveMethodId(nextMethod.id);
    setInstructionTab('');
  };

  const handleCopyText = async (value: string, field: 'va' | 'amount' | 'qris') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField((cur) => (cur === field ? null : cur)), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const handleDownloadQrisSvg = () => {
    const matrix = generateQrMatrix(qrisPayload, 25);
    const pad = 3;
    const size = matrix.length + pad * 2;
    const rects = matrix
      .flatMap((row, r) =>
        row.map((on, c) =>
          on ? `<rect x="${c + pad}" y="${r + pad}" width="1" height="1" fill="#110B22"/>` : ''
        )
      )
      .join('');
    const svgDoc = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="512" height="512"><rect width="${size}" height="${size}" fill="#FFFFFF"/>${rects}</svg>`;
    const blob = new Blob([svgDoc], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `QRIS-${orderId}.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const countdownRatio = Math.max(
    0,
    Math.min(1, secondsLeft / Math.max(1, countdownSeconds))
  );
  const railProgressRatio = activeStageIndex / (ORIAS_PAYMENT_STAGES.length - 1);

  const stageHeadline: Record<OriasPaymentStatus, string> = {
    waiting: 'Selesaikan Pembayaran',
    received: 'Pembayaran Diterima',
    processing: `Memproses Saldo ${currencyName}`,
    success: 'Pembayaran Berhasil',
  };

  const statusBadgeMeta: Record<
    OriasPaymentStatus,
    { label: string; tone: 'citrine' | 'ice' | 'amethyst' | 'emerald' }
  > = {
    waiting: { label: 'Live · Menunggu', tone: 'citrine' },
    received: { label: 'Live · Diterima', tone: 'ice' },
    processing: { label: 'Live · Memproses', tone: 'amethyst' },
    success: { label: 'Lunas', tone: 'emerald' },
  };

  return (
    <div
      data-testid={testId}
      className={`relative w-full rounded-[28px] bg-white border border-[#DCE5F5] shadow-[0_24px_60px_-34px_rgba(82,39,204,0.24)] overflow-hidden ${className}`}
    >
      {/* 1. Light Pearlescent Orias Header */}
      <header
        className="relative px-5 sm:px-8 py-5 border-b border-[#E6EEF9] overflow-hidden"
        style={{
          background: 'linear-gradient(155deg, #FFFFFF 0%, #FAF7FF 52%, #FFFDF4 100%)',
        }}
      >
        <ArcaneCornerBracket position="tl" stroke="#6F44EB" />
        <ArcaneCornerBracket position="tr" stroke="#D97706" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-2">
          <div className="flex items-center gap-3.5 min-w-0">
            <PaymentCrystalCharm size={46} success={currentStatus === 'success'} />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2
                  data-testid={`${testId}-headline`}
                  className="font-display text-2xl sm:text-[26px] font-extrabold text-[#1A1429] tracking-tight leading-tight"
                >
                  {stageHeadline[currentStatus]}
                </h2>
                <OriasBadge
                  shape="cloud"
                  tone={statusBadgeMeta[currentStatus].tone}
                  size="sm"
                  live={currentStatus !== 'success'}
                  sparkle={currentStatus === 'success'}
                >
                  {statusBadgeMeta[currentStatus].label}
                </OriasBadge>
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold text-[#64748B] tabular-nums mt-0.5">
                <span className="text-[#1A1429] font-bold">{orderId}</span>
                <span aria-hidden="true">·</span>
                <span>Dibuat {createdClock}</span>
                <span aria-hidden="true">·</span>
                <span>{activeMethod.name}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {currentStatus === 'waiting' && (
              <div
                role="group"
                aria-label="Pilih tampilan instrumen pembayaran"
                className="inline-flex items-center gap-1 p-1 rounded-[14px] bg-[#F3F5FA] border border-[#DCE5F5] shadow-[inset_0_1px_2px_rgba(26,20,41,0.05)]"
              >
                <button
                  type="button"
                  data-testid={`${testId}-mode-qris`}
                  onClick={() => handleSwitchMethod(qrisMethod)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    credentialMode === 'qris'
                      ? 'orias-tab-active'
                      : 'text-[#64748B] hover:text-[#1A1429]'
                  }`}
                >
                  <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>QRIS</span>
                </button>
                <button
                  type="button"
                  data-testid={`${testId}-mode-va`}
                  onClick={() => handleSwitchMethod(vaBanks[0] ?? activeMethod)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    credentialMode === 'va'
                      ? 'orias-tab-active'
                      : 'text-[#64748B] hover:text-[#1A1429]'
                  }`}
                >
                  <Landmark className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Virtual Account</span>
                </button>
              </div>
            )}

            {onBackToTopUp && (
              <OriasButton variant="outline" size="sm" onClick={onBackToTopUp}>
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ubah Paket</span>
              </OriasButton>
            )}
          </div>
        </div>
      </header>

      {/* 2. Real-Time 4-Stage Kinetic Prism Progress Rail (True Realtime Status) */}
      <section
        aria-label="Status transaksi realtime"
        data-testid={`${testId}-stage-rail`}
        className="relative px-5 sm:px-9 py-5 border-b border-[#E6EEF9] overflow-hidden"
        style={{
          background: 'linear-gradient(90deg, #FAF8FF 0%, #F4F9FF 52%, #FFFDF4 100%)',
        }}
      >
        <div className="relative max-w-4xl mx-auto">
          {/* Desktop Continuous Luminous Prism Rail Track */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-[18px] left-12 right-12 h-[3px] rounded-full bg-[#E2E8F4]"
          >
            <div
              className="h-full rounded-full origin-left transition-transform duration-500 ease-out"
              style={{
                transform: `scaleX(${railProgressRatio})`,
                background:
                  currentStatus === 'success'
                    ? 'linear-gradient(90deg, #10B981 0%, #34D399 65%, #FFD426 100%)'
                    : 'linear-gradient(90deg, #5227CC 0%, #49A6F2 60%, #FFD426 100%)',
              }}
            />
          </div>

          <ol className="relative grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-3">
            {ORIAS_PAYMENT_STAGES.map((stage, idx) => {
              const isCompleted =
                idx < activeStageIndex ||
                (currentStatus === 'success' && idx === ORIAS_PAYMENT_STAGES.length - 1);
              const isActive = idx === activeStageIndex && !isCompleted;
              const recordedTime = stageTimes[stage.id];

              return (
                <li
                  key={stage.id}
                  data-testid={`${testId}-stage-${stage.id}`}
                  aria-current={isActive ? 'step' : undefined}
                  className="flex items-start sm:flex-col sm:items-center sm:text-center gap-3 sm:gap-2"
                >
                  <div className="relative flex items-center justify-center shrink-0">
                    {isActive && (
                      <>
                        <span
                          aria-hidden="true"
                          className="absolute -inset-1.5 rounded-full bg-[#6F44EB]/15 animate-ping"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute -top-1.5 -right-1.5 z-20"
                        >
                          <Star4Svg size={11} color="#FFD426" className="drop-shadow-[0_1px_2px_rgba(30,17,72,0.35)]" />
                        </span>
                      </>
                    )}
                    <span
                      className={`relative z-10 inline-flex items-center justify-center w-9 h-9 rounded-full font-mono text-xs font-extrabold tabular-nums transition-all duration-300 ${
                        isCompleted
                          ? currentStatus === 'success'
                            ? 'bg-gradient-to-b from-[#34D399] to-[#059669] text-white border border-[#059669] shadow-[0_3px_0_#047857,0_8px_16px_-6px_rgba(16,185,129,0.45)]'
                            : 'bg-gradient-to-b from-[#6F44EB] to-[#5227CC] text-white border border-[#3B1899] shadow-[0_3px_0_#31128A,0_8px_16px_-6px_rgba(82,39,204,0.45)]'
                          : isActive
                            ? 'oria-card-prism-active bg-white border-2 border-[#6F44EB] text-[#5227CC] shadow-[0_3px_0_rgba(147,210,255,0.8),0_10px_20px_-8px_rgba(82,39,204,0.35)] scale-105'
                            : 'bg-white border-[1.5px] border-[#CBD5E1] text-[#94A3B8] shadow-[0_2px_0_rgba(203,213,225,0.5)]'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-4 h-4 stroke-[2.6]" aria-hidden="true" />
                      ) : (
                        stage.step
                      )}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <p
                      className={`font-display text-xs sm:text-[13px] font-extrabold leading-snug ${
                        isCompleted || isActive ? 'text-[#1A1429]' : 'text-[#94A3B8]'
                      }`}
                    >
                      {stage.label}
                    </p>
                    <p
                      className={`font-mono text-[10.5px] tabular-nums mt-0.5 ${
                        isActive
                          ? 'font-bold text-[#5227CC]'
                          : isCompleted
                            ? 'font-semibold text-[#059669]'
                            : 'text-[#64748B]'
                      }`}
                    >
                      {recordedTime ?? (isActive ? 'Aktif' : 'Menunggu')}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 3. Main Asymmetric Checkout Canvas */}
      <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* LEFT COLUMN (7 cols): Arcane Cosmic Payment Vault + Clean Editorial Guide */}
        <div className="lg:col-span-7 space-y-6">
          {/* Dominant Focal Anchor: Arcane Cosmic Credential Vault */}
          <div
            data-testid={`${testId}-vault`}
            className="relative rounded-[24px] overflow-hidden text-white p-6 sm:p-7 border border-white/15"
            style={{
              background:
                currentStatus === 'success'
                  ? 'linear-gradient(155deg, #06251D 0%, #0C352B 55%, #0F172A 100%)'
                  : 'linear-gradient(155deg, #130B2E 0%, #1F144A 54%, #101E42 100%)',
              boxShadow:
                currentStatus === 'success'
                  ? '0 24px 48px -24px rgba(5, 150, 105, 0.55)'
                  : '0 24px 48px -24px rgba(26, 20, 41, 0.72)',
            }}
          >
            {/* Subtle Arcane Corner Brackets & Ambient Starlight Mesh */}
            <ArcaneCornerBracket
              position="bl"
              stroke={currentStatus === 'success' ? '#6EE7B7' : '#93D2FF'}
            />
            <ArcaneCornerBracket
              position="br"
              stroke="#FFD426"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-35 blur-3xl"
              style={{
                background:
                  currentStatus === 'success'
                    ? 'radial-gradient(circle, #10B981 0%, transparent 70%)'
                    : 'radial-gradient(circle, #6F44EB 0%, transparent 70%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-20 w-56 h-56 rounded-full opacity-25 blur-3xl"
              style={{
                background: 'radial-gradient(circle, #38BDF8 0%, transparent 70%)',
              }}
            />

            {/* Top Live Countdown Prism Progress */}
            {currentStatus === 'waiting' && (
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[3.5px] bg-white/10"
              >
                <div
                  className="h-full origin-left transition-transform duration-1000 linear"
                  style={{
                    transform: `scaleX(${countdownRatio})`,
                    background: 'linear-gradient(90deg, #38BDF8 0%, #A78BFA 50%, #FFD426 100%)',
                  }}
                />
              </div>
            )}

            {/* Vault State 01: Menunggu Pembayaran (VA or QRIS) */}
            {currentStatus === 'waiting' && (
              <div className="relative z-10 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <PaymentBrandCharm method={activeMethod} />
                    <div className="min-w-0">
                      <p className="font-display text-sm font-extrabold text-white truncate">
                        {activeMethod.name}
                      </p>
                      <p className="font-mono text-[10.5px] text-white/65 truncate">
                        {credentialMode === 'va'
                          ? 'Verifikasi Otomatis · Virtual Account'
                          : 'Scan dari Aplikasi Bank / E-Wallet'}
                      </p>
                    </div>
                  </div>

                  <OriasBadge shape="shield" tone="glass" size="md" sparkle>
                    <span className="text-white/75 mr-1">Batas</span>
                    <span
                      data-testid={`${testId}-countdown`}
                      className="text-[#FFD426] font-extrabold tabular-nums"
                    >
                      {formatPaymentCountdown(secondsLeft)}
                    </span>
                  </OriasBadge>
                </div>

                {credentialMode === 'va' ? (
                  <div className="space-y-5">
                    {/* Virtual Account Illuminated Plinth */}
                    <div className="rounded-[18px] bg-white/[0.07] border border-white/15 p-4 sm:p-5 space-y-2.5 backdrop-blur-xs">
                      <p className="text-[11px] font-mono font-semibold text-white/65">
                        Nomor Virtual Account
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <p
                          data-testid={`${testId}-va-number`}
                          className="font-mono text-2xl sm:text-[30px] font-bold tracking-[0.06em] text-white tabular-nums select-all"
                        >
                          {formattedVa}
                        </p>
                        <OriasButton
                          variant="citrine"
                          size="sm"
                          data-testid={`${testId}-copy-va`}
                          onClick={() => handleCopyText(vaDigits, 'va')}
                        >
                          {copiedField === 'va' ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#065F46]" aria-hidden="true" />
                              <span>Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Salin Nomor VA</span>
                            </>
                          )}
                        </OriasButton>
                      </div>
                    </div>

                    {/* Exact Payable Nominal */}
                    <div className="rounded-[16px] bg-white/[0.05] border border-white/10 px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-mono text-white/60">Total Pembayaran</p>
                        <p
                          data-testid={`${testId}-va-amount`}
                          className="font-display text-2xl font-extrabold text-[#FFD426] tabular-nums mt-0.5"
                        >
                          {formattedTotal}
                        </p>
                      </div>
                      <button
                        type="button"
                        data-testid={`${testId}-copy-amount`}
                        onClick={() => handleCopyText(String(summary.totalIdr), 'amount')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/25 bg-white/10 text-xs font-bold text-white hover:bg-white/20 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {copiedField === 'amount' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                            <span>Nominal Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Salin Nominal</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Playful Bank Channel Switcher Strip */}
                    {vaBanks.length > 1 && (
                      <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-[11px] text-white/60">Ganti Bank VA</span>
                        <div className="flex flex-wrap items-center gap-2">
                          {vaBanks.map((bank) => {
                            const selected = bank.id === activeMethod.id;
                            const label = bank.name.replace(' Virtual Account', '');
                            return (
                              <button
                                key={bank.id}
                                type="button"
                                onClick={() => handleSwitchMethod(bank)}
                                className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                                  selected
                                    ? 'bg-white text-[#1A1429] shadow-[0_3px_0_rgba(147,210,255,0.75)] -translate-y-0.5'
                                    : 'bg-white/[0.06] text-white/75 border border-white/10 hover:text-white hover:bg-white/12'
                                }`}
                              >
                                <PaymentBrandCharm method={bank} size="sm" />
                                <span>{label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  /* QRIS Illuminated Porcelain Plinth inside Arcane Frame */
                  <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-7">
                    <div className="relative p-3 shrink-0">
                      {/* Precision Viewfinder Corner Brackets */}
                      <span aria-hidden="true" className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#FFD426]/90 rounded-tl-md" />
                      <span aria-hidden="true" className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#FFD426]/90 rounded-tr-md" />
                      <span aria-hidden="true" className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#FFD426]/90 rounded-bl-md" />
                      <span aria-hidden="true" className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#FFD426]/90 rounded-br-md" />

                      <div
                        data-testid={`${testId}-qris-box`}
                        className="rounded-[18px] bg-white p-3.5 shadow-[0_20px_40px_-14px_rgba(0,0,0,0.65)]"
                      >
                        <QrisMatrixSvg payload={qrisPayload} size={184} />
                      </div>
                    </div>

                    <div className="flex-1 w-full space-y-4 text-center sm:text-left">
                      <div>
                        <p className="font-mono text-[11px] text-white/60">Merchant Terdaftar</p>
                        <p className="font-display text-lg font-extrabold text-white mt-0.5">
                          Orias Studio
                        </p>
                        <p className="font-mono text-[11px] text-white/55 tabular-nums mt-0.5">
                          NMID · ID1026008841920
                        </p>
                      </div>

                      <div className="rounded-[14px] bg-white/[0.06] border border-white/12 px-4 py-3">
                        <p className="font-mono text-[11px] text-white/60">Total Scan QRIS</p>
                        <p
                          data-testid={`${testId}-qris-amount`}
                          className="font-display text-2xl font-extrabold text-[#FFD426] tabular-nums mt-0.5"
                        >
                          {formattedTotal}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-1">
                        <OriasButton
                          variant="citrine"
                          size="sm"
                          data-testid={`${testId}-download-qris`}
                          onClick={handleDownloadQrisSvg}
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Unduh QRIS</span>
                        </OriasButton>
                        <button
                          type="button"
                          onClick={() => handleCopyText(qrisPayload, 'qris')}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/25 bg-white/10 text-xs font-bold text-white hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {copiedField === 'qris' ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                              <span>String Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Salin Kode</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Vault State 02: Pembayaran Diterima */}
            {currentStatus === 'received' && (
              <div className="relative z-10 py-6 flex flex-col items-center text-center space-y-4">
                <div className="relative w-16 h-16 rounded-full bg-[#38BDF8]/18 border-2 border-[#38BDF8] flex items-center justify-center shadow-[0_0_28px_rgba(56,189,248,0.35)]">
                  <Check className="w-8 h-8 text-[#38BDF8] stroke-[2.5]" aria-hidden="true" />
                  <span className="absolute -top-1.5 -right-1">
                    <Star4Svg size={14} color="#FFD426" />
                  </span>
                </div>
                <div className="space-y-1.5">
                  <p className="font-mono text-xs text-[#93D2FF] tabular-nums">
                    REF-{orderId.replace('ORS-', '')}-OK · {stageTimes.received ?? createdClock}
                  </p>
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    Dana {formattedTotal} Diterima
                  </h3>
                  <p className="text-sm text-white/75 max-w-md">
                    Sistem mendeteksi pembayaran via {activeMethod.name}. Sedang meneruskan ke proses pengisian saldo.
                  </p>
                </div>
              </div>
            )}

            {/* Vault State 03: Proses */}
            {currentStatus === 'processing' && (
              <div className="relative z-10 py-4 flex flex-col items-center text-center space-y-4">
                <SettlementConduitSvg
                  methodLabel={activeMethod.name}
                  accountHandle={accountHandle}
                  currencyDelta={`+${summary.totalCurrency.toLocaleString('id-ID')} ${currencyName}`}
                />
                <div className="space-y-1.5">
                  <h3 className="font-display text-xl font-extrabold text-white">
                    Menambahkan {summary.totalCurrency.toLocaleString('id-ID')} {currencyName}
                  </h3>
                  <p className="text-sm text-white/75 max-w-md">
                    Menyinkronkan saldo ke akun {accountName} ({accountHandle}) secara realtime.
                  </p>
                </div>
              </div>
            )}

            {/* Vault State 04: Berhasil */}
            {currentStatus === 'success' && (
              <div className="relative z-10 py-2 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <PaymentCrystalCharm size={54} success />
                    <div>
                      <p className="font-mono text-xs font-bold text-[#6EE7B7]">
                        Transaksi Selesai · {stageTimes.success ?? createdClock}
                      </p>
                      <p className="font-display text-2xl sm:text-[28px] font-extrabold text-white tabular-nums mt-0.5">
                        +{summary.totalCurrency.toLocaleString('id-ID')} {currencyName}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[16px] bg-white/[0.08] border border-white/15 px-4 py-2.5 text-left sm:text-right">
                    <p className="font-mono text-[10.5px] text-white/65">Saldo Akun</p>
                    <p className="inline-flex items-center gap-1.5 font-display text-xl font-extrabold text-[#FFD426] tabular-nums">
                      <OriasBloopIcon size={20} />
                      <span>
                        {balance.toLocaleString('id-ID')} {currencyName}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <p className="text-white/60">ID Transaksi</p>
                    <p className="font-mono font-bold text-white tabular-nums mt-0.5">{orderId}</p>
                  </div>
                  <div>
                    <p className="text-white/60">Metode</p>
                    <p className="font-semibold text-white mt-0.5">{activeMethod.name}</p>
                  </div>
                  <div>
                    <p className="text-white/60">Total Dibayar</p>
                    <p className="font-mono font-bold text-white tabular-nums mt-0.5">{formattedTotal}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Clean Whitespace Section Below Vault: Payment Guide */}
          <div className="space-y-4 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Star4Svg size={11} color="#6F44EB" />
                <h3 className="font-display text-base font-extrabold text-[#1A1429]">
                  Cara Pembayaran
                </h3>
              </div>

              <OriasTabs<string>
                ariaLabel="Pilih saluran panduan pembayaran"
                value={activeInstructionGroup.id}
                onChange={setInstructionTab}
                size="xs"
                tabs={instructionGroups.map((g) => ({ id: g.id, label: g.label }))}
              />
            </div>

            <ol className="divide-y divide-[#EEF2F8] border-t border-b border-[#EEF2F8]">
              {activeInstructionGroup.steps.map((stepText, idx) => (
                <li key={idx} className="py-3.5 flex items-baseline gap-3.5 text-sm text-[#334155]">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-[#EFEAFE] text-[#5227CC] font-mono text-[11px] font-extrabold tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="leading-relaxed">{stepText}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* RIGHT COLUMN (5 cols): Sculpted Arcane Receipt Summary */}
        <aside
          className="relative lg:col-span-5 rounded-[24px] p-5 sm:p-6 space-y-5 overflow-hidden"
          style={{
            background: 'linear-gradient(155deg, #FFFFFF 0%, #FAF8FF 56%, #F3F8FF 100%)',
            border: '1.5px solid rgba(111, 68, 235, 0.28)',
            boxShadow: '0 20px 44px -30px rgba(82, 39, 204, 0.30)',
          }}
        >
          <ArcaneCornerBracket position="tl" stroke="#6F44EB" />
          <ArcaneCornerBracket position="br" stroke="#D97706" />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between gap-3 pt-1">
            <h3 className="font-display text-base font-extrabold text-[#1A1429]">
              Rincian Pesanan
            </h3>
            <OriasBadge shape="seal" tone="prism" size="sm">
              {orderId}
            </OriasBadge>
          </div>

          {/* Recipient Profile Card */}
          <div className="relative z-10 rounded-[16px] bg-white border border-[#DCE5F5] p-3.5 flex items-center justify-between gap-3 shadow-[0_2.5px_0_rgba(212,219,230,0.65)]">
            <div className="flex items-center gap-3 min-w-0">
              <OriasAvatar name={accountName} src={accountAvatarSrc} size="sm" />
              <div className="min-w-0">
                <p className="font-display text-sm font-extrabold text-[#1A1429] truncate">
                  {accountName}
                </p>
                <p className="font-mono text-[11px] text-[#64748B] truncate">
                  {accountHandle}
                </p>
              </div>
            </div>
            <OriasBadge shape="crown" tone="citrine" size="sm" sparkle>
              +{summary.totalCurrency.toLocaleString('id-ID')}
            </OriasBadge>
          </div>

          {/* Crystal Package Breakdown */}
          <div className="relative z-10 rounded-[18px] bg-white border border-[#E4ECF8] p-4 space-y-2.5 text-xs sm:text-[13px]">
            <dl className="space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#64748B]">Paket {currencyName}</dt>
                <dd className="inline-flex items-center gap-1 font-mono font-bold text-[#1A1429] tabular-nums">
                  <OriasBloopIcon size={14} />
                  <span>
                    {summary.baseAmount.toLocaleString('id-ID')} {currencyName}
                  </span>
                </dd>
              </div>
              {summary.packageBonus > 0 && (
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#64748B]">Bonus Paket</dt>
                  <dd className="inline-flex items-center gap-1 font-mono font-bold text-[#059669] tabular-nums">
                    <span>+</span>
                    <OriasBloopIcon size={14} />
                    <span>
                      {summary.packageBonus.toLocaleString('id-ID')} {currencyName}
                    </span>
                  </dd>
                </div>
              )}
              {summary.promoBonus > 0 && (
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#64748B]">Bonus Promo</dt>
                  <dd className="inline-flex items-center gap-1 font-mono font-bold text-[#D97706] tabular-nums">
                    <span>+</span>
                    <OriasBloopIcon size={14} />
                    <span>
                      {summary.promoBonus.toLocaleString('id-ID')} {currencyName}
                    </span>
                  </dd>
                </div>
              )}

              <div className="pt-2.5 border-t border-dashed border-[#DCE5F5] space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#64748B]">Harga Paket</dt>
                  <dd className="font-mono font-semibold text-[#1A1429] tabular-nums">
                    {formatRupiah(summary.subtotalIdr)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#64748B]">Biaya Layanan</dt>
                  <dd className="font-mono font-semibold text-[#1A1429] tabular-nums">
                    {formatRupiah(summary.feeIdr)}
                  </dd>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E4ECF8] flex items-baseline justify-between gap-3">
                <dt className="font-display text-sm font-extrabold text-[#1A1429]">
                  Total Bayar
                </dt>
                <dd
                  data-testid={`${testId}-summary-total`}
                  className="font-display text-xl font-extrabold text-[#5227CC] tabular-nums"
                >
                  {formattedTotal}
                </dd>
              </div>
            </dl>
          </div>

          {/* Primary Action & Stage Simulator Controls */}
          <div className="relative z-10 space-y-3">
            {currentStatus === 'waiting' && (
              <OriasButton
                variant="primary"
                size="md"
                onClick={handleStartLiveVerification}
                data-testid={`${testId}-verify-btn`}
                className="w-full"
              >
                <span>Saya Sudah Bayar</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </OriasButton>
            )}

            {(currentStatus === 'received' || currentStatus === 'processing') && (
              <OriasButton
                variant="ice"
                size="md"
                disabled
                className="w-full opacity-95"
              >
                <span>
                  {currentStatus === 'received'
                    ? 'Memverifikasi Pembayaran...'
                    : `Memproses Saldo ${currencyName}...`}
                </span>
              </OriasButton>
            )}

            {currentStatus === 'success' && (
              <div className="flex flex-col sm:flex-row gap-2.5">
                {onOpenShop && (
                  <OriasButton
                    variant="primary"
                    size="md"
                    onClick={onOpenShop}
                    className="flex-1"
                  >
                    <span>Ke Toko Skin</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </OriasButton>
                )}
                <OriasButton
                  variant="outline"
                  size="md"
                  onClick={() => handleJumpStage('waiting')}
                  data-testid={`${testId}-reset-btn`}
                  className={onOpenShop ? '' : 'w-full'}
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Transaksi Baru</span>
                </OriasButton>
              </div>
            )}

            {/* Quiet Stage Inspector Links for Library Preview */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-[11px] text-[#64748B]">
              <span>Pratinjau tahap:</span>
              {ORIAS_PAYMENT_STAGES.map((stage, i) => {
                const active = stage.id === currentStatus;
                return (
                  <span key={stage.id} className="inline-flex items-center gap-2">
                    {i > 0 && <span aria-hidden="true">·</span>}
                    <button
                      type="button"
                      data-testid={`${testId}-jump-${stage.id}`}
                      onClick={() => handleJumpStage(stage.id)}
                      className={`font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'text-[#5227CC] underline underline-offset-4'
                          : 'hover:text-[#1A1429]'
                      }`}
                    >
                      {stage.shortLabel}
                    </button>
                  </span>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
