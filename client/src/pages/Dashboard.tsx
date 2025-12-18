import { useState } from "react";
import { MetricCard } from "@/components/MetricCard";
import { ActivityFeed } from "@/components/ActivityFeed";
import { InventoryAlerts } from "@/components/InventoryAlerts";
import { Users, Package, FileText, Shield, DollarSign, TrendingUp } from "lucide-react";

// todo: remove mock functionality
const mockActivities = [
  { id: "1", type: "invoice" as const, description: "Invoice #INV-2024-001 created for Tech Corp", timestamp: "2 hours ago" },
  { id: "2", type: "customer" as const, description: "New customer John Smith added", timestamp: "4 hours ago" },
  { id: "3", type: "product" as const, description: "Stock updated for Dell XPS 15", timestamp: "5 hours ago" },
  { id: "4", type: "warranty" as const, description: "Warranty claim processed for HP Pavilion", timestamp: "1 day ago" },
  { id: "5", type: "invoice" as const, description: "Invoice #INV-2024-002 marked as paid", timestamp: "1 day ago" },
];

// todo: remove mock functionality
const mockAlerts = [
  { id: "1", productName: "Logitech MX Master 3", sku: "ACC-MX3-001", currentStock: 2, threshold: 5 },
  { id: "2", productName: "Samsung 970 EVO 1TB", sku: "CMP-SSD-970", currentStock: 0, threshold: 10 },
  { id: "3", productName: "USB-C Hub Adapter", sku: "ACC-HUB-USB", currentStock: 3, threshold: 8 },
];

export default function Dashboard() {
  // todo: remove mock functionality - replace with real API calls
  const [metrics] = useState({
    totalCustomers: 156,
    customersTrend: { value: 12, direction: "up" as const },
    totalProducts: 324,
    productsTrend: { value: 8, direction: "up" as const },
    pendingInvoices: 23,
    invoicesTrend: { value: 5, direction: "down" as const },
    activeWarranties: 89,
    warrantiesTrend: { value: 3, direction: "up" as const },
    monthlyRevenue: 45680,
    revenueTrend: { value: 18, direction: "up" as const },
    averageOrder: 342,
    orderTrend: { value: 7, direction: "up" as const },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold" data-testid="text-page-title">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back to LaptoBoost CRM</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <MetricCard
          label="Customers"
          value={metrics.totalCustomers}
          trend={metrics.customersTrend}
          timeframe="This month"
          icon={<Users className="h-4 w-4" />}
        />
        <MetricCard
          label="Products"
          value={metrics.totalProducts}
          trend={metrics.productsTrend}
          timeframe="In inventory"
          icon={<Package className="h-4 w-4" />}
        />
        <MetricCard
          label="Pending Invoices"
          value={metrics.pendingInvoices}
          trend={metrics.invoicesTrend}
          timeframe="Awaiting payment"
          icon={<FileText className="h-4 w-4" />}
        />
        <MetricCard
          label="Active Warranties"
          value={metrics.activeWarranties}
          trend={metrics.warrantiesTrend}
          timeframe="Currently active"
          icon={<Shield className="h-4 w-4" />}
        />
        <MetricCard
          label="Revenue"
          value={`$${metrics.monthlyRevenue.toLocaleString()}`}
          trend={metrics.revenueTrend}
          timeframe="This month"
          icon={<DollarSign className="h-4 w-4" />}
        />
        <MetricCard
          label="Avg. Order"
          value={`$${metrics.averageOrder}`}
          trend={metrics.orderTrend}
          timeframe="Per transaction"
          icon={<TrendingUp className="h-4 w-4" />}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ActivityFeed activities={mockActivities} />
        <InventoryAlerts alerts={mockAlerts} />
      </div>
    </div>
  );
}
