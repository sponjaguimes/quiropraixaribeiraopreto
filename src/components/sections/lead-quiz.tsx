"use client";

import { useState, FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, MessageCircle, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";

const easeOut = [0.16, 1, 0.3, 1] as const;

const painOptions = [
  "Lombar",
  "Cervical / Pescoço",
  "Cabeça / Enxaqueca",
  "Postura geral",
  "Outra dor",
];

const durationOptions = [
  "Menos de 1 mês",
  "1 a 6 meses",
  "6 meses a 1 ano",
  "Mais de 1 ano",
];

const priorOptions = [
  "Sim, já fiz quiropraxia",
  "Sim, outro tipo de tratamento",
  "Não, é a primeira vez",
];

type Answers = {
  painArea: string;
  duration: string;
  priorTreatment: string;
  name: string;
  phone: string;
};

const TOTAL_STEPS = 4;

export function LeadQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({
    painArea: "",
    duration: "",
    priorTreatment: "",
    name: "",
    phone: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">(
    "idle"
  );

  function selectAndAdvance(field: keyof Answers, value: string) {
    setAnswers((prev) => ({ ...prev, [field]: value }));
    setTimeout(() => setStep((s) => s + 1), 250);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!answers.name.trim() || !answers.phone.trim()) return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  const summaryMessage = `Olá! Meu nome é ${answers.name}. Sinto dor na região: ${answers.painArea} (há ${answers.duration}). ${
    answers.priorTreatment ? `Tratamento anterior: ${answers.priorTreatment}.` : ""
  } Gostaria de agendar uma avaliação.`;

  const progress = ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <div className="overflow-hidden rounded-3xl border border-warm-200/70 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      {status !== "done" && (
        <div className="flex items-center gap-3 border-b border-warm-200/70 px-6 py-4">
          {step > 0 && (
            <button
              onClick={() => setStep((s) => s - 1)}
              aria-label="Voltar"
              className="flex size-7 items-center justify-center rounded-full text-warm-500 transition-colors hover:bg-warm-100"
            >
              <ArrowLeft size={15} />
            </button>
          )}
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-warm-100">
            <motion.div
              className="h-full rounded-full bg-sage-500"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: easeOut }}
            />
          </div>
          <span className="text-xs text-warm-400">{step + 1}/{TOTAL_STEPS}</span>
        </div>
      )}

      <div className="p-6">
        <AnimatePresence mode="wait">
          {status === "done" ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: easeOut }}
              className="flex flex-col items-center py-4 text-center"
            >
              <div className="flex size-14 items-center justify-center rounded-full bg-sage-100 text-sage-600">
                <PartyPopper size={26} strokeWidth={1.7} />
              </div>
              <p className="mt-4 font-heading text-lg text-moss-900">
                Recebemos suas informações, {answers.name.split(" ")[0]}!
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-warm-500">
                Nossa equipe vai entrar em contato em breve. Se preferir,
                continue agora mesmo pelo WhatsApp.
              </p>
              <ButtonLink
                href={whatsappHref(summaryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full rounded-full bg-sage-600 py-6 text-white hover:bg-sage-700"
              >
                <MessageCircle size={16} className="mr-1.5" />
                Continuar no WhatsApp
              </ButtonLink>
            </motion.div>
          ) : (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.3, ease: easeOut }}
            >
              {step === 0 && (
                <QuizStep
                  question="Onde você sente mais dor hoje?"
                  options={painOptions}
                  selected={answers.painArea}
                  onSelect={(v) => selectAndAdvance("painArea", v)}
                />
              )}
              {step === 1 && (
                <QuizStep
                  question="Há quanto tempo sente essa dor?"
                  options={durationOptions}
                  selected={answers.duration}
                  onSelect={(v) => selectAndAdvance("duration", v)}
                />
              )}
              {step === 2 && (
                <QuizStep
                  question="Já fez algum tratamento para isso?"
                  options={priorOptions}
                  selected={answers.priorTreatment}
                  onSelect={(v) => selectAndAdvance("priorTreatment", v)}
                />
              )}
              {step === 3 && (
                <form onSubmit={handleSubmit}>
                  <p className="font-heading text-lg text-moss-900">
                    Perfeito. Como podemos te chamar?
                  </p>
                  <p className="mt-1 text-sm text-warm-500">
                    Últimos dados para sua avaliação gratuita.
                  </p>
                  <div className="mt-4 grid gap-3">
                    <input
                      required
                      value={answers.name}
                      onChange={(e) =>
                        setAnswers((p) => ({ ...p, name: e.target.value }))
                      }
                      placeholder="Seu nome"
                      className="rounded-xl border border-warm-200 bg-cream/50 px-4 py-3 text-sm outline-none transition-colors focus:border-sage-400"
                    />
                    <input
                      required
                      type="tel"
                      value={answers.phone}
                      onChange={(e) =>
                        setAnswers((p) => ({ ...p, phone: e.target.value }))
                      }
                      placeholder="Seu WhatsApp com DDD"
                      className="rounded-xl border border-warm-200 bg-cream/50 px-4 py-3 text-sm outline-none transition-colors focus:border-sage-400"
                    />
                  </div>
                  {status === "error" && (
                    <p className="mt-2 text-xs text-destructive">
                      Algo deu errado. Tente novamente.
                    </p>
                  )}
                  <Button
                    type="submit"
                    disabled={status === "submitting"}
                    className="mt-4 w-full rounded-full bg-sage-600 py-6 text-white hover:bg-sage-700 disabled:opacity-60"
                  >
                    {status === "submitting" ? "Enviando..." : "Quero minha avaliação"}
                  </Button>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function QuizStep({
  question,
  options,
  selected,
  onSelect,
}: {
  question: string;
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
}) {
  return (
    <div>
      <p className="font-heading text-lg text-moss-900">{question}</p>
      <div className="mt-4 grid gap-2.5">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onSelect(option)}
            className={cn(
              "flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-colors",
              selected === option
                ? "border-sage-500 bg-sage-50 text-sage-700"
                : "border-warm-200 text-moss-800 hover:border-sage-300 hover:bg-sage-50/50"
            )}
          >
            {option}
            {selected === option && <Check size={16} className="text-sage-600" />}
          </button>
        ))}
      </div>
    </div>
  );
}
