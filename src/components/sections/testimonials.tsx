"use client";

import Image from "next/image";
import { Star, ImageOff, User } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials, Quote } from "@/lib/data";

const track = [...testimonials, ...testimonials];

export function Testimonials() {
  return (
    <section id="depoimentos" className="section-y relative overflow-hidden bg-sage-50/60">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Depoimentos"
          title="Histórias de quem recuperou o movimento"
          description="Avaliações reais de pacientes, direto do Google."
          align="center"
          className="mx-auto"
        />
      </div>

      <div className="relative mt-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-sage-50 to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-sage-50 to-transparent md:w-32" />

        <div className="group overflow-hidden">
          <div className="flex w-max gap-6 animate-marquee group-hover:[animation-play-state:paused]">
            {track.map((testimonial, i) => (
              <div
                key={i}
                className="flex h-full w-[320px] shrink-0 flex-col rounded-3xl border border-warm-200/60 bg-white p-8 shadow-[0_1px_2px_rgba(0,0,0,0.03)] md:w-[380px]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-sage-100 text-sage-600">
                      {testimonial.avatar ? (
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      ) : (
                        <User size={18} strokeWidth={1.7} />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium leading-tight text-moss-900">
                        {testimonial.name}
                      </p>
                      <p className="text-[11px] text-warm-400">{testimonial.detail}</p>
                    </div>
                  </div>
                  <Quote className="shrink-0 text-sage-300" size={22} strokeWidth={1.5} />
                </div>

                <div className="mt-3 flex gap-0.5 text-gold-500">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      size={14}
                      fill="currentColor"
                      strokeWidth={0}
                      className={testimonial.pending ? "opacity-25" : ""}
                    />
                  ))}
                </div>

                {testimonial.pending ? (
                  <div className="mt-4 flex flex-1 flex-col items-start gap-2 rounded-2xl border border-dashed border-warm-200 bg-warm-100/50 p-4">
                    <ImageOff className="text-warm-400" size={18} strokeWidth={1.6} />
                    <p className="text-sm italic leading-relaxed text-warm-400">
                      Relato em breve — em atualização com depoimentos reais
                      de pacientes.
                    </p>
                  </div>
                ) : (
                  <p className="mt-4 flex-1 text-balance text-[15px] leading-relaxed text-moss-900 md:text-base">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
