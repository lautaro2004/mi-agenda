import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, CircleDashed, Clock } from "lucide-react";

import { GoogleIntegrationCard } from "@/components/dashboard/google-integration-card";
import { PageHeader } from "@/components/dashboard/page-header";

export const metadata: Metadata = { title: "Integraciones" };

// Estado real de lo que existe. Lo que todavía no está construido se muestra
// como tal ("en desarrollo"), nunca como disponible.
export default function IntegracionesPage() {
  // Solo se informa si el servidor tiene la conexión con Nodo configurada; los
  // valores nunca se exponen.
  const nodoConfigured = Boolean(process.env.NODO_URL && process.env.NEXO_NODO_SYNC_SECRET);

  return (
    <div>
      <PageHeader
        title="Integraciones"
        description="Conectá Elio con otras herramientas. Todas son opcionales: Elio funciona solo."
      />

      <div className="grid gap-4">
        <section className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold">Nodo CRM</h2>
              <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                Elio atiende, entiende y califica. Cuando tenés Nodo, los interesados calificados se envían para que tu equipo
                haga el seguimiento comercial desde ahí. Nodo crea o actualiza el contacto y registra la oportunidad.
              </p>
            </div>
            <span
              className={
                nodoConfigured
                  ? "inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground"
                  : "inline-flex shrink-0 items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
              }
            >
              {nodoConfigured ? <CheckCircle2 className="size-3.5" /> : <CircleDashed className="size-3.5" />}
              {nodoConfigured ? "Conexión habilitada" : "No configurada"}
            </span>
          </div>
          <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
            <li>• Envío de interesados calificados de Elio a Nodo: disponible.</li>
            <li>• Si el negocio no tiene Nodo, el interesado queda igual guardado en Elio.</li>
            <li>• Sincronización en el otro sentido (de Nodo hacia Elio): en desarrollo.</li>
          </ul>
          <p className="mt-3 text-sm">
            Los estados de envío se ven en{" "}
            <Link href="/dashboard/consultas" className="font-medium text-primary underline-offset-4 hover:underline">
              Leads
            </Link>
            .
          </p>
        </section>

        <GoogleIntegrationCard />

        <section className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold">Widget para tu sitio web</h2>
              <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                Elio conversando dentro de la web de tu empresa: responde con el conocimiento del negocio, captura el lead y
                puede derivar a WhatsApp. Pensado para sitios desarrollados por Kodexa.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
              <Clock className="size-3.5" />
              En desarrollo
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
