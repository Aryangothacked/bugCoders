export interface Product {
  id: string
  name: string
  sku: string
  category: string
  stock: number
  uom: string
  threshold: number
  status: 'In Stock' | 'Low Stock' | 'Out of Stock'
  image_url?: string
}

export interface Warehouse {
  id: string
  name: string
  location: string
  capacity: number
  current_stock: number
}

export interface StockMovement {
  id: string
  type: 'receipt' | 'delivery' | 'transfer' | 'adjustment'
  product_id: string
  quantity: number
  from_warehouse_id?: string
  to_warehouse_id?: string
  user_id: string
  created_at: string
  reference?: string
}
