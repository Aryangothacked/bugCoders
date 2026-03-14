"use client"

import { useState } from 'react'
import { 
  Plus, 
  Search, 
  Filter, 
  Truck, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  FileText,
  MoreVertical,
  ExternalLink,
  ArrowDownLeft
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

const receipts = [
  { 
    id: 'REC-2024-001', 
    supplier: 'Global Steel Co.', 
    warehouse: 'Main DC', 
    date: '2024-03-12', 
    items: 12,
    status: 'Completed',
    priority: 'Normal'
  },
  { 
    id: 'REC-2024-002', 
    supplier: 'Industrial Supplies Ltd', 
    warehouse: 'Secondary Storage', 
    date: '2024-03-14', 
    items: 5,
    status: 'Ready',
    priority: 'High'
  },
  { 
    id: 'REC-2024-003', 
    supplier: 'Fastener World', 
    warehouse: 'Main DC', 
    date: '2024-03-15', 
    items: 8,
    status: 'Draft',
    priority: 'Low'
  },
]

export default function ReceiptsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-outfit">Receipts</h2>
          <p className="text-slate-500">Track and manage incoming goods from suppliers.</p>
        </div>
        <div className="flex items-center gap-3">
          <AddReceiptDialog />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between bg-slate-50/50">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Search receipts..." 
              className="pl-10 bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger render={
                <button className="flex items-center justify-center w-10 h-10 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer bg-white outline-none">
                  <Filter className="w-4 h-4 text-slate-600" />
                </button>
              } />
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer">All Receipts</DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">Completed</DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">Ready</DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">Draft</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="w-[150px]">Reference</TableHead>
              <TableHead>Supplier</TableHead>
              <TableHead>Destination</TableHead>
              <TableHead>Item Count</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {receipts.map((receipt) => (
              <TableRow key={receipt.id} className="hover:bg-slate-50/80 transition-colors group">
                <TableCell className="font-bold text-blue-600 font-mono">
                  {receipt.id}
                </TableCell>
                <TableCell>
                  <div className="font-semibold text-slate-900">{receipt.supplier}</div>
                  <div className="text-xs text-slate-400">Regular Vendor</div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <ArrowDownLeft className="w-3 h-3 text-green-500" />
                    <span className="text-sm">{receipt.warehouse}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="font-medium">
                    {receipt.items} items
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-slate-500">
                  {receipt.date}
                </TableCell>
                <TableCell>
                  <StatusBadge status={receipt.status} />
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger render={
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer border-none bg-transparent outline-none flex items-center justify-center ml-auto">
                        <MoreVertical className="w-4 h-4 text-slate-500" />
                      </button>
                    } />
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem className="gap-2 cursor-pointer font-medium" onClick={() => toast.info(`Viewing details for ${receipt.id}`)}>
                        <ExternalLink className="w-4 h-4" /> View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2 cursor-pointer" onClick={() => toast.success(`Finalized receipt ${receipt.id}`)}>
                        <CheckCircle2 className="w-4 h-4 text-green-500" /> Finalize Receipt
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="gap-2 cursor-pointer text-red-600" onClick={() => toast.error(`Deleted receipt ${receipt.id}`)}>
                        Delete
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
    case 'Completed':
      return <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none px-3 font-semibold">Completed</Badge>
    case 'Ready':
      return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none px-3 font-semibold">Ready</Badge>
    case 'Draft':
      return <Badge className="bg-slate-100 text-slate-600 hover:bg-slate-100 border-none px-3 font-semibold">Draft</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

function AddReceiptDialog() {
  return (
    <Dialog>
      <DialogTrigger render={
        <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg shadow-green-500/20 active:scale-95 transition-all text-sm cursor-pointer border-none outline-none">
          <Plus className="w-4 h-4" />
          Create Receipt
        </button>
      } />
      <DialogContent className="sm:max-w-[550px] p-0 overflow-hidden border-none shadow-2xl">
        <DialogHeader className="p-6 bg-slate-50 border-b border-slate-100">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-green-100 rounded-lg">
                <Truck className="w-5 h-5 text-green-600" />
             </div>
             <div>
                <DialogTitle className="text-xl font-bold font-outfit">New Goods Receipt</DialogTitle>
                <DialogDescription>Create a record for inbound goods arriving from a supplier.</DialogDescription>
             </div>
          </div>
        </DialogHeader>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Supplier</Label>
              <Select>
                <SelectTrigger className="bg-slate-50/50">
                  <SelectValue placeholder="Select Supplier" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="global-steel">Global Steel Co.</SelectItem>
                  <SelectItem value="industrial">Industrial Supplies</SelectItem>
                  <SelectItem value="fastener">Fastener World</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Destination Warehouse</Label>
              <Select>
                <SelectTrigger className="bg-slate-50/50">
                  <SelectValue placeholder="Select Warehouse" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="main">Main DC</SelectItem>
                  <SelectItem value="secondary">Secondary Storage</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Reference Number</Label>
              <Input placeholder="e.g. PO-9982" className="bg-slate-50/50" />
            </div>
            <div className="space-y-2">
              <Label>Arrival Date</Label>
              <Input type="date" className="bg-slate-50/50" />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Notes / Observations</Label>
            <textarea 
              className="w-full min-h-[100px] p-3 rounded-lg border border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-2 focus:ring-green-500/20 outline-none transition-all text-sm"
              placeholder="Damage reports, delivery person details..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <DialogClose>
               <button className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 font-medium text-sm transition-colors cursor-pointer">Cancel</button>
            </DialogClose>
            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-2 rounded-lg font-bold text-sm transition-colors cursor-pointer border-none shadow-md shadow-green-500/10">
              Generate Draft
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
