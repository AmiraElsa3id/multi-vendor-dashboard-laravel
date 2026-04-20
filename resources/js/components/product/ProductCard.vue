<script setup lang="ts">
import { Link } from '@inertiajs/vue3'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ShoppingCart, 
  Star, 
  Heart, 
  Eye,
  Package
} from 'lucide-vue-next'

interface Props {
  product: {
    id: string
    name: string
    slug: string
    price: number
    image?: string
    vendor_name: string
    rating?: number
    reviews_count?: number
    status?: 'active' | 'inactive' | 'draft'
  }
  showAddToCart?: boolean
  showVendor?: boolean
  compact?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showAddToCart: true,
  showVendor: true,
  compact: false
})

const addToCart = () => {
  // This will be handled by parent component
  console.log('Add to cart:', props.product.id)
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(price)
}
</script>

<template>
  <Card :class="compact ? 'overflow-hidden' : ''" class="group transition-shadow hover:shadow-lg">
    <Link :href="route('products.show', product.slug)">
      <!-- Product Image -->
      <div :class="compact ? 'aspect-square' : 'aspect-video'" class="relative overflow-hidden bg-muted">
        <img
          v-if="product.image"
          :src="product.image"
          :alt="product.name"
          class="h-full w-full object-cover transition-transform group-hover:scale-105"
        />
        <div
          v-else
          class="flex h-full w-full items-center justify-center"
        >
          <Package class="h-12 w-12 text-muted-foreground" />
        </div>
        
        <!-- Status Badge -->
        <div
          v-if="product.status && product.status !== 'active'"
          class="absolute top-2 left-2"
        >
          <Badge variant="secondary">
            {{ product.status }}
          </Badge>
        </div>
      </div>

      <!-- Product Info -->
      <CardHeader :class="compact ? 'pb-2' : ''">
        <CardTitle :class="compact ? 'text-sm line-clamp-1' : 'line-clamp-2'" class="group-hover:text-primary">
          {{ product.name }}
        </CardTitle>
        <CardDescription v-if="!compact && product.vendor_name" class="flex items-center">
          {{ product.vendor_name }}
        </CardDescription>
      </CardHeader>

      <CardContent :class="compact ? 'pt-0' : ''" class="space-y-3">
        <!-- Rating -->
        <div v-if="!compact && product.rating" class="flex items-center space-x-2">
          <div class="flex items-center">
            <Star class="mr-1 h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span class="text-sm font-medium">{{ product.rating.toFixed(1) }}</span>
            <span v-if="product.reviews_count" class="text-sm text-muted-foreground">
              ({{ product.reviews_count }})
            </span>
          </div>
        </div>

        <!-- Price and Actions -->
        <div class="flex items-center justify-between">
          <div class="text-2xl font-bold text-primary">
            {{ formatPrice(product.price) }}
          </div>
          
          <div class="flex space-x-2">
            <Button
              v-if="showAddToCart"
              size="sm"
              @click.prevent="addToCart"
              class="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ShoppingCart class="h-4 w-4" />
            </Button>
            
            <Button variant="outline" size="sm" class="opacity-0 group-hover:opacity-100 transition-opacity">
              <Heart class="h-4 w-4" />
            </Button>
            
            <Button variant="outline" size="sm" class="opacity-0 group-hover:opacity-100 transition-opacity">
              <Eye class="h-4 w-4" />
            </Button>
          </div>
        </div>

        <!-- Vendor Link -->
        <div v-if="showVendor && !compact" class="text-sm text-muted-foreground">
          Sold by 
          <Link
            :href="route('vendors.show', product.vendor_name)"
            class="font-medium text-primary hover:underline"
          >
            {{ product.vendor_name }}
          </Link>
        </div>
      </CardContent>
    </Link>
  </Card>
</template>
