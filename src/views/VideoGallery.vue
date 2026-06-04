<script setup>
import { ref, computed, inject } from 'vue'

const isDark = inject('isDark')

const categories = ref(['全部', 'MAD/AMV', '动画剪辑', '音乐MV', 'Vtuber', '其他'])
const activeCategory = ref('全部')

const videos = ref([
  { id: 1, title: '【MAD】君の名は。— 前前前世', category: 'MAD/AMV', thumbnail: '', url: '#', desc: '用火花编织的记忆，穿越时空的羁绊。' },
  { id: 2, title: 'Violet Evergarden — Letter', category: '动画剪辑', thumbnail: '', url: '#', desc: '每一封信，都是一颗心的重量。' },
  { id: 3, title: 'ヨルシカ — ただ君に晴れ MV', category: '音乐MV', thumbnail: '', url: '#', desc: '夏日、单车、和你。' },
  { id: 4, title: '【静止系MAD】Fate — Last Stardust', category: 'MAD/AMV', thumbnail: '', url: '#', desc: '即使伤痕累累，也要成为某人的英雄。' },
  { id: 5, title: 'Hololive — ぺこら大爆笑集', category: 'Vtuber', thumbnail: '', url: '#', desc: '兔田建设！ぺこぺこぺこ！' },
  { id: 6, title: 'Eve — 廻廻奇譚 MV', category: '音乐MV', thumbnail: '', url: '#', desc: '呪術廻戦 OP、疾走感MAX。' },
  { id: 7, title: '【手书】明日ちゃんのセーラー服', category: '动画剪辑', thumbnail: '', url: '#', desc: '青春、水手服与黄昏。' },
  { id: 8, title: 'ずっと真夜中でいいのに。— 秒針を噛む', category: '音乐MV', thumbnail: '', url: '#', desc: '深夜の独白、噛みしめるように。' },
])

const filteredVideos = computed(() => {
  if (activeCategory.value === '全部') return videos.value
  return videos.value.filter(v => v.category === activeCategory.value)
})
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 py-8">
    <div class="text-center mb-10">
      <h1 class="text-3xl md:text-4xl font-bold font-pixel text-xs md:text-sm"
        :class="isDark ? 'text-monoLavender glow-text' : 'text-forest glow-text'">🎬 视频收藏</h1>
      <p class="mt-2 text-sm" :class="isDark ? 'text-monoMuted' : 'text-ink/50'">珍藏的每一个瞬间，都在帧与帧之间。</p>
    </div>

    <div class="flex flex-wrap justify-center gap-2 mb-8">
      <button
        v-for="cat in categories" :key="cat" @click="activeCategory = cat"
        class="nes-btn text-xs px-3 py-1"
        :class="activeCategory === cat ? 'is-primary' : ''"
      >{{ cat }}</button>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="video in filteredVideos" :key="video.id" class="glass-card overflow-hidden group cursor-pointer">
        <div class="aspect-video flex items-center justify-center relative overflow-hidden"
          :class="isDark ? 'bg-gradient-to-br from-monoLavender/10 via-monoTeal/10 to-monoGold/10' : 'bg-gradient-to-br from-forest/10 via-ghibliSky/10 to-moss/10'">
          <span class="text-5xl group-hover:scale-110 transition-transform duration-500">▶️</span>
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
            <span class="text-white opacity-0 group-hover:opacity-100 transition-opacity text-2xl">🎬</span>
          </div>
          <span class="absolute top-2 right-2 text-xs px-2 py-1 rounded-full bg-black/30 text-white/80">{{ video.category }}</span>
        </div>
        <div class="p-4">
          <h3 class="font-bold text-sm mb-1 line-clamp-2 transition-colors"
            :class="isDark ? 'group-hover:text-monoLavender' : 'group-hover:text-forest'">{{ video.title }}</h3>
          <p class="text-xs line-clamp-2" :class="isDark ? 'text-monoMuted' : 'text-ink/40'">{{ video.desc }}</p>
        </div>
      </div>
    </div>

    <div v-if="filteredVideos.length === 0" class="text-center py-20">
      <span class="text-6xl block mb-4">📭</span>
      <p :class="isDark ? 'text-monoMuted' : 'text-ink/30'">这个分类下还没有收藏呢~</p>
    </div>
  </div>
</template>
