<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ShoppingCart, 
  TrendingUp,
  DollarSign,
  Plus,
  Eye
} from 'lucide-vue-next'

defineProps<{
  stats: {
    totalProducts: number
    totalOrders: number
    totalRevenue: number
    pendingOrders: number
    recentOrders: Array<{
      id: string
      customer: string
      total: number
      status: string
      created_at: string
    }>
    topProducts: Array<{
      id: string
      name: string
      sales: number
      revenue: number
    }>
  }
}>()
</script>

<template>
  <Head title="Vendor Dashboard" />

  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p class="text-muted-foreground">
          Overview of your vendor performance
        </p>
      </div>
      <div class="flex space-x-2">
        <Button as-child>
          <Link :href="route('vendor.products.create')">
            <Plus class="mr-2 h-4 w-4" />
            Add Product
          </Link>
        </Button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle class="text-sm font-medium">Total Products</CardTitle>
          <Package class="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold">{{ stats.totalProducts }}</div>
          <p class="text-xs text-muted-foreground">
            Products listed
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle class="text-sm font-medium">Total Orders</CardTitle>
          <ShoppingCart class="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold">{{ stats.totalOrders }}</div>
          <p class="text-xs text-muted-foreground">
            Orders received
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle class="text-sm font-medium">Total Revenue</CardTitle>
          <DollarSign class="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold">${{ stats.totalRevenue.toLocaleString() }}</div>
          <p class="text-xs text-muted-foreground">
            Revenue earned
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle class="text-sm font-medium">Pending Orders</CardTitle>
          <TrendingUp class="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold">{{ stats.pendingOrders }}</div>
          <p class="text-xs text-muted-foreground">
            Orders to process
          </p>
        </CardContent>
      </Card>
    </div>

    <div class="grid gap-6 md:grid-cols-2">
      <!-- Recent Orders -->
      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
          <CardDescription>
            Latest orders from customers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div class="space-y-4">
            <div
              v-for="order in stats.recentOrders"
              :key="order.id"
              class="flex items-center justify-between p-3 border rounded-lg"
            >
              <div class="flex items-center space-x-3">
                <div>
                  <p class="font-medium">{{ order.customer }}</p>
                  <p class="text-sm text-muted-foreground">Order #{{ order.id }}</p>
                </div>
              </div>
              <div class="text-right">
                <p class="font-medium">${{ order.total.toFixed(2) }}</p>
                <Badge :variant="order.status === 'completed' ? 'default' : 'secondary'">
                  {{ order.status }}
                </Badge>
              </div>
            </div>
          </div>
          <div class="mt-4">
            <Button variant="outline" class="w-full" as-child>
              <Link :href="route('vendor.orders.index')">
                View All Orders
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <!-- Top Products -->
      <Card>
        <CardHeader>
          <CardTitle>Top Products</CardTitle>
          <CardDescription>
            Your best performing products
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div class="space-y-4">
            <div
              v-for="product in stats.topProducts"
              :key="product.id"
              class="flex items-center justify-between p-3 border rounded-lg"
            >
              <div>
                <p class="font-medium">{{ product.name }}</p>
                <p class="text-sm text-muted-foreground">{{ product.sales }} sales</p>
              </div>
              <div class="text-right">
                <p class="font-medium">${{ product.revenue.toFixed(2) }}</p>
                <p class="text-sm text-muted-foreground">revenue</p>
              </div>
            </div>
          </div>
          <div class="mt-4">
            <Button variant="outline" class="w-full" as-child>
              <Link :href="route('vendor.products.index')">
                <Eye class="mr-2 h-4 w-4" />
                View All Products
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
</template>
