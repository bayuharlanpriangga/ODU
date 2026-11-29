# Orias UI (`@bayuharlanpriangga/orias-ui`)

Library komponen UI React + TypeScript berbasis sistem desain **Orias** bergaya magis & playful — lengkap dengan panggung Home Dunia Fantasi & tongkat sihir interaktif, komponen tombol, kontrol formulir, kartu KPI & produk e-commerce, navigasi desktop & mobile, paginasi, tab magis, portal dropdown, modal biasa & buku panduan Grimoire 3D, notifikasi, loading halaman & progress aksi, visualisasi chart & Birth Chart Astrologi, kalender, 78 kartu Tarot Arcana 3D, ikon garis bersih & 27 ikon Astrologi, serta token desain siap pakai.

- **React**: `>= 18.0.0` (mendukung React 18 & 19)
- **TypeScript**: deklarasi tipe `.d.ts` bawaan lengkap
- **CSS**: tersedia bundle mandiri (`styles.css`) maupun tema composable untuk Tailwind CSS v4 (`theme.css`)

---

## Prasyarat & Instalasi

Karena paket ini di-host di **GitHub Packages**, siapa pun yang ingin menginstalnya perlu mengautentikasi `npm` menggunakan **GitHub Personal Access Token (classic)** milik akun GitHub masing-masing (cukup dilakukan sekali per komputer).

### Langkah 1 — Buat GitHub Token (`read:packages`)

1. Buka [GitHub Personal Access Tokens (classic)](https://github.com/settings/tokens) lalu klik **Generate new token → Generate new token (classic)**.
2. Isi kolom **Note** (misalnya `install-orias-ui`) dan pilih masa berlaku (**Expiration**).
3. Centang scope **`read:packages`**.
4. Klik **Generate token**, lalu salin token yang muncul (`ghp_...`).

### Langkah 2 — Hubungkan Registry GitHub Packages (Sekali Saja)

Ganti `GITHUB_TOKEN_ANDA` dengan token `ghp_...` dari Langkah 1.

**Windows (PowerShell):**
```powershell
Add-Content -Path "$HOME\.npmrc" -Value '@bayuharlanpriangga:registry=https://npm.pkg.github.com' -Encoding Ascii
Add-Content -Path "$HOME\.npmrc" -Value '//npm.pkg.github.com/:_authToken=GITHUB_TOKEN_ANDA' -Encoding Ascii
```

**macOS / Linux (Bash / Zsh):**
```bash
cat << 'EOF' >> ~/.npmrc
@bayuharlanpriangga:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=GITHUB_TOKEN_ANDA
EOF
```

> **Tips:** Jangan pernah commit token pribadi Anda ke file `.npmrc` di dalam repository publik. Menyimpannya di `~/.npmrc` (home directory) membuat konfigurasi aman dan otomatis berlaku untuk semua proyek di komputer Anda.

### Langkah 3 — Install Paket

Di folder proyek React Anda, jalankan:

```bash
npm install @bayuharlanpriangga/orias-ui
```

Untuk memperbarui ke versi terbaru di kemudian hari:

```bash
npm install @bayuharlanpriangga/orias-ui@latest
```

---

## Setup Gaya (CSS) & Font

### 1. Import Stylesheet

Pilih salah satu sesuai setup proyek Anda:

**Opsi A — Proyek React biasa (tanpa perlu setup Tailwind):**
Tambahkan di `src/main.tsx` atau `src/App.tsx`:
```tsx
import '@bayuharlanpriangga/orias-ui/styles.css';
```

**Opsi B — Proyek yang sudah memakai Tailwind CSS v4:**
Tambahkan di `src/index.css`:
```css
@import "tailwindcss";
@import "@bayuharlanpriangga/orias-ui/theme.css";
```

### 2. Pasang Font Orias (Direkomendasikan)

Tambahkan tautan Google Fonts berikut di dalam `<head>` pada file `index.html` Anda agar tipografi **Bricolage Grotesque**, **Plus Jakarta Sans**, dan **JetBrains Mono** tampil optimal:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

---

## Panduan Mulai Cepat (Quick Start)

### Contoh 1 — Tombol, Kartu, Dropdown & Modal

```tsx
import { useState } from 'react';
import {
  OriasButton,
  OriasCard,
  OriasDropDown,
  OriasModal,
} from '@bayuharlanpriangga/orias-ui';
import '@bayuharlanpriangga/orias-ui/styles.css';

export function App() {
  const [region, setRegion] = useState('id');
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F5F8] p-8 flex items-center justify-center">
      <OriasCard className="w-full max-w-md p-6 space-y-5">
        <h1 className="font-display text-xl font-bold text-[#1A1429]">
          Selamat Datang di Orias UI
        </h1>

        <OriasDropDown
          ariaLabel="Pilih wilayah server"
          value={region}
          onChange={setRegion}
          options={[
            { value: 'id', label: 'Jakarta (ID-JKT)', swatch: '#5227CC' },
            { value: 'sg', label: 'Singapura (SG-01)', swatch: '#49A6F2' },
            { value: 'jp', label: 'Tokyo (JP-02)', swatch: '#FFD426' },
          ]}
        />

        <div className="flex gap-3">
          <OriasButton variant="primary" iconId="spark-prism" onClick={() => setModalOpen(true)}>
            Buka Dialog
          </OriasButton>
          <OriasButton variant="ice">Pelajari</OriasButton>
        </div>
      </OriasCard>

      <OriasModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Konfirmasi Pengaturan"
        subtitle="Perubahan wilayah akan diterapkan segera."
        footer={
          <OriasButton variant="primary" onClick={() => setModalOpen(false)}>
            Simpan
          </OriasButton>
        }
      >
        <p className="text-sm text-[#545A6E]">
          Wilayah terpilih: <strong>{region.toUpperCase()}</strong>
        </p>
      </OriasModal>
    </div>
  );
}
```

### Contoh 2 — Layout Navigasi Desktop & Mobile + Animasi Scroll Reveal

```tsx
import { useRef, useState } from 'react';
import {
  OriasSideNavigation,
  OriasMobileDock,
  OriasPageStage,
  OriasCard,
} from '@bayuharlanpriangga/orias-ui';
import '@bayuharlanpriangga/orias-ui/styles.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Beranda', iconId: 'grid' },
  { id: 'analytics', label: 'Analitik', iconId: 'chart-bar' },
  { id: 'settings', label: 'Pengaturan', iconId: 'sliders' },
];

export function DashboardLayout() {
  const [activePage, setActivePage] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const currentLabel =
    NAV_ITEMS.find((item) => item.id === activePage)?.label ?? 'Beranda';

  return (
    <div className="h-screen overflow-hidden bg-[#F4F5F8] flex">
      <OriasSideNavigation
        items={NAV_ITEMS}
        activeId={activePage}
        onSelect={(id) => {
          setActivePage(id);
          setMobileOpen(false);
          scrollRef.current?.scrollTo({ top: 0, behavior: 'instant' });
        }}
        brand={{ title: 'Produk Anda', onClick: () => setActivePage('home') }}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 pb-24 lg:pb-8">
        <OriasPageStage pageKey={activePage} scrollContainerRef={scrollRef}>
          <div className="max-w-4xl mx-auto space-y-6">
            <OriasCard className="p-6">
              <h2 className="font-display text-lg font-bold">{currentLabel}</h2>
              <p className="text-sm text-[#545A6E] mt-1">
                Konten halaman otomatis mendapatkan sapuan cahaya Prism Portal dan
                animasi Crystal Levitation saat di-scroll.
              </p>
            </OriasCard>
          </div>
        </OriasPageStage>
      </div>

      <OriasMobileDock
        currentTitle={currentLabel}
        onOpenMenu={() => setMobileOpen(true)}
      />
    </div>
  );
}
```

### Contoh 3 — Progress Aksi & Visualisasi Chart

```tsx
import {
  OriasAreaChart,
  OriasProgress,
  OriasProgressRing,
} from '@bayuharlanpriangga/orias-ui';

export function AnalyticsStatus({ progress }: { progress: number }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-5">
        <OriasProgressRing value={progress} label="Ekspor" />
        <OriasProgress
          value={progress}
          label="Menyinkronkan Laporan Bulanan"
          tone="prism"
          size="lg"
          milestones={[
            { value: 25, label: 'Validasi' },
            { value: 55, label: 'Kompilasi' },
            { value: 85, label: 'Unggah' },
            { value: 100, label: 'Selesai' },
          ]}
        />
      </div>

      <OriasAreaChart
        labels={['Sen', 'Sel', 'Rab', 'Kam', 'Jum']}
        valuePrefix="Rp "
        valueSuffix="jt"
        series={[
          { id: 'rev', label: 'Pendapatan', tone: 'amethyst', data: [42, 56, 51, 74, 88] },
          { id: 'usr', label: 'Pengguna', tone: 'ice', data: [28, 36, 41, 49, 62] },
        ]}
      />
    </div>
  );
}
```

### Contoh 4 — Kartu Tarot 3D, Ikon Astrologi & Birth Chart

```tsx
import {
  OriasAstrologyIcon,
  OriasBirthChart,
  OriasTarotCard,
  drawRandomTarotCards,
} from '@bayuharlanpriangga/orias-ui';

export function MetaphysicsShowcase() {
  const spread = drawRandomTarotCards(3, { allowReversed: true });

  return (
    <div className="space-y-8">
      {/* 3 Kartu Tarot 3D Interaktif */}
      <div className="flex flex-wrap gap-4">
        {spread.map((item) => (
          <OriasTarotCard
            key={item.card.id}
            card={item.card}
            reversed={item.reversed}
            defaultFaceDown
            flippable
          />
        ))}
      </div>

      {/* Ikon Planet & Zodiak (default garis bersih, terisi saat active) */}
      <div className="flex items-center gap-3">
        <OriasAstrologyIcon id="mercury" size={24} />
        <OriasAstrologyIcon id="chiron" size={24} active />
        <OriasAstrologyIcon id="leo" size={24} active />
      </div>

      {/* Diagram Birth Chart Bulat Interaktif */}
      <OriasBirthChart
        ascendant={132.4}
        midheaven={38.2}
        placements={[
          { id: 'sun', longitude: 344.6 },
          { id: 'moon', longitude: 196.2 },
          { id: 'mercury', longitude: 332.8, retrograde: true },
          { id: 'north-node', longitude: 22.7 },
          { id: 'chiron', longitude: 18.2 },
          { id: 'lilith', longitude: 148.9 },
          { id: 'fortune', longitude: 280.8 },
        ]}
      />
    </div>
  );
}
```

---

## Daftar Komponen & Hook

### Navigasi & Transisi Halaman
| Export | Kegunaan |
| :--- | :--- |
| `OriasSideNavigation` | Sidebar desktop collapsible (`256px ↔ 68px`) dengan *Comet Ribbon Glide*, ikon *zero-jump*, serta drawer mobile *Diagonal Corner Unfold/Fold*. |
| `OriasMobileDock` | Bar navigasi bawah melayang untuk perangkat mobile (`< 1024px`). |
| `OriasSwitchMenu` | Tombol switcher header (`h-9`) dengan panel kristal melayang. |
| `OriasLiveSection` | Pelacak bagian halaman aktif saat scroll dengan popover lompat bagian. |
| `OriasReadingProgressBar` | Bar progres baca 4 warna berbasis `transform: scaleX`. |
| `useOriasSectionSpy` | Hook pendeteksi heading halaman & progres scroll otomatis. |
| `OriasPageStage` & `useOriasScrollReveal` | Sapuan cahaya *Prism Portal Sweep* & animasi *Crystal Levitation* saat konten masuk layar. |
| `OriasHomeStage`, `OriasMagicWandOverlay`, `OriasStickerWord`, `OriasChaosCard`, `OriasHomeHero`, `OriasBentoGrid`, `OriasBentoTile` | Template halaman utama Dunia Fantasi & Meja Sihir Orias: latar parallax scroll (awan kristal, astrolabe berputar, pulau melayang, bulan sabit, & konstelasi bintang), tongkat sihir interaktif di pojok (`showMagicWand`) yang memancarkan energi prisma 4 warna dan mengikis hanya bagian objek/teks yang tersentuh lalu pulih kembali, stiker kata 3D klik-goyang, kartu miring *draggable*, serta bento asimetris. |
| `OriasPagination` | Paginasi kristal dengan ellipsis otomatis dan status halaman opsional. |
| `OriasSearchBar` | Search bar khas Orias: default berupa tombol ikon kaca pembesar kristal, mengembang halus (*spring expand*) menjadi input prisma 4 warna saat diklik (`expandDirection: 'left' | 'right'`, `size: 'sm' | 'md'`, auto-focus & tutup dengan `Escape`). |

### Tombol, Kontrol & Input
| Export | Kegunaan |
| :--- | :--- |
| `OriasButton` | Tombol kristal kenyal 3D — 4 varian (`primary`, `ice`, `citrine`, `outline`) dan 4 ukuran (`sm`, `md`, `lg`, `icon`) dengan percikan bintang saat diklik, `loading`, dan `disabled`. |
| `OriasToggle` | Sakelar bintang prisma dengan animasi *squish-stretch*, bintang Sitrin aktif, dan cincin halo. |
| `OriasRadio` & `OriasRadioGroup` | Tombol radio kristal (`variant: 'card' | 'inline'`) dengan pop bintang Sitrin dan cincin halo Biru Ice. |
| `OriasCheckbox` & `OriasCheckboxGroup` | Checkbox kristal seragam dengan `OriasTable` (`variant: 'inline' | 'card'`, `size: 'sm' | 'md'`, dukungan `indeterminate` & multi-pilih). |
| `OriasInput` | Input fokus border gradien 4 warna + bintang sudut aktif. |
| `OriasDropDown` | Dropdown kristal berportal (`document.body`), auto-flip atas/bawah, kaskade opsi, swatch warna & ikon. |
| `OriasActionMenu` | Menu aksi konteks berportal dengan ikon, deskripsi, dan kaskade opsi. |

### Kartu, Tab & Dialog
| Export | Kegunaan |
| :--- | :--- |
| `OriasCard` | Kartu prisma kristal dengan bingkai gradien halus & bintang sudut (`as="div" | "button"`, `selected`, `interactive`). |
| `OriasPlaygroundCard` | Wadah ruang uji ber-grid arsitektural (`stageTone: 'silver' | 'ice' | 'ink'`), responsif vertikal di mobile dan horizontal di desktop. |
| `OriasProductCard` | Kartu produk e-commerce dengan swatch warna, diskon otomatis, rating, CTA, dan mode kanvas upload foto. |
| `OriasTabs`, `OriasMagicTabs`, `OriasTabPanel` | Tab fisika *Slingshot Bridge*, tab tongkat sihir (default tertutup, *stardust vanish*), dan transisi panel searah. |
| `OriasModal` | Dialog kristal bertepi gradien 4 warna dengan bintang sudut & penutupan Escape/backdrop. |
| `OriasGuideBookModal` | Modal buku panduan bergaya *Grimoire* 2 halaman yang mekar 3D dengan aura & partikel bintang idle, gestur geser/slide, serta animasi membalik kertas 3D. |

### Notifikasi & Loading
| Export | Kegunaan |
| :--- | :--- |
| `OriasToastViewport`, `OriasBanner`, `useOriasToasts` | Sistem notifikasi toast melayang & banner 4 status (`info`, `success`, `warning`, `error`). |
| `OriasLoadingOverlay` & `OriasSpinner` | Loading halaman layar penuh/wadah tanpa kartu (*Astral Prism Orbit* + *4-Edge Screen Aurora Veil*). |
| `OriasProgress` & `OriasProgressRing` | Loading progress aksi (*Komet Prisma* `0–100%` & `indeterminate`, 4 `tone`, 3 `size`, `milestones`, dan cincin bintang mengorbit). |

### Visualisasi Data, Kalender, Ikon & Kode
| Export | Kegunaan |
| :--- | :--- |
| `OriasAreaChart` | Diagram area & garis kurva Bezier multi-seri dengan animasi garis bergerak, sapuan gradien area, crosshair, dan tooltip prisma. |
| `OriasBarChart` | Diagram batang kristal (`mode: 'grouped' | 'stacked'`) dengan animasi naik bertahap & tooltip. |
| `OriasDonutChart` | Diagram donat distribusi interaktif dengan pembacaan persentase di pusat cincin. |
| `OriasSparkline` | Kurva tren mini untuk baris metrik KPI & tabel analitik. |
| `OriasBirthChart` | Diagram Birth Chart Astrologi bulat interaktif: cincin 12 Zodiak berwarna elemen, 12 Rumah + sumbu AC/DC/MC/IC, penempatan planet anti-tumpuk memakai `OriasAstrologyIcon`, jaring aspek otomatis (`computeBirthChartAspects`), & sorotan interaktif. |
| `OriasTable` & `OriasTableBadge` | Tabel data bergaya buku kristal fantasi 4 warna: mahkota pita prisma, header buram *sticky*, sorting kolom, pencarian, seleksi baris checkbox kristal, pengatur kepadatan (`compact`/`comfortable`/`spacious`), state shimmer loading & kosong, serta paginasi bawaan. |
| `OriasCalendar` & `OriasDatePicker` | Kalender & pemilih tanggal kristal (pilihan tunggal, rentang pita Biru Ice, penanda agenda, pintasan cepat). |
| `OriasTimeDial` & `OriasTimePicker` | Pemilih waktu bergaya **Celestial Chrono-Dial** (astrolabe jam bundar interaktif berjarum bintang Sitrin, banner fase langit dinamis *Fajar/Siang/Senja/Malam*, cincin ganda 24j & mode 12j AM/PM, presisi 1 menit, serta ketik cepat `JJ:MM`). |
| `OriasTarotCard`, `OriasTarotArtwork`, `OriasTarotCardBack` | Pustaka lengkap 78 kartu Tarot bergaya magis-playful Orias (22 Tarot Mayor + 56 Tarot Minor elemen Pentacles, Swords, Cups, Wands) lengkap dengan flip 3D, motif belakang Grimoire, posisi tegak/terbalik, serta utilitas `ORIAS_TAROT_DECK`, `getMinorArcanaBySuit`, & `drawRandomTarotCards`. |
| `OriasTzolkinNawalCard`, `OriasTzolkinCastleCard`, `OriasTzolkinNawalArtwork`, `OriasTzolkinCastleArtwork` | Pustaka lengkap aset Tzolk'in bergaya magis-playful Orias dengan warna sesuai tipenya: 20 **Tzolkin Nawal** (kelompok Red, White, Blue, Yellow) & 5 **Tzolkin Castle** (Red, White, Blue, Yellow, Green) beserta katalog `ORIAS_TZOLKIN_NAWALS`, `ORIAS_TZOLKIN_CASTLES`, & `getTzolkinNawalsByColor`. |
| `OriasSvgIcon`, `OriasAnimatedIcon`, `OriasIconBurstStage`, `useIconBursts` | 24+ ikon vektor garis bersih Orias (isian muncul rapi hanya saat `active={true}`) dengan 5 profil animasi kinetik & percikan bintang saat diklik. |
| `OriasAstrologyIcon`, `OriasAnimatedAstrologyIcon` | 27 ikon Astrologi garis bersih dengan animasi klik kinetik seragam (`OriasIconBurstStage`) & state `active`: 15 Planet/Titik (`sun`–`pluto`, `north-node`, `south-node`, `chiron`, `lilith`, `fortune`) dan 12 Tanda Zodiak (`aries`–`pisces`) berwarna otomatis sesuai elemen (Api, Bumi, Udara, Air). |
| `OriasCodeBlock` | Panel blok kode murni berkanvas Perak-Ice cerah dengan pita prisma 4 warna, nomor baris, & tombol salin kinetik. |
| `OriasScanFrame` | Bingkai pemindai kasir POS (`mode: 'barcode' | 'qr'`) dengan 4 sudut prisma bernapas, sinar laser bintang 4 warna, segel sukses/gagal beranimasi, tombol flash/kamera/input SKU manual, serta slot `children` untuk stream `<video>` kamera asli. |
| `OriasPinPad` | Layar & kartu enkripsi PIN keuangan (`length: 4 | 6`, `surface: 'card' | 'fullscreen'`) dengan soket bintang kristal 4 sudut, keypad 3D taktil berkilau, opsi `scrambleKeypad` anti-intip, dukungan penuh keyboard, animasi goyang salah, & perayaan buka brankas. |

---

## Referensi `iconId` Bawaan

`iconId` yang tersedia untuk `OriasButton`, `OriasAnimatedIcon`, `OriasSideNavigation`, `OriasDropDown`, dan komponen lain:

- **Navigasi**: `grid`, `layers`, `compass`, `sidebar`, `arrow-chamfer`, `command`, `menu`, `chevron-left`, `chevron-right`, `chevron-down`
- **Aksi**: `plus-chamfer`, `sliders`, `copy`, `download`, `search`, `spark-prism`, `spark-magic`, `play`, `reset`, `swap`, `close`
- **Data & SaaS**: `chart-bar`, `database`, `users`, `billing`, `shield`, `terminal`, `calendar`, `table-grid`, `sort`
- **Status**: `check-bezel`, `alert-chamfer`, `info-prism`, `clock`, `bell`, `lock`
- **Astrologi — Planet & Titik (`OriasAstrologyIcon`)**: `sun`, `moon`, `mercury`, `venus`, `mars`, `jupiter`, `saturn`, `uranus`, `neptune`, `pluto`, `north-node`, `south-node`, `chiron`, `lilith`, `fortune`
- **Astrologi — Tanda Zodiak (`OriasAstrologyIcon`)**: `aries`, `taurus`, `gemini`, `cancer`, `leo`, `virgo`, `libra`, `scorpio`, `sagittarius`, `capricorn`, `aquarius`, `pisces`

---

## Token Desain & Utilitas

Seluruh token inti tersedia sebagai CSS Custom Properties maupun ekspor TypeScript dari `@bayuharlanpriangga/orias-ui`:

- **Warna & Kontras WCAG**: `COLOR_FAMILIES`, `ALL_COLOR_TOKENS`, `hexToRgb`, `calculateRelativeLuminance`, `calculateContrastRatio`, `getWcagRating`
- **Tipografi & Motion**: `TYPE_SCALE`, `MOTION_TOKENS`, `getMotionTokenCss`
- **Ikon & Astrologi**: `ICON_CATALOG`, `filterIcons`, `ICON_KINETIC_PROFILES`, `getIconKineticProfile`, `ORIAS_ASTROLOGY_PLANETS`, `ORIAS_ASTROLOGY_SIGNS`, `ORIAS_ASTROLOGY_ICONS`, `ASTROLOGY_ELEMENT_META`, `getZodiacSignsByElement`, `getAstrologyKineticProfile`
- **Tarot, Tzolk'in & Birth Chart**: `ORIAS_TAROT_DECK`, `ORIAS_MAJOR_ARCANA`, `ORIAS_MINOR_ARCANA`, `TAROT_SUIT_META`, `getMinorArcanaBySuit`, `drawRandomTarotCards`, `ORIAS_TZOLKIN_NAWALS`, `ORIAS_TZOLKIN_CASTLES`, `TZOLKIN_COLOR_META`, `getTzolkinNawalsByColor`, `longitudeToSignDegree`, `resolvePlanetLayouts`, `computeBirthChartAspects`
- **Utilitas Komponen**: `calendarUtils`, `timeUtils`, `tableUtils`, `securityScanUtils`, `chartUtils`, `navigationUtils`, `paginationUtils`, `productCardUtils`, `scrollReveal`, `tabPhysics`

| Keluarga Warna | Variabel CSS Utama | Kode Hex |
| :--- | :--- | :--- |
| **Putih Perak** (60% Kanvas) | `--color-silver-canvas`, `--color-silver-surface`, `--color-silver-satin`, `--color-silver-hairline`, `--color-silver-slate` | `#F4F5F8`, `#FFFFFF`, `#E9ECF2`, `#D4DBE6`, `#545A6E` |
| **Biru Ice** (30% Struktur) | `--color-ice-frost`, `--color-ice-crystal`, `--color-ice-line`, `--color-ice-cobalt` | `#E5F4FF`, `#93D2FF`, `#49A6F2`, `#0A549E` |
| **Ungu Royal** (7% Aksi & Tinta) | `--color-amethyst-ink`, `--color-amethyst-core`, `--color-amethyst-deep`, `--color-amethyst-mist` | `#1A1429`, `#5227CC`, `#3B1899`, `#EFEAFE` |
| **Kuning Cerah** (3% Aksen) | `--color-citrine-bright`, `--color-citrine-gold`, `--color-citrine-glow`, `--color-citrine-soft` | `#FFD426`, `#E5B800`, `#FFE678`, `#FFF8D4` |

---

## Lisensi

MIT © [bayuharlanpriangga](https://github.com/bayuharlanpriangga/ODU)
