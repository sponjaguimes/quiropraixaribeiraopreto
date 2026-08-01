import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { InstagramIcon } from "@/components/decorative/instagram-icon";
import { site, whatsappHref } from "@/lib/site";

const columns = [
  {
    title: "Navegação",
    links: [
      { href: "#sobre", label: "Sobre a clínica" },
      { href: "#tratamentos", label: "Tratamentos" },
      { href: "#como-funciona", label: "Como funciona" },
      { href: "#profissional", label: "Conheça a profissional" },
      { href: "#videos", label: "Vídeos" },
      { href: "#duvidas", label: "Perguntas frequentes" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-moss-900 text-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-sage-600/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-0 size-96 rounded-full bg-gold-500/10 blur-3xl"
      />

      <div className="container-premium relative grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr] md:py-24">
        <div>
          <p className="font-heading text-2xl leading-none">Quiropraxia</p>
          <p className="font-heading text-lg italic leading-none text-sage-300">
            Ribeirão Preto
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/70">
            Cuidado especializado para sua coluna, com técnica, ciência e
            acolhimento. Conduzido pela {site.professional}.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <Link
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex size-10 items-center justify-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:border-sage-400 hover:text-sage-300"
            >
              <InstagramIcon size={18} />
            </Link>
            <Link
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex size-10 items-center justify-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:border-sage-400 hover:text-sage-300"
            >
              <Phone size={17} />
            </Link>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-sage-300">
              {col.title}
            </p>
            <ul className="mt-5 space-y-3">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/70 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-sage-300">
            Contato
          </p>
          <ul className="mt-5 space-y-4 text-sm text-cream/70">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-sage-400" />
              <span>{site.address.full}</span>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-sage-400" />
              <span>{site.phoneDisplay}</span>
            </li>
            <li className="flex gap-3">
              <Clock size={18} className="mt-0.5 shrink-0 text-sage-400" />
              <span>
                {site.hours.map((h) => (
                  <span key={h.day} className="block">
                    {h.day}: {h.time}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-cream/10">
        <div className="container-premium flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/50 md:flex-row">
          <p>
            © {new Date().getFullYear()} Quiropraxia Ribeirão Preto — Todos os
            direitos reservados.
          </p>
          <p>
            Este site tem caráter informativo e não substitui uma avaliação
            profissional presencial.
          </p>
        </div>
      </div>
    </footer>
  );
}
