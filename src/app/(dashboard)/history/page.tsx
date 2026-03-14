"use client"

import { 
  Search, 
  Filter, 
  History as HistoryIcon,
  Download,
  ArrowDownLeft,
  ArrowUpRight,
  RefreshCw,
  MoreVertical,
  Activity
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

const historyData = [
  { id: 1, type: 'Receipt', product: 'Steel Rod (12mm)', quantity: '+450', user: 'Janice M.', time: '10:45 AM', date: '2024-03-14', reference: 'REC-2024-001' },
  { id: 2, type: 'Delivery', product: 'Cement Bag (50kg)', quantity: '-20', user: 'Janice M.', time: '09:30 AM', date: '2024-03-14', reference: 'DEL-2024-015' },
  { id: 3, type: 'Transfer', product: 'Copper Wire (rolls)', quantity: '10 (M->S)', user: 'Mike W.', time: '04:15 PM', date: '2024-03-13', reference: 'TRF-001' },
  { id: 4, type: 'Adjustment', product: 'Paint (White, 20L)', quantity: '-2', user: 'Sarah S.', time: '11:20 AM', date: '2024-03-13', reference: 'ADJ-001' },
]

export default function HistoryPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-outfit">Stock Ledger</h2>
          <p className="text-slate-500">Comprehensive audit trail of every inventory movement.</p>
        </div>
        <button className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 px-4 rounded-lg shadow-lg active:scale-95 transition-all text-sm cursor-pointer border-none outline-none">
          <Download className="w-4 h-4" />
          Export Ledger
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between bg-white">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Filter by SKU, Reference, or User..." 
              className="pl-10 border-slate-200 focus:ring-blue-500/10"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-sm font-semibold text-slate-600 outline-none cursor-pointer">
              <Filter className="w-4 h-4" />
              Date Range
            </button>
          </div>
        </div>

        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow>
              <TableHead>Event Type</TableHead>
              <TableHead>Product / Item</TableHead>
              <TableHead>Movement</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Time & Date</TableHead>
              <TableHead>Reference</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {historyData.map((event) => (
              <TableRow key={event.id} className="hover:bg-slate-50/50 transition-colors border-b border-slate-100/60">
                <TableCell>
                  <EventTypeBadge type={event.type} />
                </TableCell>
                <TableCell className="font-semibold text-slate-900">
                  {event.product}
                </TableCell>
                <TableCell>
                   <span className={cn(
                     "font-mono font-bold text-sm",
                     event.quantity.startsWith('+') ? "text-green-600" : event.quantity.startsWith('-') ? "text-red-600" : "text-blue-600"
                   )}>
                     {event.quantity}
                   </span>
                </TableCell>
                <TableCell className="text-sm font-medium text-slate-600">
                  {event.user}
                </TableCell>
                <TableCell>
                   <div className="flex flex-col">
                     <span className="text-sm font-bold text-slate-800">{event.time}</span>
                     <span className="text-xs text-slate-400">{event.date}</span>
                   </div>
                </TableCell>
                <TableCell className="font-mono text-xs text-blue-600 underline cursor-pointer">
                  {event.reference}
                </TableCell>
                <TableCell className="text-right">
                   <DropdownMenu>
                    <DropdownMenuTrigger render={
                      <button className="p-2 hover:bg-slate-100 rounded-full transition-colors cursor-pointer border-none bg-transparent outline-none flex items-center justify-center ml-auto">
                        <MoreVertical className="w-4 h-4 text-slate-400" />
                      </button>
                    } />
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem className="cursor-pointer" onClick={() => toast.info(`Viewing origin document for ${event.reference}`)}>View Origin Document</DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer" onClick={() => toast.info(`Viewing profile for ${event.user}`)}>View User Profile</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="p-4 bg-slate-50/30 border-t border-slate-100 flex justify-center">
            <button className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-2 bg-transparent border-none cursor-pointer">
              <RefreshCw className="w-4 h-4" /> Load More Activity
            </button>
        </div>
      </div>
    </div>
  )
}

function EventTypeBadge({ type }: { type: string }) {
  const icons: any = {
    'Receipt': { icon: ArrowDownLeft, color: 'text-green-600', bg: 'bg-green-100' },
    'Delivery': { icon: ArrowUpRight, color: 'text-red-600', bg: 'bg-red-100' },
    'Transfer': { icon: Activity, color: 'text-blue-600', bg: 'bg-blue-100' },
    'Adjustment': { icon: HistoryIcon, color: 'text-amber-600', bg: 'bg-amber-100' },
  }
  const config = icons[type]
  return (
    <div className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider", config.bg, config.color)}>
      <config.icon className="w-3 h-3" />
      {type}
    </div>
  )
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}
