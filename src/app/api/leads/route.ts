import { NextRequest, NextResponse } from "next/server";
import { createLead, readLeads } from "@/lib/leads";
import { cookies } from "next/headers";

export const runtime = "nodejs";

async function requireAuth() {
  const store = await cookies();
  return store.get("admin_session")?.value === "ok";
}

export async function GET() {
  if (!(await requireAuth())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }
  const leads = await readLeads();
  return NextResponse.json({
    leads: leads.sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  });
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";

  if (!name || !phone) {
    return NextResponse.json(
      { error: "Nome e WhatsApp são obrigatórios." },
      { status: 400 }
    );
  }

  const lead = await createLead({
    name,
    phone,
    painArea: typeof body.painArea === "string" ? body.painArea : "",
    duration: typeof body.duration === "string" ? body.duration : "",
    priorTreatment:
      typeof body.priorTreatment === "string" ? body.priorTreatment : "",
  });

  return NextResponse.json({ lead }, { status: 201 });
}
