export type LeadStatus = "novo" | "contatado" | "confirmado" | "cancelado";

export type Lead = {
  id: string;
  name: string;
  phone: string;
  painArea: string;
  duration: string;
  priorTreatment: string;
  status: LeadStatus;
  createdAt: string;
};
