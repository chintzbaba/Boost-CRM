import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/DataTable";
import { SearchInput } from "@/components/SearchInput";
import { CustomerForm } from "@/components/CustomerForm";
import { Plus, Mail, Phone, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  totalPurchases: number;
  lastPurchase: string;
}

// todo: remove mock functionality
const mockCustomers: Customer[] = [
  { id: "1", name: "John Smith", email: "john@techcorp.com", phone: "(555) 123-4567", company: "Tech Corp", totalPurchases: 12450, lastPurchase: "Dec 15, 2024" },
  { id: "2", name: "Sarah Johnson", email: "sarah@designco.com", phone: "(555) 234-5678", company: "Design Co", totalPurchases: 8900, lastPurchase: "Dec 14, 2024" },
  { id: "3", name: "Mike Williams", email: "mike@startup.io", phone: "(555) 345-6789", company: "Startup Inc", totalPurchases: 15600, lastPurchase: "Dec 12, 2024" },
  { id: "4", name: "Emily Brown", email: "emily@consulting.com", phone: "(555) 456-7890", company: "Consulting Plus", totalPurchases: 6200, lastPurchase: "Dec 10, 2024" },
  { id: "5", name: "David Lee", email: "david@enterprise.net", phone: "(555) 567-8901", company: "Enterprise Solutions", totalPurchases: 22100, lastPurchase: "Dec 8, 2024" },
];

export default function Customers() {
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [customers, setCustomers] = useState(mockCustomers);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const { toast } = useToast();

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddCustomer = (data: { name: string; email: string; phone: string; company?: string }) => {
    const newCustomer: Customer = {
      id: Date.now().toString(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company || "",
      totalPurchases: 0,
      lastPurchase: "Never",
    };
    setCustomers([newCustomer, ...customers]);
    toast({ title: "Customer added", description: `${data.name} has been added successfully.` });
  };

  const handleEditCustomer = (data: { name: string; email: string; phone: string; company?: string }) => {
    if (!editingCustomer) return;
    setCustomers(customers.map(c => 
      c.id === editingCustomer.id 
        ? { ...c, name: data.name, email: data.email, phone: data.phone, company: data.company || "" }
        : c
    ));
    setEditingCustomer(null);
    toast({ title: "Customer updated", description: `${data.name} has been updated.` });
  };

  const handleDeleteCustomer = (id: string) => {
    const customer = customers.find(c => c.id === id);
    setCustomers(customers.filter(c => c.id !== id));
    toast({ title: "Customer deleted", description: `${customer?.name} has been removed.` });
  };

  const columns = [
    {
      key: "name",
      header: "Name",
      render: (customer: Customer) => (
        <div>
          <p className="font-medium">{customer.name}</p>
          <p className="text-xs text-muted-foreground">{customer.company}</p>
        </div>
      ),
    },
    {
      key: "email",
      header: "Contact",
      render: (customer: Customer) => (
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm">
            <Mail className="h-3 w-3 text-muted-foreground" />
            {customer.email}
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone className="h-3 w-3 text-muted-foreground" />
            {customer.phone}
          </div>
        </div>
      ),
    },
    {
      key: "totalPurchases",
      header: "Total Purchases",
      className: "text-right",
      render: (customer: Customer) => (
        <span className="font-medium">${customer.totalPurchases.toLocaleString()}</span>
      ),
    },
    {
      key: "lastPurchase",
      header: "Last Purchase",
      render: (customer: Customer) => (
        <span className="text-muted-foreground">{customer.lastPurchase}</span>
      ),
    },
    {
      key: "actions",
      header: "",
      className: "w-12",
      render: (customer: Customer) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" data-testid={`button-actions-${customer.id}`}>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => { setEditingCustomer(customer); setFormOpen(true); }}>
              <Pencil className="h-4 w-4 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="text-destructive"
              onClick={() => handleDeleteCustomer(customer.id)}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold" data-testid="text-page-title">Customers</h1>
          <p className="text-muted-foreground">Manage your customer database</p>
        </div>
        <Button onClick={() => { setEditingCustomer(null); setFormOpen(true); }} data-testid="button-add-customer">
          <Plus className="h-4 w-4 mr-2" />
          Add Customer
        </Button>
      </div>

      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder="Search customers..."
        className="max-w-md"
      />

      <DataTable
        columns={columns}
        data={filteredCustomers}
        testIdPrefix="customer-row"
      />

      <CustomerForm
        open={formOpen}
        onOpenChange={(open) => { setFormOpen(open); if (!open) setEditingCustomer(null); }}
        onSubmit={editingCustomer ? handleEditCustomer : handleAddCustomer}
        initialData={editingCustomer || undefined}
        isEditing={!!editingCustomer}
      />
    </div>
  );
}
