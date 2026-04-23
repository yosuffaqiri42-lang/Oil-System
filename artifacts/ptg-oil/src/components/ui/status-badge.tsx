import { Badge } from "./badge";
import { ContractStatus, DispatchStatus } from "@workspace/api-client-react";
import { InventoryMovementDirection } from "@workspace/api-client-react";

export function ContractStatusBadge({ status }: { status: ContractStatus }) {
  const map: Record<ContractStatus, { label: string; variant: "default" | "secondary" | "destructive" | "outline" | "success" }> = {
    draft: { label: "پیشنویس", variant: "secondary" },
    active: { label: "فعال", variant: "success" },
    completed: { label: "تکمیل شده", variant: "default" },
    cancelled: { label: "لغو شده", variant: "destructive" },
  };

  const config = map[status] || { label: status, variant: "outline" };

  return (
    <Badge 
      variant={config.variant as any} 
      className={config.variant === "success" ? "bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 border-emerald-200" : ""}
    >
      {config.label}
    </Badge>
  );
}

export function DispatchStatusBadge({ status }: { status: DispatchStatus }) {
  const map: Record<DispatchStatus, { label: string; variant: "default" | "secondary" | "destructive" | "outline" | "success" }> = {
    planned: { label: "برنامه‌ریزی شده", variant: "secondary" },
    in_transit: { label: "در حال ارسال", variant: "default" },
    delivered: { label: "تحویل داده شده", variant: "success" },
    cancelled: { label: "لغو شده", variant: "destructive" },
  };

  const config = map[status] || { label: status, variant: "outline" };

  return (
    <Badge 
      variant={config.variant as any}
      className={config.variant === "success" ? "bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 border-emerald-200" : ""}
    >
      {config.label}
    </Badge>
  );
}

export function MovementDirectionBadge({ direction }: { direction: InventoryMovementDirection }) {
  if (direction === "in") {
    return <Badge variant="outline" className="bg-emerald-500/10 text-emerald-700 border-emerald-200">ورود (In)</Badge>;
  }
  return <Badge variant="outline" className="bg-rose-500/10 text-rose-700 border-rose-200">خروج (Out)</Badge>;
}
