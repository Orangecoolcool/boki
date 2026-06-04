<script setup>
import { ref, onMounted, onUnmounted, watch, provide } from 'vue'
import Navbar from './components/Navbar.vue'

// ---- Theme ----
const isDark = ref(false)
const theme = ref('ghibli')
provide('isDark', isDark)
provide('toggleTheme', toggleTheme)

function toggleTheme() {
  isDark.value = !isDark.value
  theme.value = isDark.value ? 'mono-no-aware' : 'ghibli'
  document.documentElement.setAttribute('data-theme', theme.value)
  localStorage.setItem('boki-theme', theme.value)
}

// Init from localStorage
onMounted(() => {
  const saved = localStorage.getItem('boki-theme')
  if (saved === 'mono-no-aware') {
    isDark.value = true
    theme.value = 'mono-no-aware'
    document.documentElement.setAttribute('data-theme', 'mono-no-aware')
  } else {
    document.documentElement.setAttribute('data-theme', 'ghibli')
  }

  initCloudCanvas()
  initRainCanvas()
  startLeafParticles()
})

// ---- Ghibli Cloud Canvas ----
let cloudCtx = null, cloudAnimId = null
function initCloudCanvas() {
  const canvas = document.getElementById('cloud-canvas')
  if (!canvas) return
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  cloudCtx = canvas.getContext('2d')

  const clouds = []
  for (let i = 0; i < 8; i++) {
    clouds.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 0.4,
      w: Math.random() * 200 + 120,
      h: Math.random() * 40 + 20,
      speed: Math.random() * 0.3 + 0.1,
    })
  }

  function drawClouds() {
    if (!cloudCtx) return
    cloudCtx.clearRect(0, 0, canvas.width, canvas.height)
    clouds.forEach(c => {
      c.x += c.speed
      if (c.x > canvas.width + c.w) c.x = -c.w
      cloudCtx.fillStyle = 'rgba(255, 255, 255, 0.35)'
      cloudCtx.beginPath()
      cloudCtx.ellipse(c.x, c.y, c.w / 2, c.h / 2, 0, 0, Math.PI * 2)
      cloudCtx.fill()
      cloudCtx.beginPath()
      cloudCtx.ellipse(c.x - c.w * 0.25, c.y + 5, c.w * 0.35, c.h * 0.4, 0, 0, Math.PI * 2)
      cloudCtx.fill()
      cloudCtx.beginPath()
      cloudCtx.ellipse(c.x + c.w * 0.3, c.y + 3, c.w * 0.3, c.h * 0.35, 0, 0, Math.PI * 2)
      cloudCtx.fill()
    })
    cloudAnimId = requestAnimationFrame(drawClouds)
  }
  drawClouds()
}

// ---- Mono-no-aware Rain Canvas ----
let rainCtx = null, rainAnimId = null
function initRainCanvas() {
  const canvas = document.getElementById('rain-canvas')
  if (!canvas) return
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  rainCtx = canvas.getContext('2d')

  const drops = []
  for (let i = 0; i < 120; i++) {
    drops.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      length: Math.random() * 15 + 8,
      speed: Math.random() * 4 + 3,
      opacity: Math.random() * 0.3 + 0.1,
    })
  }

  function drawRain() {
    if (!rainCtx) return
    rainCtx.clearRect(0, 0, canvas.width, canvas.height)
    drops.forEach(d => {
      d.y += d.speed
      if (d.y > canvas.height) { d.y = -d.length; d.x = Math.random() * canvas.width }
      rainCtx.strokeStyle = gba(184, 184, 232, )
      rainCtx.lineWidth = 1
      rainCtx.beginPath()
      rainCtx.moveTo(d.x, d.y)
      rainCtx.lineTo(d.x - 1, d.y + d.length)
      rainCtx.stroke()
    })
    rainAnimId = requestAnimationFrame(drawRain)
  }
  drawRain()
}

// ---- Leaf Particles ----
let leafInterval = null
function startLeafParticles() {
  const container = document.getElementById('particle-container')
  const leaves = ['🍃', '🌿', '🍂', '☘️', '🍀']
  function spawn() {
    if (!container) return
    const el = document.createElement('div')
    el.className = 'leaf-particle'
    el.textContent = leaves[Math.floor(Math.random() * leaves.length)]
    el.style.left = Math.random() * 100 + '%'
    el.style.fontSize = (Math.random() * 14 + 10) + 'px'
    el.style.animationDuration = (Math.random() * 10 + 10) + 's'
    container.appendChild(el)
    setTimeout(() => el.remove(), 20000)
  }
  leafInterval = setInterval(spawn, 2200)
  for (let i = 0; i < 5; i++) setTimeout(spawn, i * 500)
}

onUnmounted(() => {
  if (cloudAnimId) cancelAnimationFrame(cloudAnimId)
  if (rainAnimId) cancelAnimationFrame(rainAnimId)
  if (leafInterval) clearInterval(leafInterval)
})
</script>

<template>
  <div id="particle-container"></div>
  <canvas id="cloud-canvas"></canvas>
  <canvas id="rain-canvas"></canvas>
  <Navbar />
  <main class="relative z-10 pt-16 min-h-screen">
    <router-view v-slot="{ Component }">
      <transition name="page" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </main>
  <footer class="relative z-10 py-8 text-center text-sm border-t mt-16 transition-colors duration-500"
    :class="isDark ? 'text-monoMuted border-monoWisp/20' : 'text-ink/30 border-forest/10'">
    <p class="font-pixel text-xs">🍃 Made with wonder & pixels · Boki.No.World · {{ new Date().getFullYear() }} 🍃</p>
    <p class="text-xs mt-1 font-anime font-light opacity-50">「風の谷のナウシカ」にインスパイアされて</p>
  </footer>
</template>
