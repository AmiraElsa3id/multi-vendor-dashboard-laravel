import { useUIStore } from '@/stores/ui'

export interface ToastOptions {
  duration?: number
  action?: {
    label: string
    handler: () => void
  }
}

export const useToast = () => {
  const uiStore = useUIStore()
  
  const success = (message: string, options?: ToastOptions) => {
    return uiStore.success(message, options)
  }
  
  const error = (message: string, options?: ToastOptions) => {
    return uiStore.error(message, options)
  }
  
  const warning = (message: string, options?: ToastOptions) => {
    return uiStore.warning(message, options)
  }
  
  const info = (message: string, options?: ToastOptions) => {
    return uiStore.info(message, options)
  }
  
  const addToast = (message: string, type: 'success' | 'error' | 'warning' | 'info', options?: ToastOptions) => {
    return uiStore.addToast({ message, type, ...options })
  }
  
  const removeToast = (id: string) => {
    uiStore.removeToast(id)
  }
  
  const clearToasts = () => {
    uiStore.clearToasts()
  }
  
  return {
    success,
    error,
    warning,
    info,
    addToast,
    removeToast,
    clearToasts
  }
}
