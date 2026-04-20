import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Toast {
  id: string
  message: string
  type: 'success' | 'error' | 'warning' | 'info'
  duration?: number
  action?: {
    label: string
    handler: () => void
  }
}

export const useUIStore = defineStore('ui', () => {
  const sidebarOpen = ref(true)
  const toastQueue = ref<Toast[]>([])
  const loading = ref(false)
  const theme = ref<'light' | 'dark' | 'system'>('system')
  
  const toggleSidebar = () => {
    sidebarOpen.value = !sidebarOpen.value
  }
  
  const setSidebarOpen = (open: boolean) => {
    sidebarOpen.value = open
  }
  
  const addToast = (toast: Omit<Toast, 'id'>) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const newToast: Toast = { ...toast, id }
    
    toastQueue.value.push(newToast)
    
    // Auto remove after duration (default 5 seconds)
    const duration = toast.duration || 5000
    setTimeout(() => {
      removeToast(id)
    }, duration)
    
    return id
  }
  
  const removeToast = (id: string) => {
    const index = toastQueue.value.findIndex(toast => toast.id === id)
    if (index > -1) {
      toastQueue.value.splice(index, 1)
    }
  }
  
  const clearToasts = () => {
    toastQueue.value = []
  }
  
  const setLoading = (isLoading: boolean) => {
    loading.value = isLoading
  }
  
  const setTheme = (newTheme: 'light' | 'dark' | 'system') => {
    theme.value = newTheme
    
    // Apply theme to document
    if (newTheme === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      document.documentElement.classList.toggle('dark', prefersDark)
    } else {
      document.documentElement.classList.toggle('dark', newTheme === 'dark')
    }
    
    // Save to localStorage
    localStorage.setItem('theme', newTheme)
  }
  
  const initializeTheme = () => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | 'system' || 'system'
    setTheme(savedTheme)
  }
  
  // Success toast helper
  const success = (message: string, options?: Partial<Omit<Toast, 'id' | 'message' | 'type'>>) => {
    return addToast({ message, type: 'success', ...options })
  }
  
  // Error toast helper
  const error = (message: string, options?: Partial<Omit<Toast, 'id' | 'message' | 'type'>>) => {
    return addToast({ message, type: 'error', ...options })
  }
  
  // Warning toast helper
  const warning = (message: string, options?: Partial<Omit<Toast, 'id' | 'message' | 'type'>>) => {
    return addToast({ message, type: 'warning', ...options })
  }
  
  // Info toast helper
  const info = (message: string, options?: Partial<Omit<Toast, 'id' | 'message' | 'type'>>) => {
    return addToast({ message, type: 'info', ...options })
  }
  
  return {
    sidebarOpen,
    toastQueue,
    loading,
    theme,
    toggleSidebar,
    setSidebarOpen,
    addToast,
    removeToast,
    clearToasts,
    setLoading,
    setTheme,
    initializeTheme,
    success,
    error,
    warning,
    info
  }
})
