import { LandingNavbar } from "@/components/landing/navbar";
import { V2Agenda, V2Cta, V2Ecosystem, V2Hero, V2Knowledge, V2Leads, V2Web, V2Whatsapp } from "@/components/landing/elio-v2";
import { LandingPricing } from "@/components/landing/pricing";
import { LandingFooter } from "@/components/landing/footer";

// Hero → WhatsApp → conocimiento → leads → agenda → web → ecosistema Elio + Nodo
// → planes (Elio / Nodo / Elio + Nodo) → CTA. Alterna fondos claros y oscuros.
export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <LandingNavbar />
      <main className="flex-1">
        <V2Hero />
        <V2Whatsapp />
        <V2Knowledge />
        <V2Leads />
        <V2Agenda />
        <V2Web />
        <V2Ecosystem />
        <LandingPricing />
        <V2Cta />
      </main>
      <LandingFooter />
    </div>
  );
}
