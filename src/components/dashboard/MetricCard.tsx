import type { LucideIcon } from "lucide-react";
import { Card } from "../../components/ui/card";
import { cn } from "../../lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  variant?: "default" | "success" | "warning";
}

export const MetricCard = ({ title, value, icon: Icon, trend, variant = "default" }: MetricCardProps) => {
  const variantClasses = {
    default: "bg-primary/10 text-primary",
    success: "bg-clinical-success/10 text-clinical-success",
    warning: "bg-clinical-warning/10 text-clinical-warning",
  };

  return (
    <Card className="p-6 border border-border hover:shadow-lg transition-all">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-foreground mb-2">{value}</h3>
          {trend && (
            <p className={cn(
              "text-sm font-medium",
              trend.isPositive ? "text-clinical-success" : "text-destructive"
            )}>
              {trend.value}
            </p>
          )}
        </div>
        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", variantClasses[variant])}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </Card>
  );
};