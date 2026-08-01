"use client";

import { MapPin, Phone, Clock } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { LeadQuiz } from "@/components/sections/lead-quiz";
import { site } from "@/lib/site";

const infoCards = [
  {
    icon: MapPin,
    title: "Endereço",
    value: site.address.full,
    href: site.address.mapsHref,
  },
  {
    icon: Phone,
    title: "WhatsApp",
    value: site.phoneDisplay,
    href: site.whatsappHref,
  },
];

export function Contact() {
  return (
    <section id="contato" className="section-y bg-beige-100/50">
      <div className="container-premium grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Contato"
            title="Vamos cuidar da sua saúde juntos"
            description="Responda 3 perguntas rápidas e receba uma avaliação personalizada, ou venha nos visitar na clínica em Ribeirão Preto."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {infoCards.map((card) => (
              <a
                key={card.title}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 rounded-2xl border border-warm-200/70 bg-white p-5 transition-colors hover:border-sage-400"
              >
                <card.icon className="mt-0.5 shrink-0 text-sage-600" size={19} strokeWidth={1.7} />
                <div>
                  <p className="text-xs uppercase tracking-wide text-warm-400">
                    {card.title}
                  </p>
                  <p className="mt-0.5 text-sm font-medium leading-snug text-moss-900">
                    {card.value}
                  </p>
                </div>
              </a>
            ))}
            <div className="flex items-start gap-3 rounded-2xl border border-warm-200/70 bg-white p-5 sm:col-span-2">
              <Clock className="mt-0.5 shrink-0 text-sage-600" size={19} strokeWidth={1.7} />
              <div className="flex flex-wrap gap-x-8 gap-y-1">
                {site.hours.map((h) => (
                  <div key={h.day}>
                    <p className="text-xs uppercase tracking-wide text-warm-400">
                      {h.day}
                    </p>
                    <p className="text-sm font-medium text-moss-900">{h.time}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Reveal delay={0.1} className="mt-8">
            <LeadQuiz />
          </Reveal>
        </div>

        <Reveal delay={0.15} className="min-h-[420px]">
          <div className="relative h-full min-h-[420px] overflow-hidden rounded-[2rem] border border-warm-200/70 shadow-[0_20px_60px_-30px_rgba(46,58,42,0.3)]">
            <iframe
              title="Localização da clínica no mapa"
              src={site.address.mapsEmbed}
              className="absolute inset-0 h-full w-full grayscale-[15%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
