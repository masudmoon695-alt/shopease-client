import { Check, ClipboardList, Home, Package, Truck, X } from "lucide-react";

const STEPS = [
  { key: "placed", label: "Placed", icon: ClipboardList },
  { key: "confirmed", label: "Confirmed", icon: Check },
  { key: "packed", label: "Packed", icon: Package },
  { key: "shipped", label: "Shipped", icon: Truck },
  { key: "delivered", label: "Delivered", icon: Home },
];

const STATUS_ORDER: Record<string, number> = {
  placed: 0,
  pending: 0,
  confirmed: 1,
  packed: 2,
  shipped: 3,
  delivered: 4,
};

interface OrderTimelineProps {
  status: string;
  cancelled?: boolean;
  cancelledAt?: string;
  cancelledReason?: string;
  timestamps?: Partial<Record<string, string>>;
}

export function OrderTimeline({ status, cancelled, cancelledAt, cancelledReason, timestamps }: OrderTimelineProps) {
  const normalized = (status ?? "placed").toLowerCase();
  const currentIndex = cancelled ? -1 : STATUS_ORDER[normalized] ?? 0;

  if (cancelled) {
    return (
      <div className="rounded-2xl border border-danger/30 bg-danger/5 p-5">
        <div className="flex items-center gap-2 text-danger">
          <X className="size-5" />
          <p className="font-semibold">Order cancelled</p>
        </div>
        {cancelledReason ? <p className="mt-2 text-sm text-text-muted">{cancelledReason}</p> : null}
        {cancelledAt ? <p className="mt-1 text-xs text-text-muted">{cancelledAt}</p> : null}
      </div>
    );
  }

  return (
    <ol className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-0">
      {STEPS.map((step, index) => {
        const Icon = step.icon;
        const done = index < currentIndex;
        const current = index === currentIndex;
        const future = index > currentIndex;
        return (
          <li key={step.key} className="flex flex-1 items-start gap-3 sm:flex-col sm:items-center sm:text-center">
            <div className="flex items-center gap-3 sm:flex-col">
              <span className={`flex size-10 items-center justify-center rounded-full border-2 transition-colors ${done ? "border-success bg-success text-white" : current ? "border-primary bg-primary text-white" : "border-border bg-surface text-text-muted"}`}>
                <Icon className="size-5" />
              </span>
              <div>
                <p className={`text-sm font-semibold ${future ? "text-text-muted" : "text-foreground"}`}>{step.label}</p>
                {timestamps?.[step.key] ? <p className="text-xs text-text-muted">{timestamps[step.key]}</p> : null}
              </div>
            </div>
            {index < STEPS.length - 1 ? <span className={`hidden h-0.5 flex-1 sm:block ${done ? "bg-success" : "bg-border"}`} /> : null}
          </li>
        );
      })}
    </ol>
  );
}
