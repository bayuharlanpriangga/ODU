# @bayuharlanpriangga/orias-ui (v1.0.0)

Library komponen UI resmi untuk seluruh ekosistem web **Orias** dari repositori [`bayuharlanpriangga/ODU`](https://github.com/bayuharlanpriangga/ODU) — menjaga palet 4 warna (**Putih Perak, Biru Ice, Ungu Royal, Kuning Cerah**), tipografi, permukaan kristal, dan animasi magis tetap 100% identik di seluruh proyek Anda.

---

## 1. Publish Paket ke GitHub Packages (Otomatis via GitHub Actions)

Workflow `.github/workflows/publish-orias-ui.yml` sudah siap pakai:
1. Push perubahan repo ini ke GitHub.
2. Di halaman GitHub `bayuharlanpriangga/ODU`, pilih salah satu:
   - Klik **Releases → Create a new release** (isi tag `v1.0.0` lalu klik **Publish release**), **atau**
   - Buka tab **Actions → Publish Orias UI Package → Run workflow**.
3. GitHub otomatis menjalankan unit test, `npm run build:lib`, dan mempublikasikan `@bayuharlanpriangga/orias-ui` ke tab **Packages**.

*(Setiap kali ingin merilis pembaruan baru, naikkan `"version"` di `packages/orias-ui/package.json` misalnya ke `1.0.1` atau `1.1.0`, push, lalu buat release baru.)*

---

## 2. Pengaturan 1 Kali di Komputer Anda (Berlaku untuk Semua 20 Proyek)

1. Buka **GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)** → **Generate new token (classic)**.
2. Centang **`read:packages`** (dan **`write:packages`** jika ingin publish manual dari terminal), lalu salin token `ghp_...`.
3. Buat atau edit file `~/.npmrc` (`C:\Users\<NamaAnda>\.npmrc` di Windows, `~/.npmrc` di Mac/Linux):
   ```ini
   @bayuharlanpriangga:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=TOKEN_GITHUB_ANDA
   ```

---

## 3. Urutan Instal & Pakai di Proyek VS Code Lain

### Langkah 1 — Instal Paket
```bash
npm install @bayuharlanpriangga/orias-ui
```
*(Untuk update ke versi terbaru nanti: `npm install @bayuharlanpriangga/orias-ui@latest`)*

### Langkah 2 — Muat Font Orias di `index.html`
```html
<link
  href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

### Langkah 3 — Impor Stylesheet Orias (Pilih Sesuai Proyek)
- **Proyek React + Tailwind CSS v4** (di `src/index.css`):
  ```css
  @import "tailwindcss";
  @import "@bayuharlanpriangga/orias-ui/theme.css";
  @source "../node_modules/@bayuharlanpriangga/orias-ui/dist";
  ```
- **Proyek React tanpa konfigurasi Tailwind** (di `src/main.tsx`):
  ```tsx
  import '@bayuharlanpriangga/orias-ui/styles.css';
  ```

### Langkah 4 — Gunakan Komponen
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
} from '@bayuharlanpriangga/orias-ui';
```
