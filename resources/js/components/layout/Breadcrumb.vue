<script setup lang="ts">
import { Link } from '@inertiajs/vue3'
import { ChevronRight, Home } from 'lucide-vue-next'

interface BreadcrumbItem {
  name: string
  href?: string
  current?: boolean
}

interface Props {
  items: BreadcrumbItem[]
}

const props = defineProps<Props>()
</script>

<template>
  <nav class="flex items-center space-x-2 text-sm text-muted-foreground">
    <Link
      :href="route('home')"
      class="flex items-center hover:text-foreground"
    >
      <Home class="h-4 w-4" />
    </Link>
    
    <ChevronRight
      v-for="(_, index) in props.items.length - 1"
      :key="index"
      class="h-4 w-4"
    />
    
    <template v-for="(item, index) in props.items" :key="index">
      <Link
        v-if="item.href"
        :href="item.href"
        :class="[
          'hover:text-foreground',
          item.current ? 'text-foreground font-medium' : ''
        ]"
      >
        {{ item.name }}
      </Link>
      <span v-else :class="item.current ? 'text-foreground font-medium' : ''">
        {{ item.name }}
      </span>
    </template>
  </nav>
</template>
