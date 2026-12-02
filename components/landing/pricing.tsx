import { listLandingPlans } from "@/modules/billing/subscription";
import { comboDiscountPct } from "@/modules/billing/combo";
import { EcosystemPricing } from "@/components/landing/ecosystem-pricing";

// Server component a propósito: lee los planes reales de Postgres (misma tabla
// que administra Superadmin) y los separa por producto: Elio, Nodo y packs.
// Los montos nunca se inventan: sin planes cargados se muestra una invitación
// a consultar. El descuento del combo es el configurado (COMBO_DISCOUNT_PCT).
export async function LandingPricing() {
  let data: Awaited<ReturnType<typeof listLandingPlans>> = { elio: [], nodo: [], packs: [] };
  try {
    data = await listLandingPlans();
  } catch (error) {
    console.error("[landing] No se pudieron leer los planes:", error instanceof Error ? error.message : error);
  }
  const nodoUrl = process.env.NODO_URL?.replace(/\/$/, "") || null;

  return (
    <section id="planes" className="scroll-mt-16 bg-[#F5F7FA] px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0d8b7b]">Planes</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-[#101827] sm:text-[2.6rem] sm:leading-[1.1]">
            Empezá con Elio. Sumá Nodo cuando lo necesites.
          </h2>
          <p className="mt-5 text-lg text-slate-600">Cada producto se contrata por separado. Elegí qué querés cubrir.</p>
        </div>
        <EcosystemPricing {...data} nodoUrl={nodoUrl} comboDiscountPct={comboDiscountPct()} />
      </div>
    </section>
  );
}
