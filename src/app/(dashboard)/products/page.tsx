"use client"

import { useState } from 'react'
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Download,
  Package,
  ExternalLink,
  Edit,
  Trash2
} from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { toast } from "sonner"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { useProducts, useCreateProduct } from '@/hooks/use-products'
import { Product } from '@/lib/types'

const mockProducts = [
  { id: '1', name: 'Steel Rod (12mm)', sku: 'SR-012', category: 'Construction', stock: 450, uom: 'pcs', threshold: 50, status: 'In Stock' },
  { id: '2', name: 'Cement Bag (50kg)', sku: 'CB-050', category: 'Construction', stock: 120, uom: 'bags', threshold: 100, status: 'Low Stock' },
  { id: '3', name: 'Copper Wire (rolls)', sku: 'CW-100', category: 'Electrical', stock: 0, uom: 'rolls', threshold: 10, status: 'Out of Stock' },
  { id: '4', name: 'Paint (White, 20L)', sku: 'P-W020', category: 'Finishing', stock: 65, uom: 'buckets', threshold: 20, status: 'In Stock' },
]

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const { data: dbProducts, isLoading } = useProducts()
  
  const allProducts = dbProducts && dbProducts.length > 0 ? dbProducts : mockProducts
  const products = allProducts.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-outfit">Products</h2>
          <p className="text-slate-500">Manage and track your entire inventory collection.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
          <AddProductDialog />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between bg-slate-50/50">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Search by name or SKU..." 
              className="pl-10 bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger render={
                <button className="flex items-center justify-center w-10 h-10 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer bg-white outline-none focus:ring-2 focus:ring-blue-500/20">
                  <Filter className="w-4 h-4 text-slate-600" />
                </button>
              } />
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer">All Products</DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer text-green-600">In Stock</DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer text-amber-600">Low Stock</DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer text-red-600">Out of Stock</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="w-[100px]">Image</TableHead>
              <TableHead>Product Details</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Current Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id} className="hover:bg-slate-50/80 transition-colors group">
                <TableCell>
                  <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center border border-slate-200 group-hover:bg-slate-200 transition-colors">
                    <Package className="w-6 h-6 text-slate-400" />
                  </div>
                </TableCell>
                <TableCell>
                  <div className="font-semibold text-slate-900">{product.name}</div>
                  <div className="text-xs text-slate-500 font-mono tracking-wider">{product.sku}</div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-slate-100 text-slate-600 border-none font-medium">
                    {product.category}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-900">{product.stock}</span>
                    <span className="text-xs text-slate-500 uppercase">{product.uom}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <StatusBadge status={product.status} />
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger render={
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer border-none bg-transparent outline-none flex items-center justify-center ml-auto">
                        <MoreVertical className="w-4 h-4 text-slate-500" />
                      </button>
                    } />
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem className="gap-2 cursor-pointer" onClick={() => toast.info(`Viewing details for ${product.name}`)}>
                        <ExternalLink className="w-4 h-4" /> View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2 cursor-pointer" onClick={() => toast.success(`Opening edit form for ${product.name}`)}>
                        <Edit className="w-4 h-4" /> Edit Product
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="gap-2 cursor-pointer text-red-600" onClick={() => toast.error(`Deleting ${product.name}`)}>
                        <Trash2 className="w-4 h-4" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  switch (status) {
    case 'In Stock':
      return <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none px-3 font-semibold">In Stock</Badge>
    case 'Low Stock':
      return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-none px-3 font-semibold">Low Stock</Badge>
    case 'Out of Stock':
      return <Badge className="bg-red-100 text-red-700 hover:bg-red-100 border-none px-3 font-semibold">Out of Stock</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

function AddProductDialog() {
  const [open, setOpen] = useState(false)
  const mutation = useCreateProduct()
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    sku: '',
    category: '',
    stock: 0,
    uom: 'pcs'
  })

  const handleSubmit = async () => {
    if (!formData.name || !formData.sku) return
    mutation.mutate(formData, {
      onSuccess: () => {
        setOpen(false)
        setFormData({ name: '', sku: '', category: '', stock: 0, uom: 'pcs' })
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg shadow-blue-500/20 active:scale-95 transition-all text-sm cursor-pointer border-none outline-none">
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      } />
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none shadow-2xl">
        <DialogHeader className="p-6 bg-slate-50 border-b border-slate-100">
          <DialogTitle className="text-xl font-bold font-outfit">Add New Product</DialogTitle>
          <DialogDescription>Enter the basic information for your new inventory item.</DialogDescription>
        </DialogHeader>
        <div className="p-6 space-y-4 text-slate-900">
          <div className="space-y-2 text-left">
            <Label htmlFor="name">Product Name</Label>
            <Input 
              id="name" 
              placeholder="e.g. Steel Rod (12mm)" 
              className="bg-slate-50/50"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4 text-left">
            <div className="space-y-2">
              <Label htmlFor="sku">SKU Code</Label>
              <Input 
                id="sku" 
                placeholder="AUTO-GEN" 
                className="bg-slate-50/50"
                value={formData.sku}
                onChange={(e) => setFormData({...formData, sku: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select onValueChange={(val: string | null) => setFormData({...formData, category: val || ''})}>
                <SelectTrigger className="bg-slate-50/50">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Construction">Construction</SelectItem>
                  <SelectItem value="Electrical">Electrical</SelectItem>
                  <SelectItem value="Finishing">Finishing</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-left">
            <div className="space-y-2">
              <Label htmlFor="stock">Initial Stock</Label>
              <Input 
                id="stock" 
                type="number" 
                className="bg-slate-50/50"
                value={formData.stock}
                onChange={(e) => setFormData({...formData, stock: parseInt(e.target.value) || 0})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="uom">Unit of Measure</Label>
              <Input 
                id="uom" 
                placeholder="e.g. pcs, bags" 
                className="bg-slate-50/50"
                value={formData.uom}
                onChange={(e) => setFormData({...formData, uom: e.target.value})}
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <DialogClose>
               <button className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 font-medium text-sm transition-colors cursor-pointer">Cancel</button>
            </DialogClose>
            <button 
              onClick={handleSubmit}
              disabled={mutation.isPending}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded-lg font-bold text-sm transition-colors cursor-pointer border-none disabled:opacity-50"
            >
              {mutation.isPending ? 'Saving...' : 'Save Product'}
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}



