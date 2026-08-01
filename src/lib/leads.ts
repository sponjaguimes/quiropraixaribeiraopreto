import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import type { Lead, LeadStatus } from "@/lib/lead-types";

export type { Lead, LeadStatus };

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "leads.json");

export async function readLeads(): Promise<Lead[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as Lead[];
  } catch {
    return [];
  }
}

async function writeLeads(leads: Lead[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(leads, null, 2), "utf-8");
}

export async function createLead(input: {
  name: string;
  phone: string;
  painArea: string;
  duration: string;
  priorTreatment: string;
}): Promise<Lead> {
  const leads = await readLeads();
  const lead: Lead = {
    id: randomUUID(),
    status: "novo",
    createdAt: new Date().toISOString(),
    ...input,
  };
  leads.push(lead);
  await writeLeads(leads);
  return lead;
}

export async function updateLeadStatus(
  id: string,
  status: LeadStatus
): Promise<Lead | null> {
  const leads = await readLeads();
  const idx = leads.findIndex((l) => l.id === id);
  if (idx === -1) return null;
  leads[idx].status = status;
  await writeLeads(leads);
  return leads[idx];
}
