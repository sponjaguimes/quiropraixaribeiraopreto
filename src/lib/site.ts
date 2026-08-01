export const site = {
  name: "Quiropraxia Ribeirão Preto",
  professional: "Dra. Jessica Ferreguetti",
  credential: "Quiropraxista formada pela Universidade Anhembi Morumbi — SP",
  phone: "5511997200922",
  phoneDisplay: "(11) 99720-0922",
  whatsappHref: "https://wa.me/5511997200922",
  whatsappMessage:
    "Olá! Gostaria de agendar uma avaliação na Quiropraxia Ribeirão Preto.",
  instagram: "https://instagram.com/quiropraxia_ribeiraopreto",
  instagramHandle: "@quiropraxia_ribeiraopreto",
  address: {
    street: "Rua José Borges da Costa, 823",
    neighborhood: "Alto da Boa Vista",
    city: "Ribeirão Preto — SP",
    zip: "14025-660",
    full: "Rua José Borges da Costa, 823 - Alto da Boa Vista, Ribeirão Preto - SP, 14025-660",
    mapsEmbed:
      "https://www.google.com/maps?q=Rua+Jos%C3%A9+Borges+da+Costa,+823,+Alto+da+Boa+Vista,+Ribeir%C3%A3o+Preto+-+SP,+14025-660&output=embed",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Rua+Jos%C3%A9+Borges+da+Costa,+823,+Alto+da+Boa+Vista,+Ribeir%C3%A3o+Preto+-+SP,+14025-660",
  },
  hours: [
    { day: "Segunda a Sexta", time: "08h às 19h" },
    { day: "Sábado", time: "08h às 12h" },
  ],
  stats: {
    atendimentos: "11.000+",
    seguidores: "2.600+",
  },
} as const;

export function whatsappHref(message?: string) {
  const text = encodeURIComponent(message ?? site.whatsappMessage);
  return `https://wa.me/${site.phone}?text=${text}`;
}

export function normalizePhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("55")) return digits;
  return `55${digits}`;
}

export function leadWhatsappHref(phone: string, message?: string) {
  const text = encodeURIComponent(message ?? "Olá! Vi seu contato pela Quiropraxia Ribeirão Preto.");
  return `https://wa.me/${normalizePhone(phone)}?text=${text}`;
}
