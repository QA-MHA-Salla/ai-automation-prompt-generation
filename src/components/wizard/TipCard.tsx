import { Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";

interface TipCardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function TipCard({ title = "Pro Tip", children, className }: TipCardProps) {
  return (
    <div
      className={cn(
        "flex gap-3 p-4 rounded-lg bg-accent/50 border border-accent",
        className
      )}
    >
      <div className="flex-shrink-0">
        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
          <Lightbulb className="w-4 h-4 text-accent-foreground" />
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium text-accent-foreground">{title}</p>
        <div className="text-sm text-muted-foreground">{children}</div>
      </div>
    </div>
  );
}
