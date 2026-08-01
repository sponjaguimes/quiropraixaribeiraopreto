"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, Users2, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { site, whatsappHref } from "@/lib/site";

const credentials = [
  {
    icon: GraduationCap,
    label: "Formação",
    value: "Universidade Anhembi Morumbi — SP",
  },
  {
    icon: Users2,
    label: "Experiência",
    value: "+11.000 atendimentos realizados",
  },
];

export function Professional() {
  return (
    <section id="profissional" className="section-y bg-beige-100/60">
      <div className="container-premium grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24">
        <Reveal className="relative mx-auto w-full max-w-sm">
          <motion.div
            className="absolute -inset-4 -z-10 rounded-[2.5rem] border border-sage-400/30"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sage-100 shadow-[0_30px_70px_-30px_rgba(46,58,42,0.35)]">
            <Image
              src="/images/jessica-ferreguetti-perfil.jpg"
              alt={`${site.professional} — quiropraxista`}
              fill
              sizes="(max-width: 768px) 90vw, 420px"
              className="object-cover"
              priority={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-moss-900/40 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="absolute -bottom-6 left-1/2 flex w-[85%] -translate-x-1/2 items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-xl"
          >
            <Quote className="shrink-0 text-sage-500" size={22} />
            <p className="text-xs italic leading-snug text-warm-600">
              &ldquo;Cuidar da coluna é cuidar da vida, em todas as fases.&rdquo;
            </p>
          </motion.div>
        </Reveal>

        <div className="mt-6 lg:mt-0">
          <SectionHeading
            eyebrow="Conheça a profissional"
            title={site.professional}
            description="Quiropraxista dedicada a unir técnica apurada e cuidado humano em cada atendimento — acreditando que educação em saúde é o caminho para resultados que duram."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {credentials.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3 rounded-2xl border border-warm-200/70 bg-white/70 p-5"
              >
                <item.icon className="mt-0.5 shrink-0 text-sage-600" size={20} strokeWidth={1.7} />
                <div>
                  <p className="text-xs uppercase tracking-wide text-warm-400">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-moss-900">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 max-w-xl text-sm leading-relaxed text-warm-600 md:text-base">
            Através das mãos, o objetivo é ajudar cada paciente a melhorar sua
            qualidade de vida e a saúde da coluna vertebral — com um
            atendimento próximo, atencioso e orientado por resultados reais.
          </p>

          <ButtonLink
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            className="mt-8 rounded-full bg-sage-600 px-7 py-6 text-white hover:bg-sage-700"
          >
            Falar com a Dra. Jessica
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
