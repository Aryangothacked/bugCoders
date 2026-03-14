"use client"

import { useWarehouses } from '@/hooks/use-inventory'
import { 
  Warehouse as WarehouseIcon, 
  MapPin, 
  ChevronRight, 
  Plus, 
  Package, 
  Search,
  MoreVertical
} from 'lucide-react'
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { toast } from "sonner"

export default function WarehousesPage() {
  const { data: dbWarehouses, isLoading } = useWarehouses()

  const mockWarehouses = [
    { id: '1', name: 'Main Distribution Center', location: 'Ahmedabad North', capacity: 10000, current_stock: 7500 },
    { id: '2', name: 'Secondary Storage', location: 'Ahmedabad South', capacity: 5000, current_stock: 1200 },
    { id: '3', name: 'Express Hub', location: 'Gandhinagar', capacity: 2000, current_stock: 1850 },
  ]

  const warehouses = dbWarehouses && dbWarehouses.length > 0 ? dbWarehouses : mockWarehouses

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-outfit">Warehouses</h2>
          <p className="text-slate-500">Monitor storage capacity and stock distribution.</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg active:scale-95 transition-all text-sm cursor-pointer border-none outline-none">
          <Plus className="w-4 h-4" />
          Add Warehouse
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {warehouses.map((warehouse) => (
          <WarehouseCard key={warehouse.id} warehouse={warehouse} />
        ))}
      </div>
    </div>
  )
}

function WarehouseCard({ warehouse }: any) {
  const usagePercent = Math.round((warehouse.current_stock / warehouse.capacity) * 100)
  const isHigh = usagePercent > 85

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="p-3 bg-blue-50 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
            <WarehouseIcon className="w-6 h-6" />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger render={
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer border-none bg-transparent outline-none">
                <MoreVertical className="w-4 h-4 text-slate-400" />
              </button>
            } />
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem className="cursor-pointer" onClick={() => toast.success(`Editing details for ${warehouse.name}`)}>Edit Details</DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer" onClick={() => toast.info(`Managing staff for ${warehouse.name}`)}>Manage Staff</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer text-red-600" onClick={() => toast.error(`Deactivating ${warehouse.name}`)}>Deactivate</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 font-outfit">{warehouse.name}</h3>
        <div className="flex items-center gap-2 text-slate-500 mt-1">
          <MapPin className="w-4 h-4" />
          <span className="text-sm font-medium">{warehouse.location}</span>
        </div>

        <div className="mt-8 space-y-4">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Storage Usage</p>
              <p className="text-lg font-black text-slate-800">{usagePercent}%</p>
            </div>
            <div className="text-right">
              <Badge className={cn(
                "border-none",
                isHigh ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
              )}>
                {isHigh ? 'Near Capacity' : 'Optimized'}
              </Badge>
            </div>
          </div>
          <Progress value={usagePercent} className={cn("h-2", isHigh ? "bg-red-100" : "bg-blue-100")} />
          
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Items Stored</p>
              <p className="text-sm font-bold text-slate-900">{warehouse.current_stock.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Total Capacity</p>
              <p className="text-sm font-bold text-slate-900">{warehouse.capacity.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center group-hover:bg-blue-50 transition-colors">
        <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
          <Package className="w-3 h-3" />
          12 Active Categories
        </span>
        <button className="text-blue-600 hover:text-blue-700 font-bold text-sm flex items-center gap-1 bg-transparent border-none cursor-pointer">
          Manage <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}
