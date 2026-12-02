import { NextResponse } from "next/server";

import { getCurrentBusinessId } from "@/modules/business/current";
import { isRemoteWhatsApp, proxyJson } from "@/modules/whatsapp/remote";
import { conversationRepository } from "@/modules/whatsapp/conversations/repository";
import type { ConversationLabel, ConversationStatus } from "@/lib/types";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const businessId = await getCurrentBusinessId();
  if (!businessId) {
    return NextResponse.json({ error: "No autenticado." }, { status: 401 });
  }

  const { id: rawId } = await params;
  const id = decodeURIComponent(rawId);
  if (isRemoteWhatsApp()) return proxyJson(businessId, `/conversations/${encodeURIComponent(id)}`);

  await conversationRepository.hydrate(businessId);
  const conversation = conversationRepository.get(businessId, id);
  if (!conversation) {
    return NextResponse.json({ error: "Conversación no encontrada." }, { status: 404 });
  }
  return NextResponse.json({ conversation });
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const businessId = await getCurrentBusinessId();
  if (!businessId) {
    return NextResponse.json({ error: "No autenticado." }, { status: 401 });
  }

  const { id: rawId } = await params;
  const id = decodeURIComponent(rawId);
  const body = (await request.json()) as {
    status?: ConversationStatus;
    toggleLabel?: ConversationLabel;
    manualMode?: boolean;
  };

  if (isRemoteWhatsApp()) {
    return proxyJson(businessId, `/conversations/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify(body),
    });
  }

  await conversationRepository.hydrate(businessId);
  let conversation = conversationRepository.get(businessId, id);
  if (!conversation) {
    return NextResponse.json({ error: "Conversación no encontrada." }, { status: 404 });
  }

  if (body.status) {
    conversation = conversationRepository.setStatus(businessId, id, body.status);
  }
  if (body.toggleLabel) {
    conversation = conversationRepository.toggleLabel(businessId, id, body.toggleLabel);
  }
  if (typeof body.manualMode === "boolean") {
    conversation = conversationRepository.setManualMode(businessId, id, body.manualMode);
  }

  return NextResponse.json({ conversation });
}
