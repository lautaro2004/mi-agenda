"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { BRAND } from "@/lib/brand";
import { DASHBOARD_NAV } from "@/lib/dashboard-nav";
import { cn } from "@/lib/utils";
import { roleAllows, useBusinessRole } from "@/lib/business-role";

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const role = useBusinessRole();

  return (
    <div className="sidebar-dark flex h-full min-h-0 flex-col bg-sidebar px-3 text-sidebar-foreground">
      <Link href="/" className="flex items-center gap-2 px-2 py-4 font-semibold tracking-tight">
        <Image src={BRAND.mark} alt="Elio" width={32} height={32} className="size-8" priority />
        <span className="flex flex-col leading-none">
          <span className="text-base font-semibold text-white">Elio</span>
          <span className="mt-1 text-[0.65rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">by Kodexa</span>
        </span>
      </Link>

      <nav className="flex flex-1 flex-col gap-1 py-2">
        {DASHBOARD_NAV.filter((item) => roleAllows(role, item.minRole)).map((item) => {
          const children = item.children?.filter((child) => roleAllows(role, child.minRole));
          const isChildActive = (child: { href: string }) =>
            pathname === child.href ||
            (pathname.startsWith(child.href + "/") &&
              // el hijo más específico gana (p. ej. /dashboard/sitio vs /dashboard/sitio/galeria)
              !children?.some((o) => o.href !== child.href && o.href.length > child.href.length && pathname.startsWith(o.href)));
          const isActive = children
            ? children.some(isChildActive)
            : item.href === "/dashboard"
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(item.href + "/");

          return (
            <div key={item.href}>
              <Link
                href={children?.length ? children[0].href : item.href}
                onClick={children ? undefined : onNavigate}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-white"
                )}
              >
                <item.icon className="size-4" />
                {item.label}
              </Link>

              {children && isActive && (
                <div className="mt-1 ml-4 flex flex-col gap-1 border-l border-sidebar-border pl-3">
                  {children.map((child) => {
                    const childActive = isChildActive(child);

                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={onNavigate}
                        className={cn(
                          "flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                          childActive
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-white"
                        )}
                      >
                        <child.icon className="size-3.5" />
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
}
