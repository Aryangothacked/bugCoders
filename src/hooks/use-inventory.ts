"use client"

import { useQuery } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { Warehouse } from '@/lib/types'

export function useWarehouses() {
  const supabase = createClient()

  return useQuery({
    queryKey: ['warehouses'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('warehouses')
        .select('*')
        .order('name')

      if (error) throw error
      return data as Warehouse[]
    },
  })
}

export function useStats() {
  const supabase = createClient()

  return useQuery({
    queryKey: ['stats'],
    queryFn: async () => {
      // Fetch summary stats
      const { data: products } = await supabase.from('products').select('id, stock, threshold')
      const { data: movements } = await supabase.from('stock_movements').select('id, type').limit(100)

      const totalProducts = products?.length || 0
      const lowStock = products?.filter(p => p.stock <= p.threshold).length || 0
      
      return {
        totalProducts,
        lowStock,
        pendingReceipts: 5, // Mocked for now until receipts table is fully integrated
        pendingDeliveries: 12, // Mocked for now until deliveries table is fully integrated
      }
    },
  })
}
