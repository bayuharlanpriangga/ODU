import React, { useState } from 'react';
import {
  normalizeScanCode,
  type OriasScanMode,
  type OriasScanStatus,
} from '../../lib/utils/SecurityScan/securityScan';
import { OriasButton } from '../Buttons/OriasButton';
import { OriasInput } from '../Forms/OriasInput';
import { OriasTabs } from '../Tabs/OriasTabs';

export interface OriasScanFrameProps {
  /** Target viewfinder geometry: 'barcode' (wide) or 'qr' (square) */
  mode?: OriasScanMode;
  /** Visual scanner state */
  status?: OriasScanStatus;
  /** Optional header title inside the crystal top rail */
  title?: string;
  /** Helper caption shown inside the lower viewport */
  subtitle?: string;
  /** Custom status label (overrides default label per status) */
  statusMessage?: string;
  /** Last scanned code shown in a glowing monospace pill */
  detectedCode?: string;
  /** Whether camera flash / torch is active */
  torchOn?: boolean;
  /** Toggle flash/torch callback (renders Flash button when provided) */
  onToggleTorch?: () => void;
  /** Switch camera callback (renders Flip Camera button when provided) */
  onSwitchCamera?: () => void;
  /** Allow toggling inline manual SKU / code entry drawer */
  allowManualInput?: boolean;
  /** Placeholder text for manual code entry */
  manualPlaceholder?: string;
  /** Callback fired when user submits a manual code */
  onManualSubmit?: (code: string) => void;
  /** Optional mode switcher inside the top crystal rail */
  onModeChange?: (mode: OriasScanMode) => void;
  /** Optional live camera feed (e.g. `<video autoPlay playsInline muted />`) */
  children?: React.ReactNode;
  className?: string;
  testId?: string;
}

const DEFAULT_STATUS_LABELS: Record<OriasScanStatus, string> = {
  idle: 'Siap Memindai',
  scanning: 'Memindai Kode...',
  success: 'Kode Terbaca!',
  error: 'Kode Tidak Dikenal',
};

const SCAN_MODE_TABS: readonly { id: OriasScanMode; label: string }[] = [
  { id: 'barcode', label: 'Barcode' },
  { id: 'qr', label: 'QR / QRIS' },
];

function SparkleStar({
  size = 12,
  color = '#FFD426',
  className = '',
  style,
}: {
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path
        d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z"
        fill={color}
      />
    </svg>
  );
}

export function OriasScanFrame({
  mode = 'barcode',
  status = 'scanning',
  title = 'Pemindai Kasir Orias',
  subtitle,
  statusMessage,
  detectedCode,
  torchOn = false,
  onToggleTorch,
  onSwitchCamera,
  allowManualInput = true,
  manualPlaceholder = 'Ketik kode SKU / barcode...',
  onManualSubmit,
  onModeChange,
  children,
  className = '',
  testId,
}: OriasScanFrameProps) {
  const [manualOpen, setManualOpen] = useState(false);
  const [manualDraft, setManualDraft] = useState('');

  const isBarcode = mode === 'barcode';
  const resolvedStatusText = statusMessage ?? DEFAULT_STATUS_LABELS[status];
  const resolvedSubtitle =
    subtitle ??
    (isBarcode
      ? 'Arahkan garis barcode produk tepat di dalam bingkai prisma.'
      : 'Posisikan kode QR atau QRIS di tengah kotak bintang.');

  const shellToneClass =
    status === 'success'
      ? 'orias-scan-shell-success'
      : status === 'error'
        ? 'orias-scan-shell-error'
        : '';

  const cornerColors =
    status === 'success'
      ? ['#38D189', '#49A6F2', '#FFD426', '#38D189']
      : status === 'error'
        ? ['#FF5A5F', '#FF8A65', '#FFD426', '#FF5A5F']
        : ['#9D7BFF', '#49A6F2', '#FFD426', '#67E8F9'];

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = normalizeScanCode(manualDraft);
    if (!cleaned) return;
    onManualSubmit?.(cleaned);
    setManualDraft('');
    setManualOpen(false);
  };

  return (
    <div
      data-testid={testId}
      data-scan-mode={mode}
      data-scan-status={status}
      className={`orias-scan-shell w-full ${shellToneClass} ${className}`}
    >
      <div className="orias-scan-inner">
        {/* Top Orias Crystal Header Rail */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#E3EAF7] bg-white/90 px-4 py-3 backdrop-blur-sm">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className={`relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                status === 'success'
                  ? 'border-[#A7F3D0] bg-[#EAFFF4] text-[#15803D]'
                  : status === 'error'
                    ? 'border-[#FECACA] bg-[#FFF1F2] text-[#E11D48]'
                    : 'border-[#DDD2FF] bg-gradient-to-br from-[#F4EEFF] via-[#EAF6FF] to-[#FFFBEA] text-[#5227CC]'
              }`}
            >
              <SparkleStar
                size={15}
                color={
                  status === 'success'
                    ? '#27C47D'
                    : status === 'error'
                      ? '#FF5A5F'
                      : '#5227CC'
                }
              />
              <span
                className={`absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white ${
                  status === 'success'
                    ? 'bg-[#27C47D]'
                    : status === 'error'
                      ? 'bg-[#FF5A5F]'
                      : status === 'scanning'
                        ? 'animate-pulse bg-[#49A6F2]'
                        : 'bg-[#9D7BFF]'
                }`}
              />
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-[13.5px] font-bold tracking-tight text-[#1A1429]">
                {title}
              </p>
              <p
                className={`truncate text-[11.5px] font-semibold ${
                  status === 'success'
                    ? 'text-[#15803D]'
                    : status === 'error'
                      ? 'text-[#E11D48]'
                      : 'text-[#545A6E]'
                }`}
              >
                {resolvedStatusText}
              </p>
            </div>
          </div>

          {onModeChange ? (
            <OriasTabs<OriasScanMode>
              ariaLabel="Pilih mode pemindaian"
              size="xs"
              value={mode}
              onChange={onModeChange}
              tabs={SCAN_MODE_TABS}
            />
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E6FF] bg-[#F0F7FF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0A549E]">
              <SparkleStar size={10} color="#FFD426" />
              {isBarcode ? 'Barcode' : 'QR'}
            </span>
          )}
        </div>

        {/* Inset Cosmic Crystal Viewfinder Lens */}
        <div className="p-3.5 sm:p-4">
          <div className="orias-scan-viewport orias-scan-grid-bg relative flex min-h-[280px] flex-col items-center justify-center px-5 py-7 sm:min-h-[304px]">
            {/* Optional live camera stream slot */}
            {children && (
              <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                {children}
                <div className="absolute inset-0 bg-[#120A2A]/35" />
              </div>
            )}

            {/* Torch Ambient Glow */}
            {torchOn && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_45%,rgba(255,222,89,0.22),transparent_62%)]"
              />
            )}

            {/* Floating Stardust Sparkles */}
            <SparkleStar
              size={12}
              color="#FFD426"
              className="orias-scan-sparkle absolute left-[11%] top-[16%] z-10"
              style={{ animationDelay: '0s' }}
            />
            <SparkleStar
              size={9}
              color="#49A6F2"
              className="orias-scan-sparkle absolute right-[13%] top-[20%] z-10"
              style={{ animationDelay: '0.7s' }}
            />
            <SparkleStar
              size={10}
              color="#C4B5FD"
              className="orias-scan-sparkle absolute bottom-[22%] left-[15%] z-10"
              style={{ animationDelay: '1.3s' }}
            />
            <SparkleStar
              size={11}
              color="#FFD426"
              className="orias-scan-sparkle absolute bottom-[18%] right-[12%] z-10"
              style={{ animationDelay: '1.9s' }}
            />

            {/* Centered Reticle */}
            <div
              className={`orias-scan-reticle relative z-10 flex items-center justify-center rounded-2xl ${
                isBarcode
                  ? 'h-[136px] w-full max-w-[296px]'
                  : 'h-[208px] w-[208px]'
              }`}
            >
              {/* Subtle luminous backdrop inside reticle */}
              <div
                aria-hidden="true"
                className={`absolute inset-1 rounded-xl border border-white/10 transition-colors duration-300 ${
                  status === 'success'
                    ? 'bg-[#38D189]/12'
                    : status === 'error'
                      ? 'bg-[#FF5A5F]/14'
                      : 'bg-white/[0.04]'
                }`}
              />

              {/* Default Celestial Hologram Target when no camera <video> is passed */}
              {!children && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none relative z-[2] flex items-center justify-center opacity-55"
                >
                  {isBarcode ? (
                    <svg
                      width="184"
                      height="68"
                      viewBox="0 0 184 68"
                      fill="none"
                    >
                      <g fill="#E9E4FF">
                        <rect x="6" y="8" width="4" height="52" rx="1.5" />
                        <rect x="14" y="8" width="2" height="52" rx="1" />
                        <rect x="20" y="8" width="6" height="52" rx="1.5" />
                        <rect x="31" y="8" width="2.5" height="52" rx="1" />
                        <rect x="38" y="8" width="5" height="52" rx="1.5" />
                        <rect x="47" y="8" width="2" height="52" rx="1" />
                        <rect x="54" y="8" width="7" height="52" rx="1.5" />
                        <rect x="65" y="8" width="3" height="52" rx="1" />
                        <rect x="73" y="8" width="2" height="52" rx="1" />
                        <rect x="79" y="8" width="6" height="52" rx="1.5" />
                        <rect x="90" y="8" width="3" height="52" rx="1" />
                        <rect x="97" y="8" width="5" height="52" rx="1.5" />
                        <rect x="106" y="8" width="2" height="52" rx="1" />
                        <rect x="113" y="8" width="7" height="52" rx="1.5" />
                        <rect x="125" y="8" width="2.5" height="52" rx="1" />
                        <rect x="132" y="8" width="4" height="52" rx="1.5" />
                        <rect x="141" y="8" width="6" height="52" rx="1.5" />
                        <rect x="152" y="8" width="2" height="52" rx="1" />
                        <rect x="158" y="8" width="5" height="52" rx="1.5" />
                        <rect x="168" y="8" width="3" height="52" rx="1" />
                        <rect x="174" y="8" width="4" height="52" rx="1.5" />
                      </g>
                    </svg>
                  ) : (
                    <svg
                      width="116"
                      height="116"
                      viewBox="0 0 116 116"
                      fill="none"
                    >
                      <g
                        stroke="#E9E4FF"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="10" y="10" width="30" height="30" rx="6" />
                        <rect
                          x="19"
                          y="19"
                          width="12"
                          height="12"
                          rx="2.5"
                          fill="#E9E4FF"
                        />
                        <rect x="76" y="10" width="30" height="30" rx="6" />
                        <rect
                          x="85"
                          y="19"
                          width="12"
                          height="12"
                          rx="2.5"
                          fill="#E9E4FF"
                        />
                        <rect x="10" y="76" width="30" height="30" rx="6" />
                        <rect
                          x="19"
                          y="85"
                          width="12"
                          height="12"
                          rx="2.5"
                          fill="#E9E4FF"
                        />
                      </g>
                      <g fill="#E9E4FF">
                        <rect x="52" y="14" width="10" height="10" rx="2.5" />
                        <rect x="52" y="30" width="10" height="10" rx="2.5" />
                        <rect x="14" y="52" width="10" height="10" rx="2.5" />
                        <rect x="30" y="52" width="10" height="10" rx="2.5" />
                        <rect
                          x="52"
                          y="52"
                          width="12"
                          height="12"
                          rx="3"
                          fill="#FFD426"
                        />
                        <rect x="72" y="52" width="10" height="10" rx="2.5" />
                        <rect x="92" y="52" width="10" height="10" rx="2.5" />
                        <rect x="52" y="74" width="10" height="10" rx="2.5" />
                        <rect x="70" y="74" width="12" height="12" rx="3" />
                        <rect x="90" y="74" width="12" height="12" rx="3" />
                        <rect x="52" y="92" width="16" height="10" rx="2.5" />
                        <rect x="82" y="92" width="20" height="10" rx="2.5" />
                      </g>
                    </svg>
                  )}
                </div>
              )}

              {/* 4 Glowing Prism Corner Brackets */}
              <div
                aria-hidden="true"
                className="orias-scan-corner-group pointer-events-none absolute inset-0 z-10"
              >
                {/* Top-Left */}
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 34 34"
                  fill="none"
                  className="absolute -left-1 -top-1"
                >
                  <path
                    d="M4 28V12C4 7.58172 7.58172 4 12 4H28"
                    stroke={cornerColors[0]}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
                {/* Top-Right */}
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 34 34"
                  fill="none"
                  className="absolute -right-1 -top-1"
                >
                  <path
                    d="M6 4H22C26.4183 4 30 7.58172 30 12V28"
                    stroke={cornerColors[1]}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
                {/* Bottom-Left */}
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 34 34"
                  fill="none"
                  className="absolute -bottom-1 -left-1"
                >
                  <path
                    d="M4 6V22C4 26.4183 7.58172 30 12 30H28"
                    stroke={cornerColors[2]}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
                {/* Bottom-Right */}
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 34 34"
                  fill="none"
                  className="absolute -bottom-1 -right-1"
                >
                  <path
                    d="M6 30H22C26.4183 30 30 26.4183 30 22V6"
                    stroke={cornerColors[3]}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Enchanted 4-Color Prism Laser Beam */}
              {status === 'scanning' && (
                <div aria-hidden="true" className="orias-scan-beam z-20" />
              )}

              {/* Celebratory Success Overlay (Absolute dead-center ON TOP of barcode/QR) */}
              {status === 'success' && (
                <div className="pointer-events-none absolute inset-1 z-30 flex items-center justify-center rounded-xl bg-[#100826]/45 backdrop-blur-[2px]">
                  <div className="orias-scan-seal-pop relative flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#FFF2A6] bg-gradient-to-br from-[#27C47D] via-[#34D399] to-[#49A6F2] shadow-[0_12px_28px_-6px_rgba(39,196,125,0.75)]">
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M5.5 12.5L10 17L18.5 7.5"
                        stroke="#FFFFFF"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <SparkleStar
                      size={15}
                      color="#FFD426"
                      className="absolute -right-2.5 -top-2.5"
                    />
                    <SparkleStar
                      size={11}
                      color="#FFFFFF"
                      className="absolute -bottom-2 -left-2"
                    />
                  </div>
                </div>
              )}

              {/* Playful Error Overlay (Absolute dead-center ON TOP of barcode/QR) */}
              {status === 'error' && (
                <div className="pointer-events-none absolute inset-1 z-30 flex items-center justify-center rounded-xl bg-[#1C0814]/48 backdrop-blur-[2px]">
                  <div className="orias-scan-seal-pop relative flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#FFD2D4] bg-gradient-to-br from-[#FF5A5F] to-[#FF8A65] shadow-[0_12px_28px_-6px_rgba(255,90,95,0.72)]">
                    <svg
                      width="30"
                      height="30"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M7 7L17 17M17 7L7 17"
                        stroke="#FFFFFF"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                    <SparkleStar
                      size={13}
                      color="#FFD426"
                      className="absolute -right-2 -top-2"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Detected Code Pill & Helper Subtitle */}
            <div className="relative z-20 mt-5 flex flex-col items-center gap-2 text-center">
              {detectedCode && (
                <div className="inline-flex items-center gap-2 rounded-full border border-[#FFD426]/55 bg-[#1B123C]/92 px-3.5 py-1 text-[12px] font-bold text-[#FFE875] shadow-md backdrop-blur-md">
                  <SparkleStar size={11} color="#FFD426" />
                  <span className="font-mono tracking-wide">{detectedCode}</span>
                </div>
              )}
              <p className="max-w-[320px] text-[12px] leading-relaxed text-[#D8D3F5]">
                {resolvedSubtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Orias Crystal Controls Dock (Native OriasButton & OriasInput) */}
        {(onToggleTorch || onSwitchCamera || allowManualInput) && (
          <div className="relative z-20 border-t border-[#E3EAF7] bg-gradient-to-b from-[#FAFBFD] to-[#FFFFFF] px-4 py-3.5">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {onToggleTorch && (
                <OriasButton
                  type="button"
                  size="sm"
                  variant={torchOn ? 'citrine' : 'outline'}
                  aria-pressed={torchOn}
                  onClick={onToggleTorch}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M13 2L4.5 13.5H12L11 22L19.5 10.5H12L13 2Z"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill={torchOn ? 'currentColor' : 'none'}
                    />
                  </svg>
                  <span>{torchOn ? 'Flash Nyala' : 'Flash'}</span>
                </OriasButton>
              )}

              {onSwitchCamera && (
                <OriasButton
                  type="button"
                  size="sm"
                  variant="ice"
                  onClick={onSwitchCamera}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 9C4 7.34315 5.34315 6 7 6H8.4C9.1 6 9.7 5.6 10 5L10.6 4H13.4L14 5C14.3 5.6 14.9 6 15.6 6H17C18.6569 6 20 7.34315 20 9V17C20 18.6569 18.6569 20 17 20H7C5.34315 20 4 18.6569 4 17V9Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.5 13C9.5 11.6 10.6 10.5 12 10.5C13.1 10.5 14 11.2 14.3 12.1M14.5 13C14.5 14.4 13.4 15.5 12 15.5C10.9 15.5 10 14.8 9.7 13.9"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>Ganti Kamera</span>
                </OriasButton>
              )}

              {allowManualInput && (
                <OriasButton
                  type="button"
                  size="sm"
                  variant={manualOpen ? 'primary' : 'outline'}
                  aria-expanded={manualOpen}
                  onClick={() => setManualOpen((prev) => !prev)}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect
                      x="3"
                      y="6"
                      width="18"
                      height="12"
                      rx="3"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M7 10H7.01M10.5 10H10.51M14 10H14.01M17 10H17.01M8 14H16"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>Input Manual</span>
                </OriasButton>
              )}
            </div>

            {allowManualInput && manualOpen && (
              <form
                onSubmit={handleManualSubmit}
                className="mt-3.5 flex flex-col gap-2.5 rounded-2xl border border-[#DCE6F7] bg-gradient-to-r from-[#F7F4FF] via-[#F2F9FF] to-[#FFFDF0] p-3 sm:flex-row sm:items-center"
              >
                <OriasInput
                  type="text"
                  value={manualDraft}
                  onChange={(e) => setManualDraft(e.target.value)}
                  placeholder={manualPlaceholder}
                  aria-label="Input kode barcode atau SKU manual"
                  containerClassName="flex-1"
                  className="h-10 font-mono text-[13px]"
                />
                <OriasButton
                  type="submit"
                  size="md"
                  variant="primary"
                  className="shrink-0"
                >
                  Terapkan
                </OriasButton>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
