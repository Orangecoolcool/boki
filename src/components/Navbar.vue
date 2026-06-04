<script setup>
import { ref, inject } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const mobileOpen = ref(false)

const isDark = inject('isDark')
const toggleTheme = inject('toggleTheme')

const navItems = [
  { path: '/', label: '🏠 Home', icon: '🏠' },
  { path: '/videos', label: '🎬 Video', icon: '🎬' },
  { path: '/images', label: '🖼️ Gallery', icon: '🖼️' },
  { path: '/life', label: '📖 Life', icon: '📖' },
  { path: '/tech', label: '💻 Tech', icon: '💻' },
]

function isActive(path) {
  return route.path === path
}
</script>

<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 rounded-none border-t-0 border-l-0 border-r-0 transition-all duration-500"
    :class="isDark
      ? 'bg-monoDeep/80 backdrop-blur-md border-b border-monoWisp/15'
      : 'bg-cream/70 backdrop-blur-md border-b border-forest/10 shadow-sm'"
  >
    <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
      <!-- Logo -->
      <router-link to="/" class="flex items-center gap-2 group shrink-0">
        <span class="text-3xl animate-float">🌿</span>
        <span class="text-lg font-bold font-pixel tracking-wider"
          :class="isDark ? 'text-monoLavender glow-text' : 'text-forest glow-text'">
          ボキの森
        </span>
      </router-link>

      <!-- Desktop Nav + Theme Toggle -->
      <div class="hidden md:flex items-center gap-1">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="px-3 py-2 rounded-lg transition-all duration-300 text-sm font-medium whitespace-nowrap"
          :class="isActive(item.path)
            ? (isDark
              ? 'bg-monoLavender/15 text-monoLavender border border-monoLavender/25'
              : 'bg-forest/10 text-forest font-semibold border border-forest/20')
            : (isDark
              ? 'text-monoMuted hover:text-monoLavender hover:bg-white/5'
              : 'text-ink/60 hover:text-forest hover:bg-forest/5')"
        >
          {{ item.label }}
        </router-link>

        <!-- Theme Toggle -->
        <button
          @click="toggleTheme"
          class="ml-2 theme-toggle nes-btn text-xs px-2 py-1"
          :class="isDark ? 'is-primary' : ''"
          :title="isDark ? 'Switch to Ghibli light' : 'Switch to melancholy dark'"
        >
          {{ isDark ? '🌙' : '☀️' }}
        </button>
      </div>

      <!-- Mobile Toggle -->
      <button class="md:hidden nes-btn text-xs px-2 py-1" :class="isDark ? 'is-primary' : ''" @click="mobileOpen = !mobileOpen">
        {{ mobileOpen ? '✕' : '☰' }}
      </button>
    </div>

    <!-- Mobile Menu -->
    <div
      v-if="mobileOpen"
      class="md:hidden px-4 pb-4 flex flex-col gap-2 animate-slide-up"
    >
      <router-link
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        @click="mobileOpen = false"
        class="px-4 py-3 rounded-lg text-sm font-medium transition-all"
        :class="isActive(item.path)
          ? (isDark
            ? 'bg-monoLavender/15 text-monoLavender border border-monoLavender/25'
            : 'bg-forest/10 text-forest border border-forest/20')
          : (isDark
            ? 'text-monoMuted hover:text-monoLavender'
            : 'text-ink/60 hover:text-forest')"
      >
        {{ item.icon }} {{ item.label.replace(item.icon + ' ', '') }}
      </router-link>
      <button
        @click="toggleTheme; mobileOpen = false"
        class="nes-btn text-xs px-3 py-2 self-start mt-1"
        :class="isDark ? 'is-primary' : ''"
      >
        {{ isDark ? '🌙 忧郁模式' : '☀️ 吉卜力模式' }}
      </button>
    </div>
  </nav>
</template>
