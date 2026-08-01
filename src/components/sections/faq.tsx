"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { faqs } from "@/lib/data";

export function Faq() {
  return (
    <section id="duvidas" className="section-y bg-cream">
      <div className="container-premium grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading
          eyebrow="Perguntas frequentes"
          title="Tire suas dúvidas sobre quiropraxia"
          description="Reunimos as perguntas mais comuns de quem está conhecendo o tratamento agora."
        />

        <Reveal delay={0.1}>
          <Accordion className="divide-y divide-warm-200/70">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.question}
                value={`item-${i}`}
                className="border-0 py-2"
              >
                <AccordionTrigger className="py-5 font-heading text-base font-normal text-moss-900 no-underline hover:no-underline md:text-lg [&_svg]:text-sage-500">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-sm leading-relaxed text-warm-600 md:text-[15px]">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
