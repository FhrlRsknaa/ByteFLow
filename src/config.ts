export interface PreviewImageItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspectClass: string;
  orientation: 'portrait' | 'wide';
}

export const BYTEFLOW_CONFIG = {
  appName: 'ByteFlow',
  version: 'v1.9.2',
  price: 'Rp20.000',
  whatsappUrl:
    'https://wa.me/818083639646?text=Hai+Kak,+aku+mau+beli+aplikasi+ByteFlow',
  subtitle:
    'Download Video Dari TikTok, Instagram, X (Twitter), YouTube, Facebook, Pinterest, Reddit, Dll Tanpa Watermark Tanpa Iklan Di Aplikasi',
  pricingNote: 'Beli sekali dipakai selamanya',
  developerCredit: 'Developer By Fahrul',
} as const;

export const PREVIEW_IMAGES: PreviewImageItem[] = [
  {
    id: 'saving-header',
    src: '/assets/aistudio/6_848a3fe0.jpg',
    alt: 'Header Saving ByteFlow dengan dukungan tampilan Dynamic Island',
    caption: 'Header Saving & dukungan Dynamic Island',
    aspectClass: 'aspect-[1267/402]',
    orientation: 'wide',
  },
  {
    id: 'clipboard',
    src: '/assets/aistudio/3_a31d60fb.jpg',
    alt: 'Deteksi otomatis link clipboard TikTok, Instagram, X, dan YouTube di ByteFlow',
    caption: 'Deteksi link otomatis dari clipboard',
    aspectClass: 'aspect-[2559/940]',
    orientation: 'wide',
  },
  {
    id: 'tabs',
    src: '/assets/aistudio/2_f79984ef.jpg',
    alt: 'Navigasi kategori galeri ByteFlow: Foto, Video, Musik, dan Live',
    caption: 'Kategori tersimpan: Foto, Video, Musik & Live',
    aspectClass: 'aspect-[1268/448]',
    orientation: 'wide',
  },
  {
    id: 'feed',
    src: '/assets/aistudio/4_444593fd.jpg',
    alt: 'Tampilan utama ByteFlow menampilkan hasil unduhan foto, video, dan audio',
    caption: 'Tampilan utama unduhan foto, video & audio',
    aspectClass: 'aspect-[1178/2560]',
    orientation: 'portrait',
  },
  {
    id: 'settings',
    src: '/assets/aistudio/1_f10195c2.jpg',
    alt: 'Halaman Setelan ByteFlow dengan menu tampilan, unduhan, keamanan, dan penyimpanan',
    caption: 'Halaman Setelan & kustomisasi lengkap',
    aspectClass: 'aspect-[1178/2560]',
    orientation: 'portrait',
  },
  {
    id: 'storage',
    src: '/assets/aistudio/5_a74ea096.jpg',
    alt: 'Halaman Penyimpanan ByteFlow dengan ekspor ke galeri HP serta backup dan restore lokal',
    caption: 'Penyimpanan, Backup & Restore Lokal',
    aspectClass: 'aspect-[1178/2560]',
    orientation: 'portrait',
  },
  {
    id: 'music',
    src: '/assets/aistudio/7_f154ebe3.jpg',
    alt: 'Pemutar musik bawaan ByteFlow di tab Saving dengan tombol Putar Semua dan Acak',
    caption: 'Pemutar Musik Bawaan di tab Saving',
    aspectClass: 'aspect-[1178/2560]',
    orientation: 'portrait',
  },
];

export const BYTEFLOW_FEATURES: string[] = [
  'Tampilan Liquid Glass dengan animasi halus 90–120Hz.',
  'Support 8 Platform: TikTok, Instagram, X (Twitter), YouTube, Facebook, Pinterest, Reddit, dan Terabox.',
  'Download Kualitas Asli tanpa watermark & tanpa kompresi (YouTube hingga 1080p Full HD).',
  'Support TikTok Live Photo & Slide yang dikenali sebagai Live Photo asli di Galeri (bisa pilih unduh Live Photo, Foto Biasa, atau Video).',
  'Kirim via Share & Auto Deteksi Clipboard — cukup bagikan atau salin link, langsung siap diunduh (bisa banyak link sekaligus).',
  'Galeri Saving Terintegrasi (Foto, Video, Musik, dan Live Photo) dengan penyimpanan otomatis & anti-duplikat.',
  'Ekstrak Audio dari Video langsung jadi file musik.',
  'Pemutar Musik Bawaan dengan mode Putar Semua, Acak, Loop, dan dukungan Dynamic Island.',
  'Kustomisasi Tampilan: Tema Terang, Gelap, & Pitch Black, Wallpaper Chat, Zoom Chat, serta warna bubble kustom & Liquid Glass.',
  'Backup & Restore Lokal untuk pindah HP tanpa kehilangan riwayat dan media.',
  'Kunci Biometrik (sidik jari / kunci layar) & Notifikasi Update Otomatis.',
  'Tanpa iklan di aplikasi.',
];
