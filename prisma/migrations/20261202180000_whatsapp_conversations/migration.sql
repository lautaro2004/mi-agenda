-- Persistencia de conversaciones de WhatsApp (antes solo en memoria).
-- ADITIVA e idempotente. RLS habilitado desde el nacimiento (criterio del proyecto).
CREATE TABLE IF NOT EXISTS "nexo"."WhatsappConversation" (
    "businessId" TEXT NOT NULL,
    "jid" TEXT NOT NULL,
    "contactName" TEXT NOT NULL,
    "contactPhone" TEXT NOT NULL,
    "labels" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "status" TEXT NOT NULL DEFAULT 'open',
    "manualMode" BOOLEAN NOT NULL DEFAULT false,
    "unreadCount" INTEGER NOT NULL DEFAULT 0,
    "importedFromHistory" BOOLEAN NOT NULL DEFAULT false,
    "flowState" TEXT NOT NULL DEFAULT 'IDLE',
    "lastTriage" JSONB,
    "bookingSession" JSONB,
    "proposalDraft" JSONB,
    "campaign" JSONB,
    "campaignLeadCaptured" BOOLEAN NOT NULL DEFAULT false,
    "lastMessageAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "WhatsappConversation_pkey" PRIMARY KEY ("businessId","jid")
);
CREATE TABLE IF NOT EXISTS "nexo"."WhatsappMessage" (
    "businessId" TEXT NOT NULL,
    "conversationJid" TEXT NOT NULL,
    "messageId" TEXT NOT NULL,
    "sender" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "WhatsappMessage_pkey" PRIMARY KEY ("businessId","conversationJid","messageId")
);
CREATE INDEX IF NOT EXISTS "WhatsappConversation_businessId_lastMessageAt_idx" ON "nexo"."WhatsappConversation"("businessId", "lastMessageAt");
CREATE INDEX IF NOT EXISTS "WhatsappMessage_businessId_conversationJid_timestamp_idx" ON "nexo"."WhatsappMessage"("businessId", "conversationJid", "timestamp");
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'WhatsappConversation_businessId_fkey') THEN
    ALTER TABLE "nexo"."WhatsappConversation" ADD CONSTRAINT "WhatsappConversation_businessId_fkey"
      FOREIGN KEY ("businessId") REFERENCES "public"."Business"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'WhatsappMessage_conversation_fkey') THEN
    ALTER TABLE "nexo"."WhatsappMessage" ADD CONSTRAINT "WhatsappMessage_conversation_fkey"
      FOREIGN KEY ("businessId","conversationJid") REFERENCES "nexo"."WhatsappConversation"("businessId","jid") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;
ALTER TABLE "nexo"."WhatsappConversation" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "nexo"."WhatsappMessage" ENABLE ROW LEVEL SECURITY;
