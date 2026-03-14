"use client"

import { useState } from 'react'
import { 
  Plus, 
  Search, 
  Filter, 
  Send, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  FileText,
  MoreVertical,
  ExternalLink,
  ArrowUpRight,
  PackageCheck,
  MapPin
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

const deliveries = [
  { 
    id: 'DEL-2024-015', 
    customer: 'Constructo Corp', 
    warehouse: 'Main DC', 
    date: '2024-03-13', 
    dest: 'Site A - Downtown',
    status: 'Shipped',
    method: 'Local Truck'
  },
  { 
    id: 'DEL-2024-016', 
    customer: 'BuildRight Group', 
    warehouse: 'Secondary Storage', 
    date: '2024-03-14', 
    dest: 'Industrial Park',
    status: 'Pending',
    method: 'Third-party Logistics'
  },
  { 
    id: 'DEL-2024-017', 
    customer: 'Apex Finishing', 
    warehouse: 'Main DC', 
    date: '2024-03-14', 
    dest: 'Northern Warehouse',
    status: 'Delivered',
    method: 'Local Truck'
  },
]

export default function DeliveriesPage() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-outfit">Deliveries</h2>
          <p className="text-slate-500">Manage outbound shipments and dispatch operations.</p>
        </div>
        <div className="flex items-center gap-3">
          <CreateDeliveryDialog />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between bg-slate-50/50">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Search deliveries..." 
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
                <DropdownMenuItem className="cursor-pointer">All Deliveries</DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">Shipped</DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">Pending</DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">Delivered</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="w-[150px]">Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Route / Destination</TableHead>
              <TableHead>Exp. Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {deliveries.map((delivery) => (
              <TableRow key={delivery.id} className="hover:bg-slate-50/80 transition-colors group">
                <TableCell className="font-bold text-blue-600 font-mono">
                  {delivery.id}
                </TableCell>
                <TableCell>
                  <div className="font-semibold text-slate-900">{delivery.customer}</div>
                  <div className="text-xs text-slate-400 font-medium uppercase">{delivery.method}</div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 text-sm">
                      <ArrowUpRight className="w-3 h-3 text-red-500" />
                      <span className="font-medium text-slate-600">From: {delivery.warehouse}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                      <MapPin className="w-3 h-3" />
                      <span>{delivery.dest}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-slate-500">
                  {delivery.date}
                </TableCell>
                <TableCell>
                  <StatusBadge status={delivery.status} />
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger render={
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer border-none bg-transparent outline-none flex items-center justify-center ml-auto">
                        <MoreVertical className="w-4 h-4 text-slate-500" />
                      </button>
                    } />
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem className="gap-2 cursor-pointer font-medium" onClick={() => toast.success(`Shipping order ${delivery.id}`)}>
                        <ExternalLink className="w-4 h-4" /> Ship Order
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2 cursor-pointer" onClick={() => toast.info(`Printing delivery note for ${delivery.id}`)}>
                        <FileText className="w-4 h-4" /> Delivery Note
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="gap-2 cursor-pointer text-red-600" onClick={() => toast.error(`Cancelling order ${delivery.id}`)}>
                        Cancel Order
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
    case 'Shipped':
      return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none px-3 font-semibold">In Transit</Badge>
    case 'Pending':
      return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-none px-3 font-semibold">Pending</Badge>
    case 'Delivered':
      return <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none px-3 font-semibold">Delivered</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

function CreateDeliveryDialog() {
  return (
    <Dialog>
      <DialogTrigger render={
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg shadow-blue-500/20 active:scale-95 transition-all text-sm cursor-pointer border-none outline-none">
          <Plus className="w-4 h-4" />
          Create Shipment
        </button>
      } />
      <DialogContent className="sm:max-w-[550px] p-0 overflow-hidden border-none shadow-2xl">
        <DialogHeader className="p-6 bg-slate-50 border-b border-slate-100">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-blue-100 rounded-lg">
                <Send className="w-5 h-5 text-blue-600" />
             </div>
             <div>
                <DialogTitle className="text-xl font-bold font-outfit">New Outbound Delivery</DialogTitle>
                <DialogDescription>Create a dispatch order for customer shipping.</DialogDescription>
             </div>
          </div>
        </DialogHeader>
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <Label>Customer / Client</Label>
            <Input placeholder="Search for customer..." className="bg-slate-50/50" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Source Warehouse</Label>
              <Select>
                <SelectTrigger className="bg-slate-50/50">
                  <SelectValue placeholder="Dispatch from..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="main">Main DC</SelectItem>
                  <SelectItem value="secondary">Secondary Storage</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Shipping Method</Label>
              <Select>
                <SelectTrigger className="bg-slate-50/50">
                  <SelectValue placeholder="Select Method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="truck">Company Truck</SelectItem>
                  <SelectItem value="courier">DHL / Fedex</SelectItem>
                  <SelectItem value="pickup">Customer Pickup</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>Delivery Destination</Label>
            <Input placeholder="Enter full delivery address" className="bg-slate-50/50" />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <DialogClose>
               <button className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 font-medium text-sm transition-colors cursor-pointer">Cancel</button>
            </DialogClose>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded-lg font-bold text-sm transition-colors cursor-pointer border-none shadow-md shadow-blue-500/10">
              Create Order
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
