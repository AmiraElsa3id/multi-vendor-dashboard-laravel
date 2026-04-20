<script setup lang="ts">
import { ref } from 'vue'
import { Head, Link } from '@inertiajs/vue3'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, ShoppingCart, Star, Store } from 'lucide-vue-next'

defineProps<{
  featuredProducts: Array<{
    id: string
    name: string
    price: number
    image?: string
    vendor_name: string
    rating?: number
    reviews_count?: number
  }>
  categories: Array<{
    id: string
    name: string
    slug: string
    products_count: number
  }>
  topVendors: Array<{
    id: string
    name: string
    logo?: string
    products_count: number
    rating?: number
  }>
}>()

const searchQuery = ref('')
</script>

<template>
  <Head title="Home" />

  <div class="space-y-8">
    <!-- Hero Section -->
    <section class="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
      <div class="mx-auto max-w-4xl text-center">
        <h1 class="mb-4 text-4xl font-bold">Welcome to Our Marketplace</h1>
        <p class="mb-8 text-lg">Discover amazing products from local vendors</p>
        
        <div class="mx-auto max-w-md">
          <div class="relative">
            <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              v-model="searchQuery"
              placeholder="Search for products..."
              class="pl-10"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section>
      <div class="mb-6 flex items-center justify-between">
        <h2 class="text-2xl font-bold">Shop by Category</h2>
        <Button variant="outline" as-child>
          <Link :href="route('categories.index')">View All</Link>
        </Button>
      </div>
      
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card
          v-for="category in categories"
          :key="category.id"
          class="cursor-pointer transition-shadow hover:shadow-lg"
        >
          <Link :href="route('categories.show', category.slug)">
            <CardHeader class="text-center">
              <div class="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                <Store class="h-6 w-6" />
              </div>
              <CardTitle class="text-lg">{{ category.name }}</CardTitle>
              <CardDescription>
                {{ category.products_count }} products
              </CardDescription>
            </CardHeader>
          </Link>
        </Card>
      </div>
    </section>

    <!-- Featured Products -->
    <section>
      <div class="mb-6 flex items-center justify-between">
        <h2 class="text-2xl font-bold">Featured Products</h2>
        <Button variant="outline" as-child>
          <Link :href="route('products.index')">View All Products</Link>
        </Button>
      </div>
      
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card
          v-for="product in featuredProducts"
          :key="product.id"
          class="overflow-hidden transition-shadow hover:shadow-lg"
        >
          <Link :href="route('products.show', product.id)">
            <div class="aspect-square bg-muted">
              <img
                v-if="product.image"
                :src="product.image"
                :alt="product.name"
                class="h-full w-full object-cover"
              />
              <div
                v-else
                class="flex h-full items-center justify-center text-muted-foreground"
              >
                <ShoppingCart class="h-12 w-12" />
              </div>
            </div>
            
            <CardHeader class="pb-2">
              <CardTitle class="line-clamp-1 text-lg">{{ product.name }}</CardTitle>
              <CardDescription>{{ product.vendor_name }}</CardDescription>
            </CardHeader>
            
            <CardContent class="pt-0">
              <div class="flex items-center justify-between">
                <div class="text-lg font-bold">${{ product.price.toFixed(2) }}</div>
                <div v-if="product.rating" class="flex items-center">
                  <Star class="mr-1 h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span class="text-sm">{{ product.rating.toFixed(1) }}</span>
                  <span v-if="product.reviews_count" class="text-sm text-muted-foreground">
                    ({{ product.reviews_count }})
                  </span>
                </div>
              </div>
            </CardContent>
          </Link>
        </Card>
      </div>
    </section>

    <!-- Top Vendors -->
    <section>
      <div class="mb-6 flex items-center justify-between">
        <h2 class="text-2xl font-bold">Top Vendors</h2>
        <Button variant="outline" as-child>
          <Link :href="route('vendors.index')">View All Vendors</Link>
        </Button>
      </div>
      
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card
          v-for="vendor in topVendors"
          :key="vendor.id"
          class="transition-shadow hover:shadow-lg"
        >
          <Link :href="route('vendors.show', vendor.id)">
            <CardHeader>
              <div class="flex items-center space-x-4">
                <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                  <Store class="h-6 w-6" />
                </div>
                <div class="flex-1">
                  <CardTitle class="text-lg">{{ vendor.name }}</CardTitle>
                  <CardDescription>
                    {{ vendor.products_count }} products
                    <span v-if="vendor.rating" class="ml-2">
                      <Star class="mr-1 inline h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {{ vendor.rating.toFixed(1) }}
                    </span>
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Link>
        </Card>
      </div>
    </section>
  </div>
</template>
