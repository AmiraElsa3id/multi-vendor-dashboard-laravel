<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Plus, 
  Edit, 
  Trash2,
  Package,
  Eye,
  DollarSign
} from 'lucide-vue-next'

defineProps<{
  products: Array<{
    id: string
    name: string
    slug: string
    price: number
    category: string
    status: 'active' | 'inactive' | 'draft'
    stock: number
    orders_count: number
    image?: string
    created_at: string
  }>
}>()
</script>

<template>
  <Head title="Products" />

  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Products</h1>
        <p class="text-muted-foreground">
          Manage your product listings
        </p>
      </div>
      <Button as-child>
        <Link :href="route('vendor.products.create')">
          <Plus class="mr-2 h-4 w-4" />
          Add Product
        </Link>
      </Button>
    </div>

    <Card>
      <CardHeader>
        <CardTitle>All Products</CardTitle>
        <CardDescription>
          Your product inventory
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b">
                <th class="text-left p-3 font-medium">Product</th>
                <th class="text-left p-3 font-medium">Price</th>
                <th class="text-left p-3 font-medium">Category</th>
                <th class="text-left p-3 font-medium">Stock</th>
                <th class="text-left p-3 font-medium">Orders</th>
                <th class="text-left p-3 font-medium">Status</th>
                <th class="text-left p-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="product in products" 
                :key="product.id"
                class="border-b hover:bg-muted/50"
              >
                <td class="p-3">
                  <div class="flex items-center space-x-3">
                    <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <Package class="h-5 w-5" />
                    </div>
                    <div>
                      <p class="font-medium">{{ product.name }}</p>
                      <p class="text-sm text-muted-foreground">{{ product.slug }}</p>
                    </div>
                  </div>
                </td>
                <td class="p-3">
                  <div class="flex items-center">
                    <DollarSign class="mr-1 h-4 w-4" />
                    {{ product.price.toFixed(2) }}
                  </div>
                </td>
                <td class="p-3">{{ product.category }}</td>
                <td class="p-3">
                  <Badge :variant="product.stock > 10 ? 'default' : product.stock > 0 ? 'secondary' : 'destructive'">
                    {{ product.stock }} in stock
                  </Badge>
                </td>
                <td class="p-3">{{ product.orders_count }}</td>
                <td class="p-3">
                  <Badge :variant="product.status === 'active' ? 'default' : 'secondary'">
                    {{ product.status }}
                  </Badge>
                </td>
                <td class="p-3">
                  <div class="flex items-center space-x-2">
                    <Button variant="outline" size="sm" as-child>
                      <Link :href="route('vendor.products.show', product.id)">
                        <Eye class="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" as-child>
                      <Link :href="route('vendor.products.edit', product.id)">
                        <Edit class="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 class="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          
          <div v-if="products.length === 0" class="text-center py-12">
            <Package class="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 class="mt-2 text-sm font-semibold">No products</h3>
            <p class="mt-1 text-sm text-muted-foreground">
              Get started by adding a new product.
            </p>
            <div class="mt-6">
              <Button as-child>
                <Link :href="route('vendor.products.create')">
                  <Plus class="mr-2 h-4 w-4" />
                  Add Product
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
