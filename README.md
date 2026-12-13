# Gravity_WebCV — Anti-Template Interactive Web CV

Web CV interaktif bergaya **Editorial + Gravity Lab** yang dibangun dengan Vanilla HTML5, CSS3, dan ES Modules (tanpa framework berat & tanpa build step). Siap langsung di-hosting ke **GitHub Pages**.

## Cara Ganti Konten & Foto

1. **Ganti Foto Profil & Screenshot Project:**
   - Taruh file foto lu (misal `foto-gua.jpg`) dan screenshot project ke dalam folder `assets/`.
2. **Edit Semua Data di Satu File:**
   - Buka `data/cv-data.js`
   - Ubah nama, handle, role, `avatarUrl: "./assets/foto-gua.jpg"`, manifesto, daftar skill gravitasi, project, pengalaman (`WORK` / `ORG` / `EDU`), dan link sosmed.

## Cara Hosting ke GitHub Pages

1. Buat repository baru di GitHub (misal `web-cv` atau `username.github.io`).
2. Push seluruh isi folder `Gravity_WebCV` ke branch `main`.
3. Masuk ke **Settings → Pages** di repo GitHub lu:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` dan folder `/ (root)`
   - Klik **Save**.
4. Tunggu ~1 menit, Web CV lu langsung live!
