import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('@/pages/Home/index.vue'),
    meta: {
      title: '首页',
      keepAlive: true
    }
  },
  {
    path: '/category',
    name: 'Category',
    component: () => import('@/pages/Category/index.vue'),
    meta: {
      title: '分类',
      keepAlive: true
    }
  },
  {
    path: '/order',
    name: 'Order',
    component: () => import('@/pages/Order/index.vue'),
    meta: {
      title: '订单',
      keepAlive: true
    }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('@/pages/Profile/index.vue'),
    meta: {
      title: '我的',
      keepAlive: true
    }
  },
  {
    path: '/shop/:id',
    name: 'ShopDetail',
    component: () => import('@/pages/ShopDetail/index.vue'),
    meta: {
      title: '商家详情'
    }
  },
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('@/pages/Cart/index.vue'),
    meta: {
      title: '购物车'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = to.meta.title as string
  }
  next()
})

export default router 