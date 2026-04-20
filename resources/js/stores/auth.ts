import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'vendor' | 'buyer'
  email_verified_at?: string
  created_at: string
  updated_at: string
}

export interface Permissions {
  can_manage_vendors: boolean
  can_manage_products: boolean
  can_manage_orders: boolean
  can_view_analytics: boolean
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const permissions = ref<Permissions>({
    can_manage_vendors: false,
    can_manage_products: false,
    can_manage_orders: false,
    can_view_analytics: false
  })
  
  const isAuthenticated = computed(() => !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')
  const isVendor = computed(() => user.value?.role === 'vendor')
  const isBuyer = computed(() => user.value?.role === 'buyer')
  
  const setUser = (userData: User) => {
    user.value = userData
    updatePermissions(userData.role)
  }
  
  const updatePermissions = (role: string) => {
    switch (role) {
      case 'admin':
        permissions.value = {
          can_manage_vendors: true,
          can_manage_products: true,
          can_manage_orders: true,
          can_view_analytics: true
        }
        break
      case 'vendor':
        permissions.value = {
          can_manage_vendors: false,
          can_manage_products: true,
          can_manage_orders: true,
          can_view_analytics: true
        }
        break
      case 'buyer':
        permissions.value = {
          can_manage_vendors: false,
          can_manage_products: false,
          can_manage_orders: true,
          can_view_analytics: false
        }
        break
      default:
        permissions.value = {
          can_manage_vendors: false,
          can_manage_products: false,
          can_manage_orders: false,
          can_view_analytics: false
        }
    }
  }
  
  const logout = () => {
    user.value = null
    permissions.value = {
      can_manage_vendors: false,
      can_manage_products: false,
      can_manage_orders: false,
      can_view_analytics: false
    }
  }
  
  const hasPermission = (permission: keyof Permissions) => {
    return permissions.value[permission]
  }
  
  const canAccess = (requiredRole: string | string[]) => {
    if (!user.value) return false
    
    if (Array.isArray(requiredRole)) {
      return requiredRole.includes(user.value.role)
    }
    
    return user.value.role === requiredRole
  }
  
  return {
    user,
    permissions,
    isAuthenticated,
    isAdmin,
    isVendor,
    isBuyer,
    setUser,
    updatePermissions,
    logout,
    hasPermission,
    canAccess
  }
})
