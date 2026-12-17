import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Link2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BYTEFLOW_CONFIG, SUPPORTED_PLATFORMS } from '../config';

export const PhonePreview: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);

  const fallbackDemo = SUPPORTED_PLATFORMS[0];

  const togglePlayPause = () => {
    if (!videoFailed && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    if (!videoFailed && videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-[310px] sm:max-w-[330px]">
      {/* 9:16 Liquid Glass Phone Frame */}
      <div className="liquid-glass relative aspect-[9/16] w-full rounded-[2.5rem] border border-slate-200/90 p-3">
        {/* Inner Phone Screen (r_inner = r_outer - padding) */}
        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[1.85rem] border border-slate-200/80 bg-black text-white">
          {!videoFailed ? (
            <video
              ref={videoRef}
              src={BYTEFLOW_CONFIG.previewVideoUrl}
              autoPlay
              muted={isMuted}
              loop
              playsInline
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={() => setVideoFailed(true)}
              className="h-full w-full object-contain bg-black"
            />
          ) : (
            /* Fallback UI if video cannot load */
            <div className="flex h-full w-full flex-col justify-between bg-gradient-to-b from-slate-900 via-[#0E1525] to-[#0A0F1A] px-4 pt-8 pb-16">
              <div>
                <p className="font-display text-base font-bold tracking-tight text-white">
                  ByteFlow
                </p>
                <p className="font-mono text-[11px] tabular-nums text-slate-400">
                  {BYTEFLOW_CONFIG.version} · Native Engine
                </p>
                <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.06] p-3">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Link2 className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                    <span className="truncate font-mono text-[11px] text-slate-200">
                      {fallbackDemo.sampleUrl}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-white">
                      {fallbackDemo.mediaTitle}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] tabular-nums text-slate-400">
                      {fallbackDemo.format} · {fallbackDemo.fileSize}
                    </p>
                  </div>
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                </div>
                <div className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-slate-300">
                  <Download className="h-3.5 w-3.5 text-sky-400" />
                  <span>Tersimpan ke Galeri</span>
                </div>
              </div>
            </div>
          )}

          {/* Liquid Glass Video Controls */}
          {!videoFailed && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-3 pt-8 pb-3">
              <div className="pointer-events-auto flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={togglePlayPause}
                  aria-label={isPlaying ? 'Jeda video preview' : 'Putar video preview'}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-black/75 whitespace-nowrap shrink-0"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Jeda</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Putar</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Aktifkan suara video' : 'Bisukan suara video'}
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-black/75 whitespace-nowrap shrink-0"
                >
                  {isMuted ? (
                    <VolumeX className="h-3.5 w-3.5" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
