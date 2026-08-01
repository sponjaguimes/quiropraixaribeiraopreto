"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { cn } from "@/lib/utils";
import { site, whatsappHref } from "@/lib/site";

const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#tratamentos", label: "Tratamentos" },
  { href: "#como-funciona", label: "Como Funciona" },
  { href: "#profissional", label: "Profissional" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open
          ? "bg-cream/90 backdrop-blur-md shadow-[0_1px_0_0_var(--border)]"
          : "bg-transparent"
      )}
    >
      <div className="container-premium flex h-20 items-center justify-between md:h-24">
        <Link
          href="#hero"
          className={cn(
            "font-heading text-lg tracking-tight transition-colors md:text-xl",
            scrolled || open ? "text-moss-900" : "text-white"
          )}
        >
          <span className="block leading-none">Quiropraxia</span>
          <span className="block text-sm font-light italic leading-none opacity-80 md:text-base">
            Ribeirão Preto
          </span>
        </Link>

        <nav className="hidden items-center gap-6 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-[13px] font-medium uppercase tracking-[0.06em] whitespace-nowrap transition-colors",
                scrolled
                  ? "text-moss-800/80 hover:text-sage-600"
                  : "text-white/85 hover:text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden xl:block">
          <ButtonLink
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-sage-600 px-5 py-2.5 text-white shadow-sm hover:bg-sage-700"
            size="lg"
          >
            Agendar Consulta
          </ButtonLink>
        </div>

        <button
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "flex size-10 items-center justify-center rounded-full transition-colors xl:hidden",
            scrolled || open ? "text-moss-900" : "text-white"
          )}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden bg-cream lg:hidden"
          >
            <nav className="container-premium flex flex-col gap-1 pb-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-warm-200/70 py-4 text-base font-medium text-moss-900"
                >
                  {link.label}
                </Link>
              ))}
              <ButtonLink
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full rounded-full bg-sage-600 py-6 text-white hover:bg-sage-700"
              >
                Agendar Consulta — {site.phoneDisplay}
              </ButtonLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
