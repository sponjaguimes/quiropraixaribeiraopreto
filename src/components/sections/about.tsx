"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpenText, HandHeart, Microscope } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { site } from "@/lib/site";

const pillars = [
  {
    icon: Microscope,
    title: "Ciência",
    description:
      "Avaliação criteriosa e técnicas baseadas em evidência para cada ajuste.",
  },
  {
    icon: HandHeart,
    title: "Acolhimento",
    description:
      "Escuta atenta e atendimento humano, do primeiro contato ao acompanhamento.",
  },
  {
    icon: BookOpenText,
    title: "Educação",
    description:
      "Você aprende sobre o seu corpo — não apenas recebe um procedimento.",
  },
];

export function About() {
  return (
    <section id="sobre" className="section-y relative overflow-hidden bg-cream">
      <div className="container-premium grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative mx-auto aspect-[4/5] max-w-md rounded-[2.5rem] bg-gradient-to-br from-sage-100 via-beige-100 to-sage-50">
            <motion.div
              className="absolute -left-6 -top-6 size-28 rounded-full bg-sage-500/15 blur-2xl"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute inset-6 rounded-[2rem] border border-sage-600/10" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute left-1/2 top-1/2 flex w-[78%] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4 rounded-3xl bg-white/70 p-8 text-center shadow-[0_20px_60px_-20px_rgba(46,58,42,0.25)] backdrop-blur-sm"
            >
              <div className="relative size-24 overflow-hidden rounded-full ring-4 ring-white">
                <Image
                  src="/images/jessica-ferreguetti.jpg"
                  alt={site.professional}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-heading text-lg text-moss-900">
                  {site.professional}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wide text-sage-600">
                  Quiropraxista responsável
                </p>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-6 right-2 rounded-2xl bg-moss-900 px-5 py-4 text-cream shadow-xl md:right-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p className="font-heading text-2xl">{site.stats.atendimentos}</p>
              <p className="text-[11px] uppercase tracking-wide text-cream/60">
                atendimentos realizados
              </p>
            </motion.div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Sobre a clínica"
            title="Uma clínica pensada para quem busca mais do que alívio momentâneo."
            description="A Quiropraxia Ribeirão Preto nasceu para oferecer um cuidado completo com a coluna: técnica apurada, escuta genuína e um compromisso real com a educação em saúde. Aqui, cada sessão é também um momento de entendimento sobre o seu próprio corpo."
          />

          <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-3">
            {pillars.map((pillar) => (
              <StaggerItem
                key={pillar.title}
                className="rounded-2xl border border-warm-200/70 bg-white/60 p-5 transition-colors hover:border-sage-300"
              >
                <pillar.icon className="text-sage-600" size={22} strokeWidth={1.6} />
                <p className="mt-4 font-heading text-base text-moss-900">
                  {pillar.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-warm-600">
                  {pillar.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
