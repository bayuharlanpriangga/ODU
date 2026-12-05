/* ---------------- COLOR SYSTEM & WCAG CONTRAST ---------------- */

export type ColorFamilyId = 'silver' | 'amethyst' | 'ice' | 'citrine';

export interface ColorToken {
  id: string;
  family: ColorFamilyId;
  name: string;
  cssVar: string;
  hex: string;
  role: string;
  usage: string;
}

export interface ColorFamily {
  id: ColorFamilyId;
  title: string;
  allocation: string;
  description: string;
  tokens: ColorToken[];
}

export const COLOR_FAMILIES: ColorFamily[] = [
  {
    id: 'silver',
    title: 'Putih Perak',
    allocation: '60% Kanvas & Permukaan',
    description:
      'Fondasi netral dingin menyerupai aluminium anodisasi halus. Menahan kepadatan UI SaaS agar fokus pengguna tetap tenang dan terarah.',
    tokens: [
      {
        id: 'silver-canvas',
        family: 'silver',
        name: 'Kanvas Perak',
        cssVar: '--color-silver-canvas',
        hex: '#F4F5F8',
        role: 'Latar Aplikasi',
        usage: 'Latar utama workspace dan panel dokumentasi',
      },
      {
        id: 'silver-surface',
        family: 'silver',
        name: 'Porselen Perak',
        cssVar: '--color-silver-surface',
        hex: '#FFFFFF',
        role: 'Permukaan Kartu',
        usage: 'Kontainer utama, tabel data, panel formulir, modal',
      },
      {
        id: 'silver-satin',
        family: 'silver',
        name: 'Satin Perak',
        cssVar: '--color-silver-satin',
        hex: '#E9ECF2',
        role: 'Permukaan Terbenam',
        usage: 'Trek kontrol segmen, latar input, header tabel',
      },
      {
        id: 'silver-hairline',
        family: 'silver',
        name: 'Garis Perak',
        cssVar: '--color-silver-hairline',
        hex: '#D4DBE6',
        role: 'Garis 1px',
        usage: 'Pembatas struktural, tepi kartu, rel sidebar',
      },
    ],
  },
  {
    id: 'ice',
    title: 'Biru Ice',
    allocation: '30% Struktur & Fokus Dingin',
    description:
      'Nuansa kristal es jernih untuk membingkai navigasi aktif, tombol sekunder, cincin fokus input, dan panel informasional.',
    tokens: [
      {
        id: 'ice-frost',
        family: 'ice',
        name: 'Embun Ice',
        cssVar: '--color-ice-frost',
        hex: '#E5F4FF',
        role: 'Latar Sorotan',
        usage: 'Tombol sekunder, baris terpilih, banner info',
      },
      {
        id: 'ice-crystal',
        family: 'ice',
        name: 'Kristal Ice',
        cssVar: '--color-ice-crystal',
        hex: '#93D2FF',
        role: 'Cincin Fokus',
        usage: 'Focus ring input, batas panel info, trek progres',
      },
      {
        id: 'ice-line',
        family: 'ice',
        name: 'Cakrawala Ice',
        cssVar: '--color-ice-line',
        hex: '#49A6F2',
        role: 'Garis Aktif',
        usage: 'Aksen sudut chamfer sekunder, garis grafik data',
      },
      {
        id: 'ice-cobalt',
        family: 'ice',
        name: 'Kobalt Ice',
        cssVar: '--color-ice-cobalt',
        hex: '#0A549E',
        role: 'Teks Kontras Ice',
        usage: 'Label tombol sekunder & tautan di atas biru ice',
      },
    ],
  },
  {
    id: 'amethyst',
    title: 'Ungu Royal',
    allocation: '7% Aksi Primer & Tinta',
    description:
      'Ungu mineral pekat yang solid tanpa gradasi neon. Menjadi penanda keputusan utama, fokus keyboard, dan tipografi inti Tinta Malam.',
    tokens: [
      {
        id: 'amethyst-ink',
        family: 'amethyst',
        name: 'Tinta Malam',
        cssVar: '--color-amethyst-ink',
        hex: '#1A1429',
        role: 'Teks Utama',
        usage: 'Heading, isi paragraf, blok kode, permukaan kontras gelap',
      },
      {
        id: 'amethyst-core',
        family: 'amethyst',
        name: 'Ungu Inti',
        cssVar: '--color-amethyst-core',
        hex: '#5227CC',
        role: 'Aksi Primer',
        usage: 'Tombol CTA utama, item sidebar aktif, tab terpilih',
      },
      {
        id: 'amethyst-deep',
        family: 'amethyst',
        name: 'Ungu Dalam',
        cssVar: '--color-amethyst-deep',
        hex: '#3B1899',
        role: 'Hover Primer',
        usage: 'Status hover dan aktif tombol aksi utama',
      },
      {
        id: 'amethyst-mist',
        family: 'amethyst',
        name: 'Kabut Ungu',
        cssVar: '--color-amethyst-mist',
        hex: '#EFEAFE',
        role: 'Sorotan Halus',
        usage: 'Latar menu aktif lembut & aksen duotone ikon',
      },
    ],
  },
  {
    id: 'citrine',
    title: 'Kuning Cerah',
    allocation: '3% Titik Presisi',
    description:
      'Kuning sitrin berenergi tinggi yang dipakai secara presisi pada sudut potong chamfer, tombol sorotan khusus, dan indikator penting.',
    tokens: [
      {
        id: 'citrine-bright',
        family: 'citrine',
        name: 'Kuning Sitrin',
        cssVar: '--color-citrine-bright',
        hex: '#FFD426',
        role: 'Aksen Presisi',
        usage: 'Takik chamfer primer, tombol sorotan, indikator aktif',
      },
      {
        id: 'citrine-gold',
        family: 'citrine',
        name: 'Kuning Emas',
        cssVar: '--color-citrine-gold',
        hex: '#E5B800',
        role: 'Hover Kuning',
        usage: 'Status hover tombol kuning cerah & batas peringatan',
      },
      {
        id: 'citrine-glow',
        family: 'citrine',
        name: 'Pijar Sitrin',
        cssVar: '--color-citrine-glow',
        hex: '#FFE678',
        role: 'Sorotan Halus',
        usage: 'Sorotan duotone ikon & seleksi teks',
      },
      {
        id: 'citrine-soft',
        family: 'citrine',
        name: 'Kuning Embun',
        cssVar: '--color-citrine-soft',
        hex: '#FFF8D4',
        role: 'Latar Peringatan',
        usage: 'Banner perhatian dengan teks Tinta Malam ber-kontras AAA',
      },
    ],
  },
];

export const ALL_COLOR_TOKENS: ColorToken[] = COLOR_FAMILIES.flatMap(
  (family) => family.tokens
);
