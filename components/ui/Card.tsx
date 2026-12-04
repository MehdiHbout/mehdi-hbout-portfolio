import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  as?: "div" | "article";
}

export function Card({
  children,
  className,
  hover = true,
  as: Tag = "div",
}: CardProps) {
  return (
    <Tag
      className={cn(
        "rounded-sm border border-line bg-paper p-6 shadow-quiet sm:p-7",
        hover && "transition-shadow duration-200 hover:shadow-lifted",
        className
      )}
    >
      {children}
    </Tag>
  );
}
