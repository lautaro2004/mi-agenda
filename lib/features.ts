// Feature flags de producto. Elio se enfoca en atención y gestión comercial
// inteligente: lo que no aporta a ese posicionamiento se OCULTA (navegación y
// experiencia pública), nunca se borra — las rutas, los datos y las
// dependencias siguen intactos y se pueden reactivar.
//
// NEXT_PUBLIC_ELIO_LEGACY_MODULES=on  → vuelve a mostrar los módulos
// heredados (carta digital/QR, contenido visual del sitio, selector de
// plantillas institucionales).
const legacy = process.env.NEXT_PUBLIC_ELIO_LEGACY_MODULES === "on";

export const FEATURES = {
  // Carta digital + QR (administración gastronómica).
  digitalMenu: legacy,
  // Galería / contenido visual del sitio institucional.
  siteGallery: legacy,
  // Selector manual de plantilla del sitio (institucional vs. reservas).
  siteTemplatePicker: legacy,
} as const;

export type FeatureKey = keyof typeof FEATURES;
