import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/DataTable";
import { SearchInput } from "@/components/SearchInput";
import { StatusBadge } from "@/components/StatusBadge";
import { MoreHorizontal, Eye, RefreshCw } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface Warranty {
  id: string;
  productName: string;
  productSku: string;
  customerName: string;
  purchaseDate: string;
  expiryDate: string;
  status: "active" | "expiring" | "expired";
  invoiceNumber: string;
}

// todo: remove mock functionality
const mockWarranties: Warranty[] = [
  { id: "1", productName: "Dell XPS 15", productSku: "LAP-DELL-XPS15", customerName: "John Smith", purchaseDate: "Jan 15, 2024", expiryDate: "Jan 15, 2026", status: "active", invoiceNumber: "INV-2024-001" },
  { id: "2", productName: "MacBook Pro 14", productSku: "LAP-MAC-PRO14", customerName: "Sarah Johnson", purchaseDate: "Mar 10, 2024", expiryDate: "Mar 10, 2025", status: "active", invoiceNumber: "INV-2024-015" },
  { id: "3", productName: "HP Pavilion Desktop", productSku: "DES-HP-PAV", customerName: "Mike Williams", purchaseDate: "Dec 20, 2023", expiryDate: "Dec 20, 2024", status: "expiring", invoiceNumber: "INV-2023-089" },
  { id: "4", productName: "Lenovo ThinkPad X1", productSku: "LAP-LEN-X1", customerName: "Emily Brown", purchaseDate: "Jun 05, 2023", expiryDate: "Jun 05, 2026", status: "active", invoiceNumber: "INV-2023-045" },
  { id: "5", productName: "Samsung 970 EVO 1TB", productSku: "CMP-SSD-970", customerName: "David Lee", purchaseDate: "Aug 15, 2019", expiryDate: "Aug 15, 2024", status: "expired", invoiceNumber: "INV-2019-102" },
  { id: "6", productName: "Logitech MX Master 3", productSku: "ACC-MX3-001", customerName: "John Smith", purchaseDate: "Oct 01, 2024", expiryDate: "Oct 01, 2026", status: "active", invoiceNumber: "INV-2024-078" },
  { id: "7", productName: "Corsair 16GB RAM Kit", productSku: "CMP-RAM-16G", customerName: "Sarah Johnson", purchaseDate: "Feb 20, 2020", expiryDate: "Feb 20, 2030", status: "active", invoiceNumber: "INV-2020-033" },
  { id: "8", productName: "USB-C Hub Adapter", productSku: "ACC-HUB-USB", customerName: "Mike Williams", purchaseDate: "Nov 30, 2023", expiryDate: "Nov 30, 2024", status: "expired", invoiceNumber: "INV-2023-112" },
];

const statuses = ["All", "Active", "Expiring", "Expired"];

export default function Warranties() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [warranties, setWarranties] = useState(mockWarranties);
  const [viewingWarranty, setViewingWarranty] = useState<Warranty | null>(null);
  const { toast } = useToast();

  const filteredWarranties = warranties.filter((w) => {
    const matchesSearch =
      w.productName.toLowerCase().includes(search.toLowerCase()) ||
      w.customerName.toLowerCase().includes(search.toLowerCase()) ||
      w.productSku.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || w.status === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const extendWarranty = (id: string) => {
    setWarranties(warranties.map(w => {
      if (w.id === id) {
        const currentExpiry = new Date(w.expiryDate);
        currentExpiry.setFullYear(currentExpiry.getFullYear() + 1);
        return {
          ...w,
          expiryDate: currentExpiry.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
          status: "active" as const,
        };
      }
      return w;
    }));
    const warranty = warranties.find(w => w.id === id);
    toast({ title: "Warranty extended", description: `Warranty for ${warranty?.productName} extended by 1 year.` });
  };

  const columns = [
    {
      key: "product",
      header: "Product",
      render: (warranty: Warranty) => (
        <div>
          <p className="font-medium">{warranty.productName}</p>
          <p className="text-xs text-muted-foreground font-mono">{warranty.productSku}</p>
        </div>
      ),
    },
    { key: "customerName", header: "Customer" },
    {
      key: "invoiceNumber",
      header: "Invoice",
      render: (warranty: Warranty) => (
        <span className="font-mono text-sm">{warranty.invoiceNumber}</span>
      ),
    },
    { key: "purchaseDate", header: "Purchase Date" },
    { key: "expiryDate", header: "Expiry Date" },
    {
      key: "status",
      header: "Status",
      render: (warranty: Warranty) => <StatusBadge status={warranty.status} />,
    },
    {
      key: "actions",
      header: "",
      className: "w-12",
      render: (warranty: Warranty) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" data-testid={`button-actions-${warranty.id}`}>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setViewingWarranty(warranty)}>
              <Eye className="h-4 w-4 mr-2" />
              View Details
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => extendWarranty(warranty.id)}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Extend Warranty
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  const activeCount = warranties.filter(w => w.status === "active").length;
  const expiringCount = warranties.filter(w => w.status === "expiring").length;
  const expiredCount = warranties.filter(w => w.status === "expired").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold" data-testid="text-page-title">Warranties</h1>
          <p className="text-muted-foreground">Track and manage product warranties</p>
        </div>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{activeCount} Active</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-amber-500" />
            <span>{expiringCount} Expiring</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-red-500" />
            <span>{expiredCount} Expired</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search warranties..."
          className="max-w-md flex-1"
        />
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[150px]" data-testid="select-status-filter">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            {statuses.map((status) => (
              <SelectItem key={status} value={status}>
                {status}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <DataTable
        columns={columns}
        data={filteredWarranties}
        testIdPrefix="warranty-row"
      />

      <Dialog open={!!viewingWarranty} onOpenChange={(open) => !open && setViewingWarranty(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Warranty Details</DialogTitle>
          </DialogHeader>
          {viewingWarranty && (
            <div className="space-y-4">
              <div className="grid gap-4 grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Product</p>
                  <p className="font-medium">{viewingWarranty.productName}</p>
                  <p className="text-xs text-muted-foreground font-mono">{viewingWarranty.productSku}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Customer</p>
                  <p className="font-medium">{viewingWarranty.customerName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Invoice</p>
                  <p className="font-mono">{viewingWarranty.invoiceNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <StatusBadge status={viewingWarranty.status} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Purchase Date</p>
                  <p>{viewingWarranty.purchaseDate}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Expiry Date</p>
                  <p>{viewingWarranty.expiryDate}</p>
                </div>
              </div>
              <div className="flex justify-end">
                <Button onClick={() => { extendWarranty(viewingWarranty.id); setViewingWarranty(null); }}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Extend Warranty
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
