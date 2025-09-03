<template>
  <div class="shop-detail-page">
    <van-nav-bar
      title="商家详情"
      left-arrow
      @click-left="onBack"
    />
    
    <div class="shop-info">
      <img :src="shopInfo.image" :alt="shopInfo.name" class="shop-banner" />
      <div class="shop-details">
        <h2 class="shop-name">{{ shopInfo.name }}</h2>
        <div class="shop-rating">
          <van-rate v-model="shopInfo.rating" readonly size="14" />
          <span class="rating-text">{{ shopInfo.rating }}</span>
          <span class="sales">月售{{ shopInfo.sales }}单</span>
        </div>
        <div class="shop-meta">
          <span>配送时间: {{ shopInfo.deliveryTime }}</span>
          <span>配送费: ¥{{ shopInfo.deliveryFee }}</span>
          <span>起送: ¥{{ shopInfo.minPrice }}</span>
        </div>
      </div>
    </div>
    
    <van-tabs v-model:active="activeTab" class="shop-tabs">
      <van-tab title="商品" name="products">
        <div class="product-list">
          <div
            v-for="product in products"
            :key="product.id"
            class="product-item"
          >
            <img :src="product.image" :alt="product.name" class="product-image" />
            <div class="product-info">
              <h4 class="product-name">{{ product.name }}</h4>
              <p class="product-desc">{{ product.description }}</p>
              <div class="product-price">¥{{ product.price }}</div>
            </div>
            <div class="product-actions">
              <van-button
                size="mini"
                type="primary"
                @click="onAddToCart(product)"
              >
                加入购物车
              </van-button>
            </div>
          </div>
        </div>
      </van-tab>
      
      <van-tab title="评价" name="reviews">
        <div class="review-list">
          <div
            v-for="review in reviews"
            :key="review.id"
            class="review-item"
          >
            <div class="review-header">
              <img :src="review.avatar" :alt="review.userName" class="review-avatar" />
              <div class="review-user">
                <span class="user-name">{{ review.userName }}</span>
                <van-rate v-model="review.rating" readonly size="12" />
              </div>
              <span class="review-time">{{ review.time }}</span>
            </div>
            <p class="review-content">{{ review.content }}</p>
          </div>
        </div>
      </van-tab>
    </van-tabs>
    
    <!-- 购物车悬浮按钮 -->
    <div class="cart-float" v-if="cartCount > 0" @click="onGoToCart">
      <van-icon name="shopping-cart-o" />
      <van-badge :content="cartCount" />
      <span class="cart-text">购物车</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useShopStore } from '@/stores/shop'
import { useCartStore } from '@/stores/cart'

const route = useRoute()
const router = useRouter()
const shopStore = useShopStore()
const cartStore = useCartStore()

const activeTab = ref('products')

const shopInfo = ref({
  id: '1',
  name: '肯德基（万达店）',
  image: 'https://picsum.photos/400/200?random=60',
  rating: 4.5,
  sales: 1234,
  deliveryTime: '30分钟',
  deliveryFee: 5,
  minPrice: 20,
  distance: '1.2km',
  tags: ['满减', '新店']
})

const products = ref([
  {
    id: '1',
    name: '香辣鸡腿堡',
    description: '香辣可口，肉质鲜嫩',
    price: 18.5,
    image: 'https://picsum.photos/80/80?random=70'
  },
  {
    id: '2',
    name: '薯条',
    description: '金黄酥脆，外焦内软',
    price: 8.0,
    image: 'https://picsum.photos/80/80?random=71'
  },
  {
    id: '3',
    name: '可乐',
    description: '冰爽可口，解腻必备',
    price: 6.0,
    image: 'https://picsum.photos/80/80?random=72'
  }
])

const reviews = ref([
  {
    id: '1',
    userName: '用户***123',
    avatar: 'https://picsum.photos/40/40?random=80',
    rating: 5,
    content: '味道很好，配送也很快，下次还会点！',
    time: '2024-01-15'
  },
  {
    id: '2',
    userName: '用户***456',
    avatar: 'https://picsum.photos/40/40?random=81',
    rating: 4,
    content: '整体不错，就是配送时间有点长',
    time: '2024-01-14'
  }
])

// 计算购物车商品数量
const cartCount = computed(() => {
  return cartStore.totalCount
})

const onBack = () => {
  router.back()
}

const onAddToCart = (product: any) => {
  cartStore.addToCart({
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.image,
    shopId: shopInfo.value.id,
    shopName: shopInfo.value.name
  })
  
  // 显示添加成功提示
  console.log('已添加到购物车')
}

const onGoToCart = () => {
  router.push('/cart')
}

onMounted(() => {
  // 根据路由参数获取商家信息
  const shopId = route.params.id
  if (shopId) {
    // 这里可以根据 shopId 获取商家详情
    console.log('商家ID:', shopId)
  }
})
</script>

<style lang="scss" scoped>
.shop-detail-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--background-color);
}

.shop-info {
  background-color: white;
  margin: 12px 16px;
  border-radius: 8px;
  overflow: hidden;
  
  .shop-banner {
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
  
  .shop-details {
    padding: 16px;
    
    .shop-name {
      font-size: 18px;
      font-weight: 600;
      color: var(--text-color);
      margin-bottom: 8px;
    }
    
    .shop-rating {
      display: flex;
      align-items: center;
      margin-bottom: 8px;
      
      .rating-text {
        font-size: 14px;
        color: var(--text-color-2);
        margin: 0 8px;
      }
      
      .sales {
        font-size: 12px;
        color: var(--text-color-2);
      }
    }
    
    .shop-meta {
      display: flex;
      gap: 16px;
      
      span {
        font-size: 12px;
        color: var(--text-color-2);
      }
    }
  }
}

.shop-tabs {
  flex: 1;
  margin: 0 16px;
  background-color: white;
  border-radius: 8px;
  
  :deep(.van-tabs__content) {
    height: calc(100vh - 300px);
    overflow-y: auto;
  }
}

.product-list {
  padding: 16px;
}

.product-item {
  display: flex;
  padding: 12px 0;
  border-bottom: 1px solid var(--border-color);
  
  &:last-child {
    border-bottom: none;
  }
  
  .product-image {
    width: 60px;
    height: 60px;
    border-radius: 4px;
    margin-right: 12px;
    object-fit: cover;
  }
  
  .product-info {
    flex: 1;
    
    .product-name {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-color);
      margin-bottom: 4px;
    }
    
    .product-desc {
      font-size: 12px;
      color: var(--text-color-2);
      margin-bottom: 8px;
    }
    
    .product-price {
      font-size: 14px;
      font-weight: 600;
      color: var(--primary-color);
    }
  }
  
  .product-actions {
    display: flex;
    align-items: center;
  }
}

.review-list {
  padding: 16px;
}

.review-item {
  padding: 12px 0;
  border-bottom: 1px solid var(--border-color);
  
  &:last-child {
    border-bottom: none;
  }
  
  .review-header {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
    
    .review-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      margin-right: 8px;
      object-fit: cover;
    }
    
    .review-user {
      flex: 1;
      
      .user-name {
        font-size: 12px;
        color: var(--text-color);
        margin-right: 8px;
      }
    }
    
    .review-time {
      font-size: 12px;
      color: var(--text-color-2);
    }
  }
  
  .review-content {
    font-size: 14px;
    color: var(--text-color);
    line-height: 1.5;
  }
}

.cart-float {
  position: fixed;
  bottom: 80px;
  right: 16px;
  background-color: var(--primary-color);
  color: white;
  padding: 12px 16px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  
  .cart-text {
    font-size: 14px;
  }
}
</style>
