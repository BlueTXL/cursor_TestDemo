<template>
  <van-tabbar v-model="active" @change="onChange">
    <van-tabbar-item icon="home-o" to="/home">首页</van-tabbar-item>
    <van-tabbar-item icon="apps-o" to="/category">分类</van-tabbar-item>
    <van-tabbar-item icon="orders-o" to="/order">订单</van-tabbar-item>
    <van-tabbar-item icon="user-o" to="/profile">我的</van-tabbar-item>
  </van-tabbar>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const active = ref(0)

// 根据路由设置激活状态
const routeMap: Record<string, number> = {
  '/home': 0,
  '/category': 1,
  '/order': 2,
  '/profile': 3
}

watch(
  () => route.path,
  (path) => {
    active.value = routeMap[path] ?? 0
  },
  { immediate: true }
)

const onChange = (index: number) => {
  console.log('切换标签:', index)
}
</script>
