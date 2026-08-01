"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

const PREVIEW_LIMIT_SECONDS = 6;

const videoItems = [
  {
    src: "/videos/video-03.mp4",
    title: "Conheça a Dra. Jessica",
    description: "A quiropraxista se apresenta e explica sua missão com a coluna dos pacientes.",
  },
  {
    src: "/videos/video-02.mp4",
    title: "Entenda a dor na coluna",
    description: "Explicação da Dra. Jessica sobre causas da dor e como o ajuste quiroprático atua.",
  },
  {
    src: "/videos/video-01.mp4",
    title: "O depoimento mais emocionante da clínica",
    description: "Paciente relata como recuperou a mobilidade após o tratamento.",
  },
];

export function Videos() {
  const [active, setActive] = useState<number | null>(null);
  const previewRefs = useRef<(HTMLVideoElement | null)[]>([]);

  function handleEnter(i: number) {
    const video = previewRefs.current[i];
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  }

  function handleLeave(i: number) {
    const video = previewRefs.current[i];
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  }

  function handleTimeUpdate(i: number) {
    const video = previewRefs.current[i];
    if (!video) return;
    if (video.currentTime >= PREVIEW_LIMIT_SECONDS) {
      video.currentTime = 0;
    }
  }

  return (
    <section id="videos" className="section-y bg-cream">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Vídeos"
          title="Explicações e depoimentos direto da clínica"
          description="No computador, passe o mouse para uma prévia. Toque para assistir com áudio."
        />

        <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {videoItems.map((video, i) => (
            <StaggerItem key={video.src}>
              <motion.button
                onClick={() => setActive(i)}
                onMouseEnter={() => handleEnter(i)}
                onMouseLeave={() => handleLeave(i)}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="group relative block aspect-[9/16] w-full overflow-hidden rounded-3xl bg-moss-900 text-left shadow-[0_20px_50px_-24px_rgba(46,58,42,0.4)]"
              >
                <video
                  ref={(el) => {
                    previewRefs.current[i] = el;
                  }}
                  src={video.src}
                  preload="metadata"
                  muted
                  loop
                  playsInline
                  onTimeUpdate={() => handleTimeUpdate(i)}
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition-opacity duration-500 group-hover:opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-moss-900/90 via-moss-900/10 to-moss-900/30" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex size-16 items-center justify-center rounded-full bg-cream/90 text-moss-900 shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Play size={24} fill="currentColor" className="ml-1" />
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-heading text-lg text-cream">{video.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-cream/70">
                    {video.description}
                  </p>
                </div>
              </motion.button>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent showCloseButton={false} className="max-w-md border-0 bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">
            {active !== null ? videoItems[active].title : "Vídeo"}
          </DialogTitle>
          {active !== null && (
            <div className="relative overflow-hidden rounded-3xl bg-black">
              <button
                onClick={() => setActive(null)}
                aria-label="Fechar vídeo"
                className="absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm"
              >
                <X size={18} />
              </button>
              <video
                src={videoItems[active].src}
                controls
                autoPlay
                playsInline
                className="aspect-[9/16] w-full bg-black"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
