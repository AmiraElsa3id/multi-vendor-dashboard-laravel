<script setup lang="ts">
import { ref } from 'vue'
import { Head } from '@inertiajs/vue3'
import { useUIStore } from '@/stores/ui'
import AppSidebar from './Sidebar.vue'
import AppTopBar from './TopBar.vue'

interface Props {
  title?: string
  description?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  description: ''
})

const uiStore = useUIStore()
const sidebarOpen = ref(true)

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
  uiStore.toggleSidebar()
}
</script>

<template>
  <div class="min-h-screen bg-background">
    <Head :title="title" />
    
    <div class="flex">
      <!-- Sidebar -->
      <AppSidebar :open="sidebarOpen" @toggle="toggleSidebar" />
      
      <!-- Main Content -->
      <div class="flex flex-1 flex-col">
        <!-- Top Bar -->
        <AppTopBar @toggle-sidebar="toggleSidebar" />
        
        <!-- Page Content -->
        <main class="flex-1 p-6">
          <div v-if="title || description" class="mb-6">
            <h1 v-if="title" class="text-3xl font-bold tracking-tight">{{ title }}</h1>
            <p v-if="description" class="text-muted-foreground">{{ description }}</p>
          </div>
          
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>
