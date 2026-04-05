# Landing Page Portofolio Siswa (RPL XI) — React + Vite

Landing page portofolio pribadi memenuhi indikator praktikum:

- Struktur semantik: `header`, `main`, `section`, `footer`, `nav`, `form`
- UI responsif, tipografi jelas, skema warna konsisten
- Konten: profil, skill (hard/soft), pendidikan, galeri proyek
- Interaktivitas: navigasi **smooth scroll**, menu mobile, form kontak sederhana (simulasi + validasi) dengan **React state**

Stack: **React 19** + **Vite 6**.

## Struktur folder

```
Portofolio/
├─ index.html          # entry Vite
├─ vite.config.js
├─ package.json
├─ netlify.toml        # build & publish untuk Netlify
├─ src/
│  ├─ main.jsx
│  ├─ App.jsx
│  └─ App.css
└─ README.md
```

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka URL yang ditampilkan di terminal (biasanya `http://localhost:5173`).

Build produksi:

```bash
npm run build
npm run preview
```

## Edit konten

Ubah teks, skill, pendidikan, dan proyek di `src/App.jsx` (komponen kecil `SkillBar` dan `ProjectCard` ada di file yang sama).

## Push ke GitHub (public)

1. Buat repository baru di GitHub (**Public**).
2. Di folder proyek:

```bash
git init
git add .
git commit -m "Add portfolio landing page with React and Vite"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

## Deploy di Netlify

### Opsi A — dari dashboard Netlify

1. Login [Netlify](https://www.netlify.com/).
2. **Add new site** → **Import an existing project** → hubungkan GitHub → pilih repository ini.
3. Netlify biasanya mendeteksi Vite. Pastikan:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Deploy. Setelah selesai, salin **URL** situs (contoh: `https://nama-situs.netlify.app`).

File `netlify.toml` di repo ini sudah mengisi build/publish dan redirect SPA (`/*` → `/index.html`) agar aman jika nanti kamu menambah routing.

### Opsi B — Netlify CLI (opsional)

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --build
```

## Catatan form kontak

Form di template **tidak mengirim ke server**; hanya menampilkan pesan sukses setelah validasi. Untuk kirim email nyata tanpa backend sendiri, pertimbangkan [Netlify Forms](https://docs.netlify.com/forms/setup/) atau Formspree.
