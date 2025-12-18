import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "./StatusBadge";
import { AlertTriangle } from "lucide-react";

interface AlertItem {
  id: string;
  productName: string;
  sku: string;
  currentStock: number;
  threshold: number;
}

interface InventoryAlertsProps {
  alerts: AlertItem[];
}

export function InventoryAlerts({ alerts }: InventoryAlertsProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          <CardTitle className="text-lg font-semibold">Inventory Alerts</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        {alerts.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            All inventory levels are healthy
          </p>
        ) : (
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-center justify-between gap-4 py-2 border-b last:border-0"
                data-testid={`alert-${alert.id}`}
              >
                <div className="min-w-0">
                  <p className="font-medium truncate">{alert.productName}</p>
                  <p className="text-xs text-muted-foreground font-mono">
                    {alert.sku}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium">
                    {alert.currentStock} / {alert.threshold}
                  </span>
                  <StatusBadge
                    status={alert.currentStock === 0 ? "out-of-stock" : "low-stock"}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
