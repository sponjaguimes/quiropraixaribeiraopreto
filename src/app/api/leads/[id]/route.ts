import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { updateLeadStatus, type LeadStatus } from "@/lib/leads";

export const runtime = "nodejs";

const VALID_STATUSES: LeadStatus[] = [
  "novo",
  "contatado",
  "confirmado",
  "cancelado",
];

async function requireAuth() {
  const store = await cookies();
  return store.get("admin_session")?.value === "ok";
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await requireAuth())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const { id } = await params;
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const status = body.status as LeadStatus;
  if (!VALID_STATUSES.includes(status)) {
    return NextResponse.json({ error: "Status inválido." }, { status: 400 });
  }

  const lead = await updateLeadStatus(id, status);
  if (!lead) {
    return NextResponse.json({ error: "Lead não encontrado." }, { status: 404 });
  }

  return NextResponse.json({ lead });
}
