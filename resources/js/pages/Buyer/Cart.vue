<script setup lang="ts">
import { computed } from 'vue'
import { Head, Link, router } from '@inertiajs/vue3'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Plus, 
  Minus, 
  Trash2,
  ShoppingCart,
  ArrowLeft
} from 'lucide-vue-next'
import { useCartStore } from '@/stores/cart'
import { useCart } from '@/composables/useCart'
import { useToast } from '@/composables/useToast'

const cartStore = useCartStore()
const { removeFromCart, updateCartQuantity, clearCart } = useCart()
const { success, error } = useToast()

const updateQuantity = async (productId: string, quantity: number) => {
  try {
    await updateCartQuantity(productId, quantity)
  } catch (err) {
    error('Failed to update quantity')
  }
}

const removeItem = async (productId: string) => {
  try {
    await removeFromCart(productId)
    success('Item removed from cart')
  } catch (err) {
    error('Failed to remove item')
  }
}

const clearCartItems = async () => {
  try {
    await clearCart()
    success('Cart cleared successfully')
  } catch (err) {
    error('Failed to clear cart')
  }
}

const proceedToCheckout = () => {
  router.visit(route('checkout.index'))
}

const groupedItems = computed(() => {
  const groups: Record<string, {
    vendor_name: string
    vendor_id: string
    items: typeof cartStore.items
    subtotal: number
  }> = {}
  
  cartStore.items.forEach(item => {
    if (!groups[item.vendor_id]) {
      groups[item.vendor_id] = {
        vendor_name: item.vendor_name,
        vendor_id: item.vendor_id,
        items: [],
        subtotal: 0
      }
    }
    groups[item.vendor_id].items.push(item)
    groups[item.vendor_id].subtotal += item.price * item.quantity
  })
  return Object.values(groups)
})
</script>

<template>
  <Head title="Shopping Cart" />

  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div class="flex items-center space-x-4">
        <Button variant="outline" as-child>
          <Link :href="route('home')">
            <ArrowLeft class="mr-2 h-4 w-4" />
            Continue Shopping
          </Link>
        </Button>
        <h1 class="text-3xl font-bold">Shopping Cart</h1>
      </div>
      
      <Button
        v-if="cartStore.items.length > 0"
        variant="outline"
        @click="clearCartItems"
      >
        <Trash2 class="mr-2 h-4 w-4" />
        Clear Cart
      </Button>
    </div>

    <div v-if="cartStore.items.length === 0" class="text-center py-12">
      <ShoppingCart class="mx-auto h-16 w-16 text-muted-foreground" />
      <h2 class="mt-4 text-2xl font-semibold">Your cart is empty</h2>
      <p class="mt-2 text-muted-foreground">
        Looks like you haven't added any products to your cart yet.
      </p>
      <Button class="mt-6" as-child>
        <Link :href="route('home')">
          Start Shopping
        </Link>
      </Button>
    </div>

    <div v-else class="grid gap-6 lg:grid-cols-3">
      <!-- Cart Items -->
      <div class="lg:col-span-2 space-y-6">
        <Card
          v-for="vendorGroup in groupedItems"
          :key="vendorGroup.vendor_id"
        >
          <CardHeader>
            <CardTitle class="flex items-center justify-between">
              <span>{{ vendorGroup.vendor_name }}</span>
              <Badge variant="secondary">
                {{ vendorGroup.items.length }} items
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent class="space-y-4">
            <div
              v-for="item in vendorGroup.items"
              :key="item.id"
              class="flex items-center space-x-4 border-b pb-4 last:border-b-0"
            >
              <div class="h-16 w-16 flex-shrink-0 overflow-hidden rounded">
                <img
                  v-if="item.image"
                  :src="item.image"
                  :alt="item.name"
                  class="h-full w-full object-cover"
                />
                <div
                  v-else
                  class="flex h-full w-full items-center justify-center bg-muted"
                >
                  <ShoppingCart class="h-8 w-8 text-muted-foreground" />
                </div>
              </div>

              <div class="flex-1 min-w-0">
                <h3 class="font-medium truncate">{{ item.name }}</h3>
                <p class="text-sm text-muted-foreground">{{ item.vendor_name }}</p>
                <p class="font-semibold">${{ item.price.toFixed(2) }}</p>
              </div>

              <div class="flex items-center space-x-2">
                <div class="flex items-center space-x-1">
                  <Button
                    variant="outline"
                    size="sm"
                    @click="updateQuantity(item.product_id, item.quantity - 1)"
                    :disabled="item.quantity <= 1"
                  >
                    <Minus class="h-3 w-3" />
                  </Button>
                  <span class="min-w-[2rem] text-center">{{ item.quantity }}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    @click="updateQuantity(item.product_id, item.quantity + 1)"
                  >
                    <Plus class="h-3 w-3" />
                  </Button>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  @click="removeItem(item.product_id)"
                >
                  <Trash2 class="h-3 w-3" />
                </Button>
              </div>
            </div>

            <div class="flex justify-between pt-2">
              <span class="font-medium">Subtotal:</span>
              <span class="font-semibold">${{ vendorGroup.subtotal.toFixed(2) }}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <!-- Order Summary -->
      <div class="lg:col-span-1">
        <Card class="sticky top-4">
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent class="space-y-4">
            <div class="space-y-2">
              <div class="flex justify-between">
                <span>Subtotal:</span>
                <span>${{ cartStore.total.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between">
                <span>Shipping:</span>
                <span>Calculated at checkout</span>
              </div>
              <div class="flex justify-between">
                <span>Tax:</span>
                <span>Calculated at checkout</span>
              </div>
              <div class="border-t pt-2">
                <div class="flex justify-between text-lg font-semibold">
                  <span>Total:</span>
                  <span>${{ cartStore.total.toFixed(2) }}</span>
                </div>
              </div>
            </div>

            <Button
              @click="proceedToCheckout"
              class="w-full"
              size="lg"
            >
              Proceed to Checkout
            </Button>

            <Button variant="outline" class="w-full" as-child>
              <Link :href="route('home')">
                Continue Shopping
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>
