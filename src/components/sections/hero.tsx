"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Star } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Counter } from "@/components/motion/counter";
import { SpineMotif } from "@/components/decorative/spine-motif";
import { whatsappHref } from "@/lib/site";

const easeOut = [0.16, 1, 0.3, 1] as const;

const headline = [
  "Cuidado especializado",
  "para sua coluna e",
  "qualidade de vida.",
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-moss-900"
    >
      {/* Fundo orgânico animado */}
      <div className="absolute inset-0" aria-hidden>
        <motion.div
          className="absolute -left-32 top-[-10%] size-[34rem] rounded-full bg-sage-600/25 blur-[110px]"
          animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-10%] top-1/3 size-[28rem] rounded-full bg-gold-500/10 blur-[100px]"
          animate={{ y: [0, -25, 0], x: [0, -15, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-15%] left-1/4 size-[30rem] rounded-full bg-moss-600/40 blur-[110px]"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_0%,var(--moss-900)_75%)]" />
        <div className="absolute inset-0 opacity-[0.04] mix-blend-overlay [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>')]" />
      </div>

      <SpineMotif className="pointer-events-none absolute -right-6 top-1/2 hidden h-[130%] w-auto -translate-y-1/2 opacity-[0.14] md:block" />

      <div className="container-premium relative z-10 pt-28 pb-20 md:pt-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-4 py-2 backdrop-blur-sm"
          >
            <span className="flex gap-0.5 text-gold-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            <span className="text-xs font-medium tracking-wide text-cream/80">
              Quiropraxia premium em Ribeirão Preto
            </span>
          </motion.div>

          <h1 className="font-heading text-4xl font-medium leading-[1.08] tracking-tight text-cream sm:text-5xl md:text-6xl lg:text-[4.2rem]">
            {headline.map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: easeOut }}
                >
                  {i === headline.length - 1 ? (
                    <em className="font-normal not-italic text-sage-300">{line}</em>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: easeOut }}
            className="mt-7 max-w-xl text-balance text-base leading-relaxed text-cream/70 md:text-lg"
          >
            Tratamento de dores na coluna, hérnias de disco e tensões que
            limitam sua rotina — com um método que une técnica, ciência e
            acolhimento em cada sessão.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: easeOut }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <ButtonLink
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="group rounded-full bg-sage-500 px-7 py-6 text-base text-moss-900 shadow-lg shadow-sage-900/20 hover:bg-sage-400"
            >
              Agendar minha avaliação
              <ArrowRight
                className="ml-1 transition-transform group-hover:translate-x-1"
                size={18}
              />
            </ButtonLink>
            <ButtonLink
              href="#tratamentos"
              size="lg"
              variant="outline"
              className="rounded-full border-cream/25 bg-transparent px-7 py-6 text-base text-cream hover:bg-cream/10 hover:text-cream"
            >
              Conhecer os tratamentos
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.05 }}
            className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-cream/10 pt-8"
          >
            <div>
              <Counter
                value={11000}
                suffix="+"
                className="font-heading text-3xl text-cream"
              />
              <p className="text-xs uppercase tracking-wide text-cream/50">
                Atendimentos realizados
              </p>
            </div>
            <div>
              <Counter
                value={2600}
                suffix="+"
                className="font-heading text-3xl text-cream"
              />
              <p className="text-xs uppercase tracking-wide text-cream/50">
                Pacientes na comunidade
              </p>
            </div>
            <div>
              <p className="font-heading text-3xl text-cream">Anhembi Morumbi</p>
              <p className="text-xs uppercase tracking-wide text-cream/50">
                Formação da Dra. Jessica Ferreguetti
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-cream/50"
        >
          <span className="text-[10px] uppercase tracking-[0.25em]">Explorar</span>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
