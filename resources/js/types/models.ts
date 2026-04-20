// User related types
export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'vendor' | 'buyer'
  email_verified_at?: string
  created_at: string
  updated_at: string
  profile?: {
    phone?: string
    address?: string
    avatar?: string
  }
}

// Vendor related types
export interface Vendor {
  id: string
  user_id: string
  name: string
  slug: string
  description?: string
  logo?: string
  email: string
  phone?: string
  address?: string
  status: 'active' | 'inactive' | 'pending'
  rating?: number
  reviews_count?: number
  products_count: number
  orders_count: number
  revenue: number
  created_at: string
  updated_at: string
}

// Product related types
export interface Product {
  id: string
  vendor_id: string
  name: string
  slug: string
  description: string
  price: number
  category_id: string
  status: 'active' | 'inactive' | 'draft'
  stock: number
  sku?: string
  weight?: number
  dimensions?: {
    length: number
    width: number
    height: number
  }
  images: ProductImage[]
  specifications?: ProductSpecification[]
  rating?: number
  reviews_count?: number
  orders_count?: number
  created_at: string
  updated_at: string
  vendor?: {
    id: string
    name: string
    slug: string
  }
  category?: {
    id: string
    name: string
    slug: string
  }
}

export interface ProductImage {
  id: string
  product_id: string
  url: string
  alt: string
  sort_order: number
  created_at: string
}

export interface ProductSpecification {
  id: string
  product_id: string
  name: string
  value: string
  created_at: string
}

// Category related types
export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  image?: string
  parent_id?: string
  is_active: boolean
  sort_order: number
  products_count: number
  created_at: string
  updated_at: string
  children?: Category[]
}

// Order related types
export interface Order {
  id: string
  order_number: string
  customer_id: string
  vendor_id?: string
  total: number
  subtotal: number
  tax: number
  shipping: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  payment_status: 'pending' | 'paid' | 'failed'
  shipping_address: Address
  billing_address?: Address
  notes?: string
  shipped_at?: string
  delivered_at?: string
  created_at: string
  updated_at: string
  customer?: {
    id: string
    name: string
    email: string
  }
  vendor?: {
    id: string
    name: string
  }
  items: OrderItem[]
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  product_name: string
  quantity: number
  price: number
  total: number
  created_at: string
  updated_at: string
  product?: Product
}

// Address related types
export interface Address {
  id: string
  user_id: string
  type: 'shipping' | 'billing'
  name: string
  street: string
  city: string
  state: string
  postal_code: string
  country: string
  phone?: string
  is_default: boolean
  created_at: string
  updated_at: string
}

// Review related types
export interface Review {
  id: string
  product_id: string
  customer_id: string
  vendor_id?: string
  rating: number
  title?: string
  comment: string
  is_verified: boolean
  created_at: string
  updated_at: string
  customer?: {
    id: string
    name: string
  avatar?: string
  }
}

// Cart related types
export interface CartItem {
  id: string
  product_id: string
  name: string
  price: number
  quantity: number
  image?: string
  vendor_id: string
  vendor_name: string
}

// API Response types
export interface PaginatedResponse<T> {
  data: T[]
  current_page: number
  last_page: number
  per_page: number
  total: number
  from: number
  to: number
}

export interface ApiResponse<T = any> {
  success: boolean
  message?: string
  data?: T
  errors?: Record<string, string[]>
}

// Filter and Search types
export interface ProductFilters {
  category?: string
  vendor?: string
  min_price?: number
  max_price?: number
  rating?: number
  search?: string
  sort?: 'price_asc' | 'price_desc' | 'name_asc' | 'name_desc' | 'rating_desc' | 'created_at_desc'
}

export interface OrderFilters {
  status?: string
  payment_status?: string
  date_from?: string
  date_to?: string
  search?: string
  vendor?: string
}

// Notification types
export interface Notification {
  id: string
  user_id: string
  type: 'info' | 'success' | 'warning' | 'error'
  title: string
  message: string
  data?: Record<string, any>
  read_at?: string
  created_at: string
}
