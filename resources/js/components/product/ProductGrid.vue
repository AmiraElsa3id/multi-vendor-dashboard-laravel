<script setup lang="ts">
import { computed } from 'vue'
import ProductCard from './ProductCard.vue'

interface Props {
  products: Array<{
    id: string
    name: string
    slug: string
    price: number
    image?: string
    vendor_name: string
    rating?: number
    reviews_count?: number
    status?: 'active' | 'inactive' | 'draft'
  }>
  loading?: boolean
  columns?: number
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  columns: 4
})

const gridColsClass = computed(() => {
  const cols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    5: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
    6: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6'
  }
  return cols[props.columns as keyof typeof cols] || cols[4]
})
</script>

<template>
  <div :class="['grid gap-6', gridColsClass]">
    <!-- Loading Skeletons -->
    <template v-if="loading">
      <div
        v-for="i in 8"
        :key="i"
        class="animate-pulse"
      >
        <div class="rounded-lg border bg-muted">
          <div class="aspect-video bg-muted-foreground/20" />
          <div class="p-4 space-y-3">
            <div class="h-4 bg-muted-foreground/20 rounded" />
            <div class="h-4 bg-muted-foreground/20 rounded w-3/4" />
            <div class="h-4 bg-muted-foreground/20 rounded w-1/2" />
          </div>
        </div>
      </div>
    </template>

    <!-- Product Cards -->
    <template v-else>
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        :compact="columns > 3"
        class="h-full"
      />
    </template>

    <!-- Empty State -->
    <div
      v-if="!loading && products.length === 0"
      class="col-span-full text-center py-12"
    >
      <div class="mx-auto h-16 w-16 text-muted-foreground">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8m0 0l8 4m-8 4v10m0-10l8 4m-8-4v10" />
        </svg>
      </div>
      <h3 class="mt-2 text-lg font-semibold">No products found</h3>
      <p class="mt-1 text-sm text-muted-foreground">
        Try adjusting your filters or search terms.
      </p>
    </div>
  </div>
</template>
