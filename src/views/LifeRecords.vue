<script setup>
import { ref, inject } from 'vue'

const isDark = inject('isDark')

const posts = ref([
  { id: 1, date: '2026-05-28', title: '鎌倉の海と江ノ電', emoji: '🌊', mood: '😌 まったり', excerpt: '江ノ電に揺られて鎌倉へ。海を見ながら食べたしらす丼は格別でした。', tags: ['旅行', '鎌倉', '食べ歩き'] },
  { id: 2, date: '2026-05-20', title: '深夜のコーディングと抹茶ラテ', emoji: '💻', mood: '🔥 集中', excerpt: 'Vue 3 の Composition API が楽しすぎて気づいたら朝4時。抹茶ラテ3杯目。', tags: ['Coding', '深夜', 'カフェ'] },
  { id: 3, date: '2026-05-15', title: '「葬送のフリーレン」最終回', emoji: '📺', mood: '😭 感動', excerpt: 'ヒンメルとの旅路、フェルンとシュタルクの成長。涙腺崩壊。みんな見て。', tags: ['アニメ', 'レビュー', 'フリーレン'] },
  { id: 4, date: '2026-05-10', title: '秋葉原でガチャ散財', emoji: '🎰', mood: '💸 散財', excerpt: '推しのアクスタが出なくて気づいたら5000円…でも後悔はない。', tags: ['オタ活', '秋葉原', 'グッズ'] },
  { id: 5, date: '2026-05-01', title: 'GWは引きこもりゲーム三昧', emoji: '🎮', mood: '🎮 廃人', excerpt: '原神の新マップ探索とスタレのイベント。外は人多いし家が一番。', tags: ['ゲーム', '原神', 'スタレ'] },
])

const selectedPost = ref(null)
function openPost(post) { selectedPost.value = post }
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <div class="text-center mb-10">
      <h1 class="text-3xl md:text-4xl font-bold font-pixel text-xs md:text-sm"
        :class="isDark ? 'text-monoLavender glow-text' : 'text-forest glow-text'">📖 生活记录</h1>
      <p class="mt-2 text-sm" :class="isDark ? 'text-monoMuted' : 'text-ink/50'">日常のカケラを綴る場所。</p>
    </div>

    <div class="relative">
      <div class="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 opacity-30 md:-translate-x-px"
        :class="isDark ? 'bg-gradient-to-b from-monoLavender via-monoTeal to-monoGold' : 'bg-gradient-to-b from-forest via-ghibliSky to-moss'"></div>

      <div class="space-y-12">
        <div v-for="(post, idx) in posts" :key="post.id"
          class="relative flex flex-col md:flex-row items-start gap-6"
          :class="idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'">
          <div class="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
            <div class="w-8 h-8 rounded-full gradient-border">
              <div class="w-full h-full rounded-full flex items-center justify-center text-sm"
                :class="isDark ? 'bg-monoDeep' : 'bg-cream'">{{ post.emoji }}</div>
            </div>
          </div>
          <div class="hidden md:block md:w-1/2"></div>
          <div @click="openPost(post)"
            class="md:w-1/2 ml-12 md:ml-0 glass-card p-5 cursor-pointer group hover:scale-[1.02] transition-all duration-300">
            <div class="flex items-center gap-3 mb-3">
              <span class="text-2xl">{{ post.emoji }}</span>
              <div>
                <h3 class="font-bold text-sm transition-colors"
                  :class="isDark ? 'group-hover:text-monoLavender' : 'group-hover:text-forest'">{{ post.title }}</h3>
                <div class="flex items-center gap-2 mt-1">
                  <span class="text-xs" :class="isDark ? 'text-monoWisp' : 'text-ink/35'">{{ post.date }}</span>
                  <span class="text-xs">{{ post.mood }}</span>
                </div>
              </div>
            </div>
            <p class="text-sm leading-relaxed" :class="isDark ? 'text-monoMuted' : 'text-ink/55'">{{ post.excerpt }}</p>
            <div class="flex flex-wrap gap-1 mt-3">
              <span v-for="tag in post.tags" :key="tag"
                class="text-xs px-2 py-0.5 rounded-full"
                :class="isDark ? 'bg-monoLavender/10 text-monoLavender/70' : 'bg-forest/8 text-forest/70'">#{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Detail Modal -->
    <div v-if="selectedPost"
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      @click.self="selectedPost = null">
      <div class="max-w-lg w-full glass-card p-8 relative animate-slide-up">
        <button class="absolute top-3 right-3 nes-btn is-error text-xs px-2 py-1" @click="selectedPost = null">✕</button>
        <span class="text-5xl block mb-4">{{ selectedPost.emoji }}</span>
        <h2 class="text-xl font-bold mb-1">{{ selectedPost.title }}</h2>
        <p class="text-xs mb-4" :class="isDark ? 'text-monoWisp' : 'text-ink/35'">{{ selectedPost.date }} · {{ selectedPost.mood }}</p>
        <p class="text-sm leading-relaxed mb-4" :class="isDark ? 'text-monoText/70' : 'text-ink/65'">{{ selectedPost.excerpt }}</p>
        <div class="flex flex-wrap gap-1">
          <span v-for="tag in selectedPost.tags" :key="tag"
            class="text-xs px-2 py-0.5 rounded-full"
            :class="isDark ? 'bg-monoLavender/10 text-monoLavender/70' : 'bg-forest/8 text-forest/70'">#{{ tag }}</span>
        </div>
        <div class="mt-6 p-4 rounded-lg text-xs italic"
          :class="isDark ? 'bg-white/5 text-monoMuted' : 'bg-ink/5 text-ink/35'">
          📝 更多内容即将到来...<br/>ここにブログ本文が入ります。
        </div>
      </div>
    </div>
  </div>
</template>
