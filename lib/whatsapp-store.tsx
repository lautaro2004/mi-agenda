"use client";

import * as React from "react";
import {
  Conversation,
  ConversationLabel,
  ConversationStatus,
  WhatsAppConnection,
  WhatsAppEvent,
} from "@/lib/types";

interface WhatsAppState {
  connection: WhatsAppConnection;
  conversations: Conversation[];
}

const initialConnection: WhatsAppConnection = {
  status: "disconnected",
  phoneNumber: null,
  connectedAt: null,
  lastError: null,
  aiEnabled: true,
  qr: null,
};

const initialState: WhatsAppState = {
  connection: initialConnection,
  conversations: [],
};

interface WhatsAppContextValue {
  state: WhatsAppState;
  loading: boolean;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  setAiEnabled: (enabled: boolean) => Promise<void>;
  setConversationStatus: (id: string, status: ConversationStatus) => Promise<void>;
  toggleConversationLabel: (id: string, label: ConversationLabel) => Promise<void>;
  setConversationManualMode: (id: string, manualMode: boolean) => Promise<void>;
  markConversationRead: (id: string) => Promise<void>;
  sendMessage: (id: string, text: string) => Promise<void>;
}

const WhatsAppContext = React.createContext<WhatsAppContextValue | null>(null);

export function WhatsAppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<WhatsAppState>(initialState);
  const [loading, setLoading] = React.useState(true);

  const upsertConversation = React.useCallback((conversation: Conversation) => {
    setState((prev) => {
      const index = prev.conversations.findIndex((c) => c.id === conversation.id);
      const conversations =
        index === -1
          ? [...prev.conversations, conversation]
          : prev.conversations.map((c) => (c.id === conversation.id ? conversation : c));
      conversations.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
      return { ...prev, conversations };
    });
  }, []);

  // Estado completo desde el servidor. Se usa al cargar, cada vez que el
  // stream de eventos se (re)conecta y como respaldo periódico: el stream pasa
  // por una función serverless que corta las conexiones largas, y lo que
  // ocurre mientras está caído no se reenvía.
  const refreshRef = React.useRef<() => Promise<void>>(async () => {});

  React.useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [statusRes, conversationsRes] = await Promise.all([
          fetch("/api/whatsapp/status"),
          fetch("/api/whatsapp/conversations"),
        ]);

        // Causa real del error boundary en /dashboard: un 401 de estas rutas
        // (ej. getCurrentBusinessId() sin membership todavía, o un hiccup
        // transitorio del pool de conexiones — ver "Connection terminated"
        // en instrumentation.ts) devuelve {error} sin "connection" ni
        // "conversations". Desestructurar esa forma a ciegas dejaba
        // state.connection en undefined para siempre, y
        // app/dashboard/page.tsx lee whatsapp.connection.status en cada
        // render — eso tronaba de forma síncrona apenas se pintaba la
        // pantalla. Nunca confiar en la forma del body sin chequear .ok
        // primero; ante una falla, mantener el estado inicial seguro en vez
        // de corromperlo.
        const connection = statusRes.ok
          ? ((await statusRes.json()) as { connection: WhatsAppConnection }).connection
          : null;
        const conversations = conversationsRes.ok
          ? ((await conversationsRes.json()) as { conversations: Conversation[] }).conversations
          : null;

        if (cancelled) return;
        // Una respuesta fallida (transitoria) conserva lo que ya había en
        // pantalla en vez de vaciarlo.
        setState((prev) => ({
          connection: connection ?? prev.connection,
          conversations: conversations ?? prev.conversations,
        }));
      } catch (error) {
        console.error("[whatsapp-store] No se pudo cargar el estado de WhatsApp:", error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    refreshRef.current = load;
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  React.useEffect(() => {
    const source = new EventSource("/api/whatsapp/events");
    let opened = false;

    source.onopen = () => {
      // Primera apertura: el load() inicial ya trajo todo. En reconexiones, se
      // recupera lo que pasó mientras el stream estaba caído.
      if (opened) void refreshRef.current();
      opened = true;
    };

    // Respaldo: sincroniza cada 10 s mientras la pestaña está visible.
    const poll = window.setInterval(() => {
      if (document.visibilityState === "visible") void refreshRef.current();
    }, 10_000);
    const onVisible = () => {
      if (document.visibilityState === "visible") void refreshRef.current();
    };
    document.addEventListener("visibilitychange", onVisible);

    source.onmessage = (event) => {
      const data = JSON.parse(event.data) as WhatsAppEvent;
      if (data.type === "connection") {
        setState((prev) => ({ ...prev, connection: data.payload }));
      } else if (data.type === "conversation") {
        upsertConversation(data.payload);
      }
    };

    return () => {
      source.close();
      window.clearInterval(poll);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [upsertConversation]);

  const value = React.useMemo<WhatsAppContextValue>(
    () => ({
      state,
      loading,
      connect: async () => {
        const res = await fetch("/api/whatsapp/connect", { method: "POST" });
        const data = (await res.json().catch(() => ({}))) as { connection?: WhatsAppConnection; error?: string };
        // 403 por plan (ver app/api/whatsapp/connect/route.ts) u otro error:
        // nunca se pisa el estado de conexión con un valor vacío/roto — se
        // relanza para que la página lo muestre (ver WhatsAppConnectionPage).
        if (!res.ok || !data.connection) throw new Error(data.error ?? `No pudimos conectar WhatsApp (código ${res.status}).`);
        setState((prev) => ({ ...prev, connection: data.connection! }));
      },
      disconnect: async () => {
        const res = await fetch("/api/whatsapp/disconnect", { method: "POST" });
        const data = (await res.json()) as { connection: WhatsAppConnection };
        setState((prev) => ({ ...prev, connection: data.connection }));
      },
      setAiEnabled: async (enabled) => {
        const res = await fetch("/api/whatsapp/ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ enabled }),
        });
        const data = (await res.json()) as { connection: WhatsAppConnection };
        setState((prev) => ({ ...prev, connection: data.connection }));
      },
      setConversationStatus: async (id, status) => {
        const res = await fetch(`/api/whatsapp/conversations/${encodeURIComponent(id)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        });
        const data = (await res.json()) as { conversation: Conversation };
        upsertConversation(data.conversation);
      },
      toggleConversationLabel: async (id, label) => {
        const res = await fetch(`/api/whatsapp/conversations/${encodeURIComponent(id)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ toggleLabel: label }),
        });
        const data = (await res.json()) as { conversation: Conversation };
        upsertConversation(data.conversation);
      },
      setConversationManualMode: async (id, manualMode) => {
        const res = await fetch(`/api/whatsapp/conversations/${encodeURIComponent(id)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ manualMode }),
        });
        const data = (await res.json()) as { conversation: Conversation };
        upsertConversation(data.conversation);
      },
      markConversationRead: async (id) => {
        const res = await fetch(`/api/whatsapp/conversations/${encodeURIComponent(id)}/read`, {
          method: "POST",
        });
        const data = (await res.json()) as { conversation: Conversation };
        upsertConversation(data.conversation);
      },
      sendMessage: async (id, text) => {
        const res = await fetch(`/api/whatsapp/conversations/${encodeURIComponent(id)}/messages`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
        });
        if (!res.ok) return;
        const data = (await res.json()) as { conversation: Conversation };
        upsertConversation(data.conversation);
      },
    }),
    [state, loading, upsertConversation]
  );

  return <WhatsAppContext.Provider value={value}>{children}</WhatsAppContext.Provider>;
}

export function useWhatsApp() {
  const ctx = React.useContext(WhatsAppContext);
  if (!ctx) {
    throw new Error("useWhatsApp must be used within a WhatsAppProvider");
  }
  return ctx;
}
