# Orias UI (`@bayuharlanpriangga/orias-ui`)

Library komponen UI React + TypeScript berbasis sistem desain **Orias** — palet 4 warna kristal (**Putih Perak**, **Biru Ice**, **Ungu Royal**, dan **Kuning Cerah**) dengan animasi interaktif khas, navigasi desktop & mobile lengkap, portal dropdown, modal, notifikasi, loading overlay, dan token warna siap pakai.

- **React**: `>= 18.0.0` (mendukung React 18 & 19)
- **TypeScript**: tipe `.d.ts` bawaan lengkap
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
          <OriasButton variant="primary" onClick={() => setModalOpen(true)}>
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
  { id: 'analytics', label: 'Analitik', iconId: 'layers' },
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

---

## Daftar Komponen & Hook

### Navigasi & Transisi Halaman
| Export | Kegunaan |
| :--- | :--- |
| `OriasSideNavigation` | Sidebar desktop collapsible (`256px ↔ 68px`) dengan *Comet Ribbon Glide* highlight, ikon *zero-jump*, panah lipat 180°, serta drawer mobile *Diagonal Corner Unfold/Fold* (tutup via klik luar / Escape). |
| `OriasMobileDock` | Bar navigasi bawah melayang untuk perangkat mobile. |
| `OriasSwitchMenu` | Tombol switcher header (`h-9`) dengan panel kristal melayang. |
| `OriasLiveSection` | Pelacak bagian halaman aktif saat scroll dengan popover lompat bagian. |
| `OriasReadingProgressBar` | Bar progres baca 4 warna berbasis `transform: scaleX`. |
| `useOriasSectionSpy` | Hook pendeteksi heading halaman & progres scroll otomatis. |
| `OriasPageStage` & `useOriasScrollReveal` | Sapuan cahaya *Prism Portal Sweep* & animasi *Crystal Levitation* saat konten masuk layar. |

### Komponen UI & Utilitas
| Export | Kegunaan |
| :--- | :--- |
| `OriasButton` | Tombol taktil 3D (5 varian: `primary`, `secondary`, `ice`, `sunny`, `ghost`) dengan bintang *Arcane Pop*. |
| `OriasCard` | Kartu prisma kristal dengan bingkai gradien halus & bintang sudut. |
| `OriasDropDown` | Dropdown kristal berportal (`document.body`), auto-flip atas/bawah, kaskade opsi, swatch warna & ikon. |
| `OriasActionMenu` | Menu aksi konteks berportal dengan ikon, deskripsi, dan kaskade opsi. |
| `OriasTabs` & `OriasMagicTabs` | Tab dengan fisika *Slingshot Bridge* meluncur & tombol tongkat sihir. |
| `OriasModal` | Dialog kristal bertepi gradien 4 warna dengan bintang sudut & penutupan Escape/backdrop. |
| `OriasToastViewport`, `OriasBanner`, `useOriasToasts` | Sistem notifikasi toast melayang & banner 4 status (`info`, `success`, `warning`, `error`). |
| `OriasLoadingOverlay` & `OriasSpinner` | Overlay loading layar penuh tanpa kartu (*Astral Prism Orbit* + *4-Edge Screen Aurora Veil*). |
| `OriasInput`, `OriasRadio`, `OriasRadioGroup`, `OriasToggle` | Input fokus gradien 4 warna + bintang sudut, tombol radio kristal ber-halo, & sakelar toggle bintang. |
| `OriasAnimatedIcon`, `OriasIcon`, `useIconBursts` | 24 ikon vektor kustom dengan animasi kinetik saat diklik. |
| `OriasCodeBlock` | Panel blok kode murni berkanvas Perak-Ice cerah dengan pita prisma 4 warna, nomor baris, & tombol salin kinetik. |

---

## Token Warna Orias

Seluruh warna tersedia sebagai CSS Custom Properties maupun token TypeScript (`COLOR_FAMILIES`, `ALL_COLOR_TOKENS`, `calculateContrastRatio`, `getWcagRating`):

| Keluarga Warna | Variabel CSS Utama | Kode Hex |
| :--- | :--- | :--- |
| **Putih Perak** (60% Kanvas) | `--color-silver-canvas`, `--color-silver-surface`, `--color-silver-satin`, `--color-silver-hairline`, `--color-silver-slate` | `#F4F5F8`, `#FFFFFF`, `#E9ECF2`, `#D4DBE6`, `#545A6E` |
| **Biru Ice** (30% Struktur) | `--color-ice-frost`, `--color-ice-crystal`, `--color-ice-line`, `--color-ice-cobalt` | `#E5F4FF`, `#93D2FF`, `#49A6F2`, `#0A549E` |
| **Ungu Royal** (7% Aksi & Tinta) | `--color-amethyst-ink`, `--color-amethyst-core`, `--color-amethyst-deep`, `--color-amethyst-mist` | `#1A1429`, `#5227CC`, `#3B1899`, `#EFEAFE` |
| **Kuning Cerah** (3% Aksen) | `--color-citrine-bright`, `--color-citrine-gold`, `--color-citrine-glow`, `--color-citrine-soft` | `#FFD426`, `#E5B800`, `#FFE678`, `#FFF8D4` |

---

## Lisensi

MIT © [bayuharlanpriangga](https://github.com/bayuharlanpriangga/ODU)
