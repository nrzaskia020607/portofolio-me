# Portofolio Pribadi

Website portofolio modern berbasis **React**, **Vite**, **Tailwind CSS**, dan **Framer Motion**.

## Fitur
- **Floating Navbar** dengan indikator aktif dan maskot kecil yang berpindah antar section.
- **Hero Parallax** dengan pemandangan gunung dan teks besar yang muncul saat di-scroll.
- **About Me** (tema gelap + pola topografi), timeline **Education & Experience**, serta **3D Folder Cards**.
- **Portfolio** (tema terang + pola topografi) dengan tab **Projects**, **Certificates**, **Awards**, modal detail, dan galeri **Polaroid**.
- **Contact & Komentar** dengan form pesan, kartu tautan **Find Me**, dan kolom komentar interaktif (`localStorage`).

## Cara Menjalankan Lokal
```bash
npm install
npm run dev
```

## Cara Mengganti Konten
Semua data teks, riwayat, proyek, sertifikat, penghargaan, dan sosial media dapat diubah di:
```text
src/data/portfolio.js
```
Foto hero dan profil dapat diganti di folder `public/images/`.

## Build untuk Production
```bash
npm run build
```
