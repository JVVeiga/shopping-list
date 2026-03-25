import { cn } from "@/lib/utils";

interface CategoryIconProps {
  icon?: string | null;
  color?: string | null;
  name: string;
  className?: string;
}

export function CategoryIcon({ icon, color, name, className }: CategoryIconProps) {
  return (
    <span
      className={cn(
        "inline-flex h-6 w-6 items-center justify-center rounded-full text-xs",
        className
      )}
      style={{ backgroundColor: color ? `${color}20` : undefined }}
      title={name}
    >
      {icon || name.charAt(0).toUpperCase()}
    </span>
  );
}
