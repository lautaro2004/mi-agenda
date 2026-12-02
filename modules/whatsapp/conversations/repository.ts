import type {
  BookingSession,
  Conversation,
  ConversationFlowState,
  ConversationLabel,
  ConversationMessage,
  ConversationStatus,
  ConversationTriage,
  ConversationCampaignInfo,
  ProposalDraft,
} from "@/lib/types";
import { whatsappEvents } from "@/modules/whatsapp/events";

// Las conversaciones se indexan por negocio + JID, nunca por JID solo: dos
// negocios que hablan con el mismo número de WhatsApp tienen conversaciones
// completamente independientes. El businessId siempre viene de un contexto de
// confianza (sesión del dashboard o conexión de WhatsApp del negocio), jamás
// de un valor enviado por el cliente.
export interface ConversationRef {
  businessId: string;
  id: string;
}

function keyOf(businessId: string, id: string): string {
  return `${businessId}:${id}`;
}

// Persistencia (write-behind). Desactivada en tests (VITEST) y con
// WHATSAPP_PERSIST=off. Las escrituras se agrupan unos ms por conversación;
// los mensajes se guardan en orden por una cola. Un fallo de base nunca rompe
// el flujo: la caché en memoria sigue siendo la fuente para el proceso vivo.
const PERSIST_ENABLED = !process.env.VITEST && process.env.WHATSAPP_PERSIST !== "off";
const FLUSH_DELAY_MS = 250;

class ConversationRepository {
  private conversations = new Map<string, Conversation>();
  private dirty = new Map<string, Conversation>();
  private flushTimer: ReturnType<typeof setTimeout> | null = null;
  private writeQueue: Promise<void> = Promise.resolve();
  private hydrating = new Map<string, Promise<void>>();

  // Carga desde Postgres las conversaciones del negocio (una sola vez por
  // proceso). Llamar ANTES de procesar mensajes o listar: si no, una
  // conversación ya guardada se recrearía vacía. No pisa lo que ya esté en
  // memoria.
  hydrate(businessId: string): Promise<void> {
    if (!PERSIST_ENABLED) return Promise.resolve();
    let p = this.hydrating.get(businessId);
    if (!p) {
      p = (async () => {
        try {
          const { loadBusinessConversations } = await import("./store");
          for (const c of await loadBusinessConversations(businessId)) {
            const key = keyOf(businessId, c.id);
            if (!this.conversations.has(key)) this.conversations.set(key, c);
          }
        } catch (err) {
          console.error("[whatsapp/repository] No se pudo hidratar:", err instanceof Error ? err.message : err);
          this.hydrating.delete(businessId); // reintentar en el próximo uso
        }
      })();
      this.hydrating.set(businessId, p);
    }
    return p;
  }

  private enqueue(task: () => Promise<void>) {
    this.writeQueue = this.writeQueue.then(task, task);
  }

  private persistConversation(c: Conversation) {
    if (!PERSIST_ENABLED) return;
    this.dirty.set(keyOf(c.businessId, c.id), c);
    if (this.flushTimer) return;
    this.flushTimer = setTimeout(() => {
      this.flushTimer = null;
      const batch = [...this.dirty.values()];
      this.dirty.clear();
      this.enqueue(async () => {
        const { saveConversation } = await import("./store");
        for (const c of batch) await saveConversation(c);
      });
    }, FLUSH_DELAY_MS);
  }

  private persistMessage(businessId: string, conversationId: string, message: ConversationMessage) {
    if (!PERSIST_ENABLED) return;
    // La fila de conversación tiene que existir antes que el mensaje (FK):
    // se encola el guardado de la conversación en el mismo orden.
    const conv = this.conversations.get(keyOf(businessId, conversationId));
    this.enqueue(async () => {
      const store = await import("./store");
      if (conv) await store.saveConversation(conv);
      await store.saveMessage(businessId, conversationId, message);
    });
  }

  list(businessId: string): Conversation[] {
    return [...this.conversations.values()]
      .filter((c) => c.businessId === businessId)
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }

  get(businessId: string, id: string): Conversation | undefined {
    return this.conversations.get(keyOf(businessId, id));
  }

  clear() {
    this.conversations.clear();
  }

  private save(conversation: Conversation) {
    this.conversations.set(keyOf(conversation.businessId, conversation.id), conversation);
    this.persistConversation(conversation);
    whatsappEvents.emit(conversation.businessId, { type: "conversation", payload: conversation });
    return conversation;
  }

  ensureConversation(params: {
    id: string;
    businessId: string;
    contactName: string;
    contactPhone: string;
  }): Conversation {
    const existing = this.conversations.get(keyOf(params.businessId, params.id));
    if (existing) return existing;

    const conversation: Conversation = {
      id: params.id,
      businessId: params.businessId,
      contactName: params.contactName,
      contactPhone: params.contactPhone,
      labels: [],
      status: "open",
      manualMode: false,
      unreadCount: 0,
      updatedAt: new Date().toISOString(),
      messages: [],
      flowState: "IDLE",
    };
    return this.save(conversation);
  }

  importConversation(params: {
    id: string;
    businessId: string;
    contactName: string;
    contactPhone: string;
  }): Conversation {
    const existing = this.conversations.get(keyOf(params.businessId, params.id));
    if (existing) return existing;

    const conversation: Conversation = {
      id: params.id,
      businessId: params.businessId,
      contactName: params.contactName,
      contactPhone: params.contactPhone,
      labels: [],
      status: "open",
      manualMode: false,
      unreadCount: 0,
      updatedAt: new Date().toISOString(),
      messages: [],
      importedFromHistory: true,
      flowState: "IDLE",
    };
    return this.save(conversation);
  }

  setFlowState(businessId: string, id: string, state: ConversationFlowState): Conversation | undefined {
    const conversation = this.conversations.get(keyOf(businessId, id));
    if (!conversation) return undefined;
    return this.save({ ...conversation, flowState: state });
  }

  setTriage(businessId: string, id: string, triage: ConversationTriage): Conversation | undefined {
    const conversation = this.conversations.get(keyOf(businessId, id));
    if (!conversation) return undefined;
    return this.save({ ...conversation, lastTriage: triage });
  }

  setBookingSession(businessId: string, id: string, session: BookingSession): Conversation | undefined {
    const conversation = this.conversations.get(keyOf(businessId, id));
    if (!conversation) return undefined;
    return this.save({ ...conversation, bookingSession: session });
  }

  clearBookingSession(businessId: string, id: string): Conversation | undefined {
    const conversation = this.conversations.get(keyOf(businessId, id));
    if (!conversation) return undefined;
    const next = { ...conversation };
    delete next.bookingSession;
    return this.save(next);
  }

  setProposalDraft(businessId: string, id: string, draft: ProposalDraft): Conversation | undefined {
    const conversation = this.conversations.get(keyOf(businessId, id));
    if (!conversation) return undefined;
    return this.save({ ...conversation, proposalDraft: draft });
  }

  setCampaign(businessId: string, id: string, campaign: ConversationCampaignInfo): Conversation | undefined {
    const conversation = this.conversations.get(keyOf(businessId, id));
    if (!conversation) return undefined;
    return this.save({ ...conversation, campaign });
  }

  markCampaignLeadCaptured(businessId: string, id: string): Conversation | undefined {
    const conversation = this.conversations.get(keyOf(businessId, id));
    if (!conversation) return undefined;
    return this.save({ ...conversation, campaignLeadCaptured: true });
  }

  clearProposalDraft(businessId: string, id: string): Conversation | undefined {
    const conversation = this.conversations.get(keyOf(businessId, id));
    if (!conversation) return undefined;
    const next = { ...conversation };
    delete next.proposalDraft;
    return this.save(next);
  }

  addMessage(businessId: string, conversationId: string, message: ConversationMessage, incrementUnread: boolean): Conversation | undefined {
    const conversation = this.conversations.get(keyOf(businessId, conversationId));
    if (!conversation) return undefined;

    if (conversation.messages.some((m) => m.id === message.id)) return conversation;

    const updated: Conversation = {
      ...conversation,
      messages: [...conversation.messages, message],
      updatedAt: message.timestamp,
      unreadCount: incrementUnread ? conversation.unreadCount + 1 : conversation.unreadCount,
    };
    this.save(updated);
    this.persistMessage(businessId, conversationId, message);
    whatsappEvents.emit(businessId, { type: "message", payload: { conversationId, message } });
    return updated;
  }

  setStatus(businessId: string, id: string, status: ConversationStatus): Conversation | undefined {
    const conversation = this.conversations.get(keyOf(businessId, id));
    if (!conversation) return undefined;
    return this.save({ ...conversation, status });
  }

  toggleLabel(businessId: string, id: string, label: ConversationLabel): Conversation | undefined {
    const conversation = this.conversations.get(keyOf(businessId, id));
    if (!conversation) return undefined;
    const labels = conversation.labels.includes(label)
      ? conversation.labels.filter((l) => l !== label)
      : [...conversation.labels, label];
    return this.save({ ...conversation, labels });
  }

  setManualMode(businessId: string, id: string, manualMode: boolean): Conversation | undefined {
    const conversation = this.conversations.get(keyOf(businessId, id));
    if (!conversation) return undefined;
    return this.save({ ...conversation, manualMode });
  }

  markRead(businessId: string, id: string): Conversation | undefined {
    const conversation = this.conversations.get(keyOf(businessId, id));
    if (!conversation) return undefined;
    return this.save({ ...conversation, unreadCount: 0 });
  }
}

declare global {
  var __whatsappConversationRepository: ConversationRepository | undefined;
}

export const conversationRepository =
  globalThis.__whatsappConversationRepository ?? new ConversationRepository();
globalThis.__whatsappConversationRepository = conversationRepository;
