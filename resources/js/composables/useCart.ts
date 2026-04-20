import { useCartStore } from '@/stores/cart'
import { useUIStore } from '@/stores/ui'
import { router } from '@inertiajs/vue3'

export interface CartAPIResponse {
  success: boolean
  message?: string
  data?: any
}

export const useCart = () => {
  const cartStore = useCartStore()
  const uiStore = useUIStore()
  
  const addToCart = async (productId: string, quantity: number = 1) => {
    try {
      uiStore.setLoading(true)
      
      await router.post(
        route('cart.add'),
        { product_id: productId, quantity },
        {
          preserveState: true,
          preserveScroll: true,
          onSuccess: (page) => {
            const cartItem = page.props.cart?.items?.find((item: any) => item.product_id === productId)
            if (cartItem) {
              cartStore.addItem({
                product_id: cartItem.product_id,
                name: cartItem.name,
                price: cartItem.price,
                quantity: cartItem.quantity,
                image: cartItem.image,
                vendor_id: cartItem.vendor_id,
                vendor_name: cartItem.vendor_name
              })
            }
            uiStore.success('Product added to cart')
          },
          onError: (errors) => {
            uiStore.error('Failed to add product to cart')
            console.error('Cart add error:', errors)
          }
        }
      )
    } catch (error) {
      uiStore.error('An error occurred while adding to cart')
      console.error('Cart error:', error)
      throw error
    } finally {
      uiStore.setLoading(false)
    }
  }
  
  const removeFromCart = async (productId: string) => {
    try {
      uiStore.setLoading(true)
      
      await router.delete(
        route('cart.remove', { product: productId }),
        {
          preserveState: true,
          preserveScroll: true,
          onSuccess: () => {
            cartStore.removeItem(productId)
            uiStore.success('Product removed from cart')
          },
          onError: (errors) => {
            uiStore.error('Failed to remove product from cart')
            console.error('Cart remove error:', errors)
          }
        }
      )
    } catch (error) {
      uiStore.error('An error occurred while removing from cart')
      console.error('Cart error:', error)
      throw error
    } finally {
      uiStore.setLoading(false)
    }
  }
  
  const updateCartQuantity = async (productId: string, quantity: number) => {
    try {
      uiStore.setLoading(true)
      
      await router.patch(
        route('cart.update', { product: productId }),
        { quantity },
        {
          preserveState: true,
          preserveScroll: true,
          onSuccess: () => {
            cartStore.updateQuantity(productId, quantity)
          },
          onError: (errors) => {
            uiStore.error('Failed to update cart quantity')
            console.error('Cart update error:', errors)
          }
        }
      )
    } catch (error) {
      uiStore.error('An error occurred while updating cart')
      console.error('Cart error:', error)
      throw error
    } finally {
      uiStore.setLoading(false)
    }
  }
  
  const clearCart = async () => {
    try {
      uiStore.setLoading(true)
      
      await router.delete(
        route('cart.clear'),
        {
          preserveState: true,
          preserveScroll: true,
          onSuccess: () => {
            cartStore.clearCart()
            uiStore.success('Cart cleared')
          },
          onError: (errors) => {
            uiStore.error('Failed to clear cart')
            console.error('Cart clear error:', errors)
          }
        }
      )
    } catch (error) {
      uiStore.error('An error occurred while clearing cart')
      console.error('Cart error:', error)
      throw error
    } finally {
      uiStore.setLoading(false)
    }
  }
  
  const loadCart = () => {
    // Load cart from server-side props if available
    const cartData = document.querySelector('meta[name="cart-data"]')?.getAttribute('content')
    if (cartData) {
      try {
        const cart = JSON.parse(cartData)
        cartStore.items = cart.items || []
      } catch (error) {
        console.error('Failed to parse cart data:', error)
      }
    }
  }
  
  return {
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    loadCart
  }
}
