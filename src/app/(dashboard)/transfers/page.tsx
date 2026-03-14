"use client"

import { useState } from 'react'
import { 
  Plus, 
  Search, 
  Filter, 
  MoveHorizontal,
  ArrowRight,
  Warehouse,
  MoreVertical,
  CheckCircle2,
  Clock,
  ArrowRightLeft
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

const transfers = [
  { 
    id: 'TRF-001', 
    from: 'Main DC', 
    to: 'Secondary Storage', 
    items: 'Steel Rod x20', 
    status: 'In Transit',
    date: '2024-03-14'
  },
  { 
    id: 'TRF-002', 
    from: 'Secondary Storage', 
    to: 'Main DC', 
    items: 'Cement Bag x10', 
    status: 'Completed',
    date: '2024-03-13'
  },
]

export default function TransfersPage() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-outfit">Internal Transfers</h2>
          <p className="text-slate-500">Move products between warehouses and storage locations.</p>
        </div>
        <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg shadow-purple-500/20 active:scale-95 transition-all text-sm cursor-pointer border-none outline-none">
          <Plus className="w-4 h-4" />
          New Transfer
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <TransferQuickStats title="Active Transfers" value="12" icon={Clock} color="text-amber-600" bg="bg-amber-50" />
        <TransferQuickStats title="Completed Today" value="45" icon={CheckCircle2} color="text-green-600" bg="bg-green-50" />
        <TransferQuickStats title="Total Locations" value="8" icon={Warehouse} color="text-blue-600" bg="bg-blue-50" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex gap-4 justify-between bg-slate-50/50">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Search transfers..." 
              className="pl-10 bg-white"
            />
          </div>
          <button className="flex items-center justify-center w-10 h-10 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer bg-white outline-none">
            <Filter className="w-4 h-4 text-slate-600" />
          </button>
        </div>

        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="w-[120px]">Transfer ID</TableHead>
              <TableHead>Route (Source &rarr; Target)</TableHead>
              <TableHead>Products</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transfers.map((trf) => (
              <TableRow key={trf.id} className="hover:bg-slate-50/80 transition-colors">
                <TableCell className="font-mono font-bold text-slate-900">{trf.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-700">{trf.from}</span>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                    <span className="text-sm font-semibold text-blue-600">{trf.to}</span>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-slate-600 italic">
                  {trf.items}
                </TableCell>
                <TableCell className="text-sm text-slate-500">
                  {trf.date}
                </TableCell>
                <TableCell>
                   <TransferStatusBadge status={trf.status} />
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger render={
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer border-none bg-transparent outline-none flex items-center justify-center ml-auto">
                        <MoreVertical className="w-4 h-4 text-slate-500" />
                      </button>
                    } />
                    <DropdownMenuContent align="end" className="w-48">
                       <DropdownMenuItem className="cursor-pointer" onClick={() => toast.success(`Tracking transfer ${trf.id}`)}>Track Shipment</DropdownMenuItem>
                       <DropdownMenuItem className="cursor-pointer" onClick={() => toast.info(`Printing manifest for ${trf.id}`)}>Print Manifest</DropdownMenuItem>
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

function TransferStatusBadge({ status }: { status: string }) {
  const isCompleted = status === 'Completed'
  return (
    <Badge className={cn(
      "border-none px-3 font-semibold",
      isCompleted ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
    )}>
      {status}
    </Badge>
  )
}

function TransferQuickStats({ title, value, icon: Icon, color, bg }: any) {
  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
      <div className={cn("p-3 rounded-xl", bg)}>
        <Icon className={cn("w-6 h-6", color)} />
      </div>
      <div>
        <p className="text-sm text-slate-500 font-medium">{title}</p>
        <p className="text-2xl font-extrabold text-slate-900">{value}</p>
      </div>
    </div>
  )
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}
