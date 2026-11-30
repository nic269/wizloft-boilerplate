import type { ReactNode } from "react";
import { cn } from "../lib/cn";

export interface AppShellNavItem {
  href: string;
  icon?: ReactNode;
  label: string;
}

export const AppShell = ({
  children,
  navItems,
  brand = "SaaS",
  sidebar,
  topbar,
  className,
}: {
  children: ReactNode;
  navItems?: readonly AppShellNavItem[];
  brand?: string;
  sidebar?: ReactNode;
  topbar?: ReactNode;
  className?: string;
}) => (
  <div className={cn("bg-background text-foreground min-h-screen", className)}>
    <div className="grid min-h-screen md:grid-cols-[260px_1fr]">
      <aside className="border-border bg-muted/30 hidden border-r md:block">
        <div className="border-border flex h-16 items-center border-b px-6 text-sm font-semibold">
          {brand}
        </div>
        <nav className="space-y-1 p-3">
          {navItems?.map((item) => (
            <a
              className="text-muted-foreground hover:bg-muted hover:text-foreground flex items-center gap-2 rounded-md px-3 py-2 text-sm"
              href={item.href}
              key={item.href}
            >
              {item.icon}
              {item.label}
            </a>
          ))}
        </nav>
        {sidebar}
      </aside>
      <main>
        <header className="border-border flex h-16 items-center justify-between border-b px-4 md:px-8">
          {topbar}
        </header>
        <div className="p-4 md:p-8">{children}</div>
      </main>
    </div>
  </div>
);
