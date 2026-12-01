# BRIN Environmental Observatory — AQMS Dashboard

Dashboard pemantauan kualitas udara dan kondisi lingkungan berbasis sensor dan IoT. Proyek ini menyajikan data pengukuran dalam satu antarmuka untuk memantau kondisi terkini, membaca tren, menelusuri histori, dan menyiapkan data untuk analisis riset. Website menampilkan kolaborasi BRIN × Universitas Sriwijaya.

🔗 **Website:** https://arc.ilkom.unsri.ac.id/aqms_ng (akan menampilkan pratinjau setelah paket ini dideploy)

## Fitur

- **Dashboard:** memilih alat atau titik pengamatan untuk melihat data pengukuran.
- **Analisis:** grafik tren, pilihan rentang waktu, parameter yang dapat dipilih, serta ringkasan rata-rata, nilai minimum, dan maksimum.
- **Histori:** tabel rekaman sensor dengan filter tanggal, navigasi halaman, dan opsi ekspor CSV, Excel, serta cetak/PDF ketika data tersedia.
- **Perangkat:** ilustrasi komponen alat dan dokumentasi referensi koneksi perangkat.
- **Tentang & Tim:** penjelasan alur pemantauan dan profil tim riset.
- **Pembaruan data:** halaman data menyediakan pembaruan manual; mode API memperbarui data tiap 10 detik, sementara simulasi memperbarui waktu data tiap menit.

## Parameter yang ditampilkan

| Parameter | Satuan yang ditampilkan |
| --- | --- |
| Kecepatan angin | m/s |
| Suhu udara | °C |
| Tekanan udara | hPa |
| VOC | kΩ |
| Karbon monoksida (CO) | ppm |
| Karbon dioksida (CO₂) | ppm |
| Amonia (NH₃) | ppm |
| Partikel debu | ppm |

## Alur sistem

1. Sensor membaca parameter udara dan lingkungan pada stasiun pemantauan.
2. Perangkat mengirimkan hasil pembacaan ke sistem penyimpanan.
3. Dashboard mengambil data dari API secara berkala dan menampilkan pengukuran serta tren.
4. Pengguna dapat menelusuri, memfilter, dan mengekspor rekaman yang tersedia.

## Cara menggunakan demo

1. Buka tautan demo di atas.
2. Pilih alat pada **Dashboard** atau pemilih alat di **Analisis** jika ada alat yang tersedia.
3. Buka **Analisis** untuk memilih rentang waktu dan parameter grafik.
4. Buka **Histori** untuk memfilter tanggal dan mengekspor rekaman yang sudah dimuat.

**Versi pratinjau:** mode simulasi aktif secara default, baik dengan `npm run dev` maupun `npm run build`. Dua alat contoh, **Alat Bukit** dan **Alat Indralaya**, menampilkan data simulasi dari tiga bulan kalender terakhir hingga waktu browser saat ini. Histori lama dibuat per jam; 24 jam terbaru per 15 menit. Kedua alat memiliki pola pengukuran berbeda. Filter tanggal, grafik berbagai rentang, navigasi histori, dan ekspor bekerja memakai data yang dibuat di browser. Angka dan kategori udara ini bukan pengukuran sebenarnya. Dashboard publik tidak meminta data ke API dalam mode ini.

Halaman login dan administrasi tetap memerlukan API serta akun pengelola yang sebenarnya; mode pratinjau tidak membuat akun admin palsu. Ketika akses backend tersedia, matikan mode demo untuk kembali menggunakan API.

## Catatan pembacaan

Dashboard menampilkan keluaran sensor untuk keperluan pemantauan dan penelitian; kategori kualitas udara bukan penetapan resmi ISPU/AQI. Nilai VOC yang ditampilkan dalam kΩ adalah resistansi sensor, bukan konsentrasi VOC. Interpretasi data perlu mempertimbangkan kalibrasi, satuan, dan validasi perangkat yang digunakan.

## Pengembangan lokal

Memerlukan Node.js 22.12 atau lebih baru.

```bash
npm ci
npm run dev
```

Mode simulasi langsung aktif tanpa file `.env` tambahan. Jika ada file `.env.local` lama yang berisi `VITE_DEMO_MODE=false`, hapus baris tersebut agar pratinjau tampil.

Untuk membangun paket pratinjau produksi:

```bash
npm run build
```

Hasil build berada di `dist/`. Buka `/aqms_ng` pada host yang menyajikan aplikasi ini. Jika memakai Docker Compose seperti konfigurasi proyek ini, jalankan `docker compose up -d --build`; container akan menyajikan build produksi pada port 5173. File `.env.production` telah mengaktifkan simulasi. Setelah API/MQTT kampus tersedia, ubah `VITE_DEMO_MODE=false` di `.env.production`, pastikan `VITE_API_BASE_URL` menunjuk ke backend yang diizinkan, lalu build dan deploy ulang. Variabel `VITE_` disisipkan ke bundle saat build; jangan simpan token atau password di sana. Jangan unggah kredensial atau `.env` berisi rahasia.

## GROW pada aplikasi yang sama

GROW sudah digabung sebagai halaman React pada route `/grow`. Source ada di `src/grow/` dan logo serta foto ada di `public/grow/`. Styling GROW dibatasi pada `.grow-app` agar tidak mengubah halaman BRIN. `npm run build` membangun BRIN dan GROW sekaligus; keduanya dilayani dari satu container pada port 5173. GROW menggunakan data contoh bawaan proyeknya dan tidak membutuhkan backend tambahan.

Setelah `docker compose up -d --build`, cek dari server:

```bash
curl -I http://localhost:5173/aqms_ng
curl -I http://localhost:5173/grow
```

Jika `/grow` berfungsi di port 5173 tetapi `https://arc.ilkom.unsri.ac.id/grow` tidak terbuka, pengelola reverse proxy kampus perlu meneruskan path `/grow` ke port 5173 yang sama. Route React saja tidak dapat mengubah routing di depan container.

## Kredit

Proyek ditampilkan sebagai kolaborasi riset **BRIN × Universitas Sriwijaya**. Pengembangan antarmuka: **Yasyir Masy'al** (Frontend Developer). Informasi anggota dan pembimbing lainnya tersedia di halaman **Tim** pada demo.
