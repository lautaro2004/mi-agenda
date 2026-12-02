import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import type { Conversation, ConversationMessage } from "@/lib/types";

// Respaldo en Postgres de las conversaciones de WhatsApp. El repositorio en
// memoria sigue siendo la caché de trabajo (API síncrona que usa toda la
// app); este módulo solo guarda (write-behind) y recarga (hidratación).
// Nunca lanza hacia arriba: si la base falla, la conversación sigue viva en
// memoria y se loguea.

const MAX_MESSAGES_PER_CONVERSATION = 300;

// Un campo ausente en la conversación (p. ej. tras clearBookingSession) debe
// borrarse también en la base: si no, se "resucitaría" al hidratar.
const json = (v: unknown) => (v === undefined || v === null ? Prisma.DbNull : (v as Prisma.InputJsonValue));

function conversationData(c: Conversation) {
  const lastMessage = c.messages[c.messages.length - 1];
  return {
    contactName: c.contactName,
    contactPhone: c.contactPhone,
    labels: c.labels,
    status: c.status,
    manualMode: c.manualMode,
    unreadCount: c.unreadCount,
    importedFromHistory: c.importedFromHistory ?? false,
    flowState: c.flowState,
    lastTriage: json(c.lastTriage),
    bookingSession: json(c.bookingSession),
    proposalDraft: json(c.proposalDraft),
    campaign: json(c.campaign),
    campaignLeadCaptured: c.campaignLeadCaptured ?? false,
    lastMessageAt: new Date(lastMessage?.timestamp ?? c.updatedAt),
  };
}

export async function saveConversation(c: Conversation): Promise<void> {
  try {
    const data = conversationData(c);
    await prisma.whatsappConversation.upsert({
      where: { businessId_jid: { businessId: c.businessId, jid: c.id } },
      create: { businessId: c.businessId, jid: c.id, ...data },
      update: data,
    });
  } catch (err) {
    console.error("[whatsapp/store] No se pudo guardar la conversación:", err instanceof Error ? err.message : err);
  }
}

export async function saveMessage(businessId: string, conversationJid: string, m: ConversationMessage): Promise<void> {
  try {
    await prisma.whatsappMessage.createMany({
      data: [
        {
          businessId,
          conversationJid,
          messageId: m.id,
          sender: m.sender,
          text: m.text,
          timestamp: new Date(m.timestamp),
        },
      ],
      skipDuplicates: true,
    });
  } catch (err) {
    console.error("[whatsapp/store] No se pudo guardar el mensaje:", err instanceof Error ? err.message : err);
  }
}

export async function loadBusinessConversations(businessId: string): Promise<Conversation[]> {
  const rows = await prisma.whatsappConversation.findMany({
    where: { businessId },
    orderBy: { lastMessageAt: "desc" },
    include: { messages: { orderBy: { timestamp: "desc" }, take: MAX_MESSAGES_PER_CONVERSATION } },
  });
  return rows.map((r) => {
    const c: Conversation = {
      id: r.jid,
      businessId: r.businessId,
      contactName: r.contactName,
      contactPhone: r.contactPhone,
      labels: r.labels as Conversation["labels"],
      status: r.status as Conversation["status"],
      manualMode: r.manualMode,
      unreadCount: r.unreadCount,
      updatedAt: r.lastMessageAt.toISOString(),
      messages: r.messages
        .slice()
        .reverse()
        .map((m) => ({ id: m.messageId, sender: m.sender as ConversationMessage["sender"], text: m.text, timestamp: m.timestamp.toISOString() })),
      flowState: r.flowState as Conversation["flowState"],
    };
    if (r.importedFromHistory) c.importedFromHistory = true;
    if (r.lastTriage) c.lastTriage = r.lastTriage as unknown as Conversation["lastTriage"];
    if (r.bookingSession) c.bookingSession = r.bookingSession as unknown as Conversation["bookingSession"];
    if (r.proposalDraft) c.proposalDraft = r.proposalDraft as unknown as Conversation["proposalDraft"];
    if (r.campaign) c.campaign = r.campaign as unknown as Conversation["campaign"];
    if (r.campaignLeadCaptured) c.campaignLeadCaptured = true;
    return c;
  });
}
