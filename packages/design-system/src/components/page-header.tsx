import type { ReactNode } from "react";
import { cn } from "../lib/cn";

export const PageHeader = ({
  title,
  description,
  actions,
  className,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}) => (
  <div
    className={cn(
      "border-border flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-end sm:justify-between",
      className
    )}
  >
    <div className="space-y-1">
      <h1 className="text-foreground text-2xl font-semibold tracking-normal">
        {title}
      </h1>
      {description ? (
        <p className="text-muted-foreground max-w-2xl text-sm">{description}</p>
      ) : null}
    </div>
    {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
  </div>
);
