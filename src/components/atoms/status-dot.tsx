import { cn } from "@/lib/utils";

const statusColors = {
  ACTIVE: "bg-green-500",
  COMPLETED: "bg-blue-500",
  ARCHIVED: "bg-gray-400",
};

interface StatusDotProps {
  status: "ACTIVE" | "COMPLETED" | "ARCHIVED";
  className?: string;
}

export function StatusDot({ status, className }: StatusDotProps) {
  return (
    <span
      className={cn("inline-block h-2 w-2 rounded-full", statusColors[status], className)}
    />
  );
}
