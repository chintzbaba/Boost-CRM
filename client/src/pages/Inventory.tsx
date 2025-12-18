import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/DataTable";
import { SearchInput } from "@/components/SearchInput";
import { ProductForm } from "@/components/ProductForm";
import { StatusBadge } from "@/components/StatusBadge";
import { Plus, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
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
import { useToast } from "@/hooks/use-toast";

interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  lowStockThreshold: number;
  warrantyMonths: number;
}

// todo: remove mock functionality
const mockProducts: Product[] = [
  { id: "1", name: "Dell XPS 15", sku: "LAP-DELL-XPS15", category: "Laptops", price: 1499, stock: 15, lowStockThreshold: 5, warrantyMonths: 24 },
  { id: "2", name: "MacBook Pro 14", sku: "LAP-MAC-PRO14", category: "Laptops", price: 1999, stock: 8, lowStockThreshold: 5, warrantyMonths: 12 },
  { id: "3", name: "Samsung 970 EVO 1TB", sku: "CMP-SSD-970", category: "Components", price: 129, stock: 0, lowStockThreshold: 10, warrantyMonths: 60 },
  { id: "4", name: "Logitech MX Master 3", sku: "ACC-MX3-001", category: "Accessories", price: 99, stock: 2, lowStockThreshold: 5, warrantyMonths: 24 },
  { id: "5", name: "HP Pavilion Desktop", sku: "DES-HP-PAV", category: "Desktops", price: 899, stock: 12, lowStockThreshold: 3, warrantyMonths: 12 },
  { id: "6", name: "USB-C Hub Adapter", sku: "ACC-HUB-USB", category: "Accessories", price: 49, stock: 3, lowStockThreshold: 8, warrantyMonths: 12 },
  { id: "7", name: "Corsair 16GB RAM Kit", sku: "CMP-RAM-16G", category: "Components", price: 79, stock: 25, lowStockThreshold: 10, warrantyMonths: 120 },
  { id: "8", name: "Lenovo ThinkPad X1", sku: "LAP-LEN-X1", category: "Laptops", price: 1799, stock: 6, lowStockThreshold: 3, warrantyMonths: 36 },
];

const categories = ["All", "Laptops", "Desktops", "Components", "Accessories"];

export default function Inventory() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [formOpen, setFormOpen] = useState(false);
  const [products, setProducts] = useState(mockProducts);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const { toast } = useToast();

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  const getStockStatus = (stock: number, threshold: number) => {
    if (stock === 0) return "out-of-stock";
    if (stock <= threshold) return "low-stock";
    return "in-stock";
  };

  const handleAddProduct = (data: { name: string; sku: string; category: string; price: string; stock: string; lowStockThreshold?: string; warrantyMonths?: string }) => {
    const newProduct: Product = {
      id: Date.now().toString(),
      name: data.name,
      sku: data.sku,
      category: data.category,
      price: parseFloat(data.price),
      stock: parseInt(data.stock),
      lowStockThreshold: parseInt(data.lowStockThreshold || "5"),
      warrantyMonths: parseInt(data.warrantyMonths || "12"),
    };
    setProducts([newProduct, ...products]);
    toast({ title: "Product added", description: `${data.name} has been added to inventory.` });
  };

  const handleEditProduct = (data: { name: string; sku: string; category: string; price: string; stock: string; lowStockThreshold?: string; warrantyMonths?: string }) => {
    if (!editingProduct) return;
    setProducts(products.map(p => 
      p.id === editingProduct.id 
        ? { 
            ...p, 
            name: data.name, 
            sku: data.sku, 
            category: data.category, 
            price: parseFloat(data.price),
            stock: parseInt(data.stock),
            lowStockThreshold: parseInt(data.lowStockThreshold || "5"),
            warrantyMonths: parseInt(data.warrantyMonths || "12"),
          }
        : p
    ));
    setEditingProduct(null);
    toast({ title: "Product updated", description: `${data.name} has been updated.` });
  };

  const handleDeleteProduct = (id: string) => {
    const product = products.find(p => p.id === id);
    setProducts(products.filter(p => p.id !== id));
    toast({ title: "Product deleted", description: `${product?.name} has been removed from inventory.` });
  };

  const columns = [
    {
      key: "name",
      header: "Product",
      render: (product: Product) => (
        <div>
          <p className="font-medium">{product.name}</p>
          <p className="text-xs text-muted-foreground font-mono">{product.sku}</p>
        </div>
      ),
    },
    { key: "category", header: "Category" },
    {
      key: "price",
      header: "Price",
      className: "text-right",
      render: (product: Product) => (
        <span className="font-medium">${product.price.toLocaleString()}</span>
      ),
    },
    {
      key: "stock",
      header: "Stock",
      className: "text-right",
      render: (product: Product) => (
        <div className="flex items-center justify-end gap-2">
          <span className="font-medium">{product.stock}</span>
          <StatusBadge status={getStockStatus(product.stock, product.lowStockThreshold)} />
        </div>
      ),
    },
    {
      key: "warranty",
      header: "Warranty",
      render: (product: Product) => (
        <span className="text-muted-foreground">{product.warrantyMonths} months</span>
      ),
    },
    {
      key: "actions",
      header: "",
      className: "w-12",
      render: (product: Product) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" data-testid={`button-actions-${product.id}`}>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => { setEditingProduct(product); setFormOpen(true); }}>
              <Pencil className="h-4 w-4 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="text-destructive"
              onClick={() => handleDeleteProduct(product.id)}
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
          <h1 className="text-2xl font-semibold" data-testid="text-page-title">Inventory</h1>
          <p className="text-muted-foreground">Manage products and stock levels</p>
        </div>
        <Button onClick={() => { setEditingProduct(null); setFormOpen(true); }} data-testid="button-add-product">
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </Button>
      </div>

      <div className="flex flex-wrap gap-4">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search products..."
          className="max-w-md flex-1"
        />
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-[180px]" data-testid="select-category-filter">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <DataTable
        columns={columns}
        data={filteredProducts}
        testIdPrefix="product-row"
      />

      <ProductForm
        open={formOpen}
        onOpenChange={(open) => { setFormOpen(open); if (!open) setEditingProduct(null); }}
        onSubmit={editingProduct ? handleEditProduct : handleAddProduct}
        initialData={editingProduct ? {
          name: editingProduct.name,
          sku: editingProduct.sku,
          category: editingProduct.category,
          price: editingProduct.price.toString(),
          stock: editingProduct.stock.toString(),
          lowStockThreshold: editingProduct.lowStockThreshold.toString(),
          warrantyMonths: editingProduct.warrantyMonths.toString(),
        } : undefined}
        isEditing={!!editingProduct}
      />
    </div>
  );
}
