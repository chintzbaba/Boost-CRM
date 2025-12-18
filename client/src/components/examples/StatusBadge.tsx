import { StatusBadge } from "../StatusBadge";

export default function StatusBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusBadge status="active" />
      <StatusBadge status="expiring" />
      <StatusBadge status="expired" />
      <StatusBadge status="in-stock" />
      <StatusBadge status="low-stock" />
      <StatusBadge status="out-of-stock" />
      <StatusBadge status="paid" />
      <StatusBadge status="pending" />
      <StatusBadge status="overdue" />
    </div>
  );
}
