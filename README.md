# BelajarPas: Kuis Gaya Belajar

Aplikasi web statis berisi landing page dan kuis gaya belajar. Pengguna menjawab 8 pertanyaan, mengisi nama dan email, lalu mendapat hasil: visual, auditori, atau kinestetik, lengkap dengan tips singkat.

Demo: https://inieyyy.github.io/belajarpas-demo/

![Pratinjau landing page](screenshots/01-landing-desktop.png)

## Yang diuji

- Kuis 8 pertanyaan, satu soal per layar, dengan tombol Kembali untuk mengganti jawaban.
- Form nama dan email sebelum hasil tampil, dengan validasi nama minimal 2 huruf dan format email.
- Skor tiga gaya belajar, hasil dengan catatan jika skor seri, dan 4 tips.
- Tombol Ulangi Kuis dan tombol kembali dari form ke soal terakhir.
- Tampilan di lebar desktop dan HP 390 piksel, tanpa scroll horizontal.

Semua jawaban diproses di browser. Tidak ada database, tidak ada data yang dikirim ke server.

## Struktur

```
index.html          landing page
kuis/index.html     halaman aplikasi kuis
kuis/app.js         data 8 pertanyaan, logika skor, validasi form, render hasil
assets/             token dan gaya bersama, gaya landing, gaya kuis, favicon
screenshots/        tangkapan layar desktop dan HP dengan data contoh
```

## Menjalankan di lokal

Buka `index.html` langsung di browser, atau jalankan server statis:

```
py -3 -m http.server 8799
```

Lalu buka `http://127.0.0.1:8799/`.

## Cara kerja

1. Landing page menjelaskan masalah, manfaat, cara kerja, contoh hasil, dan tombol ke kuis.
2. Kuis menampilkan satu pertanyaan per layar. Setiap pilihan menambah skor ke satu gaya belajar.
3. Sebelum hasil tampil, pengguna mengisi nama panggilan dan email (data contoh, tidak disimpan).
4. Hasil menampilkan gaya dominan, skor ketiga gaya, catatan skor seri, dan tips singkat.

## Tracking

`trackEvent()` mencatat event ke `window.dataLayer` dan memanggil `fbq()` bila Meta Pixel sudah dipasang.

- `PageView`: halaman dibuka.
- `ViewContent`: tombol Mulai Kuis ditekan.
- `Lead`: form nama dan email valid dikirim, sebelum hasil tampil.
- `QuizCompleted`: halaman hasil tampil.

Nama dan email tidak dikirim sebagai parameter event. Kode Pixel asli tidak dipasang di repo ini.

## Catatan proses

- Struktur kuis 8 pertanyaan dengan tiga gaya belajar, form sebelum hasil, gaya buku catatan siswa yang bersih dan mobile-first, logika skor termasuk penanganan seri, lalu pengujian alur lengkap di browser termasuk lebar HP.
- Logika skor, validasi form, dan alur layar saya uji manual di browser pada desktop dan 390 piksel. Saya juga memeriksa tidak ada scroll horizontal dan tiap tombol mengarah ke layar yang benar.
- Bagian tersulit: penilaian konsisten untuk 8 pertanyaan dan penanganan skor seri, serta membuat form nama dan email tetap ringkas di layar HP.
- Belum dikerjakan: akun iklan dan Pixel sungguhan. Event tracking baru berupa fungsi yang siap dipanggil.

## Pemakaian

Boleh dipakai sebagai referensi belajar. Data contoh pada tangkapan layar memakai nama dan email dummy.
