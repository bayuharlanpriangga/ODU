# Orias UI (`@bayuharlanpriangga/orias-ui`)

Library komponen UI React + TypeScript berbasis sistem desain **Orias** bergaya magis & playful — lengkap dengan panggung Home Dunia Fantasi & tongkat sihir interaktif, template halaman Login Crystal Gatehouse (Lumi, Noctis, Mochi), Dashboard Analitik, Profil Ekosistem & Level Terpadu, Toko Skin & Top Up Kristal, 40 tema Skin Kosmetik lintas 5 slot (*Border Avatar*, *Banner Profil*, *Transisi Profil*, *Skin Nama*, *Bubble Chat*), 16 karakter Tipologi MBTI *fluid-rigged* 60fps, 12 style Background kristal, 6 style Click Efek 60fps, 6 Trail Kursor, 4 Efek Ketik, Panel Kustomisasi Terpadu (`OriasAtelierPanel` & `OriasExperienceProvider`), tombol & kontrol formulir, Range Slider bintang kristal & Scroll Area, kartu KPI, Artikel Ensiklopedia, Accordion & produk e-commerce, Avatar/Badge/Tag, navigasi desktop & mobile, paginasi, tab magis, portal dropdown, Drawer, Popover, modal biasa, AI Chat BYOK Bubble, buku panduan Grimoire 3D & Tooltip kristal, notifikasi & Empty State, loading halaman, Skeleton & progress aksi, visualisasi chart bisnis, 5 chart statistik SPSS, Birth Chart Astrologi & BodyGraph Human Design, kalender & Celestial Chrono-Dial, Timer & Pomodoro 8 style, Undian/Spinner & Ritual Tarot 6 style, 78 kartu Tarot Arcana 3D, 25 kartu Tzolk'in, 39+ ikon UI, 27 ikon Astrologi, 72 ikon Habit Tracker, keamanan kasir & PIN brankas, serta token desain siap pakai.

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

### Contoh 1 — Tombol, Kartu, Dropdown, Tooltip & Modal

```tsx
import { useState } from 'react';
import {
  OriasButton,
  OriasCard,
  OriasDropDown,
  OriasModal,
  OriasTooltip,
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
          <OriasTooltip
            title="Konfirmasi Cepat"
            shortcut="⌘Enter"
            content="Buka dialog untuk menerapkan wilayah pilihan Anda."
          >
            <OriasButton variant="primary" iconId="spark-prism" onClick={() => setModalOpen(true)}>
              Buka Dialog
            </OriasButton>
          </OriasTooltip>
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

### Contoh 2 — Background + Efek Klik + Panel Kustomisasi Terpadu (1 Baris)

```tsx
import { OriasExperienceProvider } from '@bayuharlanpriangga/orias-ui';
import '@bayuharlanpriangga/orias-ui/styles.css';

export function RootApp({ activeRoute, routeTitle, children }: {
  activeRoute: string;
  routeTitle: string;
  children: React.ReactNode;
}) {
  return (
    <OriasExperienceProvider
      pageKey={activeRoute}       // Mendukung "Halaman Ini Saja" vs "Semua Halaman"
      pageLabel={routeTitle}
      persistKey="my-app-atelier" // Simpan pilihan user ke localStorage otomatis
      showFloatingTrigger         // Tombol Atelier melayang untuk ganti 12 Background & 6 Efek Klik
    >
      {children}
    </OriasExperienceProvider>
  );
}
```

### Contoh 3 — Timer Pomodoro, Undian / Ritual Tarot & Range Slider

```tsx
import { useState } from 'react';
import { OriasSlider, OriasTimer, OriasUndian } from '@bayuharlanpriangga/orias-ui';

export function InteractiveWidgets() {
  const [focusMinutes, setFocusMinutes] = useState(25);

  return (
    <div className="space-y-8">
      <OriasSlider
        label="Durasi Fokus"
        value={focusMinutes}
        min={5}
        max={60}
        step={5}
        tone="prism"
        formatValue={(v) => `${v} menit`}
        onChange={setFocusMinutes}
      />

      <OriasTimer
        variant="jam-pasir"
        mode="pomodoro"
        initialDurationSec={focusMinutes * 60}
      />

      <OriasUndian
        variant="mystic-card-draw"
        drawCount={3}
        durationMs={3000}
        onSelectWinners={(cards) => console.log('Kartu terungkap:', cards)}
      />
    </div>
  );
}
```

### Contoh 4 — Kartu Tarot 3D, Ikon Astrologi & Birth Chart

```tsx
import {
  OriasAstrologyChart,
  OriasAstrologyIcon,
  OriasTarotCard,
  drawRandomTarotCards,
} from '@bayuharlanpriangga/orias-ui';

export function MetaphysicsShowcase() {
  const spread = drawRandomTarotCards(3, { allowReversed: true });

  return (
    <div className="space-y-8">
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

      <div className="flex items-center gap-3">
        <OriasAstrologyIcon id="mercury" size={24} />
        <OriasAstrologyIcon id="chiron" size={24} active />
        <OriasAstrologyIcon id="leo" size={24} active />
      </div>

      <OriasAstrologyChart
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

## Daftar Komponen & Hook Lengkap

### Template Halaman & Pengalaman Suasana
| Export | Kegunaan |
| :--- | :--- |
| `OriasHomeStage`, `OriasMagicWandOverlay`, `OriasStickerWord`, `OriasChaosCard`, `OriasHomeHero`, `OriasBentoGrid`, `OriasBentoTile` | Template halaman utama Dunia Fantasi & Meja Sihir Orias: latar parallax scroll, tongkat sihir interaktif (`showMagicWand`), stiker kata 3D, kartu miring *draggable*, serta bento asimetris. |
| `OriasLoginPortal`, `OriasLoginStage`, `OriasPortalGateArch`, `OriasLoginMascots`, `OriasCrystalSpiritMascot`, `OriasAstralOwlMascot`, `OriasWitchCatMascot`, `OriasMascotSpeechBubble` | Template halaman masuk/daftar/lupa sandi *Crystal Gatehouse*: gerbang kristal 3D melayang, trio maskot hidup (**Lumi**, **Noctis**, **Mochi**) yang mengikuti kursor dan terbang mengantarkan kunci kristal, jejak energi khas tiap maskot, serta animasi portal masuk (`onEnterApp`). |
| `OriasDashboardLayout` | Template halaman *Crystal Command Dashboard* siap pakai dengan filter rentang waktu (`7H`/`30H`/`90H`/`1T`), KPI satelit & sparkline, ring target, diagram area/batang/donat, daftar target & pulse event, serta tabel transaksi + drawer detail. |
| `OriasProfileLayout`, `OriasProfileEcosystemBoard`, `HabitTrackerCard`, `ProgrammingCard`, `AkuntansiCard`, `MetafisikaCard` / `OriasProfileMetaphysicsCard`, `QuestListSection` | Template halaman Profil Pengguna lengkap dengan banner, avatar frame, skin nama, efek transisi masuk, statistik level terpadu, panel edit profil, koleksi skin, serta papan ekosistem lintas aplikasi (*Habit Tracker*, *Programming*, *Akuntansi*, *Metafisika*, dan *Quest List*). |
| `OriasSkinShopLayout` | Template halaman Toko Skin & Kosmetik Orias dengan filter slot (`bundle`, `banner`, `border`, `nama`, `bubble`, `transisi`), filter kategori & pencarian, pratinjau langsung, badge kelangkaan, dan modal konfirmasi pembelian. |
| `OriasTopUpLayout` | Template halaman Top Up Kristal/Saldo dengan 6 paket berjenjang ilustrasi kristal, pilihan metode pembayaran (*QRIS*, *E-Wallet*, *Virtual Account*), kalkulasi biaya admin otomatis, dan simulasi/alur pembayaran selesai. |
| `OriasPersonalityTest`, `OriasPersonalityAnswerControl`, `OriasSoulRevealTransition` | Komponen arena input tes kepribadian / MBTI yang memakai `OriasDropDown` & `OriasProgress`: **3 gaya input unik** (`crystal-scale`, `astral-compass`, `elixir-meter`) serta transisi selesai 60fps *Soul Resonance* (`OriasSoulRevealTransition`) sebelum memanggil `onComplete(result)` untuk diteruskan ke halaman hasil buatan Anda sendiri. |
| `OriasBackground` | Latar belakang magis siap pakai dengan **12 style unik**: `aurora-prism`, `constellation-grid`, `starlight-drift`, `meteor-shower`, `astrolabe-rings`, `prism-bokeh`, `crystal-caustics`, `arcane-rune-snow`, `gravity-star-web` (canvas 60fps interaktif), `levitation-shards`, `firefly-cloudscape`, dan `prism-mandala` — mendukung `surface: 'light' | 'twilight'`, `intensity`, `animated`, `interactive`, dan `fixed`. |
| `OriasClickEffect` | Engine partikel klik `<canvas>` 60fps (*zero idle CPU*) dengan **6 style** (`starlight-burst`, `prism-ripple`, `arcane-rune`, `crystal-shards`, `comet-sparks`, `aurora-bloom`) + **4 suara klik sintetis Web Audio** (`crystal-chime`, `bubble-pop`, `magic-spark`, `soft-tick`) — mendukung `scope: 'window' | 'container'`, `intensity`, `sound`, & `soundVolume`. |
| `OriasCursorTrail` | Engine jejak kursor `<canvas>` 60fps super ringan (*trailing-only*) dengan **6 style ikonik** (`comet-ribbon`, `stardust-sprinkle`, `bubble-beads`, `constellation-thread`, `prism-triangles`, `arcane-runes-trail`) — mendukung `scope: 'window' | 'container'` & `intensity`. |
| `OriasTypingEffect` | Engine efek pengetikan `<canvas>` 60fps yang melacak posisi kursor ketik (*caret*) dengan **4 style** (`sparkle-caret`, `floating-echo`, `prism-keystroke`, `comet-typing`) + **3 suara tuts sintetis** (`crystal-keys`, `mechanical-soft`, `harp-whisper`). |
| `OriasAtelierPanel`, `OriasAtelierTrigger`, `OriasExperienceProvider`, `useOriasExperience` | Panel kustomisasi terpadu & tombol pemicu (`OriasAtelierTrigger`) dengan pemilih **`OriasDropDown`** (mode `modal` dengan animasi portal masuk/tutup 3D maupun `inline`) untuk mengganti **12 Background** (lengkap dengan modal pratinjau live & cakupan **Halaman Ini Saja** vs **Semua Halaman**), **6 Efek Klik**, **4 Suara Klik + Volume**, **6 Trail Kursor**, dan **4 Efek Ketik + Suara**, tersimpan otomatis di `localStorage`. |

### Navigasi & Transisi Halaman
| Export | Kegunaan |
| :--- | :--- |
| `OriasFloatingHeader` | Header melayang tanpa batas/divider (*borderless*) dengan slot `left`, `center`, `right`, mode posisi `absolute | fixed | sticky`, serta integrasi otomatis indikator 3D `OriasGrimoireProgress` di pojok kanan atas. |
| `OriasSideNavigation` | Sidebar desktop collapsible (`256px ↔ 68px`) dengan *Comet Ribbon Glide*, ikon *zero-jump*, serta drawer mobile *Diagonal Corner Unfold/Fold*. |
| `OriasMobileDock` | Bar navigasi bawah melayang untuk perangkat mobile (`< 1024px`). |
| `OriasSwitchMenu` | Tombol switcher header (`h-9`) dengan panel kristal melayang. |
| `OriasLiveSection` | Pelacak bagian halaman aktif saat scroll dengan popover lompat bagian. |
| `useOriasSectionSpy` | Hook pendeteksi heading halaman & progres scroll otomatis. |
| `OriasPageStage` & `useOriasScrollReveal` | Sapuan cahaya *Prism Portal Sweep* & animasi *Crystal Levitation* saat konten masuk layar. |
| `OriasPagination` | Paginasi kristal dengan ellipsis otomatis dan status halaman opsional. |
| `OriasSearchBar` | Search bar kristal yang mengembang halus (*spring expand*) saat diklik (`expandDirection: 'left' | 'right'`, `size: 'sm' | 'md'`, tutup dengan `Escape`). |

### Tombol, Kontrol, Bar & Input
| Export | Kegunaan |
| :--- | :--- |
| `OriasButton` | Tombol kristal kenyal 3D — 4 varian (`primary`, `ice`, `citrine`, `outline`) dan 4 ukuran (`sm`, `md`, `lg`, `icon`) dengan percikan bintang saat diklik, `loading`, dan `disabled`. |
| `OriasToggle` | Sakelar bintang prisma dengan animasi *squish-stretch*, bintang Sitrin aktif, dan cincin halo. |
| `OriasRadio` & `OriasRadioGroup` | Tombol radio kristal (`variant: 'card' | 'inline'`) dengan pop bintang Sitrin dan cincin halo Biru Ice. |
| `OriasCheckbox` & `OriasCheckboxGroup` | Checkbox kristal seragam dengan `OriasTable` (`variant: 'inline' | 'card'`, `size: 'sm' | 'md'`, dukungan `indeterminate` & multi-pilih). |
| `OriasInput` & `OriasTextarea` | Input teks satu baris & area teks multibaris (`OriasTextarea`) dengan fokus border gradien 4 warna, bintang sudut aktif, serta slot label/helper/error. |
| `OriasDropDown` | Dropdown kristal berportal (`document.body`), auto-flip atas/bawah, kaskade opsi, swatch warna & ikon. |
| `OriasActionMenu` | Menu aksi konteks berportal dengan ikon, deskripsi, dan kaskade opsi. |
| `OriasSlider` & `OriasRangeSlider` | Penggeser nilai tunggal & dual-thumb rentang (`minGap`, `marks` berlian yang bisa diklik, 4 `tone`, 3 `size`), thumb kristal 3D berbintang 4-sudut yang ikut berputar saat digeser, gelombang shimmer prisma, percikan milestone, dan gelembung nilai melayang. |
| `OriasScrollArea` | Wadah resmi **Orias Floating Prism Scrollbar** (*trackless gradient pill*) mendukung `surface: 'light' | 'dark' | 'inset'`, `orientation: 'vertical' | 'horizontal' | 'both'`, efek *edge-fade* kristal, dan `onScrollProgressChange`. |
| `OriasReadingProgressBar` & `OriasGrimoireProgress` | Rel progres baca magis (`OriasReadingProgressBar`) dengan gelombang shimmer prisma 4 warna, **bintang komet Citrine**, varian `comet` & `constellation`, serta indikator buku Grimoire 3D (`OriasGrimoireProgress`) yang membuka halaman seiring progres baca. |

### Avatar, Badge, Tag & Skin Kosmetik
| Export | Kegunaan |
| :--- | :--- |
| `OriasAvatar`, `OriasAvatarGroup`, `getAvatarInitials` | Avatar lingkaran/squircle dengan 6 ukuran (`xs`–`2xl`), inisial otomatis gradien Orias (`getAvatarInitials`), titik status live (`online`/`busy`/`away`/`offline`), cincin halo prisma, integrasi `frame`, serta grup bertumpuk `+N` (`OriasAvatarGroup`). |
| `OriasBadge` & `OriasCounterBadge` | Lencana berbentuk artistik (`cloud`, `crystal`, `ribbon`, `ticket`, `pill`) dengan 7 warna (`prism`, `amethyst`, `ice`, `citrine`, `emerald`, `rose`, `glass`), titik `live` sonar, serta badge penghitung notifikasi (`OriasCounterBadge`) dengan opsi `dot`, `max`, dan `pulse`. |
| `OriasTag` | Chip & tag filter taktil (`prism`, `soft`, `outline`, `solid`) dengan status semantik, ikon, kilau bintang, mode pilih (`selected`), dan tombol hapus (`removable`). |
| `OriasAvatarFrame`, `OriasProfileBanner`, `OriasProfileEffect`, `OriasNameSkin`, `OriasChatBubbleSkin` | Ekosistem **40 tema Skin Kosmetik** lintas 6 kategori (*Astral*, *Elemental*, *Bayangan*, *Energi*, *Kristal*, *Kreatif*) yang sinkron 1:1 untuk bingkai avatar (`OriasAvatarFrame`), banner profil (`OriasProfileBanner`), efek transisi masuk profil (`OriasProfileEffect`), nameplate bercahaya (`OriasNameSkin`), dan bingkai gelembung chat (`OriasChatBubbleSkin`). |

### Kartu, Tab, Modal, Popover & AI Chat
| Export | Kegunaan |
| :--- | :--- |
| `OriasCard` | Kartu prisma kristal dengan bingkai gradien halus & bintang sudut (`as="div" | "button"`, `selected`, `interactive`). |
| `OriasAccordion` & `OriasAccordionItem` | Panel lipat akordeon bergaya kristal (`tone: 'prism' | 'astral' | 'citrine' | 'ice'`), medali bernomor otomatis, badge opsional, dan dukungan buka banyak panel (`allowMultiple`). |
| `OriasArticleCard` | Kartu baca artikel/ensiklopedia lengkap dengan 3 tata letak (`wiki`, `editorial`, `ringkas`), 3 tema permukaan baca (`porcelain`, `parchment`, `night`), toolbar skala font (`A-/A+`), bookmark, salin sitasi, *drop-cap* beriluminasi, glosarium popover otomatis, infobox, daftar pustaka, dan bilah progres baca. |
| `OriasPlaygroundCard` | Wadah ruang uji ber-grid arsitektural (`stageTone: 'silver' | 'ice' | 'ink'`), responsif vertikal di mobile dan horizontal di desktop. |
| `OriasProductCard` | Kartu produk e-commerce dengan swatch warna, diskon otomatis, rating, CTA, dan mode kanvas upload foto. |
| `OriasTabs`, `OriasMagicTabs`, `OriasTabPanel` | Tab fisika *Slingshot Bridge*, tab tongkat sihir (default terbuka, *stardust vanish*), dan transisi panel searah. |
| `OriasModal` | Dialog kristal bertepi gradien 4 warna dengan bintang sudut & penutupan Escape/backdrop. |
| `OriasDrawer` | Panel geser berportal dari 4 sisi (`right`, `left`, `bottom`, `top`) dalam 3 ukuran (`sm`, `md`, `lg`) dengan pita prisma, bintang sudut, slot `footer`, dan dukungan Escape/backdrop. |
| `OriasPopover` | Kartu popover interaktif yang muncul saat klik (`placement`, `align`, `tone: 'prism' | 'astral' | 'citrine' | 'ice'`) untuk glosarium, detail cepat, atau aksi kecil lengkap dengan slot `title`, `badge`, `footer`, dan tombol tutup. |
| `OriasGuideBookModal` | Modal buku panduan bergaya *Grimoire* 2 halaman yang mekar 3D dengan aura & partikel bintang idle, gestur geser/slide, serta animasi membalik kertas 3D. |
| `OriasTooltip` | Gelembung petunjuk kristal melayang dengan 4 permukaan (`prism`, `astral`, `citrine`, `ice`), 4 arah (`top`, `bottom`, `left`, `right`), animasi pegas elastis, kilau bintang sudut, lencana pintasan `shortcut`, dan trigger `hover` atau `click`. |
| `OriasAiChatBubble`, `OriasAiKeyVault`, `OriasAiKeyForm`, `OriasAiProviderLogo` | Gelembung asisten AI BYOK (*Bring Your Own Key*) mengambang lengkap dengan brankas API key multi-provider (`OriasAiKeyVault`), formulir tambah/verifikasi model otomatis (`OriasAiKeyForm`), dan emblem vektor provider (`OriasAiProviderLogo` untuk Gemini, OpenAI, Anthropic, OpenRouter, Groq, Mistral, DeepSeek, xAI). |

### Notifikasi, Empty State & Loading
| Export | Kegunaan |
| :--- | :--- |
| `OriasToastViewport`, `OriasBanner`, `useOriasToasts` | Sistem notifikasi toast melayang & banner 4 status (`info`, `success`, `warning`, `error`). |
| `OriasEmptyState` | Tampilan keadaan kosong dengan 5 ilustrasi vektor Orias (`empty`, `search`, `offline`, `error`, `inbox`), 3 ukuran (`sm`, `md`, `lg`), mode `frameless`, serta slot aksi primer & sekunder. |
| `OriasLoadingOverlay` & `OriasSpinner` | Loading halaman layar penuh/wadah tanpa kartu (*Astral Prism Orbit* + *4-Edge Screen Aurora Veil*). |
| `OriasProgress` & `OriasProgressRing` | Loading progress aksi (*Komet Prisma* `0–100%` & `indeterminate`, 4 `tone`, 3 `size`, `milestones`, dan cincin bintang mengorbit). |
| `OriasSkeleton` & `OriasSkeletonCard` | Placeholder pemuatan berkilau gelombang starlight 4 warna (`variant: 'text' | 'rect' | 'circle' | 'pill' | 'card'`) serta preset kartu siap pakai (`article`, `product`, `profile`, `table-row`, `metric`). |

### Visualisasi Data, Statistik & Tabel
| Export | Kegunaan |
| :--- | :--- |
| `OriasDiagramChart` / `OriasAreaChart` | Diagram area & garis kurva Bezier multi-seri dengan animasi garis bergerak, sapuan gradien area, crosshair, dan tooltip prisma (`OriasAreaChart` tersedia sebagai alias). |
| `OriasBarChart` | Diagram batang kristal (`mode: 'grouped' | 'stacked'`) dengan animasi naik bertahap & tooltip. |
| `OriasDonutChart` | Diagram donat distribusi interaktif dengan pembacaan persentase di pusat cincin. |
| `OriasSparkline` | Kurva tren mini untuk baris metrik KPI & tabel analitik. |
| `OriasHistogramChart` | Histogram distribusi frekuensi statistik lengkap dengan kurva distribusi normal Gaussian & penanda rata-rata (`mean`) + simpangan baku (`SD`). |
| `OriasBoxPlotChart` | Box & Whisker Plot (kuartil Q1, median Q2, Q3, Tukey whiskers, dan deteksi otomatis *outlier* bintang). |
| `OriasScatterChart` | Scatter Plot dengan garis regresi linier otomatis, pita kepercayaan 95%, serta pembacaan koefisien determinasi `R²` & korelasi `r`. |
| `OriasHeatmapChart` | Matriks korelasi & heatmap warna kristal dengan skala `[-1, +1]` dan sorotan sel interaktif. |
| `OriasQQPlotChart` | Normal Q-Q Plot statistik untuk menguji normalitas data terhadap garis referensi diagonal. |
| `OriasAstrologyChart` / `OriasBirthChart` | Diagram Astrology / Birth Chart bulat interaktif: cincin 12 Zodiak berwarna elemen, 12 Rumah + sumbu AC/DC/MC/IC, penempatan planet anti-tumpuk memakai `OriasAstrologyIcon`, jaring aspek otomatis (`computeBirthChartAspects`), & sorotan interaktif (`OriasBirthChart` tersedia sebagai alias). |
| `OriasHumanDesignChart` | Diagram BodyGraph Human Design interaktif: 9 Pusat energi (*Head* hingga *Root*), 36 Saluran (*Channels*) berwarna aktivasi Design (merah), Personality (ungu), atau keduanya, 64 Gerbang (*Gates*), kolom planet Design & Personality, 4 panah *Variables*, dan seleksi interaktif pusat/saluran/gerbang. |
| `OriasTable` & `OriasTableBadge` | Tabel data bergaya buku kristal fantasi 4 warna: mahkota pita prisma, header buram *sticky*, sorting kolom, pencarian, seleksi baris checkbox kristal, pengatur kepadatan (`compact`/`comfortable`/`spacious`), state shimmer loading & kosong, serta paginasi bawaan. |

### Waktu, Timer, Undian & Interaksi Permainan
| Export | Kegunaan |
| :--- | :--- |
| `OriasCalendar`, `OriasDatePicker`, `DEFAULT_ORIAS_RANGE_PRESETS` | Kalender & pemilih tanggal kristal (pilihan tunggal, rentang pita Biru Ice, penanda agenda, pintasan rentang cepat `DEFAULT_ORIAS_RANGE_PRESETS`). |
| `OriasTimeDial` & `OriasTimePicker` | Pemilih waktu bergaya **Celestial Chrono-Dial** (astrolabe jam bundar interaktif berjarum bintang Sitrin, banner fase langit dinamis *Fajar/Siang/Senja/Malam*, cincin ganda 24j & mode 12j AM/PM, presisi 1 menit, serta ketik cepat `JJ:MM`). |
| `OriasTimer`, `OriasTimerFace`, `useOriasTimer` | Model timer, countdown, stopwatch, & Pomodoro serbaguna dengan **8 style ikonik**: `jam-pasir`, `flip-clock`, `irisan-waktu`, `orbit-komet`, `tabung-ramuan`, `lilin-sihir`, `zen-digital`, dan `matriks-bintang` — siap pakai di web timer maupun habit tracker. |
| `OriasUndian`, `OriasSpinnerStage`, `useOriasUndian` | Pengacak pilihan, gacha, & ritual penarikan kartu dengan **6 style animasi**: `crystal-wheel` (fisika rAF & jarum pemukul), `arcane-gachapon`, `mystic-card-draw` (kocok orbital 3D + pilih `1–5` kartu + step buka kartu terpisah untuk Tarot/Gacha), `lucky-reel`, `crystal-vortex-draw` (pusaran gravitasi nebula 60fps), dan `oracle-coin-cube` (dadu & koin 3D) — lengkap dengan custom `durationMs` (preset & slider user), bobot peluang, eliminasi pemenang, dan riwayat. |

### Metafisika, Tipologi, Ikon, Keamanan & Kode
| Export | Kegunaan |
| :--- | :--- |
| `OriasTarotCard`, `OriasTarotArtwork`, `OriasTarotCardBack` | Pustaka lengkap 78 kartu Tarot bergaya magis-playful Orias (22 Tarot Mayor + 56 Tarot Minor elemen Pentacles, Swords, Cups, Wands) lengkap dengan flip 3D, motif belakang Grimoire, posisi tegak/terbalik, serta utilitas `ORIAS_TAROT_DECK`, `getMinorArcanaBySuit`, & `drawRandomTarotCards`. |
| `OriasTzolkinNawalCard`, `OriasTzolkinCastleCard`, `OriasTzolkinNawalArtwork`, `OriasTzolkinCastleArtwork` | Pustaka lengkap aset Tzolk'in bergaya magis-playful Orias: 20 **Tzolkin Nawal** (Red, White, Blue, Yellow) & 5 **Tzolkin Castle** (Red, White, Blue, Yellow, Green) beserta katalog `ORIAS_TZOLKIN_NAWALS`, `ORIAS_TZOLKIN_CASTLES`, & `getTzolkinNawalsByColor`. |
| `OriasBaziArtwork` | 22 simbol Hanzi BaZi bergaya kristal magis-playful tanpa kartu (*borderless*): 10 *Heavenly Stems* (甲–癸) & 12 *Earthly Branches* (子–亥) terbagi dalam 5 modul elemen (`Wood`, `Fire`, `Earth`, `Metal`, `Water`) lengkap dengan aura transparan, motif elemen mikro, & kilau `Star4`. |
| `OriasMbtiArtwork` & `OriasMbtiStage` | 16 ilustrasi karakter vektor MBTI (*Analis*, *Diplomat*, *Penjaga*, *Penjelajah*) dan panggung animasi rangka 60fps *fluid-rigged* (`OriasMbtiStage`) dengan bernapas/kedip idle, respons kursor saat hover, dan aksi *flourish* saat diklik. |
| `OriasSvgIcon`, `OriasAnimatedIcon`, `OriasIconBurstStage`, `useIconBursts`, `getIconVariantColors` | 39 ikon vektor UI garis bersih Orias (isian muncul rapi hanya saat `active={true}`) dengan 5 profil animasi kinetik, pemetaan warna varian (`getIconVariantColors`), & percikan bintang saat diklik. |
| `OriasAstrologyIcon`, `OriasAnimatedAstrologyIcon` | 27 ikon Astrologi garis bersih dengan animasi klik kinetik seragam (`OriasIconBurstStage`) & state `active`: 15 Planet/Titik (`sun`–`pluto`, `north-node`, `south-node`, `chiron`, `lilith`, `fortune`) dan 12 Tanda Zodiak (`aries`–`pisces`) berwarna otomatis sesuai elemen. |
| `OriasHabitIcon` | **72 ikon charm Habit Tracker** (*12 kategori × 6 ikon*: `nutrisi`, `olahraga`, `kesehatan`, `tidur`, `mental`, `belajar`, `fokus`, `kreatif`, `keuangan`, `rumah`, `sosial`, `spiritual`) lengkap dengan mode aktif & ukuran kustom. |
| `OriasCodeBlock` | Panel blok kode murni berkanvas Perak-Ice cerah dengan pita prisma 4 warna, nomor baris, & tombol salin kinetik. |
| `OriasScanFrame` | Bingkai pemindai kasir POS (`mode: 'barcode' | 'qr'`) dengan 4 sudut prisma bernapas, sinar laser bintang 4 warna, segel sukses/gagal beranimasi, tombol flash/kamera/input SKU manual, serta slot `children` untuk stream `<video>` kamera asli. |
| `OriasPinPad` | Layar & kartu enkripsi PIN keuangan (`length: 4 | 6`, `surface: 'card' | 'fullscreen'`) dengan soket bintang kristal 4 sudut, keypad 3D taktil berkilau, opsi `scrambleKeypad` anti-intip, dukungan penuh keyboard, animasi goyang salah, & perayaan buka brankas. |

---

## Referensi `iconId` Bawaan

`iconId` yang tersedia untuk `OriasButton`, `OriasAnimatedIcon`, `OriasSideNavigation`, `OriasDropDown`, dan komponen lain:

- **Navigasi**: `grid`, `layers`, `compass`, `sidebar`, `arrow-chamfer`, `command`, `menu`, `chevron-left`, `chevron-right`, `chevron-down`
- **Aksi**: `plus-chamfer`, `sliders`, `copy`, `download`, `search`, `spark-prism`, `spark-magic`, `wand`, `play`, `reset`, `swap`, `close`
- **Data & SaaS**: `chart-bar`, `database`, `users`, `billing`, `shield`, `terminal`, `calendar`, `table-grid`, `sort`
- **Status**: `check-bezel`, `alert-chamfer`, `info-prism`, `clock`, `bell`, `lock`
- **Astrologi — Planet & Titik (`OriasAstrologyIcon`)**: `sun`, `moon`, `mercury`, `venus`, `mars`, `jupiter`, `saturn`, `uranus`, `neptune`, `pluto`, `north-node`, `south-node`, `chiron`, `lilith`, `fortune`
- **Astrologi — Tanda Zodiak (`OriasAstrologyIcon`)**: `aries`, `taurus`, `gemini`, `cancer`, `leo`, `virgo`, `libra`, `scorpio`, `sagittarius`, `capricorn`, `aquarius`, `pisces`

---

## Token Desain & Utilitas

Seluruh token inti tersedia sebagai CSS Custom Properties maupun ekspor TypeScript dari `@bayuharlanpriangga/orias-ui`:

- **Warna & Kontras WCAG**: `COLOR_FAMILIES`, `ALL_COLOR_TOKENS`, `hexToRgb`, `calculateRelativeLuminance`, `calculateContrastRatio`, `getWcagRating`
- **Tipografi & Motion**: `TYPE_SCALE`, `MOTION_TOKENS`, `getMotionTokenCss`
- **Suasana, Background, Efek & Audio**: `ORIAS_BACKGROUND_CATALOG`, `resolveBackgroundOpacityScale`, `ORIAS_CLICK_EFFECT_CATALOG`, `ORIAS_CURSOR_TRAIL_CATALOG`, `ORIAS_TYPING_EFFECT_CATALOG`, `ORIAS_CLICK_SOUND_CATALOG`, `ORIAS_TYPING_SOUND_CATALOG`, `DEFAULT_ORIAS_BACKGROUND_SETTING`, `DEFAULT_ORIAS_EXPERIENCE_STATE`, `playOriasClickSound`, `playOriasTypingSound`, `clampSoundVolume`, `resolveClickEffectScale`, `applyBackgroundChoice`, `resolveEffectiveBackground`, `clearPageBackgroundOverride`
- **Ikon, Astrologi & Habit Tracker**: `ICON_CATALOG`, `ICON_DOMAIN_CATEGORIES`, `filterIcons`, `getIconMetaById`, `getIconsByCategory`, `ICON_KINETIC_PROFILES`, `getIconKineticProfile`, `ORIAS_ASTROLOGY_PLANETS`, `ORIAS_ASTROLOGY_SIGNS`, `ORIAS_ASTROLOGY_ICONS`, `ASTROLOGY_ELEMENT_META`, `getAstrologyIconById`, `filterAstrologyIcons`, `getZodiacSignsByElement`, `getAstrologyKineticProfile`, `ORIAS_HABIT_CATEGORIES`, `ORIAS_HABIT_ICONS`, `getHabitIconById`, `filterHabitIcons`
- **Skin, Profil & Toko Kristal**: `ORIAS_AVATAR_FRAME_CATEGORIES`, `ORIAS_AVATAR_FRAMES`, `getOriasAvatarFrame`, `filterOriasAvatarFrames`, `profileEcosystemUtils` (`computeNumerologySelfNumber`, `clampTzolkinKin`, `resolveProgrammingModuleProgress`, `selectTopInProgressModules`, `formatAccountingPeriodSummary`, `filterActiveQuests`, `formatQuestCountdown`, `computeUnifiedProfileLevel`), `skinShopUtils` (`getSkinSlotPrice`, `DEFAULT_ORIAS_TOPUP_PACKAGES`, `DEFAULT_ORIAS_PAYMENT_METHODS`, `formatRupiah`, `computeTopUpCheckout`)
- **Tarot, Tzolk'in, BaZi, Birth Chart & Human Design**: `ORIAS_TAROT_DECK`, `ORIAS_MAJOR_ARCANA`, `ORIAS_MINOR_ARCANA`, `TAROT_SUIT_META`, `getTarotCardById`, `getMajorArcana`, `getMinorArcanaBySuit`, `filterTarotDeck`, `drawRandomTarotCards`, `ORIAS_TZOLKIN_NAWALS`, `ORIAS_TZOLKIN_CASTLES`, `TZOLKIN_COLOR_META`, `getTzolkinNawalById`, `getTzolkinCastleById`, `getTzolkinNawalsByColor`, `filterTzolkinNawals`, `baziCatalog` (`ORIAS_BAZI_SYMBOLS`, `ORIAS_BAZI_STEMS`, `ORIAS_BAZI_BRANCHES`, `BAZI_ELEMENT_META`, `BAZI_ELEMENT_ORDER`, `getBaziSymbolById`, `getBaziSymbolByHanzi`, `getBaziSymbolsByElement`, `filterBaziSymbols`, `resolveBaziSymbolFromText`), `longitudeToSignDegree`, `resolvePlanetLayouts`, `computeBirthChartAspects`, `humanDesignUtils` (`ORIAS_HD_PLANETS`, `ORIAS_HD_CENTERS`, `ORIAS_HD_CHANNELS`, `ORIAS_HD_GATE_POSITIONS`, `computeHumanDesignChart`)
- **Tipologi MBTI & Rigging 60fps**: `typologyCatalog` (`MBTI_GROUP_ORDER`, `MBTI_GROUP_META`, `ORIAS_MBTI_CHARACTERS`, `ORIAS_MBTI_BY_CODE`, `getMbtiCharacter`, `getMbtiCharactersByGroup`, `filterMbtiCharacters`), `mbtiArtUtils`, `mbtiRigPhysics`
- **AI Chat BYOK & Artikel**: `aiChatUtils` (`ORIAS_AI_PROVIDERS`, `getAiProviderById`, `maskApiKey`, `validateProviderApiKey`, `detectProviderFromApiKey`, `validateProviderModelFormat`, `buildProviderModelCheckRequest`, `groupApiKeysByProvider`), `articleCardUtils` (`ARTICLE_SURFACE_THEMES`, `ARTICLE_FONT_SCALE_STEPS`, `estimateReadingMinutes`, `tokenizeParagraphWithGlossary`, `buildArticleCitation`)
- **Statistik, Timer, Undian & Slider**: `statChartUtils` (`computeHistogram`, `computeBoxPlotSummary`, `computeLinearRegression`, `computeQQPlot`), `timerUtils` (`formatTimerClock`, `computeTimerProgress`, `getNextPomodoroPhase`), `spinnerUtils` (`pickWeightedWinnerIndex`, `pickWeightedUniqueWinners`, `computeWheelSegments`, `clampSpinDurationMs`, `ORIAS_DURATION_PRESETS`), `sliderUtils` (`snapSliderValue`, `normalizeSliderRange`, `computeThumbStarAngle`)
- **Utilitas Lainnya**: `personalityTestUtils` (`computePersonalityScores`, `resolvePersonalityArchetype`, `ORIAS_MBTI_ARCHETYPES`), `loginPortalUtils`, `calendarUtils`, `timeUtils`, `tableUtils`, `securityScanUtils`, `chartUtils`, `navigationUtils`, `paginationUtils`, `productCardUtils`, `scrollReveal`, `tabPhysics`

| Keluarga Warna | Variabel CSS Utama | Kode Hex |
| :--- | :--- | :--- |
| **Putih Perak** (60% Kanvas) | `--color-silver-canvas`, `--color-silver-surface`, `--color-silver-satin`, `--color-silver-hairline`, `--color-silver-slate` | `#F4F5F8`, `#FFFFFF`, `#E9ECF2`, `#D4DBE6`, `#545A6E` |
| **Biru Ice** (30% Struktur) | `--color-ice-frost`, `--color-ice-crystal`, `--color-ice-line`, `--color-ice-cobalt` | `#E5F4FF`, `#93D2FF`, `#49A6F2`, `#0A549E` |
| **Ungu Royal** (7% Aksi & Tinta) | `--color-amethyst-ink`, `--color-amethyst-core`, `--color-amethyst-deep`, `--color-amethyst-mist` | `#1A1429`, `#5227CC`, `#3B1899`, `#EFEAFE` |
| **Kuning Cerah** (3% Aksen) | `--color-citrine-bright`, `--color-citrine-gold`, `--color-citrine-glow`, `--color-citrine-soft` | `#FFD426`, `#E5B800`, `#FFE678`, `#FFF8D4` |

---

## Lisensi

MIT © [bayuharlanpriangga](https://github.com/bayuharlanpriangga/ODU)
