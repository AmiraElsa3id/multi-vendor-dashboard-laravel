<script setup lang="ts">
import { computed } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ShoppingCart, 
  ArrowRight,
  Tag
} from 'lucide-vue-next'
import { useCartStore } from '@/stores/cart'

interface Props {
  subtotal?: number
  tax?: number
  shipping?: number
  showCheckoutButton?: boolean
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showCheckoutButton: true,
  loading: false
})

const cartStore = useCartStore()

const calculatedSubtotal = computed(() => props.subtotal ?? cartStore.total)
const calculatedTax = computed(() => props.tax ?? (calculatedSubtotal.value * 0.08)) // 8% tax rate
const calculatedShipping = computed(() => props.shipping ?? (calculatedSubtotal.value > 50 ? 0 : 10)) // Free shipping over $50
const calculatedTotal = computed(() => calculatedSubtotal.value + calculatedTax.value + calculatedShipping.value)

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(price)
}
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle class="flex items-center">
        <ShoppingCart class="mr-2 h-5 w-5" />
        Order Summary
      </CardTitle>
      <CardDescription>
        Review your order details
      </CardDescription>
    </CardHeader>
    
    <CardContent class="space-y-4">
      <!-- Item Count -->
      <div class="flex items-center justify-between">
        <span class="text-sm text-muted-foreground">Items</span>
        <Badge variant="secondary">{{ cartStore.itemCount }}</Badge>
      </div>

      <!-- Price Breakdown -->
      <div class="space-y-2">
        <div class="flex justify-between text-sm">
          <span>Subtotal</span>
          <span>{{ formatPrice(calculatedSubtotal) }}</span>
        </div>
        
        <div class="flex justify-between text-sm">
          <span>Tax</span>
          <span>{{ formatPrice(calculatedTax) }}</span>
        </div>
        
        <div class="flex justify-between text-sm">
          <span>Shipping</span>
          <span>
            {{ calculatedShipping === 0 ? 'FREE' : formatPrice(calculatedShipping) }}
          </span>
        </div>
        
        <div class="border-t pt-2">
          <div class="flex justify-between">
            <span class="text-lg font-semibold">Total</span>
            <span class="text-lg font-bold text-primary">{{ formatPrice(calculatedTotal) }}</span>
          </div>
        </div>
      </div>

      <!-- Promo Code -->
      <div class="space-y-2">
        <label class="text-sm font-medium">Promo Code</label>
        <div class="flex space-x-2">
          <input
            type="text"
            placeholder="Enter code"
            class="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
          <Button variant="outline" size="sm">
            Apply
          </Button>
        </div>
      </div>

      <!-- Checkout Button -->
      <div v-if="showCheckoutButton" class="pt-4">
        <Button
          size="lg"
          class="w-full"
          :disabled="loading || cartStore.itemCount === 0"
        >
          <ArrowRight class="mr-2 h-4 w-4" />
          Proceed to Checkout
        </Button>
      </div>

      <!-- Security Badge -->
      <div class="flex items-center justify-center pt-4">
        <div class="flex items-center space-x-1 text-xs text-muted-foreground">
          <Tag class="h-3 w-3" />
          <span>Secure Checkout</span>
        </div>
      </div>
    </CardContent>
  </Card>
</template>
