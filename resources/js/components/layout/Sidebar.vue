<script setup lang="ts">
import { ref, computed } from 'vue'
import { Link, usePage } from '@inertiajs/vue3'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useAuthStore } from '@/stores/auth'
import { 
  Menu, 
  X, 
  Home, 
  Package, 
  ShoppingCart, 
  Users, 
  Settings,
  Store,
  TrendingUp,
  FileText
} from 'lucide-vue-next'

interface Props {
  open?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  open: true
})

const emit = defineEmits<{
  toggle: []
}>()

const authStore = useAuthStore()
const page = usePage()

const navigation = computed(() => {
  if (authStore.isAdmin) {
    return [
      {
        name: 'Dashboard',
        href: route('admin.dashboard'),
        icon: Home,
        current: route().current('admin.dashboard')
      },
      {
        name: 'Vendors',
        href: route('admin.vendors.index'),
        icon: Store,
        current: route().current('admin.vendors.index')
      },
      {
        name: 'Categories',
        href: route('admin.categories.index'),
        icon: Menu,
        current: route().current('admin.categories.index')
      },
      {
        name: 'Orders',
        href: route('admin.orders.index'),
        icon: FileText,
        current: route().current('admin.orders.index')
      },
      {
        name: 'Analytics',
        href: route('admin.analytics'),
        icon: TrendingUp,
        current: route().current('admin.analytics')
      }
    ]
  } else if (authStore.isVendor) {
    return [
      {
        name: 'Dashboard',
        href: route('vendor.dashboard'),
        icon: Home,
        current: route().current('vendor.dashboard')
      },
      {
        name: 'Products',
        href: route('vendor.products.index'),
        icon: Package,
        current: route().current('vendor.products.index')
      },
      {
        name: 'Orders',
        href: route('vendor.orders.index'),
        icon: FileText,
        current: route().current('vendor.orders.index')
      },
      {
        name: 'Analytics',
        href: route('vendor.analytics'),
        icon: TrendingUp,
        current: route().current('vendor.analytics')
      }
    ]
  } else {
    return [
      {
        name: 'Home',
        href: route('home'),
        icon: Home,
        current: route().current('home')
      },
      {
        name: 'Products',
        href: route('products.index'),
        icon: Package,
        current: route().current('products.index')
      },
      {
        name: 'Orders',
        href: route('orders.index'),
        icon: FileText,
        current: route().current('orders.index')
      },
      {
        name: 'Cart',
        href: route('cart.index'),
        icon: ShoppingCart,
        current: route().current('cart.index')
      }
    ]
  }
})

const toggleSidebar = () => {
  emit('toggle')
}
</script>

<template>
  <div
    :class="[
      'fixed inset-y-0 left-0 z-50 w-64 bg-card border-r transition-transform duration-300 ease-in-out lg:static lg:translate-x-0',
      open ? 'translate-x-0' : '-translate-x-full'
    ]"
  >
    <!-- Header -->
    <div class="flex items-center justify-between p-4 border-b">
      <div class="flex items-center space-x-3">
        <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <span class="text-sm font-bold">VD</span>
        </div>
        <span class="font-semibold">Vendor Dashboard</span>
      </div>
      
      <Button
        variant="ghost"
        size="sm"
        @click="toggleSidebar"
        class="lg:hidden"
      >
        <X class="h-4 w-4" />
      </Button>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 overflow-y-auto p-4">
      <ul class="space-y-2">
        <li v-for="item in navigation" :key="item.name">
          <Link
            :href="item.href"
            :class="[
              'flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              item.current
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            ]"
          >
            <component :is="item.icon" class="h-4 w-4" />
            <span>{{ item.name }}</span>
          </Link>
        </li>
      </ul>
    </nav>

    <!-- User Section -->
    <div class="border-t p-4">
      <div class="flex items-center space-x-3">
        <div class="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
          <span class="text-xs font-medium">
            {{ authStore.user?.name?.charAt(0).toUpperCase() }}
          </span>
        </div>
        <div class="flex-1 min-w-0">
          <p class="truncate text-sm font-medium">{{ authStore.user?.name }}</p>
          <p class="truncate text-xs text-muted-foreground">{{ authStore.user?.email }}</p>
        </div>
      </div>
      
      <div class="mt-4 space-y-1">
        <Link
          :href="route('profile.edit')"
          class="flex items-center space-x-2 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <Settings class="h-4 w-4" />
          <span>Settings</span>
        </Link>
        
        <form method="POST" :action="route('logout')">
          <button
            type="submit"
            class="flex w-full items-center space-x-2 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          >
            <span>Logout</span>
          </button>
        </form>
      </div>
    </div>
  </div>
</template>
