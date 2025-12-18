import { InventoryAlerts } from "../InventoryAlerts";

const alerts = [
  { id: "1", productName: "Logitech MX Master 3", sku: "ACC-MX3-001", currentStock: 2, threshold: 5 },
  { id: "2", productName: "Samsung 970 EVO 1TB", sku: "CMP-SSD-970", currentStock: 0, threshold: 10 },
];

export default function InventoryAlertsExample() {
  return <InventoryAlerts alerts={alerts} />;
}
