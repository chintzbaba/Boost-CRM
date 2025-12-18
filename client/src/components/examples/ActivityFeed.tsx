import { ActivityFeed } from "../ActivityFeed";

const activities = [
  { id: "1", type: "invoice" as const, description: "Invoice #INV-2024-001 created", timestamp: "2 hours ago" },
  { id: "2", type: "customer" as const, description: "New customer added", timestamp: "4 hours ago" },
  { id: "3", type: "product" as const, description: "Stock updated for Dell XPS", timestamp: "5 hours ago" },
];

export default function ActivityFeedExample() {
  return <ActivityFeed activities={activities} />;
}
