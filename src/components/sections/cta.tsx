"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/motion/reveal";
import { SpineMotif } from "@/components/decorative/spine-motif";
import { whatsappHref } from "@/lib/site";

export function Cta() {
  return (
    <section className="relative overflow-hidden bg-sage-600 py-20 md:py-28">
      <motion.div
        className="absolute -left-20 top-0 size-72 rounded-full bg-white/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <SpineMotif className="pointer-events-none absolute -right-4 top-1/2 hidden h-[160%] w-auto -translate-y-1/2 text-white opacity-10 md:block" />

      <div className="container-premium relative text-center">
        <Reveal>
          <p className="mx-auto max-w-2xl text-balance font-heading text-3xl font-medium leading-tight text-white md:text-4xl lg:text-[2.6rem]">
            Sua coluna não precisa esperar mais um dia para ser cuidada.
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-5 max-w-lg text-balance text-sage-50/85">
            Agende sua avaliação e dê o primeiro passo para uma vida com
            menos dor e mais movimento.
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <ButtonLink
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            className="group mt-9 rounded-full bg-white px-8 py-6 text-base text-sage-700 shadow-lg hover:bg-cream"
          >
            Agendar minha avaliação
            <ArrowRight
              className="ml-1 transition-transform group-hover:translate-x-1"
              size={18}
            />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
