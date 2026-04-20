<script setup lang="ts">
import { ref } from 'vue'
import { Link } from '@inertiajs/vue3'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import { useUIStore } from '@/stores/ui'
import { 
  Menu, 
  Bell, 
  Search, 
  ShoppingCart,
  User,
  Sun,
  Moon,
  Monitor
} from 'lucide-vue-next'

const emit = defineEmits<{
  toggleSidebar: []
}>()

const authStore = useAuthStore()
const cartStore = useCartStore()
const uiStore = useUIStore()

const searchQuery = ref('')
const notificationsOpen = ref(false)

const toggleSidebar = () => {
  emit('toggleSidebar')
}

const toggleTheme = () => {
  const currentTheme = uiStore.theme
  const newTheme = currentTheme === 'light' ? 'dark' : currentTheme === 'dark' ? 'system' : 'light'
  uiStore.setTheme(newTheme)
}

const performSearch = () => {
  if (searchQuery.value.trim()) {
    // Navigate to search results page
    window.location.href = route('search', { q: searchQuery.value })
  }
}
</script>

<template>
  <header class="flex h-16 items-center justify-between border-b bg-background px-4">
    <!-- Left Side -->
    <div class="flex items-center space-x-4">
      <Button
        variant="ghost"
        size="sm"
        @click="toggleSidebar"
        class="lg:hidden"
      >
        <Menu class="h-4 w-4" />
      </Button>

      <!-- Search -->
      <div class="relative hidden md:block">
        <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          v-model="searchQuery"
          @keyup.enter="performSearch"
          type="text"
          placeholder="Search products..."
          class="w-64 rounded-lg border border-input bg-background pl-10 pr-4 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
      </div>
    </div>

    <!-- Center - Logo -->
    <div class="flex items-center">
      <Link :href="route('home')" class="flex items-center space-x-2">
        <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <span class="text-sm font-bold">VD</span>
        </div>
        <span class="hidden font-semibold sm:inline">Vendor Dashboard</span>
      </Link>
    </div>

    <!-- Right Side -->
    <div class="flex items-center space-x-4">
      <!-- Cart -->
      <Button variant="ghost" size="sm" as-child>
        <Link :href="route('cart.index')" class="relative">
          <ShoppingCart class="h-4 w-4" />
          <Badge
            v-if="cartStore.itemCount > 0"
            variant="destructive"
            class="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs"
          >
            {{ cartStore.itemCount }}
          </Badge>
        </Link>
      </Button>

      <!-- Notifications -->
      <div class="relative">
        <Button variant="ghost" size="sm" @click="notificationsOpen = !notificationsOpen">
          <Bell class="h-4 w-4" />
        </Button>
        
        <!-- Notifications Dropdown -->
        <div
          v-if="notificationsOpen"
          class="absolute right-0 top-full z-50 mt-2 w-80 rounded-lg border bg-popover p-4 shadow-lg"
        >
          <div class="text-sm font-medium">Notifications</div>
          <div class="mt-2 text-sm text-muted-foreground">
            No new notifications
          </div>
        </div>
      </div>

      <!-- Theme Toggle -->
      <Button variant="ghost" size="sm" @click="toggleTheme">
        <Sun v-if="uiStore.theme === 'dark'" class="h-4 w-4" />
        <Moon v-else-if="uiStore.theme === 'light'" class="h-4 w-4" />
        <Monitor v-else class="h-4 w-4" />
      </Button>

      <!-- User Menu -->
      <div class="relative">
        <Button variant="ghost" size="sm">
          <User class="h-4 w-4" />
        </Button>
        
        <!-- User Dropdown -->
        <div class="absolute right-0 top-full z-50 mt-2 w-56 rounded-lg border bg-popover p-2 shadow-lg">
          <div class="px-3 py-2 text-sm font-medium">
            {{ authStore.user?.name }}
          </div>
          <div class="text-sm text-muted-foreground">
            {{ authStore.user?.email }}
          </div>
          
          <div class="mt-2 border-t pt-2">
            <Link
              :href="route('profile.edit')"
              class="block w-full rounded px-3 py-2 text-sm text-left hover:bg-accent"
            >
              Profile
            </Link>
            <Link
              :href="route('settings')"
              class="block w-full rounded px-3 py-2 text-sm text-left hover:bg-accent"
            >
              Settings
            </Link>
            
            <form method="POST" :action="route('logout')">
              <button
                type="submit"
                class="w-full rounded px-3 py-2 text-sm text-left text-left hover:bg-accent"
              >
                Logout
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
