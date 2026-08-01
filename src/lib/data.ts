import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Brain,
  HeartPulse,
  Sparkles,
  Baby,
  PersonStanding,
  Stethoscope,
  ClipboardList,
  Target,
  CalendarCheck,
  ShieldCheck,
  Users,
  Award,
  Quote,
} from "lucide-react";

export type Benefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const benefits: Benefit[] = [
  {
    icon: Activity,
    title: "Alívio de dores recorrentes",
    description:
      "Atuação direta na origem das dores lombares, cervicais e nas costas — não apenas no sintoma do momento.",
  },
  {
    icon: PersonStanding,
    title: "Melhora da postura",
    description:
      "Reeducação postural que reduz sobrecargas no dia a dia, no trabalho e nos estudos.",
  },
  {
    icon: Brain,
    title: "Redução de enxaquecas",
    description:
      "Tratamento de tensões cervicais que costumam estar na raiz de dores de cabeça frequentes.",
  },
  {
    icon: HeartPulse,
    title: "Mais qualidade de vida",
    description:
      "Corpo mais livre para se movimentar, dormir melhor e realizar atividades sem limitações.",
  },
  {
    icon: ShieldCheck,
    title: "Prevenção de lesões",
    description:
      "Acompanhamento contínuo que identifica desequilíbrios antes que se tornem um problema maior.",
  },
  {
    icon: Sparkles,
    title: "Bem-estar duradouro",
    description:
      "Um cuidado que vai além do consultório: educação em saúde para manter os resultados.",
  },
];

export type Treatment = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const treatments: Treatment[] = [
  {
    icon: Target,
    title: "Dor lombar e ciática",
    description:
      "Avaliação da coluna lombar e do nervo ciático para aliviar dores que limitam sua rotina.",
  },
  {
    icon: Activity,
    title: "Hérnia de disco",
    description:
      "Abordagem conservadora e acompanhamento contínuo para reduzir sintomas e melhorar a função.",
  },
  {
    icon: Stethoscope,
    title: "Dores cervicais",
    description:
      "Tratamento de tensões no pescoço, muitas vezes ligadas a rotina de telas e má postura.",
  },
  {
    icon: Brain,
    title: "Enxaqueca e cefaleia tensional",
    description:
      "Investigação da relação entre coluna cervical e dores de cabeça recorrentes.",
  },
  {
    icon: PersonStanding,
    title: "Correção postural",
    description:
      "Reeducação para escoliose leve, hipercifose e desvios posturais do dia a dia.",
  },
  {
    icon: Baby,
    title: "Quiropraxia gestante e família",
    description:
      "Cuidado adaptado para gestantes, crianças e idosos, respeitando cada fase da vida.",
  },
];

export type Step = {
  number: string;
  title: string;
  description: string;
};

export const steps: Step[] = [
  {
    number: "01",
    title: "Anamnese e escuta ativa",
    description:
      "Entendemos sua história, rotina e queixas com calma — cada corpo tem um contexto único.",
  },
  {
    number: "02",
    title: "Avaliação postural e funcional",
    description:
      "Análise detalhada da coluna, mobilidade e pontos de tensão para mapear a origem da dor.",
  },
  {
    number: "03",
    title: "Plano de cuidado individual",
    description:
      "Definição de objetivos claros e de um plano de sessões alinhado ao seu caso.",
  },
  {
    number: "04",
    title: "Ajustes e acompanhamento",
    description:
      "Sessões de ajuste quiroprático com reavaliação constante da sua evolução.",
  },
  {
    number: "05",
    title: "Educação em saúde",
    description:
      "Orientações práticas para manter os resultados e prevenir novas dores no dia a dia.",
  },
];

export type Testimonial = {
  name: string;
  detail: string;
  quote: string;
  avatar?: string;
  pending?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    name: "Natanael Santana de Oliveira",
    detail: "Avaliação no Google · há 2 meses",
    quote:
      "A Jéssica é uma profissional de altíssima qualidade, de um conhecimento profundo, muito simpática, bastante didática, explicando tudo na avaliação e antes de realizar os ajustes, deixando o paciente bastante seguro durante os atendimentos. Recomendo demais!!!",
    avatar: "/images/testimonials/natanael.png",
  },
  {
    name: "Bruno Perrella",
    detail: "Avaliação no Google · há 1 ano",
    quote:
      "Conheci o trabalho da Jéssica por rede social e resolvi marcar uma avaliação. Já se foram 3 sessões e uma melhora muito grande nas dores que vinha apresentando na coluna e pescoço. Estou bastante satisfeito com o trabalho dela, o cuidado e a simpatia. Super recomendo!",
    avatar: "/images/testimonials/bruno-perrella.png",
  },
  {
    name: "Bruno Luiz Borges Pinheiro",
    detail: "Avaliação no Google · há 3 meses",
    quote: "Excelente profissional, competente, receptiva e demonstra entender do assunto!",
    avatar: "/images/testimonials/bruno-luiz.png",
  },
  {
    name: "Henrique Oliveira",
    detail: "Avaliação no Google · há 1 ano",
    quote:
      "Atendimento e local excelentes, Jéssica muito atenciosa e sempre tirando as dúvidas e fazendo os melhores ajustes, super recomendo, ótima profissional...",
  },
  {
    name: "Ronaldo Accoroni",
    detail: "Avaliação no Google · há 1 ano",
    quote: "Parabéns pelo trabalho, ótimo 👏 recomendo a todos 😊",
    avatar: "/images/testimonials/ronaldo.png",
  },
  {
    name: "Thais Maria",
    detail: "Local Guide · Avaliação no Google · há 1 ano",
    quote:
      "A Jessica é uma ótima profissional. Desde a primeira consulta já fiquei sem dores. Super indico!",
    avatar: "/images/testimonials/thais-maria.png",
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "O que é quiropraxia e como ela funciona?",
    answer:
      "A quiropraxia é uma área da saúde focada no diagnóstico e tratamento de disfunções do sistema neuromusculoesquelético, com ênfase na coluna vertebral. Por meio de ajustes manuais específicos, busca restaurar o movimento correto das articulações, aliviar dores e melhorar a função do corpo como um todo.",
  },
  {
    question: "O tratamento dói?",
    answer:
      "Os ajustes quiropráticos são realizados com técnica e controle, respeitando o limite de cada paciente. É comum sentir alívio já nas primeiras sessões — o processo é conduzido com cuidado e comunicação constante durante todo o atendimento.",
  },
  {
    question: "Quantas sessões são necessárias?",
    answer:
      "Cada caso é único. Após a avaliação inicial, é montado um plano de cuidado individual com uma estimativa de sessões baseada no seu histórico, na intensidade dos sintomas e nos seus objetivos.",
  },
  {
    question: "Quiropraxia trata hérnia de disco?",
    answer:
      "A quiropraxia atua de forma conservadora, ajudando a reduzir a pressão sobre as estruturas afetadas, aliviar dores e melhorar a mobilidade. Cada caso de hérnia de disco é avaliado individualmente para definir a conduta mais segura e adequada.",
  },
  {
    question: "Crianças e gestantes podem fazer quiropraxia?",
    answer:
      "Sim. Existem técnicas específicas e adaptadas para cada fase da vida, sempre com avaliação prévia cuidadosa para garantir segurança e conforto no atendimento.",
  },
  {
    question: "Preciso levar exames para a primeira consulta?",
    answer:
      "Se você já possui exames de imagem (raio-x, ressonância, tomografia), é recomendado trazê-los. Caso não tenha, a avaliação inicial já ajuda a direcionar os próximos passos do seu cuidado.",
  },
];

export const trustBadges = [
  { icon: Users, label: "+11.000 atendimentos" },
  { icon: Award, label: "Formação Anhembi Morumbi — SP" },
  { icon: CalendarCheck, label: "Agenda flexível" },
  { icon: ClipboardList, label: "Plano de cuidado individual" },
];

export { Quote };
