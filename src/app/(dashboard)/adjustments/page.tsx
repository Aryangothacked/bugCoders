"use client"

import { 
  Plus, 
  Search, 
  Filter, 
  Scale, 
  AlertTriangle, 
  CheckCircle2, 
  RefreshCcw,
  MoreVertical,
  History,
  FileSpreadsheet
} from 'lucide-react'
import { Badge } from "@/components/ui/badge"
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

const adjustments = [
  { 
    id: 'ADJ-001', 
    product: 'Copper Wire (rolls)', 
    warehouse: 'Main DC', 
    reason: 'Damage during handling', 
    diff: '-2 units',
    status: 'Approved',
    date: '2024-03-12'
  },
  { 
    id: 'ADJ-002', 
    product: 'Steel Rod (12mm)', 
    warehouse: 'Secondary Storage', 
    reason: 'Stock Count Variance', 
    diff: '+5 units',
    status: 'Pending',
    date: '2024-03-14'
  },
]

export default function AdjustmentsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-outfit">Inventory Adjustments</h2>
          <p className="text-slate-500">Reconcile physical counts and handle stock variances.</p>
        </div>
        <button className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg shadow-amber-500/20 active:scale-95 transition-all text-sm cursor-pointer border-none outline-none">
          <Scale className="w-4 h-4" />
          Quick Adjustment
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <AdjustmentCard title="Physical Audits" count="3" icon={FileSpreadsheet} />
        <AdjustmentCard title="Pending Review" count="1" icon={History} color="text-amber-500" />
        <AdjustmentCard title="Approved" count="124" icon={CheckCircle2} color="text-green-500" />
        <AdjustmentCard title="Variance Value" count="-$240" icon={AlertTriangle} color="text-red-500" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex gap-4 justify-between bg-slate-50/50">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Search adjustments..." 
              className="pl-10 bg-white"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger render={
              <button className="flex items-center justify-center w-10 h-10 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer bg-white outline-none">
                <Filter className="w-4 h-4 text-slate-600" />
              </button>
            } />
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer">All Adjustments</DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">Approved</DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer text-amber-600">Pending Review</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead>Reference</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Warehouse</TableHead>
              <TableHead>Difference</TableHead>
              <TableHead>Reason</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {adjustments.map((adj) => (
              <TableRow key={adj.id} className="hover:bg-slate-50/80 transition-colors">
                <TableCell className="font-mono text-xs font-bold">{adj.id}</TableCell>
                <TableCell className="font-semibold text-slate-800">{adj.product}</TableCell>
                <TableCell className="text-sm font-medium">{adj.warehouse}</TableCell>
                <TableCell>
                  <span className={cn(
                    "font-bold",
                    adj.diff.startsWith('-') ? "text-red-600" : "text-green-600"
                  )}>
                    {adj.diff}
                  </span>
                </TableCell>
                <TableCell className="text-sm text-slate-500 max-w-xs truncate">{adj.reason}</TableCell>
                <TableCell>
                  <Badge className={cn(
                    "border-none",
                    adj.status === 'Approved' ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                  )}>
                    {adj.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger render={
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer border-none bg-transparent outline-none flex items-center justify-center ml-auto">
                        <MoreVertical className="w-4 h-4 text-slate-500" />
                      </button>
                    } />
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem className="cursor-pointer" onClick={() => toast.info(`Viewing details for ${adj.id}`)}>View Details</DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer" onClick={() => toast.info(`Editing remarks for ${adj.id}`)}>Edit Remarks</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="cursor-pointer text-green-600" onClick={() => toast.success(`Approved ${adj.id}`)}>Approve</DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer text-red-600" onClick={() => toast.error(`Rejected ${adj.id}`)}>Reject</DropdownMenuItem>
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

function AdjustmentCard({ title, count, icon: Icon, color = "text-slate-600" }: any) {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:border-blue-200 transition-colors">
      <div className="flex items-center justify-between">
        <Icon className={cn("w-5 h-5", color)} />
        <span className="text-2xl font-black text-slate-900 font-outfit">{count}</span>
      </div>
      <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-3">{title}</p>
    </div>
  )
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}
