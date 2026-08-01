"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { treatments } from "@/lib/data";
import { whatsappHref } from "@/lib/site";

export function Treatments() {
  return (
    <section id="tratamentos" className="section-y bg-cream">
      <div className="container-premium">
        <div className="flex flex-col items-end justify-between gap-8 lg:flex-row">
          <SectionHeading
            eyebrow="Principais tratamentos"
            title="Cuidado especializado para cada tipo de dor"
            description="Cada queixa recebe uma avaliação própria. Conheça as principais condições acompanhadas na clínica."
          />
        </div>

        <StaggerGroup className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-warm-200/70 bg-warm-200/70 md:grid-cols-2">
          {treatments.map((treatment, i) => (
            <StaggerItem key={treatment.title}>
              <motion.a
                href={whatsappHref(
                  `Olá! Gostaria de saber mais sobre o tratamento de ${treatment.title.toLowerCase()}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ backgroundColor: "var(--sage-50)" }}
                className="group flex h-full items-start gap-5 bg-white p-8 transition-colors"
              >
                <span className="font-heading text-sm text-sage-500/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-sage-700">
                  <treatment.icon size={20} strokeWidth={1.7} />
                </div>
                <div className="flex-1">
                  <p className="font-heading text-lg text-moss-900">
                    {treatment.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-warm-600">
                    {treatment.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-sage-600 opacity-0 transition-opacity group-hover:opacity-100">
                    Saiba mais
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </motion.a>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
