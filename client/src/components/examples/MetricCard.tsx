import { MetricCard } from "../MetricCard";
import { Users } from "lucide-react";

export default function MetricCardExample() {
  return (
    <MetricCard
      label="Total Customers"
      value={156}
      trend={{ value: 12, direction: "up" }}
      timeframe="This month"
      icon={<Users className="h-4 w-4" />}
    />
  );
}
