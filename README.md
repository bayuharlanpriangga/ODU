# Orias Design System & UI Library (`@bayuharlanpriangga/orias-ui`)

Sistem desain antarmuka **Orias UI** dan library komponen React + TypeScript berbasis 4 warna kristal — **Putih Perak**, **Biru Ice**, **Ungu Royal**, dan **Kuning Cerah** — lengkap dengan seluruh animasi khas, navigasi desktop & mobile, portal dropdown, modal, notifikasi, dan overlay loading.

Repository ini berisi:
- **`packages/orias-ui`** — Library npm siap pakai (`@bayuharlanpriangga/orias-ui`) yang dipublikasikan ke GitHub Packages.
- **`frontend/`** — Seluruh aplikasi web dokumentasi & ruang uji Orias (`index.html`, `public/`, `src/`, `vite.config.ts`, `tsconfig.json`).

---

## Menggunakan `@bayuharlanpriangga/orias-ui` di Proyek Anda

Karena paket ini di-host di **GitHub Packages**, siapa pun yang ingin menginstalnya perlu mengautentikasi `npm` menggunakan **GitHub Personal Access Token (classic)** milik akun GitHub masing-masing (cukup dilakukan sekali per komputer).

### Langkah 1 — Buat GitHub Token (`read:packages`)

1. Buka [GitHub Personal Access Tokens (classic)](https://github.com/settings/tokens) lalu klik **Generate new token → Generate new token (classic)**.
2. Isi **Note** (misalnya `install-orias-ui`) dan atur masa berlaku (**Expiration**).
3. Centang scope **`read:packages`**.
4. Klik **Generate token**, lalu salin token yang berawalan `ghp_...`.

### Langkah 2 — Konfigurasi `.npmrc` (Sekali Saja per Komputer)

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

> **Catatan keamanan:** Simpan token di `~/.npmrc` (folder user Anda), jangan pernah commit token pribadi ke file `.npmrc` di dalam repository.

### Langkah 3 — Install Paket

Di folder proyek React Anda (`React >= 18`):

```bash
npm install @bayuharlanpriangga/orias-ui
```

### Langkah 4 — Import CSS & Font

Pilih salah satu cara import CSS sesuai proyek Anda:

- **Proyek React biasa (tanpa setup Tailwind)** — di `src/main.tsx`:
  ```tsx
  import '@bayuharlanpriangga/orias-ui/styles.css';
  ```
- **Proyek Tailwind CSS v4** — di `src/index.css`:
  ```css
  @import "tailwindcss";
  @import "@bayuharlanpriangga/orias-ui/theme.css";
  ```

*(Opsional tapi direkomendasikan)* Tambahkan Google Fonts Orias di `index.html`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

### Langkah 5 — Mulai Pakai Komponennya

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
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F5F8] p-8 flex items-center justify-center">
      <OriasCard className="w-full max-w-md p-6 space-y-5">
        <h1 className="font-display text-xl font-bold text-[#1A1429]">
          Orias UI Quick Start
        </h1>

        <OriasDropDown
          ariaLabel="Pilih wilayah"
          value={region}
          onChange={setRegion}
          options={[
            { value: 'id', label: 'Jakarta (ID-JKT)', swatch: '#5227CC' },
            { value: 'sg', label: 'Singapura (SG-01)', swatch: '#49A6F2' },
            { value: 'jp', label: 'Tokyo (JP-02)', swatch: '#FFD426' },
          ]}
        />

        <OriasButton variant="primary" onClick={() => setOpen(true)}>
          Buka Modal
        </OriasButton>
      </OriasCard>

      <OriasModal
        open={open}
        onClose={() => setOpen(false)}
        title="Halo dari Orias UI"
        subtitle="Dialog kristal 4 warna siap dipakai."
      >
        <p className="text-sm text-[#545A6E]">
          Wilayah terpilih: <strong>{region.toUpperCase()}</strong>
        </p>
      </OriasModal>
    </div>
  );
}
```

Dokumentasi lengkap daftar seluruh komponen, hook navigasi (`OriasSideNavigation`, `OriasMobileDock`, `OriasPageStage`, `OriasActionMenu`, dll.), serta tabel token warna dapat dilihat di [`packages/orias-ui/README.md`](./packages/orias-ui/README.md).

---

## Menjalankan Situs Dokumentasi Secara Lokal

Jika Anda ingin menjalankan atau mengembangkan situs dokumentasi Orias secara lokal:

```bash
git clone https://github.com/bayuharlanpriangga/ODU.git
cd ODU
npm install
npm run dev
```

Perintah pengembangan lainnya:
- `npm test` — Menjalankan unit test token, fisika animasi, dan navigasi.
- `npm run build:lib` — Membangun bundle library & file tipe TypeScript ke `packages/orias-ui/dist`.
- `npm run build` — Membangun situs dokumentasi untuk produksi.

---

## Lisensi

MIT © [bayuharlanpriangga](https://github.com/bayuharlanpriangga/ODU)
