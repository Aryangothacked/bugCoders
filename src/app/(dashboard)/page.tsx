"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Package, 
  AlertTriangle, 
  ArrowDownLeft, 
  ArrowUpRight, 
  MoveHorizontal,
  TrendingUp,
  History as HistoryIcon
} from 'lucide-react'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts'

const stockData = [
  { name: 'Mon', receipts: 400, deliveries: 240 },
  { name: 'Tue', receipts: 300, deliveries: 139 },
  { name: 'Wed', receipts: 200, deliveries: 980 },
  { name: 'Thu', receipts: 278, deliveries: 390 },
  { name: 'Fri', receipts: 189, deliveries: 480 },
  { name: 'Sat', receipts: 239, deliveries: 380 },
  { name: 'Sun', receipts: 349, deliveries: 430 },
]

const recentActivity = [
  { 
    id: 1, 
    type: 'receipt', 
    user: 'John Doe', 
    target: 'REC-2024-001', 
    date: '2 hours ago',
    icon: ArrowDownLeft,
    color: 'text-green-600 bg-green-100'
  },
  { 
    id: 2, 
    type: 'delivery', 
    user: 'Sarah Smith', 
    target: 'DEL-2024-015', 
    date: '4 hours ago',
    icon: ArrowUpRight,
    color: 'text-blue-600 bg-blue-100'
  },
  { 
    id: 3, 
    type: 'adjustment', 
    user: 'Mike Wilson', 
    target: 'Product: Steel Rod', 
    date: '5 hours ago',
    icon: AlertTriangle,
    color: 'text-amber-600 bg-amber-100'
  },
]

import { useStats } from '@/hooks/use-inventory'

export default function Dashboard() {
  const { data: stats, isLoading } = useStats()

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-outfit">Inventory Overview</h2>
        <p className="text-slate-500">Real-time performance and stock metrics across all warehouses.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Total Products" 
          value={isLoading ? "..." : stats?.totalProducts.toLocaleString()} 
          description="+12 from last week" 
          icon={Package} 
          trend="up" 
        />
        <StatsCard 
          title="Low Stock" 
          value={isLoading ? "..." : stats?.lowStock.toString()} 
          description="Requires attention" 
          icon={AlertTriangle} 
          trend="danger" 
        />
        <StatsCard 
          title="Pending Receipts" 
          value={isLoading ? "..." : stats?.pendingReceipts.toString()} 
          description="Inbound shipments" 
          icon={ArrowDownLeft} 
          trend="neutral" 
        />
        <StatsCard 
          title="Pending Deliveries" 
          value={isLoading ? "..." : stats?.pendingDeliveries.toString()} 
          description="Ready to ship" 
          icon={ArrowUpRight} 
          trend="neutral" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 shadow-sm border-slate-200/60 overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-50 bg-slate-50/50">
            <div>
              <CardTitle className="text-lg font-bold text-slate-800">Stock Movements</CardTitle>
              <p className="text-sm text-slate-500">Receipts vs Deliveries (last 7 days)</p>
            </div>
            <TrendingUp className="w-5 h-5 text-blue-500" />
          </CardHeader>
          <CardContent className="pt-6 h-[350px]">
            <div className="h-full w-full min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stockData}>
                  <defs>
                    <linearGradient id="colorReceipts" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorDeliveries" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Area type="monotone" dataKey="receipts" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorReceipts)" />
                  <Area type="monotone" dataKey="deliveries" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorDeliveries)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-slate-200/60">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-50 bg-slate-50/50">
            <CardTitle className="text-lg font-bold text-slate-800">Recent Activity</CardTitle>
            <HistoryIcon className="w-5 h-5 text-slate-400" />
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-6">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex gap-4">
                  <div className={`mt-1 p-2 rounded-lg ${activity.color}`}>
                    <activity.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {activity.user} <span className="text-slate-500">processed</span> {activity.target}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">{activity.date}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-2 text-sm font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
              View All Activity
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function StatsCard({ title, value, description, icon: Icon, trend }: any) {
  const trendColor = trend === 'up' ? 'text-green-500' : trend === 'danger' ? 'text-red-500' : 'text-slate-400'
  
  return (
    <Card className="shadow-sm border-slate-200/60 hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">{title}</CardTitle>
        <div className="p-2 bg-slate-100 rounded-lg">
          <Icon className="w-4 h-4 text-slate-600" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-slate-900 font-outfit">{value}</div>
        <p className={`text-xs mt-1 font-medium ${trendColor}`}>
          {description}
        </p>
      </CardContent>
    </Card>
  )
}
