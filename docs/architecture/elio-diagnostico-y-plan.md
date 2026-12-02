# Elio by Kodexa — Diagnóstico y plan de trabajo (Etapa 1)

Fecha: 2026-12-02. Base: lectura directa del código de `nexo/` (package `mi-agenda`, Next 15.5, Prisma 7, Better Auth, Supabase Postgres, Baileys, Claude/Gemini, Mercado Pago). `docs/product/inventario-actual.md` es de septiembre y quedó desactualizado en varios puntos; abajo está lo verificado hoy.

## 1. Qué existe hoy vs. el posicionamiento de Elio

| Capacidad Elio | Estado real | Dónde vive |
|---|---|---|
| Atención por WhatsApp | **Existe** (Baileys, QR, reglas + IA, modo manual, escalado a humano, campañas con atribución) | `modules/whatsapp/*`, `whatsapp-worker/`, `/dashboard/whatsapp/*` |
| Chat web con IA | **Existe** para pedir turnos en el sitio público | `app/api/public/[slug]/chat`, `components/public-site/booking-chat.tsx` |
| Conocimiento del negocio | **Existe, disperso**: Negocio, Servicios, Horarios, FAQs, Memoria (texto/PDF/DOCX), Empleado (tono, objetivos, restricciones), entrenamiento conversacional, simulador | `/dashboard/{negocio,servicios,horarios,preguntas-frecuentes,ai-studio/*}` |
| Calificación y captura de leads | **Existe**: `Inquiry` con `need`, `summary`, `qualificationStatus` (pending/qualified/discarded), canal, campaña, `conversationRef` | `modules/inquiries/*`, `/dashboard/consultas` |
| Agenda y reservas | **Existe y es sólido**: servicios, recursos, disponibilidad, señas con comprobante, aprobación, agenda inteligente, página pública `/s/[slug]/reservar`, Google Calendar | `modules/appointments`, `modules/smart-booking`, `lib/google` |
| Envío a Nodo | **Existe** (unidireccional Nexo → Nodo): `POST {NODO_URL}/api/internal/nexo-inquiry` con secreto compartido, solo envía `null`/`qualified`, guarda `nodoLeadId/nodoSyncedAt/nodoSyncError`. Opcional: sin env vars no hace nada | `modules/inquiries/nodo-sync.ts` |
| Widget embebible para webs de clientes | **No existe** | — |
| API pública / webhooks salientes | **No existe** | — |
| Historial de conversaciones persistente | **No existe**: conversaciones y mensajes de WhatsApp viven en memoria del proceso (`conversations/repository.ts`, sin Prisma) | riesgo grande para el módulo "Conversaciones" |
| Rol de equipo | Existe `Membership.role` (owner/admin/member) y `minRole` en el nav; `Invitation` se emite desde Nodo | `lib/business-role.tsx` |
| Capacidades del Empleado IA | Prototipo: UI y datos sin efecto en el motor | `EmployeeCapability` |

## 2. Arquitectura relevante para el cambio

- Rutas delgadas en `app/api`, lógica en `modules/*`, UI en `components/*`. Multi-tenancy por `businessId` en cada consulta, schema Postgres `nexo` (más `public` y `crm`).
- Nav del dashboard centralizado en `lib/dashboard-nav.ts` (un solo punto: ideal para reorganizar sin tocar rutas).
- Tokens de color en `app/globals.css` (variables shadcn en oklch; `--primary` hoy violeta). Marca en `components/dashboard/sidebar-nav.tsx`, `app/layout.tsx`, landing y emails.
- Plantillas del sitio público: `institutional` y `booking` vía `Business.siteTemplate` + `resolveSiteTemplate()` (`lib/booking-intent.ts`). Es el punto natural para ocultar `institutional` sin borrar nada.
- Carta digital + QR: `/dashboard/sitio/carta`, `/s/[slug]/carta`, `api/business/menu/*`.
- No hay sistema de feature flags (solo gating por plan). Hay que agregar uno mínimo (`lib/features.ts`, por env y/o por negocio).
- Referencias a "Nexo" en código: ~349 ocurrencias en 108 archivos (UI, metadatos, emails, prompts de IA, landing). Identificadores técnicos con nombre `nexo`: schema Postgres `nexo`, `Membership.products` (`"nexo"`), env `NEXO_NODO_SYNC_SECRET`, endpoint de Nodo `/api/internal/nexo-inquiry`, docs.

## 3. Riesgos detectados (que ya estaban)

1. Conversaciones de WhatsApp solo en memoria: sin base no hay bandeja de entrada real ni historial por lead. **Es el principal bloqueo del rediseño de "Conversaciones".**
2. Aislamiento entre negocios en el stream SSE de WhatsApp y 2 rutas de conversaciones sin verificación de pertenencia (según el inventario de septiembre; hay que reconfirmar contra el código actual antes de exponer nada nuevo).
3. Detección de "necesita humano" por frase literal en la respuesta de la IA.
4. Rate limiting en memoria por proceso.

## 4. Estrategia de migración de marca (sin romper nada)

- **Se cambia ya (visible):** nombre en UI, login, landing, sidebar, metadatos, textos de emails/notificaciones, prompts del asistente, docs visibles, logo/favicons.
- **NO se cambia (compatibilidad):** schema Postgres `nexo`, tablas, `Membership.products = "nexo"`, rutas `/dashboard/*` y `/s/[slug]`, env vars `NEXO_*`, endpoint `/api/internal/nexo-inquiry` y sesiones. Se introduce un único módulo `lib/brand.ts` (nombre, descriptor, URLs, colores) y los identificadores técnicos quedan con comentario "legacy: Nexo". Un rename técnico (schema/env/endpoint) solo se haría después, con alias doble en Nodo, como etapa aparte.
- Rutas nuevas de navegación (`/dashboard/conversaciones`, `/dashboard/leads`, `/dashboard/conocimiento`, etc.) como **redirecciones/alias** hacia las existentes primero; mover físicamente después si hace falta.

## 5. Plan por etapas

1. **Marca y tokens**: `lib/brand.ts`, tokens Midnight/Mint/Cloud/Slate/Kodexa Blue/Muted en `globals.css` (primary → Mint, sidebar → Midnight), logo y favicons.
2. **Sitio público (`/`)**: reescribir landing con la estructura de 11 secciones, reutilizando `components/landing` y mockups reales del producto, demos rotuladas "Demostración". Solo afirmar lo que existe (ver tabla). Widget y sincronización bidireccional se muestran como "disponible bajo proyecto" / "próximamente", no como hechos.
3. **Dashboard y navegación**: nuevo `DASHBOARD_NAV` (Inicio, Conversaciones, Leads, Conocimiento, Agenda y reservas, Canales, Integraciones, Configuración), sidebar Midnight, Resumen accionable.
4. **Conocimiento**: página unificada que agrupa Negocio, Servicios, Precios, Horarios, FAQs, Memoria e Instrucciones (reusa los editores existentes en pestañas).
5. **Leads**: vista sobre `Inquiry` (necesidad, canal, calificación, estado, estado de envío a Nodo, link a la conversación si existe).
6. **Conversaciones**: reorganizar la UI de WhatsApp como bandeja. **Decisión pendiente** sobre persistencia (ver abajo).
7. **Ocultar lo que sobra** con `lib/features.ts`: carta/QR, plantilla `institutional`, plantillas de captación, `negocio-online`, y nav de sitio. Sin borrar código, datos ni rutas; las rutas ocultas devuelven 404 solo para negocios nuevos sin la flag.
8. **Integraciones**: documento de arquitectura del widget (tenant por token público firmado + allowlist de dominios, endpoints de chat/lead ya existentes por slug, derivación a WhatsApp, rate limit) y pantalla "Integraciones" con estado real de Nodo/Google. Implementar el widget solo si lo aprobás.
9. **QA**: `npm run build`, `lint`, `vitest`, responsive, accesibilidad.

## 6. Decisiones que necesito de vos

1. **Logo de Elio**: no hay archivo ni referencia en el proyecto ni en tus carpetas (ni "elio" en ningún nombre). Sin la imagen no puedo respetar "no inventes un símbolo distinto". Pasame la imagen o confirmo que dibuje una E de líneas curvas paralelas como propuesta provisoria.
2. **Persistir conversaciones en la base** (nuevo modelo Prisma + migración): hace falta para una bandeja y leads con historial reales. Con tu OK lo hago en la etapa 6; sin eso, "Conversaciones" mostraría solo lo que haya en memoria.
3. **Widget web**: ¿lo implemento en esta ronda o queda como diseño de arquitectura?
