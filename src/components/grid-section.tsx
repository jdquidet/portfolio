import { cn } from "@/lib/utils";

interface GridSectionProps {
  children: React.ReactNode;
  title?: string;
  code?: string;
  className?: string;
}

export function GridSection({
  children,
  title,
  code,
  className,
}: GridSectionProps) {
  return (
    <section className={cn("border-b border-(--border-grid)", className)}>
      {(title || code) && (
        <div className="flex items-center justify-between border-b border-(--border-grid) px-6 py-3 font-mono text-xs tracking-wider text-(--text-muted) uppercase">
          {code && <span className="text-(--accent-vermillion)">{code}</span>}
          {title && <span>{"// "}{title}</span>}
        </div>
      )}
      <div className="p-6 md:p-8">{children}</div>
    </section>
  );
}
