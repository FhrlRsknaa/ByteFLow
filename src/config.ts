export interface PlatformDemoItem {
  id: string;
  name: string;
  sampleUrl: string;
  mediaTitle: string;
  format: string;
  fileSize: string;
  duration: string;
}

export const BYTEFLOW_CONFIG = {
  appName: 'ByteFlow',
  version: 'v1.3.2',
  minAndroid: 'Android 6.0+',
  apkFileName: 'ByteFlow.v1.3.2.apk',
  // Link direct download APK resmi dari GitHub Releases
  apkUrl:
    'https://github.com/FhrlRsknaa/ByteFLow/releases/download/v1.3.2/ByteFlow.v1.3.2.apk',
  // Video preview resmi aplikasi ByteFlow
  previewVideoUrl: '/assets/aistudio/byteflow_fb02ca02.mp4',
  subtitle:
    'Download Video Dari Tiktok, Instagram dll Tanpa Watermark',
  pricingNote: 'Langganan Rp7.000/minggu via QRIS',
  developerCredit: 'Developer By Fahrul',
} as const;

export const SUPPORTED_PLATFORMS: PlatformDemoItem[] = [
  {
    id: 'tiktok',
    name: 'TikTok',
    sampleUrl: 'https://vt.tiktok.com/ZS2x9KmPq/',
    mediaTitle: 'Cinematic Street Night Lapse (No Watermark)',
    format: 'MP4 · 1080p 60fps',
    fileSize: '18.4 MB',
    duration: '00:28',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    sampleUrl: 'https://www.instagram.com/reel/C8xK2pL/',
    mediaTitle: 'Minimalist Workspace Reel',
    format: 'MP4 · 1080p HD',
    fileSize: '14.2 MB',
    duration: '00:21',
  },
  {
    id: 'x',
    name: 'X',
    sampleUrl: 'https://x.com/design/status/182940129',
    mediaTitle: 'Motion Craft Showcase Clip',
    format: 'MP4 · 1080p',
    fileSize: '9.8 MB',
    duration: '00:15',
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    sampleUrl: 'https://pin.it/4mK9xLp2Q',
    mediaTitle: 'Architecture Concrete Study Video',
    format: 'MP4 · Original',
    fileSize: '7.6 MB',
    duration: '00:12',
  },
  {
    id: 'reddit',
    name: 'Reddit',
    sampleUrl: 'https://www.reddit.com/r/Android/comments/1e9x/',
    mediaTitle: 'Material You Transition Demo',
    format: 'MP4 · 1080p + Audio',
    fileSize: '11.5 MB',
    duration: '00:19',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    sampleUrl: 'https://fb.watch/t8Kp9Lq2xM/',
    mediaTitle: 'Travel Documentary Highlights',
    format: 'MP4 · 1080p HD',
    fileSize: '24.1 MB',
    duration: '00:42',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    sampleUrl: 'https://youtu.be/dQw4w9WgXcQ',
    mediaTitle: 'Studio Sound Design Breakdown',
    format: 'MP4 · 1080p / MP3',
    fileSize: '36.8 MB',
    duration: '02:14',
  },
  {
    id: 'terabox',
    name: 'Terabox',
    sampleUrl: 'https://terabox.com/s/1xKp9LmQ2zR',
    mediaTitle: 'Design_Assets_Pack_2026.zip',
    format: 'Direct File Transfer',
    fileSize: '42.0 MB',
    duration: 'Direct',
  },
];
