<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Plus, 
  Edit, 
  Trash2,
  Folder,
  Package
} from 'lucide-vue-next'

defineProps<{
  categories: Array<{
    id: string
    name: string
    slug: string
    description?: string
    products_count: number
    is_active: boolean
    created_at: string
  }>
}>()
</script>

<template>
  <Head title="Categories" />

  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Categories</h1>
        <p class="text-muted-foreground">
          Manage product categories
        </p>
      </div>
      <Button as-child>
        <Link :href="route('admin.categories.create')">
          <Plus class="mr-2 h-4 w-4" />
          Add Category
        </Link>
      </Button>
    </div>

    <Card>
      <CardHeader>
        <CardTitle>All Categories</CardTitle>
        <CardDescription>
          Product categories help organize your marketplace
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b">
                <th class="text-left p-3 font-medium">Category</th>
                <th class="text-left p-3 font-medium">Slug</th>
                <th class="text-left p-3 font-medium">Products</th>
                <th class="text-left p-3 font-medium">Status</th>
                <th class="text-left p-3 font-medium">Created</th>
                <th class="text-left p-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="category in categories" 
                :key="category.id"
                class="border-b hover:bg-muted/50"
              >
                <td class="p-3">
                  <div class="flex items-center space-x-3">
                    <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <Folder class="h-5 w-5" />
                    </div>
                    <div>
                      <p class="font-medium">{{ category.name }}</p>
                      <p v-if="category.description" class="text-sm text-muted-foreground">
                        {{ category.description }}
                      </p>
                    </div>
                  </div>
                </td>
                <td class="p-3">
                  <code class="rounded bg-muted px-2 py-1 text-sm">
                    {{ category.slug }}
                  </code>
                </td>
                <td class="p-3">
                  <div class="flex items-center">
                    <Package class="mr-1 h-4 w-4" />
                    {{ category.products_count }}
                  </div>
                </td>
                <td class="p-3">
                  <Badge :variant="category.is_active ? 'default' : 'secondary'">
                    {{ category.is_active ? 'Active' : 'Inactive' }}
                  </Badge>
                </td>
                <td class="p-3">
                  {{ new Date(category.created_at).toLocaleDateString() }}
                </td>
                <td class="p-3">
                  <div class="flex items-center space-x-2">
                    <Button variant="outline" size="sm" as-child>
                      <Link :href="route('admin.categories.edit', category.id)">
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
          
          <div v-if="categories.length === 0" class="text-center py-12">
            <Folder class="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 class="mt-2 text-sm font-semibold">No categories</h3>
            <p class="mt-1 text-sm text-muted-foreground">
              Get started by adding a new category.
            </p>
            <div class="mt-6">
              <Button as-child>
                <Link :href="route('admin.categories.create')">
                  <Plus class="mr-2 h-4 w-4" />
                  Add Category
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
