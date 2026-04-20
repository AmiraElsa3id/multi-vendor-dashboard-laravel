<script setup lang="ts">
import { ref } from 'vue'
import { Head, Link, useForm } from '@inertiajs/vue3'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ShoppingCart, 
  Star, 
  Heart, 
  Share2,
  Store,
  Package,
  ChevronLeft
} from 'lucide-vue-next'
import { useCart } from '@/composables/useCart'
import { useToast } from '@/composables/useToast'

const props = defineProps<{
  product: {
    id: string
    name: string
    slug: string
    description: string
    price: number
    category: string
    stock: number
    images: Array<{
      id: string
      url: string
      alt: string
    }>
    vendor: {
      id: string
      name: string
      slug: string
    }
    rating?: number
    reviews_count?: number
    specifications?: Array<{
      name: string
      value: string
    }>
  }
  relatedProducts: Array<{
    id: string
    name: string
    price: number
    image?: string
    vendor_name: string
  }>
}>()

const { addToCart } = useCart()
const { success } = useToast()

const quantity = ref(1)
const selectedImage = ref(0)

const addToCartHandler = async () => {
  try {
    await addToCart(props.product.id, quantity.value)
    success(`${props.product.name} added to cart!`)
  } catch (error) {
    console.error('Failed to add to cart:', error)
  }
}

const incrementQuantity = () => {
  if (quantity.value < props.product.stock) {
    quantity.value++
  }
}

const decrementQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

const selectImage = (index: number) => {
  selectedImage.value = index
}
</script>

<template>
  <Head :title="product.name" />

  <div class="space-y-6">
    <!-- Breadcrumb -->
    <nav class="flex items-center space-x-2 text-sm text-muted-foreground">
      <Link :href="route('home')" class="hover:text-foreground">Home</Link>
      <span>/</span>
      <Link :href="route('categories.show', product.category)" class="hover:text-foreground">
        {{ product.category }}
      </Link>
      <span>/</span>
      <span class="text-foreground">{{ product.name }}</span>
    </nav>

    <div class="grid gap-8 lg:grid-cols-2">
      <!-- Product Images -->
      <div class="space-y-4">
        <div class="aspect-square overflow-hidden rounded-lg border">
          <img
            :src="product.images[selectedImage]?.url || '/placeholder-product.jpg'"
            :alt="product.images[selectedImage]?.alt || product.name"
            class="h-full w-full object-cover"
          />
        </div>
        
        <div class="flex space-x-2 overflow-x-auto">
          <button
            v-for="(image, index) in product.images"
            :key="image.id"
            @click="selectImage(index)"
            class="flex-shrink-0 overflow-hidden rounded border-2 transition-colors"
            :class="selectedImage === index ? 'border-primary' : 'border-border'"
          >
            <img
              :src="image.url"
              :alt="image.alt"
              class="h-16 w-16 object-cover"
            />
          </button>
        </div>
      </div>

      <!-- Product Details -->
      <div class="space-y-6">
        <div>
          <div class="mb-2 flex items-center space-x-2">
            <Badge variant="secondary">{{ product.category }}</Badge>
            <div v-if="product.rating" class="flex items-center">
              <Star class="mr-1 h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span class="text-sm font-medium">{{ product.rating.toFixed(1) }}</span>
              <span v-if="product.reviews_count" class="text-sm text-muted-foreground">
                ({{ product.reviews_count }} reviews)
              </span>
            </div>
          </div>
          
          <h1 class="text-3xl font-bold">{{ product.name }}</h1>
          
          <div class="flex items-center space-x-4">
            <span class="text-3xl font-bold text-primary">${{ product.price.toFixed(2) }}</span>
            <Badge :variant="product.stock > 10 ? 'default' : product.stock > 0 ? 'secondary' : 'destructive'">
              {{ product.stock > 0 ? `${product.stock} in stock` : 'Out of stock' }}
            </Badge>
          </div>
        </div>

        <div class="flex items-center space-x-4">
          <div class="flex items-center space-x-2">
            <Store class="h-4 w-4 text-muted-foreground" />
            <Link
              :href="route('vendors.show', product.vendor.slug)"
              class="text-sm font-medium hover:text-primary"
            >
              {{ product.vendor.name }}
            </Link>
          </div>
        </div>

        <p class="text-muted-foreground">{{ product.description }}</p>

        <!-- Quantity and Add to Cart -->
        <div class="space-y-4">
          <div class="flex items-center space-x-4">
            <span class="text-sm font-medium">Quantity:</span>
            <div class="flex items-center">
              <Button
                variant="outline"
                size="sm"
                @click="decrementQuantity"
                :disabled="quantity <= 1"
              >
                -
              </Button>
              <span class="mx-4 min-w-[3rem] text-center">{{ quantity }}</span>
              <Button
                variant="outline"
                size="sm"
                @click="incrementQuantity"
                :disabled="quantity >= product.stock"
              >
                +
              </Button>
            </div>
          </div>

          <div class="flex space-x-2">
            <Button
              @click="addToCartHandler"
              :disabled="product.stock === 0"
              class="flex-1"
            >
              <ShoppingCart class="mr-2 h-4 w-4" />
              Add to Cart
            </Button>
            <Button variant="outline" size="icon">
              <Heart class="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Share2 class="h-4 w-4" />
            </Button>
          </div>
        </div>

        <!-- Specifications -->
        <div v-if="product.specifications?.length" class="space-y-3">
          <h3 class="text-lg font-semibold">Specifications</h3>
          <div class="space-y-2">
            <div
              v-for="spec in product.specifications"
              :key="spec.name"
              class="flex justify-between border-b pb-2"
            >
              <span class="text-sm font-medium">{{ spec.name }}</span>
              <span class="text-sm text-muted-foreground">{{ spec.value }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Related Products -->
    <section v-if="relatedProducts.length">
      <h2 class="mb-4 text-2xl font-bold">Related Products</h2>
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card
          v-for="relatedProduct in relatedProducts"
          :key="relatedProduct.id"
          class="overflow-hidden transition-shadow hover:shadow-lg"
        >
          <Link :href="route('products.show', relatedProduct.id)">
            <div class="aspect-square bg-muted">
              <img
                v-if="relatedProduct.image"
                :src="relatedProduct.image"
                :alt="relatedProduct.name"
                class="h-full w-full object-cover"
              />
              <div
                v-else
                class="flex h-full items-center justify-center text-muted-foreground"
              >
                <Package class="h-12 w-12" />
              </div>
            </div>
            
            <CardHeader class="pb-2">
              <CardTitle class="line-clamp-1 text-lg">{{ relatedProduct.name }}</CardTitle>
              <CardDescription>{{ relatedProduct.vendor_name }}</CardDescription>
            </CardHeader>
            
            <CardContent class="pt-0">
              <div class="text-lg font-bold">${{ relatedProduct.price.toFixed(2) }}</div>
            </CardContent>
          </Link>
        </Card>
      </div>
    </section>
  </div>
</template>
