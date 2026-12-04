import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  id,
}: SectionHeaderProps) {
  return (
    <header
      className={cn(
        "mb-10 max-w-3xl sm:mb-12",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2
        id={id}
        className="font-serif text-3xl font-medium tracking-tight text-navy sm:text-4xl"
      >
        {title}
      </h2>
      <div
        className={cn("gold-rule mt-4", align === "center" && "mx-auto")}
        aria-hidden="true"
      />
      {description && (
        <p className="mt-5 text-base leading-relaxed text-ink-muted">
          {description}
        </p>
      )}
    </header>
  );
}
