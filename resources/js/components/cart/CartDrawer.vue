<script setup lang="ts">
import { ref, watch } from 'vue'
import { Link } from '@inertiajs/vue3'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ShoppingCart, 
  X, 
  Plus, 
  Minus,
  Trash2,
  ArrowRight
} from 'lucide-vue-next'
import { useCartStore } from '@/stores/cart'
import CartItem from './CartItem.vue'

interface Props {
  open?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  open: false
})

const emit = defineEmits<{
  close: []
}>()

const cartStore = useCartStore()
const drawerOpen = ref(false)

watch(() => props.open, (newValue) => {
  drawerOpen.value = newValue
})

const closeDrawer = () => {
  emit('close')
}

const incrementQuantity = (productId: string, currentQuantity: number) => {
  cartStore.updateQuantity(productId, currentQuantity + 1)
}

const decrementQuantity = (productId: string, currentQuantity: number) => {
  if (currentQuantity > 1) {
    cartStore.updateQuantity(productId, currentQuantity - 1)
  }
}

const removeItem = (productId: string) => {
  cartStore.removeItem(productId)
}

const proceedToCheckout = () => {
  closeDrawer()
  // Navigate to checkout page
  window.location.href = route('checkout.index')
}
</script>

<template>
  <!-- Backdrop -->
  <div
    v-if="drawerOpen"
    class="fixed inset-0 z-50 bg-black/50 transition-opacity"
    @click="closeDrawer"
  />

  <!-- Drawer -->
  <div
    :class="[
      'fixed right-0 top-0 h-full w-96 bg-background shadow-xl transform transition-transform duration-300 ease-in-out',
      drawerOpen ? 'translate-x-0' : 'translate-x-full'
    ]"
  >
    <!-- Header -->
    <div class="flex items-center justify-between p-4 border-b">
      <div class="flex items-center space-x-3">
        <ShoppingCart class="h-5 w-5" />
        <h2 class="text-lg font-semibold">Shopping Cart</h2>
        <Badge variant="secondary">{{ cartStore.itemCount }}</Badge>
      </div>
      
      <Button variant="ghost" size="sm" @click="closeDrawer">
        <X class="h-4 w-4" />
      </Button>
    </div>

    <!-- Cart Items -->
    <div class="flex-1 overflow-y-auto p-4">
      <div v-if="cartStore.items.length === 0" class="text-center py-12">
        <ShoppingCart class="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 class="mt-2 text-lg font-semibold">Your cart is empty</h3>
        <p class="mt-1 text-sm text-muted-foreground">
          Add some products to get started
        </p>
        <Button class="mt-6" as-child>
          <Link :href="route('home')">
            Continue Shopping
          </Link>
        </Button>
      </div>

      <div v-else class="space-y-4">
        <CartItem
          v-for="item in cartStore.items"
          :key="item.id"
          :item="item"
          @update-quantity="incrementQuantity"
          @decrement-quantity="decrementQuantity"
          @remove="removeItem"
        />
      </div>
    </div>

    <!-- Footer -->
    <div class="border-t p-4">
      <div class="space-y-4">
        <!-- Total -->
        <div class="flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span class="text-primary">${{ cartStore.total.toFixed(2) }}</span>
        </div>

        <!-- Actions -->
        <div class="space-y-2">
          <Button
            variant="outline"
            class="w-full"
            @click="closeDrawer"
          >
            Continue Shopping
          </Button>
          
          <Button
            class="w-full"
            @click="proceedToCheckout"
            :disabled="cartStore.items.length === 0"
          >
            <ArrowRight class="mr-2 h-4 w-4" />
            Proceed to Checkout
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>
