"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { benefits } from "@/lib/data";

export function Benefits() {
  return (
    <section className="section-y bg-sage-50/60">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Benefícios"
          title="O que muda no seu corpo com um cuidado contínuo"
          description="Mais do que aliviar uma dor pontual, a quiropraxia trabalha para que seu corpo funcione melhor — em movimento, no descanso e na rotina. Role para ver cada benefício."
          align="center"
          className="mx-auto"
        />

        <div className="relative mt-16">
          {benefits.map((benefit, i) => (
            <div
              key={benefit.title}
              className="sticky"
              style={{ top: `${104 + i * 14}px`, zIndex: i + 1 }}
            >
              <Reveal once amount={0.4} className="mx-auto mb-7 w-full max-w-3xl">
                <div className="flex items-start gap-6 rounded-[2rem] border border-warm-200/60 bg-white p-8 shadow-[0_30px_60px_-24px_rgba(46,58,42,0.3)] md:items-center md:p-10">
                  <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-sage-100 text-sage-700">
                    <benefit.icon size={28} strokeWidth={1.6} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-heading text-xl text-moss-900 md:text-2xl">
                        {benefit.title}
                      </p>
                      <span className="font-heading text-sm text-sage-400">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-warm-600 md:text-base">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
