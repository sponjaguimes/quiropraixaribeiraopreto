"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { steps } from "@/lib/data";

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.4"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="como-funciona" className="section-y bg-moss-900 text-cream">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Como funciona"
          title="Uma jornada de cuidado, do primeiro contato à sua recuperação"
          description="Um processo claro, para que você entenda cada etapa do seu tratamento."
          light
        />

        <div ref={ref} className="relative mt-16 grid gap-10 lg:grid-cols-[auto_1fr]">
          <div className="relative hidden w-px self-stretch bg-cream/10 lg:block">
            <motion.div
              style={{ scaleY }}
              className="absolute inset-x-0 top-0 h-full w-px origin-top bg-sage-400"
            />
          </div>

          <div className="flex flex-col gap-10 lg:gap-14">
            {steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.05}>
                <div className="grid gap-4 lg:grid-cols-[3rem_1fr] lg:items-start lg:gap-8">
                  <span className="font-heading text-2xl text-sage-400/80">
                    {step.number}
                  </span>
                  <div className="border-b border-cream/10 pb-10 last:border-0 lg:pb-0">
                    <p className="font-heading text-xl text-cream md:text-2xl">
                      {step.title}
                    </p>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-cream/65 md:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
