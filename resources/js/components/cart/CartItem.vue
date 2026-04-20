<script setup lang="ts">
import { computed } from 'vue'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Plus, 
  Minus, 
  Trash2,
  ShoppingCart
} from 'lucide-vue-next'
import type { CartItem } from '@/stores/cart'

interface Props {
  item: CartItem
  removable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  removable: true
})

const emit = defineEmits<{
  updateQuantity: [productId: string, quantity: number]
  remove: [productId: string]
}>()

const incrementQuantity = () => {
  emit('updateQuantity', props.item.product_id, props.item.quantity + 1)
}

const decrementQuantity = () => {
  if (props.item.quantity > 1) {
    emit('updateQuantity', props.item.product_id, props.item.quantity - 1)
  }
}

const removeItem = () => {
  emit('remove', props.item.product_id)
}

const itemTotal = computed(() => {
  return props.item.price * props.item.quantity
})

const stockStatus = computed(() => {
  if (props.item.quantity >= 10) return 'default'
  if (props.item.quantity >= 5) return 'secondary'
  return 'destructive'
})
</script>

<template>
  <div class="flex items-center space-x-4 border-b pb-4 last:border-b-0">
    <!-- Product Image -->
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

    <!-- Product Details -->
    <div class="flex-1 min-w-0">
      <div class="space-y-1">
        <h4 class="font-medium">{{ item.name }}</h4>
        <p class="text-sm text-muted-foreground">{{ item.vendor_name }}</p>
        <div class="flex items-center space-x-2">
          <span class="text-sm">${{ item.price.toFixed(2) }}</span>
          <Badge variant="secondary">each</Badge>
        </div>
      </div>
    </div>

    <!-- Quantity and Actions -->
    <div class="flex items-center space-x-2">
      <!-- Quantity Controls -->
      <div class="flex items-center space-x-1">
        <Button
          variant="outline"
          size="sm"
          @click="decrementQuantity"
          :disabled="item.quantity <= 1"
        >
          <Minus class="h-3 w-3" />
        </Button>
        
        <Input
          :value="item.quantity"
          type="number"
          min="1"
          class="w-16 text-center"
          @input="$emit('updateQuantity', item.product_id, parseInt($event.target.value))"
        />
        
        <Button
          variant="outline"
          size="sm"
          @click="incrementQuantity"
        >
          <Plus class="h-3 w-3" />
        </Button>
      </div>

      <!-- Item Total -->
      <div class="text-right">
        <div class="text-lg font-semibold">${{ itemTotal.toFixed(2) }}</div>
        <Badge :variant="stockStatus">
          {{ item.quantity }} in stock
        </Badge>
      </div>

      <!-- Remove Button -->
      <Button
        v-if="removable"
        variant="outline"
        size="sm"
        @click="removeItem"
        class="text-destructive hover:text-destructive"
      >
        <Trash2 class="h-3 w-3" />
      </Button>
    </div>
  </div>
</template>
