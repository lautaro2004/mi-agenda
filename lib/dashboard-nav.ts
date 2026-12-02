import {
  Activity,
  BarChart3,
  Boxes,
  Brain,
  CalendarCheck2,
  CalendarClock,
  CreditCard,
  FlaskConical,
  Globe,
  GraduationCap,
  Images,
  LayoutDashboard,
  ListChecks,
  MessageCircleQuestion,
  MessageSquare,
  Megaphone,
  Plug,
  ScrollText,
  Settings,
  Sparkles,
  Store,
  Target,
  UserCog,
  Workflow,
  BookOpen,
  CalendarDays,
  Radio,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { FEATURES } from "@/lib/features";
import type { BusinessRole } from "@/modules/business/current";

export interface NavChild {
  href: string;
  label: string;
  icon: LucideIcon;
  minRole?: BusinessRole;
}
export interface NavItem extends NavChild {
  children?: NavChild[];
}

// minRole (opcional): rol mínimo para VER la entrada — owner > admin >
// member (ver modules/business/current.ts). Las rutas de API aplican el
// mismo criterio del lado del servidor; esto solo ordena la navegación.
//
// Estructura Elio: Inicio · Conversaciones · Leads · Conocimiento del negocio ·
// Agenda y reservas · Canales · Integraciones · Configuración. Las rutas
// existentes NO cambian de lugar: solo se reagrupan en la navegación. Un
// grupo (children) está activo si lo está cualquiera de sus hijos.
const base: NavItem[] = [
  { href: "/dashboard", label: "Inicio", icon: LayoutDashboard },
  { href: "/dashboard/whatsapp/conversaciones", label: "Conversaciones", icon: MessageSquare },
  { href: "/dashboard/consultas", label: "Leads", icon: Target },
  {
    href: "/dashboard/conocimiento",
    label: "Conocimiento del negocio",
    icon: BookOpen,
    minRole: "admin",
    children: [
      { href: "/dashboard/conocimiento", label: "Resumen", icon: BookOpen, minRole: "admin" },
      { href: "/dashboard/negocio", label: "Datos de la empresa", icon: Store, minRole: "admin" },
      { href: "/dashboard/servicios", label: "Servicios y precios", icon: ListChecks, minRole: "admin" },
      { href: "/dashboard/horarios", label: "Horarios", icon: CalendarClock, minRole: "admin" },
      { href: "/dashboard/preguntas-frecuentes", label: "Preguntas frecuentes", icon: MessageCircleQuestion, minRole: "admin" },
      { href: "/dashboard/ai-studio/memory", label: "Documentos y memoria", icon: Brain, minRole: "admin" },
      { href: "/dashboard/ai-studio/employee", label: "Instrucciones de atención", icon: UserCog, minRole: "admin" },
      { href: "/dashboard/ai-studio/training", label: "Entrenar a Elio", icon: GraduationCap, minRole: "admin" },
      { href: "/dashboard/ai-studio/simulator", label: "Probar a Elio", icon: FlaskConical, minRole: "admin" },
    ],
  },
  {
    href: "/dashboard/turnos",
    label: "Agenda y reservas",
    icon: CalendarDays,
    children: [
      { href: "/dashboard/turnos", label: "Turnos y reservas", icon: CalendarCheck2 },
      { href: "/dashboard/agenda-inteligente", label: "Agenda inteligente", icon: Sparkles, minRole: "admin" },
      { href: "/dashboard/recursos", label: "Recursos", icon: Boxes, minRole: "admin" },
      { href: "/dashboard/sitio", label: "Página de reservas", icon: Globe, minRole: "admin" },
      ...(FEATURES.siteGallery ? [{ href: "/dashboard/sitio/galeria", label: "Contenido visual", icon: Images, minRole: "admin" as BusinessRole }] : []),
      ...(FEATURES.digitalMenu ? [{ href: "/dashboard/sitio/carta", label: "Carta digital", icon: ScrollText, minRole: "admin" as BusinessRole }] : []),
    ],
  },
  {
    href: "/dashboard/whatsapp/conexion",
    label: "Canales",
    icon: Radio,
    children: [
      { href: "/dashboard/whatsapp/conexion", label: "WhatsApp", icon: Plug, minRole: "admin" },
      { href: "/dashboard/whatsapp/campanas", label: "Campañas de WhatsApp", icon: Megaphone, minRole: "admin" },
      { href: "/dashboard/trafico", label: "Tráfico de la web", icon: Activity, minRole: "admin" },
    ],
  },
  { href: "/dashboard/integraciones", label: "Integraciones", icon: Workflow, minRole: "admin" },
  {
    href: "/dashboard/estadisticas",
    label: "Configuración",
    icon: Settings,
    children: [
      { href: "/dashboard/estadisticas", label: "Indicadores", icon: BarChart3, minRole: "admin" },
      { href: "/dashboard/cuenta", label: "Mi cuenta", icon: UserCog },
      { href: "/dashboard/suscripcion", label: "Suscripción", icon: CreditCard, minRole: "owner" },
    ],
  },
];

export const DASHBOARD_NAV: NavItem[] = base;
