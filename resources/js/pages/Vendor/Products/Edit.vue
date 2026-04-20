<script setup lang="ts">
import { Head, Link, useForm } from '@inertiajs/vue3'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Save } from 'lucide-vue-next'

const props = defineProps<{
  product: {
    id: string
    name: string
    slug: string
    description: string
    price: number
    category_id: string
    status: 'active' | 'inactive' | 'draft'
    stock: number
    image?: string
  }
  categories: Array<{
    id: string
    name: string
  }>
}>()

const form = useForm({
  name: props.product.name,
  slug: props.product.slug,
  description: props.product.description,
  price: props.product.price,
  category_id: props.product.category_id,
  status: props.product.status,
  stock: props.product.stock,
  image: null as File | null,
})

const submit = () => {
  form.patch(route('vendor.products.update', props.product.id))
}
</script>

<template>
  <Head title="Edit Product" />

  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Edit Product</h1>
        <p class="text-muted-foreground">
          Update product information
        </p>
      </div>
      <Button variant="outline" as-child>
        <Link :href="route('vendor.products.index')">
          <ArrowLeft class="mr-2 h-4 w-4" />
          Back to Products
        </Link>
      </Button>
    </div>

    <Card>
      <CardHeader>
        <CardTitle>Product Information</CardTitle>
        <CardDescription>
          Update the details of your product
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form @submit.prevent="submit" class="space-y-6">
          <div class="grid gap-4 md:grid-cols-2">
            <div class="space-y-2">
              <Label for="name">Product Name</Label>
              <Input
                id="name"
                v-model="form.name"
                placeholder="Enter product name"
                :error="form.errors.name"
              />
            </div>
            
            <div class="space-y-2">
              <Label for="slug">Slug</Label>
              <Input
                id="slug"
                v-model="form.slug"
                placeholder="product-slug"
                :error="form.errors.slug"
              />
            </div>
          </div>

          <div class="space-y-2">
            <Label for="description">Description</Label>
            <textarea
              id="description"
              v-model="form.description"
              rows="4"
              class="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Enter product description"
              :error="form.errors.description"
            />
          </div>

          <div class="grid gap-4 md:grid-cols-3">
            <div class="space-y-2">
              <Label for="price">Price</Label>
              <Input
                id="price"
                v-model="form.price"
                type="number"
                step="0.01"
                placeholder="0.00"
                :error="form.errors.price"
              />
            </div>
            
            <div class="space-y-2">
              <Label for="category_id">Category</Label>
              <select
                id="category_id"
                v-model="form.category_id"
                class="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                :error="form.errors.category_id"
              >
                <option value="">Select a category</option>
                <option
                  v-for="category in categories"
                  :key="category.id"
                  :value="category.id"
                >
                  {{ category.name }}
                </option>
              </select>
            </div>
            
            <div class="space-y-2">
              <Label for="stock">Stock Quantity</Label>
              <Input
                id="stock"
                v-model="form.stock"
                type="number"
                placeholder="0"
                :error="form.errors.stock"
              />
            </div>
          </div>

          <div class="space-y-2">
            <Label for="status">Status</Label>
            <select
              id="status"
              v-model="form.status"
              class="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              :error="form.errors.status"
            >
              <option value="draft">Draft</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div class="space-y-2">
            <Label for="image">Product Image</Label>
            <Input
              id="image"
              type="file"
              accept="image/*"
              @input="form.image = $event.target.files[0]"
              :error="form.errors.image"
            />
          </div>

          <div class="flex justify-end space-x-2">
            <Button variant="outline" as-child>
              <Link :href="route('vendor.products.index')">
                Cancel
              </Link>
            </Button>
            <Button type="submit" :disabled="form.processing">
              <Save class="mr-2 h-4 w-4" />
              Update Product
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
