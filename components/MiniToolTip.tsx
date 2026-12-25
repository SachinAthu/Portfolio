import { cn } from "@/lib/common";

type MiniToolTipProps = {
  children: React.ReactNode;
  toolTip: string;
  position?: "top" | "bottom";
  className?: string;
};

export default function MiniToolTip({
  children,
  toolTip,
  position = "top",
  className,
}: MiniToolTipProps) {
  const isTop = position === "top";

  return (
    <span className="group relative inline-flex">
      {children}

      <span
        role="tooltip"
        className={cn(
          "border-subtext bg-background/90 text-subtext dark:border-d-subtext dark:bg-d-background/90 dark:text-d-subtext pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 rounded-full border px-2 py-0.5 text-sm font-medium whitespace-nowrap opacity-0 transition-all duration-200 group-hover:opacity-100 group-has-focus-visible:opacity-100",
          isTop
            ? "bottom-full mb-2 translate-y-1 group-hover:translate-y-0 group-has-focus-visible:translate-y-0"
            : "top-full mt-2 -translate-y-1 group-hover:translate-y-0 group-has-focus-visible:translate-y-0",
          className || ""
        )}>
        {toolTip}
      </span>
    </span>
  );
}
