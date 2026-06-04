<script setup>
import { inject } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isDark = inject('isDark')

const features = [
  { title: '🎬 视频收藏', desc: '珍藏的动画、MAD、AMV与音乐MV', color: 'from-forest/10 to-emerald-500/10', border: 'border-forest/20', path: '/videos', emoji: '🎬' },
  { title: '🖼️ 图片画廊', desc: '画师神作、截图收藏、壁纸集', color: 'from-ghibliSky/10 to-cyan-500/10', border: 'border-ghibliSky/20', path: '/images', emoji: '🖼️' },
  { title: '📖 生活记录', desc: '日常碎碎念、旅行回忆、观影笔记', color: 'from-warmAmber/10 to-orange-500/10', border: 'border-warmAmber/20', path: '/life', emoji: '📖' },
  { title: '💻 技术分享', desc: '前端、全栈、工具链折腾笔记', color: 'from-moss/10 to-green-500/10', border: 'border-moss/20', path: '/tech', emoji: '💻' },
]

const statusItems = [
  { emoji: '🎮', text: '最近在玩：原神 & 星穹铁道' },
  { emoji: '📺', text: '追番中：《葬送的芙莉莲》' },
  { emoji: '🎵', text: '循环：久石譲 — 風のとおり道' },
  { emoji: '☕', text: 'Coding with matcha latte ~' },
]
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 py-8">
    <!-- Hero -->
    <section class="text-center py-16 md:py-24">
      <div class="inline-block animate-float mb-8">
        <div class="w-32 h-32 mx-auto rounded-full gradient-border">
          <div class="w-full h-full rounded-full flex items-center justify-center text-6xl"
            :class="isDark ? 'bg-monoDeep' : 'bg-cream'">
            🌿
          </div>
        </div>
      </div>

      <h1 class="text-4xl md:text-6xl font-bold mb-4 font-pixel text-xs md:text-sm tracking-wider"
        :class="isDark ? 'text-monoLavender glow-text' : 'text-forest glow-text'">
        ボキの森
      </h1>
      <p class="text-xl md:text-2xl font-anime font-light mb-2"
        :class="isDark ? 'text-monoTeal' : 'text-forestDeep/80'">
        Boki.No.Mori
      </p>
      <p class="max-w-md mx-auto text-sm leading-relaxed"
        :class="isDark ? 'text-monoMuted' : 'text-ink/50'">
        風と緑とコードの狭間で、小さな日々を紡いで。
        <br/>在微风与绿意的缝隙间，编织小小的日常。
      </p>

      <!-- Status Bar -->
      <div class="mt-10 flex flex-wrap justify-center gap-3">
        <span
          v-for="item in statusItems"
          :key="item.text"
          class="px-4 py-2 rounded-full glass-card text-xs inline-flex items-center gap-2 transition-all duration-500"
        >
          <span>{{ item.emoji }}</span>
          <span :class="isDark ? 'text-monoMuted' : 'text-ink/60'">{{ item.text }}</span>
        </span>
      </div>
    </section>

    <!-- Feature Cards -->
    <section class="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div
        v-for="feature in features"
        :key="feature.title"
        @click="router.push(feature.path)"
        class="glass-card p-6 cursor-pointer group relative overflow-hidden"
      >
        <div class="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500" :class="feature.color"></div>
        <div class="relative z-10">
          <h3 class="text-lg font-bold mb-2 transition-colors"
            :class="isDark ? 'group-hover:text-monoLavender' : 'group-hover:text-forest'">
            {{ feature.title }}
          </h3>
          <p class="text-sm transition-colors"
            :class="isDark ? 'text-monoMuted group-hover:text-monoText' : 'text-ink/45 group-hover:text-ink/70'">
            {{ feature.desc }}
          </p>
        </div>
      </div>
    </section>

    <!-- Quote -->
    <section class="mt-16 text-center">
      <div class="glass-card inline-block px-8 py-6 max-w-lg">
        <p class="text-lg italic font-anime font-light"
          :class="isDark ? 'text-monoMuted' : 'text-ink/50'">
          「風の谷のナウシカ」— 蒼き衣を纏いて、金色の野に降り立つべし。
        </p>
        <p class="text-xs mt-2"
          :class="isDark ? 'text-monoWisp' : 'text-ink/25'">
          — "He who wears the blue robe shall descend upon the golden field."
        </p>
      </div>
    </section>

    <!-- Clock Widget -->
    <section class="mt-12 text-center">
      <div class="inline-block glass-card px-6 py-4">
        <p class="text-xs font-pixel tracking-widest"
          :class="isDark ? 'text-monoWisp' : 'text-ink/30'">
          {{ new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' }) }}
        </p>
      </div>
    </section>
  </div>
</template>
