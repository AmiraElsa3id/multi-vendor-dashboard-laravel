import { ref } from 'vue'

export interface ConfirmOptions {
  title?: string
  message: string
  confirmText?: string
  cancelText?: string
  type?: 'danger' | 'warning' | 'info'
  onConfirm?: () => void | Promise<void>
  onCancel?: () => void
}

export const useConfirm = () => {
  const isOpen = ref(false)
  const options = ref<ConfirmOptions>({
    title: 'Confirm Action',
    message: 'Are you sure you want to proceed?',
    confirmText: 'Confirm',
    cancelText: 'Cancel',
    type: 'info'
  })
  
  const confirm = (confirmOptions: ConfirmOptions): Promise<boolean> => {
    return new Promise((resolve) => {
      options.value = {
        title: confirmOptions.title || 'Confirm Action',
        message: confirmOptions.message,
        confirmText: confirmOptions.confirmText || 'Confirm',
        cancelText: confirmOptions.cancelText || 'Cancel',
        type: confirmOptions.type || 'info',
        onConfirm: async () => {
          isOpen.value = false
          if (confirmOptions.onConfirm) {
            await confirmOptions.onConfirm()
          }
          resolve(true)
        },
        onCancel: () => {
          isOpen.value = false
          if (confirmOptions.onCancel) {
            confirmOptions.onCancel()
          }
          resolve(false)
        }
      }
      
      isOpen.value = true
    })
  }
  
  const confirmDialog = async (confirmOptions: ConfirmOptions): Promise<boolean> => {
    return confirm(confirmOptions)
  }
  
  const handleConfirm = async () => {
    if (options.value.onConfirm) {
      await options.value.onConfirm()
    }
  }
  
  const handleCancel = () => {
    if (options.value.onCancel) {
      options.value.onCancel()
    }
    isOpen.value = false
  }
  
  const close = () => {
    isOpen.value = false
  }
  
  return {
    isOpen: isOpen.value,
    options: options.value,
    confirm,
    confirmDialog,
    handleConfirm,
    handleCancel,
    close
  }
}
