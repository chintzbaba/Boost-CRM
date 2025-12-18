import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/DataTable";
import { SearchInput } from "@/components/SearchInput";
import { InvoiceForm } from "@/components/InvoiceForm";
import { StatusBadge } from "@/components/StatusBadge";
import { Plus, MoreHorizontal, Eye, CheckCircle, FileText } from "lucide-react";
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
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface InvoiceItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
}

interface Invoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  customerName: string;
  items: InvoiceItem[];
  total: number;
  status: "paid" | "pending" | "overdue";
  createdAt: string;
  dueDate: string;
}

// todo: remove mock functionality
const mockInvoices: Invoice[] = [
  { id: "1", invoiceNumber: "INV-2024-001", customerId: "1", customerName: "John Smith", items: [{ productId: "1", productName: "Dell XPS 15", quantity: 2, price: 1499 }], total: 2998, status: "paid", createdAt: "Dec 15, 2024", dueDate: "Dec 30, 2024" },
  { id: "2", invoiceNumber: "INV-2024-002", customerId: "2", customerName: "Sarah Johnson", items: [{ productId: "2", productName: "MacBook Pro 14", quantity: 1, price: 1999 }], total: 1999, status: "pending", createdAt: "Dec 14, 2024", dueDate: "Dec 29, 2024" },
  { id: "3", invoiceNumber: "INV-2024-003", customerId: "3", customerName: "Mike Williams", items: [{ productId: "5", productName: "HP Pavilion Desktop", quantity: 3, price: 899 }], total: 2697, status: "overdue", createdAt: "Nov 28, 2024", dueDate: "Dec 13, 2024" },
  { id: "4", invoiceNumber: "INV-2024-004", customerId: "4", customerName: "Emily Brown", items: [{ productId: "4", productName: "Logitech MX Master 3", quantity: 5, price: 99 }], total: 495, status: "paid", createdAt: "Dec 10, 2024", dueDate: "Dec 25, 2024" },
  { id: "5", invoiceNumber: "INV-2024-005", customerId: "5", customerName: "David Lee", items: [{ productId: "8", productName: "Lenovo ThinkPad X1", quantity: 4, price: 1799 }], total: 7196, status: "pending", createdAt: "Dec 12, 2024", dueDate: "Dec 27, 2024" },
];

// todo: remove mock functionality
const mockCustomers = [
  { id: "1", name: "John Smith" },
  { id: "2", name: "Sarah Johnson" },
  { id: "3", name: "Mike Williams" },
  { id: "4", name: "Emily Brown" },
  { id: "5", name: "David Lee" },
];

// todo: remove mock functionality
const mockProducts = [
  { id: "1", name: "Dell XPS 15", price: 1499 },
  { id: "2", name: "MacBook Pro 14", price: 1999 },
  { id: "3", name: "Samsung 970 EVO 1TB", price: 129 },
  { id: "4", name: "Logitech MX Master 3", price: 99 },
  { id: "5", name: "HP Pavilion Desktop", price: 899 },
  { id: "6", name: "USB-C Hub Adapter", price: 49 },
  { id: "7", name: "Corsair 16GB RAM Kit", price: 79 },
  { id: "8", name: "Lenovo ThinkPad X1", price: 1799 },
];

const statuses = ["All", "Paid", "Pending", "Overdue"];

export default function Invoices() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [formOpen, setFormOpen] = useState(false);
  const [invoices, setInvoices] = useState(mockInvoices);
  const [viewingInvoice, setViewingInvoice] = useState<Invoice | null>(null);
  const { toast } = useToast();

  const filteredInvoices = invoices.filter((inv) => {
    const matchesSearch =
      inv.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
      inv.customerName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || inv.status === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const handleCreateInvoice = (data: { customerId: string; dueDate: string; items: InvoiceItem[] }) => {
    const customer = mockCustomers.find(c => c.id === data.customerId);
    const total = data.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const newInvoice: Invoice = {
      id: Date.now().toString(),
      invoiceNumber: `INV-2024-${String(invoices.length + 1).padStart(3, "0")}`,
      customerId: data.customerId,
      customerName: customer?.name || "Unknown",
      items: data.items,
      total,
      status: "pending",
      createdAt: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      dueDate: new Date(data.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    };
    setInvoices([newInvoice, ...invoices]);
    toast({ title: "Invoice created", description: `${newInvoice.invoiceNumber} has been created.` });
  };

  const markAsPaid = (id: string) => {
    setInvoices(invoices.map(inv => 
      inv.id === id ? { ...inv, status: "paid" as const } : inv
    ));
    const invoice = invoices.find(inv => inv.id === id);
    toast({ title: "Invoice marked as paid", description: `${invoice?.invoiceNumber} has been marked as paid.` });
  };

  const columns = [
    {
      key: "invoiceNumber",
      header: "Invoice",
      render: (invoice: Invoice) => (
        <span className="font-mono font-medium">{invoice.invoiceNumber}</span>
      ),
    },
    { key: "customerName", header: "Customer" },
    {
      key: "total",
      header: "Amount",
      className: "text-right",
      render: (invoice: Invoice) => (
        <span className="font-medium">${invoice.total.toLocaleString()}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (invoice: Invoice) => <StatusBadge status={invoice.status} />,
    },
    { key: "createdAt", header: "Created" },
    { key: "dueDate", header: "Due Date" },
    {
      key: "actions",
      header: "",
      className: "w-12",
      render: (invoice: Invoice) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" data-testid={`button-actions-${invoice.id}`}>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setViewingInvoice(invoice)}>
              <Eye className="h-4 w-4 mr-2" />
              View Details
            </DropdownMenuItem>
            {invoice.status !== "paid" && (
              <DropdownMenuItem onClick={() => markAsPaid(invoice.id)}>
                <CheckCircle className="h-4 w-4 mr-2" />
                Mark as Paid
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold" data-testid="text-page-title">Invoices</h1>
          <p className="text-muted-foreground">Create and manage customer invoices</p>
        </div>
        <Button onClick={() => setFormOpen(true)} data-testid="button-create-invoice">
          <Plus className="h-4 w-4 mr-2" />
          Create Invoice
        </Button>
      </div>

      <div className="flex flex-wrap gap-4">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search invoices..."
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
        data={filteredInvoices}
        testIdPrefix="invoice-row"
      />

      <InvoiceForm
        open={formOpen}
        onOpenChange={setFormOpen}
        onSubmit={handleCreateInvoice}
        customers={mockCustomers}
        products={mockProducts}
      />

      <Dialog open={!!viewingInvoice} onOpenChange={(open) => !open && setViewingInvoice(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {viewingInvoice?.invoiceNumber}
            </DialogTitle>
          </DialogHeader>
          {viewingInvoice && (
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Customer</p>
                  <p className="font-medium">{viewingInvoice.customerName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <StatusBadge status={viewingInvoice.status} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Created</p>
                  <p>{viewingInvoice.createdAt}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Due Date</p>
                  <p>{viewingInvoice.dueDate}</p>
                </div>
              </div>
              <Card>
                <CardContent className="p-4">
                  <h4 className="text-sm font-medium mb-3">Items</h4>
                  <div className="space-y-2">
                    {viewingInvoice.items.map((item, index) => (
                      <div key={index} className="flex justify-between py-2 border-b last:border-0">
                        <div>
                          <p className="font-medium">{item.productName}</p>
                          <p className="text-sm text-muted-foreground">
                            ${item.price.toFixed(2)} x {item.quantity}
                          </p>
                        </div>
                        <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                    <div className="flex justify-between pt-2 font-semibold text-lg">
                      <span>Total</span>
                      <span>${viewingInvoice.total.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
