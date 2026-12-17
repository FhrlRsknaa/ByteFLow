# Brief Website Landing Page — ByteFlow (`v1.2.0`)

Dokumen ini berisi panduan desain dan *prompt* siap pakai untuk membuat website download resmi aplikasi **ByteFlow** menggunakan AI (seperti Antigravity, v0, Bolt, Lovable) atau dibuat manual.

---

## 1. Konsep & Layout Utama (Simpel & Fokus)
* **Gaya Desain:** Minimalis, bersih, nuansa **Liquid Glass ala iOS** (kapsul kaca transparan lembut, sudut membulat halus, latar solid bersih — mendukung Light/Dark mode).
* **Layout Desktop (2 Kolom Seimbang):**
  * **Sisi Kiri:**
    * Badge versi kecil: `v1.2.0 • Android 6.0+`
    * Judul besar: **ByteFlow**
    * Subjudul singkat (1–2 baris): *"Native Android Media Downloader untuk TikTok, Instagram, X, Pinterest, Reddit, Facebook, YouTube, dan Terabox — langsung dari HP tanpa ribet."*
    * **Tombol Download APK** yang mencolok (`Download ByteFlow APK`) — langsung mengunduh file `.apk` saat diklik.
    * Teks kecil di bawah tombol: `Gratis dicoba • Langganan Rp5.000/minggu via QRIS` (opsional / bisa diedit).
  * **Sisi Kanan:**
    * **Mockup / Bingkai Video Preview** (rasio portrait `9:16` seperti layar HP dengan sudut membulat dan bayangan halus).
    * Memutar video demo aplikasi **ByteFlow** (`autoplay`, `muted`, `loop`, `playsinline`, plus opsi tombol play/pause atau unmute jika perlu).
* **Layout HP (Responsif 1 Kolom):**
  * Teks & **Tombol Download** tampil di atas agar langsung terlihat.
  * **Video Preview** tampil tepat di bawah tombol download.
* **Bagian Bawah (Opsional & Ringkas):**
  * Panduan instal singkat 3 langkah: *1. Download APK → 2. Buka file → 3. Izinkan "Sumber tidak dikenal"*.
  * Footer minimalis: `Developer By Fahrul`.

---

## 2. File Aset yang Perlu Disiapkan
1. **File APK (`ByteFlow.apk`):** Upload ke **GitHub Releases** atau **Cloudflare R2** agar mendapatkan link *direct download*.
2. **Video Preview (`preview.mp4`):** Rekam layar HP saat menggunakan ByteFlow (durasi ideal 15–30 detik, ukuran ringan < 10–15 MB, format `.mp4`).

---

## 3. Cara Kerja Tombol Download (Direct Download)
```html
<a href="LINK_DIRECT_DOWNLOAD_APK_KAMU" download="ByteFlow-v1.2.0.apk">
  Download ByteFlow APK
</a>
```
*(Jika memakai GitHub Releases, gunakan URL `.../releases/latest/download/ByteFlow.apk` agar setiap rilis versi baru tidak perlu mengubah kode website lagi.)*

---

## 4. Prompt Siap Copy-Paste untuk AI Pembuat Website
Salin dan kirim teks di bawah ini ke AI pembuat website (Antigravity / v0 / Bolt / Lovable):

> *"Buatkan 1 file `index.html` landing page yang sangat simpel, modern, dan responsif untuk aplikasi Android bernama **ByteFlow** (Native Media Downloader). Gunakan gaya desain **Liquid Glass ala iOS** yang bersih dan elegan.*
>
> *Struktur layout utama (Hero Section 2 kolom di desktop, 1 kolom di HP):*
> *1. **Kolom Kiri:** Badge versi `v1.2.0`, judul **ByteFlow**, deskripsi singkat 1-2 baris (mendukung TikTok, Instagram, X, Pinterest, Reddit, Facebook, YouTube, dan Terabox langsung dari HP), **tombol utama Download APK** yang mencolok (gunakan atribut `download` dengan placeholder `href="LINK_APK_KAMU"`), dan info kecil `Rp5.000/minggu via QRIS`.*
> *2. **Kolom Kanan:** Bingkai mockup HP rasio `9:16` yang menampilkan **video preview aplikasi** (tag `<video autoplay muted loop playsinline>` dengan placeholder `src="preview.mp4"` dan sudut membulat halus).*
>
> *Tambahkan panduan instal singkat 3 langkah yang ringkas dan footer bertuliskan **Developer By Fahrul**. Jangan tambahkan terlalu banyak section yang tidak perlu agar website tetap ringan dan fokus pada tombol download & preview."*