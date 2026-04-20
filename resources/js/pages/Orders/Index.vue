<script setup lang="ts">
import { ref, computed } from 'vue'
import { Head, Link } from '@inertiajs/vue3'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Search, 
  Filter,
  Eye,
  Download,
  Calendar
} from 'lucide-vue-next'

defineProps<{
  orders: Array<{
    id: string
    order_number: string
    customer: string
    email: string
    total: number
    status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
    payment_status: 'pending' | 'paid' | 'failed'
    created_at: string
    items_count: number
  }>
}>()

const searchQuery = ref('')
const selectedStatus = ref('')
const dateRange = ref('')

const statusColors = {
  pending: 'secondary' as const,
  processing: 'default' as const,
  shipped: 'secondary' as const,
  delivered: 'default' as const,
  cancelled: 'destructive' as const
}

const paymentStatusColors = {
  pending: 'secondary' as const,
  paid: 'default' as const,
  failed: 'destructive' as const
}

const props = defineProps<{
  orders: Array<{
    id: string
    order_number: string
    customer: string
    email: string
    total: number
    status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
    payment_status: 'pending' | 'paid' | 'failed'
    created_at: string
    items_count: number
  }>
}>()

const filteredOrders = computed(() => {
  return props.orders.filter(order => {
    const matchesSearch = order.customer.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         order.email.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         order.order_number.toLowerCase().includes(searchQuery.value.toLowerCase())
    
    const matchesStatus = !selectedStatus.value || order.status === selectedStatus.value
    
    return matchesSearch && matchesStatus
  })
})

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>

<template>
  <Head title="Orders" />

  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Orders</h1>
        <p class="text-muted-foreground">
          Manage and track customer orders
        </p>
      </div>
      <Button as-child>
        <Link :href="route('orders.export')">
          <Download class="mr-2 h-4 w-4" />
          Export
        </Link>
      </Button>
    </div>

    <!-- Filters -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center">
          <Filter class="mr-2 h-4 w-4" />
          Filters
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div class="grid gap-4 md:grid-cols-4">
          <div class="space-y-2">
            <label class="text-sm font-medium">Search</label>
            <div class="relative">
              <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                v-model="searchQuery"
                placeholder="Search by customer, email, or order number..."
                class="pl-10"
              />
            </div>
          </div>
          
          <div class="space-y-2">
            <label class="text-sm font-medium">Status</label>
            <select
              v-model="selectedStatus"
              class="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          
          <div class="space-y-2">
            <label class="text-sm font-medium">Date Range</label>
            <select
              v-model="dateRange"
              class="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
          </div>
          
          <div class="flex items-end">
            <Button variant="outline">
              <Calendar class="mr-2 h-4 w-4" />
              Custom Date
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Orders Table -->
    <Card>
      <CardHeader>
        <CardTitle>Orders ({{ filteredOrders.length }})</CardTitle>
        <CardDescription>
          A list of all orders in your marketplace
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b">
                <th class="text-left p-3 font-medium">Order #</th>
                <th class="text-left p-3 font-medium">Customer</th>
                <th class="text-left p-3 font-medium">Items</th>
                <th class="text-left p-3 font-medium">Total</th>
                <th class="text-left p-3 font-medium">Status</th>
                <th class="text-left p-3 font-medium">Payment</th>
                <th class="text-left p-3 font-medium">Date</th>
                <th class="text-left p-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="order in filteredOrders"
                :key="order.id"
                class="border-b hover:bg-muted/50"
              >
                <td class="p-3">
                  <span class="font-mono text-sm">{{ order.order_number }}</span>
                </td>
                <td class="p-3">
                  <div>
                    <p class="font-medium">{{ order.customer }}</p>
                    <p class="text-sm text-muted-foreground">{{ order.email }}</p>
                  </div>
                </td>
                <td class="p-3">{{ order.items_count }}</td>
                <td class="p-3 font-medium">${{ order.total.toFixed(2) }}</td>
                <td class="p-3">
                  <Badge :variant="statusColors[order.status]">
                    {{ order.status }}
                  </Badge>
                </td>
                <td class="p-3">
                  <Badge :variant="paymentStatusColors[order.payment_status]">
                    {{ order.payment_status }}
                  </Badge>
                </td>
                <td class="p-3 text-sm">
                  {{ formatDate(order.created_at) }}
                </td>
                <td class="p-3">
                  <Button variant="outline" size="sm" as-child>
                    <Link :href="route('orders.show', order.id)">
                      <Eye class="h-4 w-4" />
                    </Link>
                  </Button>
                </td>
              </tr>
            </tbody>
          </table>
          
          <div v-if="filteredOrders.length === 0" class="text-center py-12">
            <div class="mx-auto h-12 w-12 text-muted-foreground">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 class="mt-2 text-sm font-semibold">No orders found</h3>
            <p class="mt-1 text-sm text-muted-foreground">
              Try adjusting your filters or search terms.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
