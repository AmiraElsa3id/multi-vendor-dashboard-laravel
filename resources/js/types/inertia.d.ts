import type { User } from './models'

// Global page props interface
declare global {
  interface PageProps {
    auth?: {
      user: User
    }
    errors?: Record<string, string[]>
    flash?: {
      success?: string
      error?: string
      warning?: string
      info?: string
    }
    ziggy?: {
      location: {
        href: string
      }
    }
    cart?: {
      items: Array<{
        id: string
        product_id: string
        name: string
        price: number
        quantity: number
        image?: string
        vendor_id: string
        vendor_name: string
      }>
      total: number
    }
    notifications?: Array<{
      id: string
      type: 'info' | 'success' | 'warning' | 'error'
      title: string
      message: string
      data?: Record<string, any>
      read_at?: string
      created_at: string
    }>
    // Admin specific props
    vendors?: Array<{
      id: string
      name: string
      email: string
      status: 'active' | 'inactive' | 'pending'
      products_count: number
      orders_count: number
      revenue: number
      created_at: string
    }>
    categories?: Array<{
      id: string
      name: string
      slug: string
      description?: string
      products_count: number
      is_active: boolean
      created_at: string
    }>
    // Vendor specific props
    products?: Array<{
      id: string
      name: string
      slug: string
      price: number
      category: string
      status: 'active' | 'inactive' | 'draft'
      stock: number
      image?: string
      created_at: string
      vendor?: {
        id: string
        name: string
        slug: string
      }
    }>
    // Buyer specific props
    featuredProducts?: Array<{
      id: string
      name: string
      price: number
      image?: string
      vendor_name: string
      rating?: number
      reviews_count?: number
    }>
    topVendors?: Array<{
      id: string
      name: string
      logo?: string
      products_count: number
      rating?: number
    }>
    // Order specific props
    orders?: Array<{
      id: string
      order_number: string
      customer: string
      email: string
      total: number
      status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
      payment_status: 'pending' | 'paid' | 'failed'
      created_at: string
      items_count: number
    }>
    // Product specific props
    product?: {
      id: string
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
      images: Array<{
        id: string
        product_id: string
        url: string
        alt: string
        sort_order: number
        created_at: string
      }>
      specifications?: Array<{
        id: string
        product_id: string
        name: string
        value: string
        created_at: string
      }>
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
    relatedProducts?: Array<{
      id: string
      name: string
      price: number
      image?: string
      vendor_name: string
    }>
  }
}

declare module '@inertiajs/core' {
  interface PageProps extends global.PageProps {}
}
