// Fuente única de la marca del producto. Elio by Kodexa (antes "Nexo").
// Los identificadores técnicos (schema Postgres `nexo`, Membership.products
// = "nexo", variables NEXO_*, endpoint /api/internal/nexo-inquiry) NO se
// renombran: son contratos con Nodo y con datos existentes. Ver
// docs/architecture/elio-diagnostico-y-plan.md.
export const BRAND = {
  name: "Elio",
  fullName: "Elio by Kodexa",
  descriptor: "Commercial Assistant",
  tagline: "Tu negocio, siempre atendido.",
  parent: "Kodexa",
  mark: "/brand/elio-mark.svg",
  logo: "/brand/elio-logo.svg",
  logoLight: "/brand/elio-logo-light.svg",
} as const;

export const BRAND_COLORS = {
  midnight: "#101827",
  mint: "#43D5BF",
  cloud: "#F5F7FA",
  slate: "#202B3C",
  kodexaBlue: "#315FE8",
  muted: "#8491A3",
  white: "#FFFFFF",
  black: "#0B0D12",
} as const;
