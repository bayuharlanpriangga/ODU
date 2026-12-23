# Orias UI (`@bayuharlanpriangga/orias-ui`)

Library komponen UI React + TypeScript berbasis sistem desain **Orias** bergaya penyihir magis & playful — lengkap dengan panggung Home Dunia Fantasi & tongkat sihir interaktif, template halaman Login *Crystal Gatehouse* (Lumi, Noctis, Mochi), 8 kartu Dashboard modular (*Overview*, *Stat*, *Quota*, *Breakdown*, *Top List*, *Activity*, *Module*, *Checklist*), Profil Ekosistem & Level Terpadu, Toko Skin, Top Up & Pembayaran Real-Time mata uang tunggal **Bloop** (`OriasBloopIcon`), Gulungan Quest real-time anti-curang (`OriasQuestModal`, `OriasQuestScrollButton`, `OriasQuestProvider`), 40 tema Skin Kosmetik lintas 5 slot, 16 karakter Tipologi MBTI *fluid-rigged* 60fps, 12 Background interaktif, 6 Efek Klik 60fps, 6 Trail Kursor, 6 Skin Kursor *shape-shifting*, 4 Efek Ketik, Tungku Atelier Transparan (`OriasAtelierPanel` & `OriasExperienceProvider`), formulir lanjutan (`OriasCombobox`, `OriasFileUpload`, `OriasOtpInput`, `OriasNumberInput`, `OriasRating`), overlay lengkap (`OriasConfirmDialog`, `OriasContextMenu`, `OriasBottomSheet`, `OriasLightbox`, `OriasDrawer`, `OriasPopover`, `OriasGuideBookModal`, `OriasAiChatBubble`), sistem **Magic Inspection** & 7 ekosistem **Metafisika** lengkap (Astrology, Human Design, Tarot 78 kartu, Tzolk'in, BaZi, Numerology, Zi Wei Dou Shu), navigasi (`OriasSideNavigation`, `OriasTreeView`, `OriasTabs` jalur magis & tanpa jalur), visualisasi data & statistik SPSS, Timer 8 style, Undian 6 style, **166 ikon UI kinetik**, serta token desain siap pakai.

- **React**: `>= 18.0.0` (mendukung React 18 & 19)
- **TypeScript**: deklarasi tipe `.d.ts` bawaan lengkap
- **CSS**: tersedia bundle mandiri (`styles.css`) maupun tema composable untuk Tailwind CSS v4 (`theme.css`)
- **Responsive Mobile-First**: skala global default `'sm'` yang ringkas dan adaptif lewat `OriasProvider`

---

## Instalasi

Di folder proyek React Anda, jalankan:

```bash
npm install @bayuharlanpriangga/orias-ui
```

Untuk memperbarui ke versi terbaru:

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

### Contoh 1 — Skala Global, Tombol, Kartu, Dropdown, Tooltip & Modal

```tsx
import { useState } from 'react';
import {
  OriasButton,
  OriasCard,
  OriasDropDown,
  OriasModal,
  OriasProvider,
  OriasTooltip,
} from '@bayuharlanpriangga/orias-ui';
import '@bayuharlanpriangga/orias-ui/styles.css';

export function App() {
  const [region, setRegion] = useState('id');
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <OriasProvider defaultSize="sm">
      <div className="min-h-screen bg-[#F4F5F8] p-6 flex items-center justify-center">
        <OriasCard className="w-full max-w-md p-6 space-y-5">
          <h1 className="font-display text-xl font-bold text-[#1A1429]">
            Selamat Datang di Orias UI
          </h1>

          <OriasDropDown
            ariaLabel="Pilih wilayah server"
            value={region}
            onChange={setRegion}
            options={[
              { value: 'id', label: 'Jakarta (ID-JKT)', iconId: 'globe' },
              { value: 'sg', label: 'Singapura (SG-01)', iconId: 'compass' },
              { value: 'jp', label: 'Tokyo (JP-02)', iconId: 'spark-prism' },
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
    </OriasProvider>
  );
}
```

### Contoh 2 — Pengalaman Suasana Lengkap (Background, Kursor, Efek Klik & Tungku Atelier)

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
      showFloatingTrigger         // Tombol Tungku Sihir Transparan melayang
    >
      {children}
    </OriasExperienceProvider>
  );
}
```

### Contoh 3 — Gulungan Quest Real-Time Anti-Curang & Mata Uang Bloop

```tsx
import {
  OriasQuestModal,
  OriasQuestProvider,
  OriasQuestScrollButton,
  useOriasQuest,
} from '@bayuharlanpriangga/orias-ui';

function QuestDock({ user, globalExp, bloopBalance, onClaimReward }: {
  user: { name: string };
  globalExp: number;
  bloopBalance: number;
  onClaimReward: (questId: string, exp: number, bloop: number) => void;
}) {
  const quest = useOriasQuest();
  if (!quest) return null;

  return (
    <>
      <OriasQuestScrollButton
        state={quest.triggerState}
        activeCount={quest.counts.active}
        readyCount={quest.counts.readyToClaim}
        progressPercent={quest.averageProgress}
        onClick={() => quest.setOpen(true)}
      />

      <OriasQuestModal
        open={quest.open}
        onClose={() => quest.setOpen(false)}
        projectName="Habit Tracker"
        userName={user.name}
        globalExp={globalExp}
        bloopBalance={bloopBalance}
        onClaimQuest={({ quest: q, rewardExp, rewardBloop }) =>
          onClaimReward(q.id, rewardExp, rewardBloop)
        }
      />
    </>
  );
}

// Di tombol aksi nyata aplikasi Anda:
// const quest = useOriasQuest();
// quest?.trackActivity('habit.complete'); // Hanya naik jika quest sudah diambil!
```

### Contoh 4 — Timer Pomodoro, Undian / Ritual Tarot & Kartu Tarot 3D

```tsx
import { useState } from 'react';
import {
  OriasSlider,
  OriasTarotCard,
  OriasTimer,
  OriasUndian,
  drawRandomTarotCards,
} from '@bayuharlanpriangga/orias-ui';

export function InteractiveWidgets() {
  const [focusMinutes, setFocusMinutes] = useState(25);
  const spread = drawRandomTarotCards(3, { allowReversed: true });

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
    </div>
  );
}
```

### Contoh 5 — Magic Inspection & Komponen Metafisika (7 Sistem)

```tsx
import { useState } from 'react';
import {
  OriasInterpretationButton,
  OriasInterpretationProvider,
  OriasZiWeiMingPanBoard,
} from '@bayuharlanpriangga/orias-ui';

export function InspectableZiWei({ palaces, center }) {
  const [inspecting, setInspecting] = useState(false);

  return (
    <OriasInterpretationProvider
      system="ziwei" // 'astrology' | 'human-design' | 'tarot' | 'tzolkin' | 'bazi' | 'numerology' | 'ziwei'
      auraTone="prism"
      allowDirectOpen={false}
      inspecting={inspecting}
      onInspectingChange={setInspecting}
    >
      <div className="space-y-4">
        <OriasInterpretationButton size={48} />
        <OriasZiWeiMingPanBoard palaces={palaces} center={center} />
      </div>
    </OriasInterpretationProvider>
  );
}
```

---

## Daftar Komponen & Hook Lengkap

### Konfigurasi Global & Pengalaman Suasana
| Export | Kegunaan |
| :--- | :--- |
| `OriasProvider`, `useOriasSize`, `useOriasConfig` | Penyedia ukuran responsif global (`defaultSize: 'sm' | 'md' | 'lg' | 'auto'`) agar seluruh tombol, form, date/time picker, dan modal ringkas di mobile maupun desktop. |
| `OriasBackground` | Latar belakang interaktif **12 style** (`aurora-prism`, `constellation-grid`, `starlight-drift`, `meteor-shower`, `astrolabe-rings`, `prism-bokeh`, `crystal-caustics`, `arcane-rune-snow`, `gravity-star-web`, `celestial-ripple`, `firefly-cloudscape`, `arcane-vortex`) dengan respons kursor & sentuhan mobile. |
| `OriasClickEffect` | Engine partikel klik `<canvas>` 60fps (**6 style**: `starlight-burst`, `prism-ripple`, `arcane-rune`, `crystal-shards`, `comet-sparks`, `aurora-bloom`) + **4 suara klik sintetis Web Audio**. |
| `OriasCursorTrail` | Engine jejak kursor `<canvas>` 60fps (**6 style**: `comet-ribbon`, `stardust-sprinkle`, `bubble-beads`, `constellation-thread`, `prism-triangles`, `arcane-runes`). |
| `OriasCursorSkin` | **6 Skin Kursor Penyihir interaktif** (*shape-shifting* saat hover elemen klik & efek klik/drag khas + handoff scrollbar otomatis): `archmage-wand`, `prism-arrow`, `starlight-quill`, `astral-key`, `crescent-broom`, `witch-paw`. |
| `OriasTypingEffect` | Engine efek pengetikan `<canvas>` 60fps (**4 style**: `sparkle-caret`, `floating-echo`, `prism-keystroke`, `comet`) + **3 suara tuts sintetis**. |
| `OriasAtelierPanel`, `OriasAtelierCauldron`, `OriasAtelierTrigger`, `OriasExperienceProvider`, `useOriasExperience` | Panel kustomisasi terpadu dengan pemicu **Tungku Sihir Transparan** (`OriasAtelierCauldron`) yang memutar latar & efek aktif di dalam kaca tungku, **pratinjau visual langsung pada tiap kartu** (Background, Trail, Skin, Click, Typing), kartu Sound bersih tanpa ikon, dropdown kategori utama, sub-tab kursor (`Trail · Skin · Click · Sound`), dan penyimpanan `localStorage`. |
| `OriasPortalReveal`, `OriasLevitate`, `OriasSpellStagger`, `OriasAlchemicalNumber`, `OriasWhisperText`, `OriasPresence` | **6 Primitif Motion Khas Orias** (zero-dependency GPU & spring physics): bukaan portal bintang (`star-iris`, `diamond-rift`, `prism-curtain`, `crystal-arc`), gravitasi melayang + 3D magnetic prism tilt, gelombang stagger radial/diagonal, odometer angka pegas (`EXP`/`Bloop`), teks mantra (`starlight-ink` & `arcane-decode`), serta animasi masuk-keluar tanpa patah (`OriasPresence`). |

### Template Halaman & Ekonomi Bloop
| Export | Kegunaan |
| :--- | :--- |
| `OriasHomeStage`, `OriasMagicWandOverlay`, `OriasStickerWord`, `OriasChaosCard`, `OriasHomeHero`, `OriasBentoGrid`, `OriasBentoTile` | Template halaman utama Dunia Fantasi & Meja Sihir Orias: parallax scroll, tongkat sihir interaktif, stiker kata 3D, kartu *draggable*, dan bento asimetris. |
| `OriasLoginPortal`, `OriasLoginStage`, `OriasPortalGateArch`, `OriasLoginMascots`, `OriasCrystalSpiritMascot`, `OriasAstralOwlMascot`, `OriasWitchCatMascot`, `OriasMascotSpeechBubble` | Template masuk/daftar/lupa sandi *Crystal Gatehouse* dengan trio maskot hidup (**Lumi**, **Noctis**, **Mochi**) yang bereaksi terhadap kursor & input, serta animasi gerbang portal. |
| `OriasDashboardLayout` | Template *Crystal Command Dashboard* dengan filter rentang waktu (`7H`/`30H`/`90H`/`1T`), KPI + sparkline, diagram area/batang/donat, tabel transaksi, dan drawer detail. |
| `OriasProfileLayout`, `OriasProfileEcosystemBoard`, `HabitTrackerCard`, `ProgrammingCard`, `AkuntansiCard`, `MetafisikaCard`, `QuestListSection` | Template Profil Global dengan Level & EXP gabungan lintas ekosistem, saldo tunggal **Bloop** (`bloopBalance`), 5 slot skin kosmetik independen, koleksi skin, dan papan stat per ekosistem. |
| `OriasSkinShopLayout` | Template Toko Skin mata uang tunggal **Bloop** (`OriasBloopIcon`) dengan 6 tab slot (`bundle` hemat 25%, `border`, `bubble`, `banner`, `nama`, `transisi`), filter kategori & pencarian, pratinjau live, dan modal konfirmasi tukar. |
| `OriasTopUpLayout` | Template Top Up **Bloop** dengan 6 paket bertingkat (`OriasBloopIcon tier={1..3}`), kode promo, metode QRIS/E-Wallet/VA, kalkulasi biaya otomatis, dan struk berhasil. |
| `OriasPaymentLayout` | Template halaman Pembayaran Real-Time 4 tahap (`waiting` → `received` → `processing` → `success`) lengkap dengan matriks QRIS dinamis, nomor Virtual Account tersegmentasi, countdown, dan pembaruan saldo **Bloop**. |
| `OriasPersonalityTest`, `OriasPersonalityAnswerControl`, `OriasSoulRevealTransition` | Arena tes kepribadian / MBTI dengan **3 gaya input** (`crystal-scale`, `astral-compass`, `elixir-meter`), kisi lompat antar soal interaktif, dan transisi selesai 60fps *Soul Resonance*. |

### Navigasi, Tab & Transisi Halaman
| Export | Kegunaan |
| :--- | :--- |
| `OriasFloatingHeader` | Header melayang tanpa batas (*borderless*) dengan slot `left`, `center`, `right`, mode `absolute | fixed | sticky`, serta integrasi indikator 3D `OriasGrimoireProgress`. |
| `OriasSideNavigation` | Sidebar desktop collapsible (`256px ↔ 68px`) dengan *Comet Ribbon Glide*, tombol panah lipat yang **bersembunyi di balik ikon brand saat meringkas** (muncul saat di-hover & meluncur kembali ke kanan saat dibentangkan), hover prisma playful, ikon *zero-jump*, dan drawer mobile *Diagonal Corner Unfold/Fold*. |
| `OriasMobileDock` | Bar navigasi bawah melayang untuk perangkat mobile (`< 1024px`). |
| `OriasTreeView` | Navigasi pohon hierarki (*collapsible folder/file tree*) dengan garis panduan prisma, pencarian & auto-expand cabang, seleksi item, serta badge penghitung. |
| `OriasTabs`, `OriasMagicTabs`, `OriasTabPanel` | Tab *Chromatic Prism Slingshot* dengan 2 opsi jalur (`track="enchanted"` garis luar prisma transparan & `track="none"` melayang tanpa jalur), hover bintang playful global, tab tongkat sihir (`OriasMagicTabs`), dan transisi panel searah. |
| `OriasSwitchMenu`, `OriasLiveSection`, `useOriasSectionSpy`, `OriasPageStage`, `useOriasScrollReveal`, `OriasPagination`, `OriasSearchBar` | Switcher header, pelacak bagian aktif saat scroll, animasi masuk halaman, paginasi ellipsis otomatis, dan search bar mengembang elastis. |

### Tombol, Formulir, Dropdown & Bar
| Export | Kegunaan |
| :--- | :--- |
| `OriasButton`, `OriasToggle`, `OriasRadio`, `OriasRadioGroup`, `OriasCheckbox`, `OriasCheckboxGroup` | Tombol 3D kenyal (4 varian, 4 ukuran, percikan bintang klik & kilau sudut hover), sakelar bintang prisma, radio & checkbox seragam dengan tabel. |
| `OriasInput`, `OriasTextarea` | Input teks satu baris & area teks multibaris dengan fokus border gradien 4 warna, bintang sudut aktif, serta slot label/helper/error. |
| `OriasCombobox` | Pemilih opsi searchable (*single* & *multi-select*) berportal anti-tertimpa dengan dukungan `icon`, `iconId`, `logoSrc`, dan `swatch` kustom. |
| `OriasFileUpload` | Zona unggah berkas *drag & drop* bergaya portal alkimia lengkap dengan pratinjau thumbnail, validasi tipe/ukuran, dan progres unggah. |
| `OriasOtpInput` | Input kode verifikasi 4–6 digit berbingkai segel kristal dengan auto-focus, tempel (*paste*) massal, dan animasi goyang salah. |
| `OriasNumberInput` | Input angka & mata uang bertombol stepper penyihir dengan transisi angka vertikal dinamis, format ribuan, serta batas `min`/`max`/`step`. |
| `OriasRating` | Penilaian interaktif **3 style penyihir** (`stars`, `crystal`, `potion`) dengan dukungan setengah nilai (*half-step*), percikan klik, dan mode *read-only*. |
| `OriasDropDown`, `OriasActionMenu`, `OriasContextMenu` | Dropdown berportal (`icon`, `iconId`, `logoSrc`, `swatch`) dengan **dukungan opsional filter grup bertingkat / drill-down (`children`, `displayPath`)**, menu aksi, dan menu klik-kanan / tekan-lama (`OriasContextMenu`) dengan ledakan portal bintang. |
| `OriasDivider` | Pemisah konten bergaya garis prisma & ornamen bintang 4-sudut (`horizontal`/`vertical`, teks tengah opsional). |
| `OriasSlider`, `OriasRangeSlider`, `OriasScrollArea`, `OriasReadingProgressBar`, `OriasGrimoireProgress` | Penggeser tunggal & rentang ganda berbintang berputar, scrollbar transparan prisma (*floating trackless*), rel progres baca komet, dan Grimoire 3D. |

### Kartu, Dashboard Cards, Avatar, Badge, Tag & Skin Kosmetik
| Export | Kegunaan |
| :--- | :--- |
| `OriasCard`, `OriasPlaygroundCard`, `OriasAccordion`, `OriasAccordionItem`, `OriasProductCard` | Kartu prisma, wadah playground ber-grid, akordeon bernomor, serta kartu produk e-commerce. |
| `OriasOverviewCard`, `OriasStatCard`, `OriasQuotaCard`, `OriasBreakdownCard`, `OriasTopListCard`, `OriasActivityCard`, `OriasModuleCard`, `OriasChecklistCard` | **8 Kartu Dashboard Modular** bergaya playful statis 3D seragam dengan warna Orias Prism Light & dekorasi aktivitas masing-masing (ringkasan KPI, statistik tren + sparkline, kuota/limit, breakdown proporsi, papan peringkat, feed aktivitas, progres modul, dan checklist interaktif). |
| `OriasMetaphysicsLibraryCard` | **Kartu Library Gulungan Sihir Universal (`Cards`)** — bergaya *Enchanted Archmage Scroll* 3D dengan batang penggulung emas kiri–kanan, hiasan bintang & bulan sabit, stempel segel 3D, tombol bookmark, dan ukuran compact mobile-first untuk katalog artikel lintas semua sistem Metafisika. |
| `OriasArticleCard` | Kartu baca artikel/ensiklopedia (`wiki`, `editorial`, `ringkas`) dengan bookmark, salin sitasi, *drop-cap* beriluminasi, glosarium popover otomatis, infobox, dan daftar pustaka. |
| `OriasCarousel` | Karusel kartu interaktif tanpa tombol panah pengganggu — mendukung *auto-slide* dengan durasi kustom (`intervalMs`), geser/swipe manual, serta indikator bintang wishing yang garis luarnya bergradien progres + partikel bintang. |
| `OriasTimeline` | Linimasa vertikal & bergantian bergaya kronik penyihir dengan simpul kristal, status, tanggal, dan aksen warna prisma. |
| `OriasKanbanBoard` | Papan Kanban interaktif *drag-and-drop* antar kolom dengan prioritas, tag, dan aksi tambah/pindah kartu. |
| `OriasAvatar`, `OriasAvatarGroup`, `getAvatarInitials` | Avatar lingkaran/squircle 6 ukuran (`xs`–`2xl`), status live, cincin prisma, integrasi `frame`, dan grup bertumpuk `+N`. |
| `OriasBadge`, `OriasCounterBadge` | Lencana awan penyihir khas Orias (*bouncy symmetric cloud*) dengan 7 palet warna (`prism`, `amethyst`, `ice`, `citrine`, `emerald`, `rose`, `glass`) & penghitung notifikasi (`OriasCounterBadge`). |
| `OriasTag` | **6 gaya tag penyihir playful** (`charm`, `bookmark`, `wax-seal`, `crystal`, `ticket`, `scroll`) dengan mode pilih (`selected`) dan tombol hapus (`removable`). |
| `OriasAvatarFrame`, `OriasProfileBanner`, `OriasProfileEffect`, `OriasNameSkin`, `OriasChatBubbleSkin` | Ekosistem **40 tema Skin Kosmetik** lintas 6 kategori (*Astral*, *Elemental*, *Bayangan*, *Energi*, *Kristal*, *Kreatif*). |

### Modal, Magic Inspection, Gulungan Quest, Overlays & AI Chat
| Export | Kegunaan |
| :--- | :--- |
| `OriasModal`, `OriasConfirmDialog` | Dialog kristal bertepi prisma 4 warna dan dialog konfirmasi khusus (4 nada: `info`, `warning`, `danger`, `success`) dengan ikon kinetik & state loading. |
| `OriasInterpretationProvider`, `OriasInterpretationButton`, `OriasInterpretationModal`, `useOriasInterpretation`, `useOptionalOriasInterpretation` | Sistem **Magic Inspection** (tombol bola kristal + aura energi tepi layar + sambaran petir sihir) yang hanya membuka modal interpretasi saat mode inspection aktif, lengkap dengan 7 modal khusus per sistem metafisika. |
| `OriasInterpretationAstrologyModal`, `OriasInterpretationHumanDesignModal`, `OriasInterpretationTarotModal`, `OriasInterpretationTzolkinModal`, `OriasInterpretationBaziModal`, `OriasInterpretationNumerologyModal`, `OriasInterpretationZiWeiModal` | **7 Modal Interpretasi Metafisika** bergaya cloud-arch playful statis dengan ilustrasi & simbol khas masing-masing sistem (Astrology, Human Design, Tarot, Tzolk'in, BaZi, Numerology, Zi Wei Dou Shu). |
| `OriasDrawer`, `OriasBottomSheet` | Panel geser 4 sisi (`OriasDrawer`) dan *bottom sheet* mobile dengan gestur seret real-time (`drag-to-dismiss`) yang mulus (`OriasBottomSheet`). |
| `OriasLightbox` | Penampil gambar & galeri layar penuh bergaya *Luminous Crystal Observatory* dengan **Mahkota Topi Penyihir**, kontrol zoom native **`OriasNumberInput`** (`100%–300%`), geser/pan, navigasi keyboard, dan strip thumbnail kristal. |
| `OriasQuestModal`, `OriasQuestScrollButton`, `OriasQuestProvider`, `useOriasQuest` | **Gulungan Quest Sihir** yang membentang dari titik tengah ke kiri-kanan, tombol pemicu gulungan 3 fase (`sealed`, `active`, `ready`), deteksi aktivitas real-time anti-curang via `trackActivity(eventKey)`, terisolasi per proyek, dan hadiah `+EXP` & **`+Bloop`** langsung ke akun global user. |
| `OriasGuideBookModal`, `OriasPopover`, `OriasTooltip` | Buku panduan *Grimoire* 2 halaman 3D, kartu popover interaktif, dan tooltip kristal melayang (`hover`/`click`). |
| `OriasAiChatBubble`, `OriasMarkdownContent`, `OriasAiKeyVault`, `OriasAiKeyForm`, `OriasAiProviderLogo` | Gelembung asisten AI BYOK multi-provider dengan **lintas obrolan (multi-thread)** ber-tombol morphing `[💬 ↔ ＋]` & isolasi context window (`threadId`, `maxContextMessages`), **renderer Markdown otomatis bebas XSS** (heading, bold/italic, daftar, tabel, kutipan, blok kode dengan tombol salin), integrasi otomatis *Chat Bubble Skin* aktif user, dan kanvas bersih tanpa sapaan pembuka palsu. |

### Ekosistem Metafisika Lengkap (7 Sistem)
| Sistem | Komponen, Chart & Artwork |
| :--- | :--- |
| **Astrology** | `OriasAstrologyProfileBanner`, `OriasAstrologyWheelFrame`, `OriasAstrologyBigThreeCard`, `OriasAstrologyCompositionCard`, `OriasAstrologyPlanetsPanel`, `OriasAstrologyHousesGrid`, `OriasAstrologyAspectsBoard`, `OriasAstrologyChart`, `OriasAstrologySynastryChart` (Bi-Wheel), `OriasAstrologyIcon` (27 ikon HD 3D Enamel: 15 Planet + 12 Signs), `OriasInterpretationAstrologyModal`. |
| **Human Design** | `OriasHumanDesignProfileBanner`, `OriasHumanDesignBodyGraphFrame`, `OriasHumanDesignBlueprintCard`, `OriasHumanDesignVariablesCard`, `OriasHumanDesignChannelsBoard`, `OriasHumanDesignGatesPanel`, `OriasHumanDesignChart`, `OriasHumanDesignSynastryChart` (Connection Chart), `OriasInterpretationHumanDesignModal`. |
| **Tarot** | `OriasTarotCard`, `OriasTarotArtwork`, `OriasTarotCardBack` (**78 kartu Tarot 3D**: 22 Major Arcana + 56 Minor Arcana), `OriasInterpretationTarotModal`. |
| **Tzolk'in** | `OriasTzolkinProfileBanner`, `OriasTzolkinKinCard`, `OriasTzolkinOracleCard`, `OriasTzolkinWavespellCard`, `OriasTzolkinCastleCard`, `OriasTzolkinNawalArtwork` (20 Nawal 3D Mayan Enamel), `OriasTzolkinCastleArtwork` (5 Kastil Piramida Maya), `OriasInterpretationTzolkinModal`. |
| **BaZi** | `OriasBaziProfileBanner`, `OriasBaziFourPillarsBoard` (4 Pilar sejajar + simbol asli Hidden Stems), `OriasBaziWuXingCard` (Pentagon Siklus `相生/相克`), `OriasBaziTenGodsCard` (Matriks Segel Hanko 5-Rumah Yin/Yang), `OriasBaziShenShaPanel`, `OriasBaziInteractionsBoard`, `OriasBaziArtwork` (22 simbol: 10 Stems + 12 Branches), `OriasInterpretationBaziModal`. |
| **Numerology** | `OriasNumerologyProfileBanner`, `OriasNumerologyCoreBoard` (Pythagorean 3-Tier Sanctuary), `OriasNumerologyCyclesTimeline` (Life Cycles + 4 Pinnacle ↔ Challenge), `OriasNumerologyNameBlueprint`, `OriasNumerologyPlanesCard` (4 Kuadran + keping huruf), `OriasNumerologyHybridCard` (Triptych Sintesis), `OriasNumerologyResonanceGrid` (Matriks Resonansi 3×3 1–9), `OriasNumerologyArtwork` (12 angka: `1`–`9` + Master `11`, `22`, `33`), `OriasInterpretationNumerologyModal`. |
| **Zi Wei Dou Shu** | `OriasZiWeiProfileBanner`, `OriasZiWeiMingPanBoard` (Papan 4×4 12 Istana berdekorasi tematik unik + highlight interaktif **San Fang Si Zheng `三方四正`**), `OriasZiWeiDaXianBoard` (Roda Astrolab 12 Sektor + Panel Sorotan Dekade), `OriasZiWeiSiHuaCard`, `OriasZiWeiArtwork` (14 Bintang Utama + 4 Segel Si Hua), `OriasInterpretationZiWeiModal`. |

### Notifikasi, Loading, Data, Waktu, Tipologi & Ikon
| Export | Kegunaan |
| :--- | :--- |
| `OriasToastViewport`, `OriasBanner`, `useOriasToasts`, `OriasEmptyState`, `OriasLoadingOverlay`, `OriasSpinner`, `OriasProgress`, `OriasProgressRing`, `OriasSkeleton`, `OriasSkeletonCard` | Toast, banner 4 status, 5 ilustrasi keadaan kosong, loading aurora, progress komet & cincin orbit, serta skeleton shimmer 4 warna. |
| `OriasDiagramChart` / `OriasAreaChart`, `OriasBarChart`, `OriasDonutChart`, `OriasSparkline`, `OriasHistogramChart`, `OriasBoxPlotChart`, `OriasScatterChart`, `OriasHeatmapChart`, `OriasQQPlotChart`, `OriasTable` | 4 chart bisnis, 5 chart statistik SPSS, dan tabel data interaktif lengkap (sort, filter, paginasi, seleksi). |
| `OriasCalendar`, `OriasDatePicker`, `OriasTimeDial`, `OriasTimePicker`, `OriasTimer`, `OriasUndian`, `OriasScanFrame`, `OriasPinPad`, `OriasCodeBlock` | Kalender, *Celestial Chrono-Dial*, Timer 8 style, Undian 6 style, pemindai POS, brankas PIN, dan blok kode. |
| `OriasMbtiArtwork`, `OriasMbtiStage` | 16 karakter Tipologi MBTI *fluid-rigged* 60fps dengan koreografi unik per karakter. |
| `OriasBloopIcon`, `OriasSvgIcon`, `OriasAnimatedIcon`, `OriasHabitIcon` | Ikon mata uang **Bloop** (*Star-in-a-Vial*), **166 ikon UI kinetik** (termasuk 6 ikon universal sistem metafisika: `astrology`, `bazi`, `numerology`, `human-design`, `zi-wei-dou-shu`, `tzolkin`), dan 72 ikon charm Habit Tracker. |

---

## Token Desain & Utilitas

Seluruh token inti dan utilitas murni tersedia dari `@bayuharlanpriangga/orias-ui`:

- **Warna & Kontras WCAG**: `COLOR_FAMILIES`, `ALL_COLOR_TOKENS`, `hexToRgb`, `calculateRelativeLuminance`, `calculateContrastRatio`, `getWcagRating`
- **Tipografi, Motion & Global Hover**: `TYPE_SCALE`, `MOTION_TOKENS`, `getMotionTokenCss`, `motionPrimitives` (`resolvePortalClipPaths`, `computeSpellStaggerDelay`, `computeMagneticPrismTilt`, `tokenizeAlchemicalNumber`, `buildWhisperDecodeFrame`), kelas CSS `.orias-hover-enchant`
- **Suasana, Background, Efek, Kursor & Audio**: `ORIAS_BACKGROUND_CATALOG`, `ORIAS_CLICK_EFFECT_CATALOG`, `ORIAS_CURSOR_TRAIL_CATALOG`, `ORIAS_CURSOR_SKIN_CATALOG`, `ORIAS_TYPING_EFFECT_CATALOG`, `ORIAS_CLICK_SOUND_CATALOG`, `ORIAS_TYPING_SOUND_CATALOG`, `playOriasClickSound`, `playOriasTypingSound`
- **Quest Real-Time & Ekonomi Bloop**: `questScroll` (`acceptQuest`, `abandonQuest`, `recordQuestActivity`, `claimQuestReward`, `resolveQuestScrollTriggerState`, `computeActiveQuestAverageProgress`, `createSampleProjectQuests`), `profileEcosystemUtils` (`computeUnifiedProfileLevel`, `formatQuestCountdown`, `filterActiveQuests`), `skinShopUtils` (`getSkinSlotPrice`, `DEFAULT_ORIAS_TOPUP_PACKAGES`, `DEFAULT_ORIAS_PAYMENT_METHODS`, `formatRupiah`, `computeTopUpCheckout`)
- **Metafisika, Tipologi, Statistik, Dashboard, Form & Interaktif**: `ORIAS_ASTROLOGY_ICONS`, `ORIAS_TAROT_DECK`, `ORIAS_TZOLKIN_NAWALS`, `ORIAS_TZOLKIN_CASTLES`, `ORIAS_BAZI_SYMBOLS`, `ORIAS_NUMEROLOGY_NUMBERS`, `ORIAS_ZIWEI_MAJOR_STARS`, `ORIAS_ZIWEI_SI_HUA`, `getZiWeiSanFangSiZheng`, `ORIAS_MBTI_CHARACTERS`, `statChartUtils`, `astrology` (`computeSynastryAspects`, `computeSynastryHouseOverlays`), `humanDesign` (`computeHumanDesignSynastry`), `interpretation` (`INTERPRETATION_TONE_PALETTES`), `dashboard` (`cards/dashboard`), `dropdownTree` (`hasDropDownChildren`, `findDropDownOptionPath`, `resolveDropDownLevel`), `interactiveCardsUtils`, `formsUtils`, `timerUtils`, `spinnerUtils`, `sliderUtils`, `calendarUtils`, `timeUtils`, `tableUtils`, `aiChat` (`createAiChatThread`, `deriveAiThreadTitle`, `getAiThreadPreview`, `sliceAiContextHistory`, `parseAiChatMarkdown`)

| Keluarga Warna | Variabel CSS Utama | Kode Hex |
| :--- | :--- | :--- |
| **Putih Perak** (60% Kanvas) | `--color-silver-canvas`, `--color-silver-surface`, `--color-silver-satin`, `--color-silver-hairline`, `--color-silver-slate` | `#F4F5F8`, `#FFFFFF`, `#E9ECF2`, `#D4DBE6`, `#545A6E` |
| **Biru Ice** (30% Struktur) | `--color-ice-frost`, `--color-ice-crystal`, `--color-ice-line`, `--color-ice-cobalt` | `#E5F4FF`, `#93D2FF`, `#49A6F2`, `#0A549E` |
| **Ungu Royal** (7% Aksi & Tinta) | `--color-amethyst-ink`, `--color-amethyst-core`, `--color-amethyst-deep`, `--color-amethyst-mist` | `#1A1429`, `#5227CC`, `#3B1899`, `#EFEAFE` |
| **Kuning Cerah** (3% Aksen) | `--color-citrine-bright`, `--color-citrine-gold`, `--color-citrine-glow`, `--color-citrine-soft` | `#FFD426`, `#E5B800`, `#FFE678`, `#FFF8D4` |

---

## Lisensi

MIT © [bayuharlanpriangga](https://github.com/bayuharlanpriangga/ODU)
