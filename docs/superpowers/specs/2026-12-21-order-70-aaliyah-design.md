# Order 70 — Aaliyah Callula Ramdani: desain

Template: **Template 12** (portofolio gelap bergaya slide), port lokal 3070. Bahasa ID/EN. Palet atas permintaan klien: minimalis dan profesional, dominan hitam, putih, abu-abu.

## Sumber isi
Semua isi dari `CV_AALIYAH_CALLULA_RAMDANI (2).pdf` dan folder dokumentasi klien. Buatan pembuat situs (diturunkan dari CV): terjemahan Inggris, judul antarmuka, pecahan "Profil Singkat" (diringkas dari paragraf ringkasan CV), dan rentang tahun pil Pendidikan (2020 – Sekarang).

## Keputusan desain (diambil sendiri, sebagai usul)
- **Palet**: hitam netral `#0a0a0a`, abu-abu `#666`/`#3a3a3a` menggantikan taupe/cokelat hangat, kartu putih keabuan `#efefef`, tinta `#141414`.
- **Tanpa potret (sementara)**: klien belum mengirim foto profil. Sampul memakai judul raksasa + nama + afiliasi; bagian Kemampuan satu kolom. Bila foto datang, isi `profile.potret` dan `profile.potret2` di `lib/data.ts` (berkas di `public/galeri`, latar dibuang, setengah badan); tata letak lama otomatis aktif.
- **Bagian Prestasi dihapus**: CV tidak memuat prestasi/sertifikat dan tidak ada berkas sertifikat.
- **Kartu "Alat" diganti "Bahasa"**: CV tidak menyebut perangkat lunak; tidak ada ikon aplikasi yang dikarang.
- **Pendidikan**: dua kartu (S1 dan SMA) tanpa foto dan tanpa butir "bidang kompetensi" karangan.
- **Sub-peran**: tiap kepanitiaan memuat peran lain (Tim Flooring, LO Artis) sebagai sub-butir di kartu yang sama.
- **Kartu tanpa foto**: pengalaman Ticketing tidak punya foto, jadi kartunya satu kolom.
- **Kontak**: hanya WhatsApp, Gmail, dan kota (Bandung). Instagram/LinkedIn tidak diberikan klien.
- **Ikon instansi** memakai ikon gedung generik (bukan logo merek).
- Foto kelompok dipakai apa adanya, wajah pihak ketiga tidak diburamkan (lihat daftar ketidaksesuaian).

## Foto
`exp-1..3` dari magang PT Maicih (IMG_0881, 618A9F30, 9B209B3B); `org-1` dari IMG_3542 (penerimaan maba 2024, resolusi 874x484); `org-2..4` dari F2WL (IMG_1381, IMG_1949, IMG_5515). Tidak dipakai: IMG_1262 (foto angkatan), IMG_5465, IMG_0173, IMG_0990 (kamera instax).

## Ketidaksesuaian dan hal yang meragukan
1. Tidak ada foto profil klien; semua foto berupa dokumentasi kelompok.
2. Kepanitiaan F2WL tertulis 2021–2023, sebelum klien kuliah (S1 mulai 2023; SMA 2020–2023). Dipasang sesuai CV.
3. Magang PT Maicih Juli–Agustus 2022 juga masih masa SMA.
4. Ada foto wajah rekan/pihak ketiga di semua foto dokumentasi.
5. IMG_3542 beresolusi rendah (874x484).
6. LinkedIn dikosongkan klien dan tidak ditampilkan.
7. CV tidak memuat bagian prestasi; section dihapus.
