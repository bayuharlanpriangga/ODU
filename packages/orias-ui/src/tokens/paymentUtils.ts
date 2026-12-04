// ============================================================================
// Orias Payment Gateway & Real-Time Transaction Tracking Utilities
// Deterministic Virtual Account formatting, authentic 25x25 QR matrix generation,
// countdown helpers, and 4-stage real-time status pipeline metadata.
// ============================================================================

import {
  DEFAULT_ORIAS_PAYMENT_METHODS,
  type OriasTopUpPaymentMethod,
} from './skinShopUtils';

export type OriasPaymentStatus = 'waiting' | 'received' | 'processing' | 'success';

export interface OriasPaymentStageMeta {
  id: OriasPaymentStatus;
  step: string;
  label: string;
  shortLabel: string;
  description: string;
}

export interface OriasPaymentEventLog {
  id: string;
  status: OriasPaymentStatus;
  title: string;
  detail: string;
  timestamp: string;
}

export interface OriasPaymentInstructionGroup {
  id: string;
  label: string;
  steps: readonly string[];
}

export const ORIAS_PAYMENT_STAGES: readonly OriasPaymentStageMeta[] = [
  {
    id: 'waiting',
    step: '01',
    label: 'Menunggu Pembayaran',
    shortLabel: 'Menunggu',
    description: 'Kode pembayaran aktif dan siap dipindai atau ditransfer sesuai nominal.',
  },
  {
    id: 'received',
    step: '02',
    label: 'Pembayaran Diterima',
    shortLabel: 'Diterima',
    description: 'Dana masuk terdeteksi otomatis oleh sistem pembayaran.',
  },
  {
    id: 'processing',
    step: '03',
    label: 'Proses',
    shortLabel: 'Proses',
    description: 'Sedang memvalidasi dan menyiapkan penambahan saldo ke akun tujuan.',
  },
  {
    id: 'success',
    step: '04',
    label: 'Berhasil',
    shortLabel: 'Berhasil',
    description: 'Transaksi tuntas dan saldo Kristal telah masuk ke akun.',
  },
] as const;

export function getPaymentStageIndex(status: OriasPaymentStatus): number {
  const idx = ORIAS_PAYMENT_STAGES.findIndex((s) => s.id === status);
  return idx >= 0 ? idx : 0;
}

/**
 * Formats seconds as MM:SS for payment expiry countdowns.
 */
export function formatPaymentCountdown(totalSeconds: number): string {
  const safe = Number.isFinite(totalSeconds) ? Math.max(0, Math.floor(totalSeconds)) : 0;
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Formats a Date or timestamp as HH:MM:SS in 24-hour tabular format.
 */
export function formatPaymentClock(date: Date = new Date()): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const VA_PREFIX_BY_METHOD: Record<string, string> = {
  'va-bca': '88010',
  'va-mandiri': '89508',
  'va-bni': '88088',
};

/**
 * Generates a deterministic 16-digit Indonesian Virtual Account number from
 * the selected bank method and order ID.
 */
export function generateVirtualAccountDigits(
  methodId: string,
  orderId: string
): string {
  const prefix = VA_PREFIX_BY_METHOD[methodId] ?? '88800';
  let state = hashSeed(`${methodId}::${orderId}`);
  let tail = '';
  while (tail.length < 11) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    tail += String(state % 10);
  }
  return `${prefix}${tail.slice(0, 11)}`;
}

/**
 * Groups raw Virtual Account digits in 4-digit visual blocks for effortless reading.
 */
export function formatSegmentedVa(digits: string): string {
  const clean = digits.replace(/\D/g, '');
  return clean.replace(/(.{4})(?=.)/g, '$1 ').trim();
}

/**
 * Generates a deterministic QRIS payload string for display / copy.
 */
export function buildQrisPayloadString(
  orderId: string,
  amountIdr: number,
  merchantName = 'ORIAS STUDIO'
): string {
  const cleanId = orderId.replace(/[^A-Za-z0-9-]/g, '') || 'ORS-0001';
  const safeAmt = Math.max(0, Math.round(amountIdr));
  return `00020101021226580016ID.CO.ORIAS.WWW0215ID10260088419200303UMI52045816530336054${String(safeAmt).length}${safeAmt}5802ID59${String(merchantName.length).padStart(2, '0')}${merchantName}62140110${cleanId}6304`;
}

/**
 * Generates an authentic-looking 25x25 QR matrix with three 7x7 finder patterns,
 * alignment pattern, timing tracks, quiet center emblem window, and seeded data modules.
 */
export function generateQrMatrix(payload: string, size = 25): boolean[][] {
  const grid: boolean[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => false)
  );
  const reserved: boolean[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => false)
  );

  const stampFinder = (r0: number, c0: number) => {
    for (let r = -1; r <= 7; r += 1) {
      for (let c = -1; c <= 7; c += 1) {
        const rr = r0 + r;
        const cc = c0 + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        reserved[rr][cc] = true;
        if (r === -1 || r === 7 || c === -1 || c === 7) {
          grid[rr][cc] = false;
        } else {
          const onBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const inCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[rr][cc] = onBorder || inCore;
        }
      }
    }
  };

  stampFinder(0, 0);
  stampFinder(0, size - 7);
  stampFinder(size - 7, 0);

  // Alignment pattern (5x5) near bottom-right
  const ar = size - 9;
  const ac = size - 9;
  for (let r = -2; r <= 2; r += 1) {
    for (let c = -2; c <= 2; c += 1) {
      const rr = ar + r;
      const cc = ac + c;
      reserved[rr][cc] = true;
      grid[rr][cc] = Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0);
    }
  }

  // Timing patterns
  for (let i = 8; i < size - 8; i += 1) {
    if (!reserved[6][i]) {
      reserved[6][i] = true;
      grid[6][i] = i % 2 === 0;
    }
    if (!reserved[i][6]) {
      reserved[i][6] = true;
      grid[i][6] = i % 2 === 0;
    }
  }

  // Quiet center logo slot (5x5 around center)
  const mid = Math.floor(size / 2);
  for (let r = mid - 2; r <= mid + 2; r += 1) {
    for (let c = mid - 2; c <= mid + 2; c += 1) {
      reserved[r][c] = true;
      grid[r][c] = false;
    }
  }

  // Deterministic pseudo-random fill for remaining data modules
  let seed = hashSeed(payload);
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (reserved[r][c]) continue;
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      grid[r][c] = ((seed >>> 24) & 1) === 1;
    }
  }

  return grid;
}

/**
 * Determines whether a payment method uses a Virtual Account credential or QRIS scan code.
 */
export function resolveCredentialMode(method: OriasTopUpPaymentMethod): 'va' | 'qris' {
  return method.group === 'va' ? 'va' : 'qris';
}

/**
 * Returns localized, clear payment instructions tailored to QRIS or Bank Virtual Account.
 */
export function getPaymentInstructions(
  method: OriasTopUpPaymentMethod,
  formattedVa: string,
  formattedTotal: string
): readonly OriasPaymentInstructionGroup[] {
  if (method.group === 'va') {
    const bankShort = method.name.replace(' Virtual Account', '');
    return [
      {
        id: 'mbanking',
        label: 'Mobile Banking',
        steps: [
          `Buka aplikasi mobile banking ${bankShort} dan masuk ke menu Transfer atau Virtual Account.`,
          `Masukkan nomor Virtual Account ${formattedVa} sebagai rekening tujuan.`,
          `Pastikan nama tagihan Orias Studio dan nominal tepat ${formattedTotal} sudah sesuai.`,
          `Konfirmasi dengan PIN transaksi Anda. Status akan terverifikasi otomatis dalam hitungan detik.`,
        ],
      },
      {
        id: 'atm',
        label: 'ATM / Internet Banking',
        steps: [
          `Masukkan kartu dan PIN di mesin ATM ${bankShort}, lalu pilih Transaksi Lainnya > Pembayaran / Virtual Account.`,
          `Ketik kode nomor Virtual Account ${formattedVa} dan lanjutkan ke layar konfirmasi.`,
          `Periksa detail tagihan sebesar ${formattedTotal}, lalu tekan Ya untuk menyelesaikan pembayaran.`,
          `Simpan struk sebagai referensi; saldo Kristal langsung diproses otomatis.`,
        ],
      },
    ];
  }

  const walletLabel = method.id === 'qris' ? 'aplikasi bank atau e-wallet' : method.name;
  return [
    {
      id: 'scan',
      label: 'Scan Langsung',
      steps: [
        `Buka ${walletLabel} di ponsel Anda, lalu ketuk ikon Scan / Bayar QRIS.`,
        `Arahkan kamera ke kode QR pada layar hingga detail Orias Studio muncul otomatis.`,
        `Periksa total tagihan sebesar ${formattedTotal}, lalu masukkan PIN untuk otorisasi pembayaran.`,
        `Tunggu beberapa detik hingga halaman berubah menjadi Pembayaran Diterima dan Berhasil.`,
      ],
    },
    {
      id: 'gallery',
      label: 'Upload dari Galeri',
      steps: [
        `Klik tombol Unduh QRIS pada panel kode QR di atas untuk menyimpan gambar QR.`,
        `Buka menu Scan di ${walletLabel}, lalu pilih ikon galeri gambar di pojok layar.`,
        `Pilih file QRIS yang baru diunduh dan konfirmasi pembayaran sebesar ${formattedTotal}.`,
      ],
    },
  ];
}

export function getVaBankMethods(
  methods: readonly OriasTopUpPaymentMethod[] = DEFAULT_ORIAS_PAYMENT_METHODS
): readonly OriasTopUpPaymentMethod[] {
  return methods.filter((m) => m.group === 'va');
}
