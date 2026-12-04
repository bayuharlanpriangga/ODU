import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  Landmark,
  QrCode,
  RotateCcw,
} from 'lucide-react';
import { OriasAvatar } from '../../AvatarTag/OriasAvatar';
import { OriasButton } from '../../Buttons/OriasButton';
import {
  DEFAULT_ORIAS_PAYMENT_METHODS,
  DEFAULT_ORIAS_TOPUP_PACKAGES,
  computeTopUpCheckout,
  formatRupiah,
  type OriasTopUpCheckoutSummary,
  type OriasTopUpPackage,
  type OriasTopUpPaymentMethod,
} from '../../../tokens/skinShopUtils';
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
  type OriasPaymentEventLog,
  type OriasPaymentStatus,
} from '../../../tokens/paymentUtils';
import type { OriasTopUpCompletePayload } from './OriasTopUpLayout';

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
  /** Currency display label (default `'Kristal'`) */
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
      viewBox="0 0 420 124"
      fill="none"
      className="w-full max-w-[420px] h-auto"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-beam`} x1="68" y1="54" x2="352" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>

      {/* Conduit Rail */}
      <line x1="74" y1="52" x2="346" y2="52" stroke="rgba(255,255,255,0.14)" strokeWidth="3" strokeLinecap="round" />
      <line
        x1="74"
        y1="52"
        x2="346"
        y2="52"
        stroke={`url(#${uid}-beam)`}
        strokeWidth="3"
        strokeDasharray="10 8"
        strokeLinecap="round"
      />

      {/* Left Node: Payment Gateway */}
      <circle cx="62" cy="52" r="24" fill="rgba(56,189,248,0.14)" stroke="#38BDF8" strokeWidth="1.6" />
      <circle cx="62" cy="52" r="7" fill="#38BDF8" />
      <text x="62" y="96" textAnchor="middle" fill="rgba(255,255,255,0.72)" fontSize="10" fontFamily="monospace">
        {methodLabel.slice(0, 14)}
      </text>

      {/* Center Node: Active Minting Crystal */}
      <circle cx="210" cy="52" r="28" fill="rgba(167,139,250,0.16)" stroke="#A78BFA" strokeWidth="1.6" />
      <path d="M 210 35 L 222 52 L 210 69 L 198 52 Z" fill="#FFD426" stroke="#FFFFFF" strokeWidth="1.4" />
      <text x="210" y="98" textAnchor="middle" fill="#FFD426" fontSize="11" fontWeight="700" fontFamily="monospace">
        {currencyDelta}
      </text>

      {/* Right Node: Recipient Ledger */}
      <circle cx="358" cy="52" r="24" fill="rgba(52,211,153,0.14)" stroke="#34D399" strokeWidth="1.6" />
      <circle cx="358" cy="52" r="7" fill="#34D399" />
      <text x="358" y="96" textAnchor="middle" fill="rgba(255,255,255,0.72)" fontSize="10" fontFamily="monospace">
        {accountHandle}
      </text>
    </svg>
  );
}

/**
 * OriasPaymentLayout — Editorial Fintech Real-Time Checkout & Transaction Tracker
 * Records live timestamps across: Menunggu Pembayaran -> Pembayaran Diterima -> Proses -> Berhasil
 * and displays segmented Virtual Account numbers or deterministic vector QRIS codes.
 */
export function OriasPaymentLayout({
  orderId = 'ORS-884102',
  packageItem = DEFAULT_ORIAS_TOPUP_PACKAGES[3],
  paymentMethod: propMethod,
  summary: propSummary,
  paymentMethods = DEFAULT_ORIAS_PAYMENT_METHODS,
  currencyName = 'Kristal',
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
  const [logs, setLogs] = useState<OriasPaymentEventLog[]>(() => [
    {
      id: 'init-1',
      status: 'waiting',
      title: 'Tagihan diterbitkan',
      detail: `Kode pembayaran ${orderId} aktif selama ${Math.round(countdownSeconds / 60)} menit.`,
      timestamp: formatPaymentClock(),
    },
    {
      id: 'init-2',
      status: 'waiting',
      title: 'Menunggu pembayaran',
      detail: 'Memantau kanal pembayaran secara otomatis.',
      timestamp: formatPaymentClock(),
    },
  ]);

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
    setLogs([
      {
        id: `init-${orderId}-1`,
        status: 'waiting',
        title: 'Tagihan diterbitkan',
        detail: `${defaultMethod.name} siap menerima pembayaran ${formatRupiah(summary.totalIdr)}.`,
        timestamp: now,
      },
      {
        id: `init-${orderId}-2`,
        status: 'waiting',
        title: 'Menunggu pembayaran',
        detail: 'Siap mendeteksi konfirmasi secara realtime.',
        timestamp: now,
      },
    ]);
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

      const entryByStatus: Record<OriasPaymentStatus, { title: string; detail: string }> = {
        waiting: {
          title: 'Menunggu pembayaran',
          detail: `${activeMethod.name} aktif (${formattedTotal}).`,
        },
        received: {
          title: 'Pembayaran diterima',
          detail: `Dana ${formattedTotal} terdeteksi melalui ${activeMethod.name}.`,
        },
        processing: {
          title: 'Memproses pengisian saldo',
          detail: `Menyiapkan +${summary.totalCurrency.toLocaleString('id-ID')} ${currencyName} untuk ${accountHandle}.`,
        },
        success: {
          title: 'Transaksi berhasil',
          detail: `+${summary.totalCurrency.toLocaleString('id-ID')} ${currencyName} telah masuk ke akun.`,
        },
      };

      const entry = entryByStatus[nextStatus];
      setLogs((prev) => [
        ...prev,
        {
          id: `${nextStatus}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          status: nextStatus,
          title: entry.title,
          detail: entry.detail,
          timestamp: now,
        },
      ]);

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
      accountHandle,
      activeMethod,
      controlledStatus,
      currencyName,
      formattedTotal,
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
      setLogs([
        {
          id: `reset-${Date.now()}`,
          status: 'waiting',
          title: 'Tagihan diperbarui',
          detail: `Menunggu pembayaran baru via ${activeMethod.name}.`,
          timestamp: now,
        },
      ]);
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
    const now = formatPaymentClock();
    setLogs((prev) => [
      ...prev,
      {
        id: `method-${Date.now()}`,
        status: 'waiting',
        title: `Metode diubah ke ${nextMethod.name}`,
        detail:
          nextMethod.group === 'va'
            ? `Nomor Virtual Account baru diterbitkan.`
            : `Kode QRIS diperbarui untuk ${nextMethod.name}.`,
        timestamp: now,
      },
    ]);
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
    processing: 'Memproses Saldo Kristal',
    success: 'Pembayaran Berhasil',
  };

  return (
    <div
      data-testid={testId}
      className={`relative w-full rounded-[28px] bg-white border border-[#DCE5F5] shadow-[0_24px_60px_-34px_rgba(82,39,204,0.20)] overflow-hidden ${className}`}
    >
      {/* 1. Editorial Header */}
      <header className="px-6 sm:px-9 pt-6 pb-5 border-b border-[#E8EFFA] flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11.5px] text-[#64748B] tabular-nums">
            <span className="font-semibold text-[#1A1429]">{orderId}</span>
            <span aria-hidden="true">·</span>
            <span>Dibuat {createdClock}</span>
            <span aria-hidden="true">·</span>
            <span>{activeMethod.name}</span>
          </div>
          <h2
            data-testid={`${testId}-headline`}
            className="font-display text-2xl sm:text-[28px] font-extrabold text-[#1A1429] tracking-tight leading-tight"
          >
            {stageHeadline[currentStatus]}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {currentStatus === 'waiting' && (
            <div
              role="group"
              aria-label="Pilih tampilan instrumen pembayaran"
              className="inline-flex items-center p-1 rounded-xl bg-[#F3F5FA] border border-[#E2E8F2]"
            >
              <button
                type="button"
                data-testid={`${testId}-mode-qris`}
                onClick={() => handleSwitchMethod(qrisMethod)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  credentialMode === 'qris'
                    ? 'bg-white text-[#1A1429] shadow-sm'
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
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  credentialMode === 'va'
                    ? 'bg-white text-[#1A1429] shadow-sm'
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
      </header>

      {/* 2. Real-Time 4-Stage Kinetic Progress Rail */}
      <section
        aria-label="Status transaksi realtime"
        data-testid={`${testId}-stage-rail`}
        className="px-6 sm:px-9 py-5 bg-[#FAFBFD] border-b border-[#E8EFFA]"
      >
        <div className="relative">
          {/* Desktop Continuous Rail Track */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-4 left-4 right-4 h-[2px] bg-[#E2E8F2]"
          >
            <div
              className="h-full origin-left transition-transform duration-500 ease-out"
              style={{
                transform: `scaleX(${railProgressRatio})`,
                backgroundColor: currentStatus === 'success' ? '#10B981' : '#5227CC',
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
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[#5227CC]/20 animate-ping"
                      />
                    )}
                    <span
                      className={`relative z-10 inline-flex items-center justify-center w-8 h-8 rounded-full font-mono text-xs font-bold tabular-nums transition-colors duration-200 ${
                        isCompleted
                          ? currentStatus === 'success'
                            ? 'bg-[#10B981] text-white'
                            : 'bg-[#5227CC] text-white'
                          : isActive
                            ? 'bg-white border-2 border-[#5227CC] text-[#5227CC]'
                            : 'bg-white border border-[#CBD5E1] text-[#94A3B8]'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                      ) : (
                        stage.step
                      )}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <p
                      className={`font-display text-xs sm:text-[13px] font-bold leading-snug ${
                        isCompleted || isActive ? 'text-[#1A1429]' : 'text-[#94A3B8]'
                      }`}
                    >
                      {stage.label}
                    </p>
                    <p className="font-mono text-[10.5px] text-[#64748B] tabular-nums mt-0.5">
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
      <div className="p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN (7 cols): Cosmic Obsidian Vault + Clean Editorial Guide */}
        <div className="lg:col-span-7 space-y-7">
          {/* Dominant Focal Anchor: Cosmic Obsidian Credential Vault */}
          <div
            data-testid={`${testId}-vault`}
            className="relative rounded-[24px] overflow-hidden text-white p-6 sm:p-8"
            style={{
              background:
                currentStatus === 'success'
                  ? 'linear-gradient(155deg, #07221B 0%, #0D2D24 55%, #0F172A 100%)'
                  : 'linear-gradient(155deg, #0D091D 0%, #171033 58%, #0E172E 100%)',
              boxShadow: '0 24px 48px -26px rgba(15, 10, 30, 0.72)',
            }}
          >
            {/* Subtle Ambient Radial Mesh */}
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

            {/* Top Live Countdown Hairline Progress */}
            {currentStatus === 'waiting' && (
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[3px] bg-white/10"
              >
                <div
                  className="h-full origin-left transition-transform duration-1000 linear"
                  style={{
                    transform: `scaleX(${countdownRatio})`,
                    background: 'linear-gradient(90deg, #38BDF8 0%, #FFD426 100%)',
                  }}
                />
              </div>
            )}

            {/* Vault State 01: Menunggu Pembayaran (VA or QRIS) */}
            {currentStatus === 'waiting' && (
              <div className="relative z-10 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-white/65">
                      {credentialMode === 'va'
                        ? `${activeMethod.name} · Verifikasi Otomatis`
                        : `${activeMethod.name} · Scan dari Aplikasi Bank / E-Wallet`}
                    </p>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[11px] text-white/60">Sisa waktu</span>
                    <span
                      data-testid={`${testId}-countdown`}
                      className="font-mono text-base font-bold tracking-tight text-[#FFD426] tabular-nums"
                    >
                      {formatPaymentCountdown(secondsLeft)}
                    </span>
                  </div>
                </div>

                {credentialMode === 'va' ? (
                  <div className="space-y-6">
                    {/* Virtual Account Segmented Number Display */}
                    <div className="space-y-2.5">
                      <p className="text-xs text-white/60">Nomor Virtual Account</p>
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <p
                          data-testid={`${testId}-va-number`}
                          className="font-mono text-2xl sm:text-[31px] font-bold tracking-[0.06em] text-white tabular-nums select-all"
                        >
                          {formattedVa}
                        </p>
                        <button
                          type="button"
                          data-testid={`${testId}-copy-va`}
                          onClick={() => handleCopyText(vaDigits, 'va')}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-[#1A1429] text-xs font-bold hover:bg-[#F1F5F9] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {copiedField === 'va' ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
                              <span>Tersalin</span>
                            </>
                          ) : (
                            <span>Salin Nomor VA</span>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Exact Payable Nominal */}
                    <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-xs text-white/60">Total Pembayaran</p>
                        <p
                          data-testid={`${testId}-va-amount`}
                          className="font-display text-2xl font-extrabold text-white tabular-nums mt-0.5"
                        >
                          {formattedTotal}
                        </p>
                      </div>
                      <button
                        type="button"
                        data-testid={`${testId}-copy-amount`}
                        onClick={() => handleCopyText(String(summary.totalIdr), 'amount')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/20 bg-white/5 text-xs font-semibold text-white/90 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {copiedField === 'amount' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                            <span>Nominal Tersalin</span>
                          </>
                        ) : (
                          <span>Salin Nominal</span>
                        )}
                      </button>
                    </div>

                    {/* Bank Channel Switcher Strip */}
                    {vaBanks.length > 1 && (
                      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs text-white/55">Ganti Bank VA</span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {vaBanks.map((bank) => {
                            const selected = bank.id === activeMethod.id;
                            const label = bank.name.replace(' Virtual Account', '');
                            return (
                              <button
                                key={bank.id}
                                type="button"
                                onClick={() => handleSwitchMethod(bank)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                                  selected
                                    ? 'bg-white/18 text-white border border-white/30'
                                    : 'text-white/65 hover:text-white hover:bg-white/8'
                                }`}
                              >
                                {label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  /* QRIS Illuminated Porcelain Plinth inside Obsidian Frame */
                  <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
                    <div className="relative p-3 shrink-0">
                      {/* Precision Viewfinder Corner Brackets */}
                      <span aria-hidden="true" className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#FFD426]/85 rounded-tl-md" />
                      <span aria-hidden="true" className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#FFD426]/85 rounded-tr-md" />
                      <span aria-hidden="true" className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#FFD426]/85 rounded-bl-md" />
                      <span aria-hidden="true" className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#FFD426]/85 rounded-br-md" />

                      <div
                        data-testid={`${testId}-qris-box`}
                        className="rounded-[18px] bg-white p-3.5 shadow-[0_20px_40px_-14px_rgba(0,0,0,0.65)]"
                      >
                        <QrisMatrixSvg payload={qrisPayload} size={184} />
                      </div>
                    </div>

                    <div className="flex-1 w-full space-y-4 text-center sm:text-left">
                      <div>
                        <p className="text-xs text-white/60">Merchant Terdaftar</p>
                        <p className="font-display text-lg font-bold text-white mt-0.5">
                          Orias Studio
                        </p>
                        <p className="font-mono text-[11px] text-white/55 tabular-nums mt-0.5">
                          NMID · ID1026008841920
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/10">
                        <p className="text-xs text-white/60">Total Scan QRIS</p>
                        <p
                          data-testid={`${testId}-qris-amount`}
                          className="font-display text-2xl font-extrabold text-[#FFD426] tabular-nums mt-0.5"
                        >
                          {formattedTotal}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-1">
                        <button
                          type="button"
                          data-testid={`${testId}-download-qris`}
                          onClick={handleDownloadQrisSvg}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-[#1A1429] text-xs font-bold hover:bg-[#F1F5F9] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Unduh QRIS</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyText(qrisPayload, 'qris')}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/20 bg-white/5 text-xs font-semibold text-white/90 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {copiedField === 'qris' ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                              <span>String Tersalin</span>
                            </>
                          ) : (
                            <span>Salin Kode</span>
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
                <div className="w-16 h-16 rounded-full bg-[#38BDF8]/15 border-2 border-[#38BDF8] flex items-center justify-center">
                  <Check className="w-8 h-8 text-[#38BDF8]" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <p className="font-mono text-xs text-[#38BDF8] tabular-nums">
                    REF-{orderId.replace('ORS-', '')}-OK · {stageTimes.received ?? createdClock}
                  </p>
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    Dana {formattedTotal} Diterima
                  </h3>
                  <p className="text-sm text-white/70 max-w-md">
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
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-extrabold text-white">
                    Menambahkan {summary.totalCurrency.toLocaleString('id-ID')} {currencyName}
                  </h3>
                  <p className="text-sm text-white/70 max-w-md">
                    Menyinkronkan saldo ke akun {accountName} ({accountHandle}) secara realtime.
                  </p>
                </div>
              </div>
            )}

            {/* Vault State 04: Berhasil */}
            {currentStatus === 'success' && (
              <div className="relative z-10 py-3 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-[#10B981]/20 border-2 border-[#34D399] flex items-center justify-center shrink-0">
                      <Check className="w-7 h-7 text-[#34D399] stroke-[2.5]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#6EE7B7]">
                        Transaksi Selesai · {stageTimes.success ?? createdClock}
                      </p>
                      <p className="font-display text-2xl sm:text-[28px] font-extrabold text-white tabular-nums mt-0.5">
                        +{summary.totalCurrency.toLocaleString('id-ID')} {currencyName}
                      </p>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-xs text-white/60">Saldo Akun</p>
                    <p className="font-display text-xl font-extrabold text-[#FFD426] tabular-nums">
                      {balance.toLocaleString('id-ID')} {currencyName}
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <p className="text-white/55">ID Transaksi</p>
                    <p className="font-mono font-bold text-white tabular-nums mt-0.5">{orderId}</p>
                  </div>
                  <div>
                    <p className="text-white/55">Metode</p>
                    <p className="font-semibold text-white mt-0.5">{activeMethod.name}</p>
                  </div>
                  <div>
                    <p className="text-white/55">Total Dibayar</p>
                    <p className="font-mono font-bold text-white tabular-nums mt-0.5">{formattedTotal}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Clean Whitespace Section Below Vault: Payment Guide (NO Nested Cards) */}
          <div className="space-y-4 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-base font-extrabold text-[#1A1429]">
                Cara Pembayaran
              </h3>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F3F5FA]">
                {instructionGroups.map((group) => {
                  const active = group.id === activeInstructionGroup.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setInstructionTab(group.id)}
                      className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white text-[#1A1429] shadow-sm'
                          : 'text-[#64748B] hover:text-[#1A1429]'
                      }`}
                    >
                      {group.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <ol className="divide-y divide-[#EEF2F8] border-t border-b border-[#EEF2F8]">
              {activeInstructionGroup.steps.map((stepText, idx) => (
                <li key={idx} className="py-3.5 flex items-baseline gap-4 text-sm text-[#334155]">
                  <span className="font-mono text-xs font-bold text-[#5227CC] tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="leading-relaxed">{stepText}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* RIGHT COLUMN (5 cols): Order Summary + Real-Time Activity Stream */}
        <aside className="lg:col-span-5 rounded-[24px] border border-[#E2E9F6] bg-[#FAFBFD] p-6 space-y-6">
          {/* Recipient & Order Breakdown */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-base font-extrabold text-[#1A1429]">
                Rincian Pesanan
              </h3>
              <span className="font-mono text-[11px] font-semibold text-[#64748B] tabular-nums">
                {orderId}
              </span>
            </div>

            <div className="flex items-center gap-3 pb-4 border-b border-[#E6ECF7]">
              <OriasAvatar name={accountName} src={accountAvatarSrc} size="sm" />
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-[#1A1429] truncate">
                  {accountName}
                </p>
                <p className="font-mono text-[11px] text-[#64748B] truncate">
                  {accountHandle}
                </p>
              </div>
            </div>

            <dl className="space-y-2.5 text-xs sm:text-[13px]">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#64748B]">Paket {currencyName}</dt>
                <dd className="font-mono font-bold text-[#1A1429] tabular-nums">
                  {summary.baseAmount.toLocaleString('id-ID')} {currencyName}
                </dd>
              </div>
              {summary.packageBonus > 0 && (
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#64748B]">Bonus Paket</dt>
                  <dd className="font-mono font-bold text-[#059669] tabular-nums">
                    +{summary.packageBonus.toLocaleString('id-ID')} {currencyName}
                  </dd>
                </div>
              )}
              {summary.promoBonus > 0 && (
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#64748B]">Bonus Promo</dt>
                  <dd className="font-mono font-bold text-[#D97706] tabular-nums">
                    +{summary.promoBonus.toLocaleString('id-ID')} {currencyName}
                  </dd>
                </div>
              )}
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
              <div className="pt-3 border-t border-dashed border-[#DCE5F5] flex items-baseline justify-between gap-3">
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

          {/* Real-Time Activity Stream */}
          <div className="pt-5 border-t border-[#E6ECF7] space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-sm font-extrabold text-[#1A1429]">
                Rekaman Aktivitas Realtime
              </h3>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#64748B]">
                {currentStatus !== 'success' && (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"
                  />
                )}
                <span>{currentStatus === 'success' ? 'Terekam' : 'Live'}</span>
              </span>
            </div>

            <ol
              data-testid={`${testId}-activity-log`}
              className="relative space-y-3.5 pl-4 before:content-[''] before:absolute before:left-[5px] before:top-1.5 before:bottom-1.5 before:w-px before:bg-[#DCE5F5]"
            >
              {logs.map((item, idx) => {
                const isLatest = idx === logs.length - 1;
                return (
                  <li key={item.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-4 top-1.5 w-2.5 h-2.5 rounded-full border-2 border-[#FAFBFD] ${
                        item.status === 'success'
                          ? 'bg-[#10B981]'
                          : isLatest
                            ? 'bg-[#5227CC]'
                            : 'bg-[#94A3B8]'
                      }`}
                    />
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-xs font-bold text-[#1A1429] leading-snug">
                        {item.title}
                      </p>
                      <span className="font-mono text-[10.5px] text-[#64748B] tabular-nums shrink-0">
                        {item.timestamp}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[#64748B] leading-snug mt-0.5">
                      {item.detail}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Primary Action & Stage Simulator Controls */}
          <div className="pt-4 border-t border-[#E6ECF7] space-y-3">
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
                className="w-full opacity-90"
              >
                <span>
                  {currentStatus === 'received'
                    ? 'Memverifikasi Pembayaran...'
                    : 'Memproses Saldo Kristal...'}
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
                      className={`font-medium transition-colors cursor-pointer whitespace-nowrap ${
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
