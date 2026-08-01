"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { site, whatsappHref } from "@/lib/site";

const easeOut = [0.16, 1, 0.3, 1] as const;

export function WhatsappFloat() {
  const [showCard, setShowCard] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // No mobile a tela é pequena demais para o card abrir sozinho sem
    // tampar o conteúdo — lá, só abre quando o usuário toca no botão.
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (!isDesktop) return;

    const timer = setTimeout(() => {
      if (!dismissed) setShowCard(true);
    }, 2200);
    return () => clearTimeout(timer);
  }, [dismissed]);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 md:bottom-8 md:right-8">
      <AnimatePresence>
        {showCard && !dismissed && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.4, ease: easeOut }}
            className="relative w-[min(18rem,calc(100vw-3rem))] overflow-hidden rounded-2xl bg-white shadow-2xl shadow-moss-900/20 ring-1 ring-black/5"
          >
            <button
              onClick={() => {
                setDismissed(true);
                setShowCard(false);
              }}
              aria-label="Fechar"
              className="absolute right-2 top-2 z-10 flex size-7 items-center justify-center rounded-full bg-black/5 text-moss-700 transition-colors hover:bg-black/10"
            >
              <X size={14} />
            </button>

            <div className="flex items-center gap-3 bg-sage-600 px-4 py-3.5">
              <div className="relative size-11 shrink-0 overflow-hidden rounded-full ring-2 ring-white/80">
                <Image
                  src="/images/jessica-ferreguetti.jpg"
                  alt={site.professional}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  {site.professional}
                </p>
                <p className="flex items-center gap-1.5 text-[11px] text-sage-50/85">
                  <span className="size-1.5 rounded-full bg-lime-300" />
                  Online agora
                </p>
              </div>
            </div>

            <div className="p-4">
              <div className="rounded-2xl rounded-tl-sm bg-warm-100 px-3.5 py-2.5 text-sm leading-relaxed text-moss-800">
                Olá! 👋 Entre em contato com a Dra. Jessica e tire suas
                dúvidas sobre sua coluna.
              </div>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-sage-600 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sage-700"
              >
                <MessageCircle size={16} />
                Iniciar conversa
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setShowCard((v) => !v)}
        initial={{ opacity: 0, scale: 0.6, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6, ease: easeOut }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        aria-label="Conversar no WhatsApp"
        className="relative flex size-14 items-center justify-center rounded-full bg-sage-600 text-white shadow-lg shadow-moss-900/20 ring-4 ring-white/40"
      >
        <MessageCircle size={26} strokeWidth={1.8} />
        {!showCard && (
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-sage-500/40 [animation-duration:2.5s]" />
        )}
      </motion.button>
    </div>
  );
}
