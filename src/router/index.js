import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import VideoGallery from '../views/VideoGallery.vue'
import ImageGallery from '../views/ImageGallery.vue'
import LifeRecords from '../views/LifeRecords.vue'
import TechSharing from '../views/TechSharing.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/videos', name: 'VideoGallery', component: VideoGallery },
  { path: '/images', name: 'ImageGallery', component: ImageGallery },
  { path: '/life', name: 'LifeRecords', component: LifeRecords },
  { path: '/tech', name: 'TechSharing', component: TechSharing },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
