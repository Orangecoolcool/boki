<script setup>
import { ref, computed, inject } from 'vue'

const isDark = inject('isDark')

const categories = ref(['全部', '风景', '画师收藏', '截图', '壁纸', '日常'])
const activeCategory = ref('全部')
const lightbox = ref(null)

const images = ref([
  { id: 1, title: '桜と青空', category: '风景', src: '', desc: '春の日、満開の桜並木。' },
  { id: 2, title: '夏の海', category: '风景', src: '', desc: '波の音、潮風の匂い。' },
  { id: 3, title: 'Rella — 夕暮れ', category: '画师收藏', src: '', desc: '神絵師 Rella さんの夕焼けイラスト。' },
  { id: 4, title: 'wlop — Ghostblade', category: '画师收藏', src: '', desc: '鬼刀シリーズ、圧巻の光と影。' },
  { id: 5, title: '原神 — 璃月夜景', category: '截图', src: '', desc: '海灯祭の璃月港、まるで夢のよう。' },
  { id: 6, title: '崩壊スターレイル — ピノコニー', category: '截图', src: '', desc: '夢の世界、黄金の時刻。' },
  { id: 7, title: '富士山の朝焼け', category: '壁纸', src: '', desc: '赤富士、静寂の荘厳さ。' },
  { id: 8, title: '星空カフェ', category: '日常', src: '', desc: '深夜のコーヒーと星。' },
  { id: 9, title: '秋の紅葉', category: '风景', src: '', desc: '京都嵐山の紅葉トンネル。' },
])

const aspectClasses = ['aspect-[4/3]', 'aspect-square', 'aspect-[3/4]']
const emojis = ['🌸', '🌊', '🌅', '🎨', '🏮', '✨', '🗻', '☕', '🍂']

function bgStyle(idx) {
  const h1 = idx * 40
  const h2 = idx * 40 + 30
  const h3 = idx * 40 + 60
  return {
    background: 'linear-gradient(135deg, hsl(' + h1 + ', 55%, 75%) 0%, hsl(' + h2 + ', 50%, 65%) 50%, hsl(' + h3 + ', 45%, 55%) 100%)'
  }
}

const filteredImages = computed(() => {
  if (activeCategory.value === '全部') return images.value
  return images.value.filter(img => img.category === activeCategory.value)
})

function openLightbox(img) { lightbox.value = img }
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 py-8">
    <div class="text-center mb-10">
      <h1 class="text-3xl md:text-4xl font-bold font-pixel text-xs md:text-sm"
        :class="isDark ? 'text-monoLavender glow-text' : 'text-forest glow-text'">🖼️ 图片画廊</h1>
      <p class="mt-2 text-sm" :class="isDark ? 'text-monoMuted' : 'text-ink/50'">美しきものよ、永遠に。</p>
    </div>

    <div class="flex flex-wrap justify-center gap-2 mb-8">
      <button
        v-for="cat in categories" :key="cat" @click="activeCategory = cat"
        class="nes-btn text-xs px-3 py-1"
        :class="activeCategory === cat ? 'is-primary' : ''"
      >{{ cat }}</button>
    </div>

    <div class="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
      <div
        v-for="(image, idx) in filteredImages"
        :key="image.id"
        @click="openLightbox(image)"
        class="break-inside-avoid glass-card overflow-hidden cursor-pointer group animate-fade-in"
        :style="{ animationDelay: idx * 0.05 + 's' }"
      >
        <div class="w-full flex items-center justify-center relative overflow-hidden"
          :class="aspectClasses[idx % 3]" :style="bgStyle(idx)">
          <span class="text-4xl opacity-40 group-hover:opacity-70 group-hover:scale-125 transition-all duration-500">
            {{ emojis[idx % emojis.length] }}
          </span>
          <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span class="text-white text-sm font-pixel text-xs">VIEW</span>
          </div>
        </div>
        <div class="p-3">
          <h3 class="font-bold text-sm transition-colors"
            :class="isDark ? 'group-hover:text-monoLavender' : 'group-hover:text-forest'">{{ image.title }}</h3>
          <p class="text-xs mt-1" :class="isDark ? 'text-monoMuted' : 'text-ink/35'">{{ image.desc }}</p>
          <span class="text-xs mt-1 inline-block"
            :class="isDark ? 'text-monoTeal/70' : 'text-forest/50'">{{ image.category }}</span>
        </div>
      </div>
    </div>

    <!-- Lightbox -->
    <div v-if="lightbox"
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      @click.self="lightbox = null">
      <div class="max-w-2xl w-full glass-card p-6 relative">
        <button class="absolute top-3 right-3 nes-btn is-error text-xs px-2 py-1" @click="lightbox = null">✕</button>
        <div class="aspect-video rounded-lg flex items-center justify-center mb-4"
          :class="isDark ? 'bg-gradient-to-br from-monoLavender/15 via-monoTeal/15 to-monoGold/15' : 'bg-gradient-to-br from-forest/10 via-ghibliSky/10 to-moss/10'">
          <span class="text-8xl">✨</span>
        </div>
        <h2 class="text-xl font-bold">{{ lightbox.title }}</h2>
        <p class="mt-2" :class="isDark ? 'text-monoMuted' : 'text-ink/50'">{{ lightbox.desc }}</p>
        <p class="text-xs mt-2" :class="isDark ? 'text-monoTeal/70' : 'text-forest/50'">{{ lightbox.category }}</p>
      </div>
    </div>
  </div>
</template>
