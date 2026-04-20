<script setup lang="ts">
import { Link } from '@inertiajs/vue3'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Store, 
  Star, 
  Package,
  MapPin,
  Mail,
  Phone,
  ExternalLink
} from 'lucide-vue-next'

interface Props {
  vendor: {
    id: string
    name: string
    slug: string
    description?: string
    logo?: string
    email: string
    phone?: string
    address?: string
    status: 'active' | 'inactive' | 'pending'
    rating?: number
    reviews_count?: number
    products_count: number
    orders_count: number
    revenue: number
  }
  compact?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  compact: false
})

const statusColors = {
  active: 'default' as const,
  inactive: 'secondary' as const,
  pending: 'warning' as const
}

const formatRevenue = (revenue: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(revenue)
}

const formatRating = (rating?: number) => {
  if (!rating) return 'No rating'
  return `${rating.toFixed(1)} ⭐`
}
</script>

<template>
  <Card :class="compact ? 'overflow-hidden' : ''" class="group transition-shadow hover:shadow-lg">
    <Link :href="route('vendors.show', vendor.slug)">
      <!-- Vendor Header -->
      <CardHeader :class="compact ? 'pb-2' : ''">
        <div class="flex items-center space-x-4">
          <!-- Logo -->
          <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
            <Store v-if="!vendor.logo" class="h-6 w-6" />
            <img
              v-else
              :src="vendor.logo"
              :alt="vendor.name"
              class="h-6 w-6 rounded object-cover"
            />
          </div>
          
          <!-- Vendor Info -->
          <div class="flex-1 min-w-0">
            <CardTitle :class="compact ? 'text-lg' : 'text-xl'" class="group-hover:text-primary">
              {{ vendor.name }}
            </CardTitle>
            <CardDescription v-if="!compact" class="flex items-center space-x-4">
              <div class="flex items-center space-x-1">
                <Star v-if="vendor.rating" class="mr-1 h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span class="text-sm">{{ formatRating(vendor.rating) }}</span>
                <span v-if="vendor.reviews_count" class="text-sm text-muted-foreground">
                  ({{ vendor.reviews_count }})
                </span>
              </div>
              
              <Badge :variant="statusColors[vendor.status]">
                {{ vendor.status }}
              </Badge>
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <!-- Vendor Stats -->
      <CardContent :class="compact ? 'pt-0' : ''" class="space-y-4">
        <!-- Description -->
        <p v-if="vendor.description && !compact" class="text-sm text-muted-foreground">
          {{ vendor.description }}
        </p>

        <!-- Contact Info -->
        <div v-if="!compact" class="grid gap-4 md:grid-cols-2">
          <div class="flex items-center space-x-2 text-sm">
            <Mail class="h-4 w-4 text-muted-foreground" />
            <span>{{ vendor.email }}</span>
          </div>
          
          <div v-if="vendor.phone" class="flex items-center space-x-2 text-sm">
            <Phone class="h-4 w-4 text-muted-foreground" />
            <span>{{ vendor.phone }}</span>
          </div>
        </div>

        <!-- Address -->
        <div v-if="vendor.address && !compact" class="flex items-start space-x-2 text-sm">
          <MapPin class="h-4 w-4 text-muted-foreground mt-0.5" />
          <span>{{ vendor.address }}</span>
        </div>

        <!-- Stats Grid -->
        <div v-if="!compact" class="grid gap-4 md:grid-cols-3">
          <div class="text-center">
            <Package class="mx-auto h-8 w-8 text-muted-foreground" />
            <div class="text-2xl font-bold">{{ vendor.products_count }}</div>
            <div class="text-sm text-muted-foreground">Products</div>
          </div>
          
          <div class="text-center">
            <div class="mx-auto h-8 w-8 text-muted-foreground">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 012-2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
              </svg>
            </div>
            <div class="text-2xl font-bold">{{ vendor.orders_count }}</div>
            <div class="text-sm text-muted-foreground">Orders</div>
          </div>
          
          <div class="text-center">
            <div class="mx-auto h-8 w-8 text-muted-foreground">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3-1.343-3-3 0-5.657 3-3 3 0 5.657-3 3-3h.01M17 8c0-3.866-3.12-8.5-8.5-8.5 0-4.634 3.12-8.5 8.5-8.5h-.01" />
              </svg>
            </div>
            <div class="text-2xl font-bold">{{ formatRevenue(vendor.revenue) }}</div>
            <div class="text-sm text-muted-foreground">Revenue</div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div v-if="!compact" class="flex space-x-2 pt-4">
          <Button variant="outline" size="sm" as-child>
            <Link :href="route('vendors.products.index', vendor.slug)">
              <Package class="mr-2 h-4 w-4" />
              View Products
            </Link>
          </Button>
          
          <Button variant="outline" size="sm" as-child>
            <Link :href="`https://${vendor.website}`" target="_blank">
              <ExternalLink class="mr-2 h-4 w-4" />
              Visit Website
            </Link>
          </Button>
        </div>
      </CardContent>
    </Link>
  </Card>
</template>
