# @orias/ui (v1.0.0)

Library komponen UI resmi untuk seluruh ekosistem web **Orias** — menjaga warna (**Putih Perak, Biru Ice, Ungu Royal, Kuning Cerah**), tipografi, permukaan kristal, dan animasi magis tetap 100% konsisten di seluruh proyek Anda.

## 1. Build Library dari Repositori Ini

Jalankan perintah berikut di folder root repositori:

```bash
npm run build:lib
```

Hasil paket siap pakai akan otomatis terbuat di `packages/orias-ui/dist/`:
- `dist/index.js` — bundle komponen & token ESM (React & ReactDOM external)
- `dist/index.d.ts` — deklarasi TypeScript penuh untuk autocomplete di VS Code
- `dist/styles.css` — stylesheet siap pakai (termasuk utilitas & animasi Orias)

## 2. Cara Memasang di Proyek VS Code Lain

### Opsi A — Paket Tarball Lokal (Paling Cepat untuk Banyak Proyek)
```bash
cd packages/orias-ui
npm pack
# Menghasilkan orias-ui-1.0.0.tgz
```
Lalu di proyek web Orias Anda yang lain:
```bash
npm install /path/ke/orias-ui-1.0.0.tgz
```

### Opsi B — Langsung dari GitHub / Private Registry
Publikasikan folder `packages/orias-ui` ke GitHub Packages atau npm private registry, lalu pasang di proyek mana pun:
```bash
npm install @orias/ui
```

## 3. Cara Pakai di Proyek React

### Proyek React + Vite (Siap Pakai Tanpa Konfigurasi Tailwind)
Impor stylesheet satu kali di `src/main.tsx`:
```tsx
import '@orias/ui/styles.css';
```

### Proyek React + Tailwind CSS v4 (Direkomendasikan)
Di `src/index.css`:
```css
@import "tailwindcss";
@import "@orias/ui/theme.css";
@source "../node_modules/@orias/ui/dist";
```

### Memakai Komponen
```tsx
import {
  OriasButton,
  OriasCard,
  OriasDropDown,
  OriasInput,
  OriasLoadingOverlay,
  OriasMagicTabs,
  OriasModal,
  OriasBanner,
  OriasToastViewport,
  OriasTabs,
  OriasToggle,
  OriasAnimatedIcon,
  useOriasToasts,
} from '@orias/ui';
```
