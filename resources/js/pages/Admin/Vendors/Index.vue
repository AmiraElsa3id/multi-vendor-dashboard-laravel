<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Plus, 
  Eye, 
  Edit, 
  Trash2,
  Store,
  Mail,
  Calendar
} from 'lucide-vue-next'

defineProps<{
  vendors: Array<{
    id: string
    name: string
    email: string
    status: 'active' | 'inactive' | 'pending'
    products_count: number
    orders_count: number
    revenue: number
    created_at: string
  }>
}>()
</script>

<template>
  <Head title="Vendors" />

  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Vendors</h1>
        <p class="text-muted-foreground">
          Manage marketplace vendors
        </p>
      </div>
      <Button as-child>
        <Link :href="route('admin.vendors.create')">
          <Plus class="mr-2 h-4 w-4" />
          Add Vendor
        </Link>
      </Button>
    </div>

    <Card>
      <CardHeader>
        <CardTitle>All Vendors</CardTitle>
        <CardDescription>
          A list of all vendors in your marketplace
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b">
                <th class="text-left p-3 font-medium">Vendor</th>
                <th class="text-left p-3 font-medium">Status</th>
                <th class="text-left p-3 font-medium">Products</th>
                <th class="text-left p-3 font-medium">Orders</th>
                <th class="text-left p-3 font-medium">Revenue</th>
                <th class="text-left p-3 font-medium">Joined</th>
                <th class="text-left p-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="vendor in vendors" 
                :key="vendor.id"
                class="border-b hover:bg-muted/50"
              >
                <td class="p-3">
                  <div class="flex items-center space-x-3">
                    <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <Store class="h-5 w-5" />
                    </div>
                    <div>
                      <p class="font-medium">{{ vendor.name }}</p>
                      <p class="text-sm text-muted-foreground flex items-center">
                        <Mail class="mr-1 h-3 w-3" />
                        {{ vendor.email }}
                      </p>
                    </div>
                  </div>
                </td>
                <td class="p-3">
                  <Badge 
                    :variant="vendor.status === 'active' ? 'default' : vendor.status === 'pending' ? 'secondary' : 'destructive'"
                  >
                    {{ vendor.status }}
                  </Badge>
                </td>
                <td class="p-3">{{ vendor.products_count }}</td>
                <td class="p-3">{{ vendor.orders_count }}</td>
                <td class="p-3">${{ vendor.revenue.toLocaleString() }}</td>
                <td class="p-3">
                  <div class="flex items-center text-sm text-muted-foreground">
                    <Calendar class="mr-1 h-3 w-3" />
                    {{ new Date(vendor.created_at).toLocaleDateString() }}
                  </div>
                </td>
                <td class="p-3">
                  <div class="flex items-center space-x-2">
                    <Button variant="outline" size="sm" as-child>
                      <Link :href="route('admin.vendors.show', vendor.id)">
                        <Eye class="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" as-child>
                      <Link :href="route('admin.vendors.edit', vendor.id)">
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
          
          <div v-if="vendors.length === 0" class="text-center py-12">
            <Store class="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 class="mt-2 text-sm font-semibold">No vendors</h3>
            <p class="mt-1 text-sm text-muted-foreground">
              Get started by adding a new vendor.
            </p>
            <div class="mt-6">
              <Button as-child>
                <Link :href="route('admin.vendors.create')">
                  <Plus class="mr-2 h-4 w-4" />
                  Add Vendor
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
