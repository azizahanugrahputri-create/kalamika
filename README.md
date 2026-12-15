# Kalamika (كلامي)

Kalamika adalah web pembelajaran bahasa Arab untuk tingkat pemula dengan fokus pada **Maharah Kalam** (keterampilan berbicara).

## Fitur versi awal

- Dashboard pembelajaran.
- Enam tema percakapan sehari-hari.
- Mufrodat dengan tulisan Arab berharakat, transliterasi, arti, dan contoh kalimat.
- Contoh hiwar dengan terjemahan.
- Audio pelafalan menggunakan fitur text-to-speech pada browser.
- Latihan pengucapan menggunakan Web Speech API jika browser mendukung.
- Kolom jawaban manual sebagai alternatif latihan.
- Pencarian tema dan kosakata.
- Tampilan responsif untuk laptop dan ponsel.

> Catatan: fitur suara pada versi awal menggunakan kemampuan bawaan browser. Ini belum menjadi percakapan AI yang menghasilkan jawaban secara dinamis. Integrasi lawan bicara AI dapat ditambahkan pada tahap berikutnya melalui API dan route server Next.js.

## Menjalankan di komputer

Pastikan Node.js versi 20 atau lebih baru sudah terpasang.

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Build untuk produksi

```bash
npm run build
npm run start
```

## Deploy ke GitHub dan Vercel

1. Buat repository baru di GitHub.
2. Ekstrak folder proyek ini.
3. Buka terminal di folder proyek, lalu jalankan:

```bash
git init
git add .
git commit -m "Initial Kalamika learning app"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPOSITORY.git
git push -u origin main
```

4. Masuk ke Vercel dan pilih **Add New Project**.
5. Impor repository GitHub yang baru dibuat.
6. Gunakan pengaturan build default Next.js, lalu klik **Deploy**.

Tidak ada environment variable yang diperlukan untuk versi awal ini.

## Struktur folder

```text
kalamika-web/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── lib/
│   └── data.ts
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Pengembangan berikutnya

- Percakapan dua arah dengan tutor AI.
- Pemilihan karakter dan tingkat kesulitan.
- Penilaian pengucapan dan umpan balik.
- Akun pengguna serta penyimpanan progres.
- Kuis mufrodat dan evaluasi per tema.
- Panel admin untuk menambah tema, kosakata, dan dialog.
