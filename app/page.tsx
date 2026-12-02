import { LandingNavbar } from "@/components/landing/navbar";
import {
  ElioAgenda,
  ElioExplain,
  ElioHero,
  ElioHowItWorks,
  ElioKnowledge,
  ElioLeads,
  ElioNodo,
  ElioUseCases,
  ElioWebIntegration,
  ElioWhatsapp,
} from "@/components/landing/elio-sections";
import { LandingPricing } from "@/components/landing/pricing";
import { LandingCta } from "@/components/landing/cta";
import { LandingFooter } from "@/components/landing/footer";

// Estructura Elio: hero → qué es → cómo funciona → WhatsApp → conocimiento →
// leads → agenda → sitios web Kodexa → Nodo → casos de uso → planes → CTA.
// Los componentes del landing anterior (pain-points, comparison, menu-showcase,
// etc.) siguen en components/landing pero ya no se muestran.
export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <LandingNavbar />
      <main className="flex-1">
        <ElioHero />
        <ElioExplain />
        <ElioHowItWorks />
        <ElioWhatsapp />
        <ElioKnowledge />
        <ElioLeads />
        <ElioAgenda />
        <ElioWebIntegration />
        <ElioNodo />
        <ElioUseCases />
        <LandingPricing />
        <LandingCta />
      </main>
      <LandingFooter />
    </div>
  );
}
