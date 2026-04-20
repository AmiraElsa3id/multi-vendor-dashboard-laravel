import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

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

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  
  const total = computed(() => {
    return items.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  })
  
  const itemCount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })
  
  const addItem = (item: Omit<CartItem, 'id'>) => {
    const existingItem = items.value.find(i => i.product_id === item.product_id)
    
    if (existingItem) {
      existingItem.quantity += item.quantity
    } else {
      items.value.push({
        ...item,
        id: `cart_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      })
    }
  }
  
  const removeItem = (productId: string) => {
    const index = items.value.findIndex(item => item.product_id === productId)
    if (index > -1) {
      items.value.splice(index, 1)
    }
  }
  
  const updateQuantity = (productId: string, quantity: number) => {
    const item = items.value.find(item => item.product_id === productId)
    if (item) {
      item.quantity = Math.max(1, quantity)
    }
  }
  
  const clearCart = () => {
    items.value = []
  }
  
  const getItemsByVendor = (vendorId: string) => {
    return items.value.filter(item => item.vendor_id === vendorId)
  }
  
  return {
    items,
    total,
    itemCount,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getItemsByVendor
  }
})
