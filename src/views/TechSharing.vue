<script setup>
import { ref, computed, inject } from 'vue'

const isDark = inject('isDark')

const categories = ref(['全部', '前端', '工具', 'Vue', 'CSS', 'DevOps', '杂谈'])
const activeCategory = ref('全部')

const articles = ref([
  { id: 1, title: 'Vue 3 Composable 设计模式', emoji: '🔧', category: 'Vue', date: '2026-05-25', excerpt: '状態管理をスマートに。useAsync、useDebounce などの実践的な Composable パターンを紹介。', tags: ['Vue3', 'Composition API', 'TypeScript'], readTime: '8 min' },
  { id: 2, title: 'Tailwind + DaisyUI で時短CSS設計', emoji: '🎨', category: 'CSS', date: '2026-05-18', excerpt: 'ユーティリティファーストCSSの真髄。テーマ切り替えやコンポーネント設計のノウハウ。', tags: ['Tailwind', 'DaisyUI', 'Design System'], readTime: '6 min' },
  { id: 3, title: 'Vite ビルド高速化の裏技', emoji: '⚡', category: '工具', date: '2026-05-12', excerpt: 'esbuild と Rollup のいいとこ取り。プラグイン選定とキャッシュ戦略。', tags: ['Vite', 'Build', 'Performance'], readTime: '5 min' },
  { id: 4, title: '個人サイトを NES.css でレトロ可愛く', emoji: '🕹️', category: '前端', date: '2026-05-08', excerpt: 'NES.css + Vue でピクセル風味のUIを実装。押したくなるボタンとレトロフューチャー。', tags: ['NES.css', 'Retro', 'UI'], readTime: '7 min' },
  { id: 5, title: 'GitHub Actionsで自動デプロイ', emoji: '🚀', category: 'DevOps', date: '2026-04-28', excerpt: 'push するだけでビルド→テスト→デプロイ。Pages / Vercel / Netlify 対応。', tags: ['CI/CD', 'GitHub Actions', 'Deploy'], readTime: '10 min' },
  { id: 6, title: 'SVGアニメーション入門', emoji: '✨', category: 'CSS', date: '2026-04-20', excerpt: 'GSAP不要！CSSだけでここまでできる。stroke-dasharray と keyframes の魔法。', tags: ['SVG', 'Animation', 'CSS'], readTime: '6 min' },
])

const filteredArticles = computed(() => {
  if (activeCategory.value === '全部') return articles.value
  return articles.value.filter(a => a.category === activeCategory.value)
})

const selectedArticle = ref(null)
function openArticle(article) { selectedArticle.value = article }
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <div class="text-center mb-10">
      <h1 class="text-3xl md:text-4xl font-bold font-pixel text-xs md:text-sm"
        :class="isDark ? 'text-monoLavender glow-text' : 'text-forest glow-text'">💻 技术分享</h1>
      <p class="mt-2 text-sm" :class="isDark ? 'text-monoMuted' : 'text-ink/50'">コードの海を泳ぐログ。</p>
    </div>

    <div class="flex flex-wrap justify-center gap-2 mb-10">
      <button v-for="cat in categories" :key="cat" @click="activeCategory = cat"
        class="nes-btn text-xs px-3 py-1" :class="activeCategory === cat ? 'is-primary' : ''">{{ cat }}</button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div v-for="article in filteredArticles" :key="article.id"
        @click="openArticle(article)"
        class="glass-card p-6 cursor-pointer group hover:scale-[1.02] transition-all duration-300">
        <div class="flex items-start justify-between mb-3">
          <span class="text-3xl">{{ article.emoji }}</span>
          <span class="text-xs px-2 py-0.5 rounded-full"
            :class="isDark ? 'bg-monoLavender/10 text-monoLavender/70' : 'bg-forest/8 text-forest/70'">{{ article.category }}</span>
        </div>
        <h3 class="font-bold text-sm mb-2 transition-colors"
          :class="isDark ? 'group-hover:text-monoLavender' : 'group-hover:text-forest'">{{ article.title }}</h3>
        <p class="text-xs leading-relaxed mb-4 line-clamp-2"
          :class="isDark ? 'text-monoMuted' : 'text-ink/45'">{{ article.excerpt }}</p>
        <div class="flex items-center justify-between">
          <div class="flex flex-wrap gap-1">
            <span v-for="tag in article.tags" :key="tag"
              class="text-xs px-2 py-0.5 rounded-full"
              :class="isDark ? 'bg-white/5 text-monoWisp' : 'bg-ink/3 text-ink/35'">#{{ tag }}</span>
          </div>
          <span class="text-xs" :class="isDark ? 'text-monoWisp' : 'text-ink/25'">{{ article.readTime }}</span>
        </div>
        <div class="text-xs mt-2" :class="isDark ? 'text-monoWisp/60' : 'text-ink/25'">{{ article.date }}</div>
      </div>
    </div>

    <!-- Detail Modal -->
    <div v-if="selectedArticle"
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
      @click.self="selectedArticle = null">
      <div class="max-w-2xl w-full glass-card p-8 my-8 relative animate-slide-up">
        <button class="absolute top-3 right-3 nes-btn is-error text-xs px-2 py-1" @click="selectedArticle = null">✕</button>
        <div class="flex items-center gap-3 mb-4">
          <span class="text-4xl">{{ selectedArticle.emoji }}</span>
          <span class="text-xs px-2 py-0.5 rounded-full"
            :class="isDark ? 'bg-monoLavender/10 text-monoLavender/70' : 'bg-forest/8 text-forest/70'">{{ selectedArticle.category }}</span>
        </div>
        <h2 class="text-2xl font-bold mb-2">{{ selectedArticle.title }}</h2>
        <div class="flex items-center gap-4 mb-6 text-xs"
          :class="isDark ? 'text-monoWisp' : 'text-ink/35'">
          <span>{{ selectedArticle.date }}</span><span>⏱️ {{ selectedArticle.readTime }}</span>
        </div>
        <p class="text-sm leading-relaxed mb-4"
          :class="isDark ? 'text-monoText/70' : 'text-ink/65'">{{ selectedArticle.excerpt }}</p>
        <div class="flex flex-wrap gap-1 mb-6">
          <span v-for="tag in selectedArticle.tags" :key="tag"
            class="text-xs px-2 py-0.5 rounded-full"
            :class="isDark ? 'bg-monoLavender/10 text-monoLavender/70' : 'bg-forest/8 text-forest/70'">#{{ tag }}</span>
        </div>
        <div class="prose prose-sm max-w-none"
          :class="isDark ? 'prose-invert' : ''">
          <div class="rounded-lg p-6 text-xs space-y-3"
            :class="isDark ? 'bg-white/5 text-monoMuted' : 'bg-ink/5 text-ink/35'">
            <p>## はじめに</p>
            <p>この記事では {{ selectedArticle.title }} について詳しく解説します。</p>
            <div class="w-full h-32 rounded flex items-center justify-center"
              :class="isDark ? 'bg-gradient-to-r from-monoLavender/5 via-monoTeal/5 to-monoGold/5' : 'bg-gradient-to-r from-forest/5 via-ghibliSky/5 to-moss/5'">
              <span>📝 記事本文は工事中...</span></div>
            <p>## まとめ</p>
            <p>ここにまとめが入ります。実装コードや図解を含む完全版は鋭意制作中です！</p>
            <div class="rounded p-4 font-mono text-xs"
              :class="isDark ? 'bg-black/40 text-monoTeal' : 'bg-ink/8 text-forest'">
              <span :class="isDark ? 'text-monoWisp' : 'text-ink/40'">// code example</span><br/>
              <span :class="isDark ? 'text-monoLavender' : 'text-forest'">const</span> <span :class="isDark ? 'text-monoText' : 'text-ink/70'">message</span> = <span :class="isDark ? 'text-monoGold' : 'text-warmAmber'">'Hello, 二次元 World!'</span><br/>
              <span :class="isDark ? 'text-monoTeal' : 'text-forest'">console</span>.<span :class="isDark ? 'text-monoText' : 'text-ink/70'">log</span>(message)
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
