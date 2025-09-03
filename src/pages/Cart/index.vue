<template>
  <div class="cart-page">
    <van-nav-bar
      title="购物车"
      left-arrow
      @click-left="onBack"
    />
    
    <div class="cart-content">
      <div v-if="cartItems.length === 0" class="empty-cart">
        <van-empty description="购物车是空的" />
        <van-button type="primary" @click="onGoShopping">去购物</van-button>
      </div>
      
      <div v-else class="cart-list">
        <div
          v-for="item in cartItems"
          :key="`${item.id}-${item.shopId}`"
          class="cart-item"
        >
          <img :src="item.image" :alt="item.name" class="item-image" />
          <div class="item-info">
            <h4 class="item-name">{{ item.name }}</h4>
            <p class="item-shop">{{ item.shopName }}</p>
            <div class="item-price">¥{{ item.price }}</div>
          </div>
          <div class="item-actions">
            <van-stepper
              v-model="item.count"
              @change="onCountChange(item, $event)"
              min="1"
            />
            <van-button
              type="danger"
              size="mini"
              @click="onRemoveItem(item)"
            >
              删除
            </van-button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 底部结算栏 -->
    <div v-if="cartItems.length > 0" class="cart-footer">
      <div class="total-info">
        <span class="total-text">合计: ¥{{ totalPrice.toFixed(2) }}</span>
        <span class="total-count">共{{ totalCount }}件商品</span>
      </div>
      <van-button
        type="primary"
        size="large"
        @click="onCheckout"
        :disabled="totalPrice < 20"
      >
        去结算
      </van-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'

const router = useRouter()
const cartStore = useCartStore()

const cartItems = computed(() => cartStore.cartItems)
const totalCount = computed(() => cartStore.totalCount)
const totalPrice = computed(() => cartStore.totalPrice)

const onBack = () => {
  router.back()
}

const onGoShopping = () => {
  router.push('/home')
}

const onCountChange = (item: any, count: number) => {
  if (count > item.count) {
    cartStore.increaseCount(item.id, item.shopId)
  } else {
    cartStore.decreaseCount(item.id, item.shopId)
  }
}

const onRemoveItem = (item: any) => {
  cartStore.removeItem(item.id, item.shopId)
}

const onCheckout = () => {
  if (totalPrice.value < 20) {
    console.log('起送金额不足')
    return
  }
  
  console.log('去结算')
  // 这里可以跳转到结算页面
}
</script>

<style lang="scss" scoped>
.cart-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--background-color);
}

.cart-content {
  flex: 1;
  padding: 16px;
  padding-bottom: 80px;
}

.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 0;
  
  .van-button {
    margin-top: 20px;
  }
}

.cart-list {
  .cart-item {
    background-color: white;
    border-radius: 8px;
    padding: 16px;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    
    .item-image {
      width: 60px;
      height: 60px;
      border-radius: 4px;
      margin-right: 12px;
      object-fit: cover;
    }
    
    .item-info {
      flex: 1;
      
      .item-name {
        font-size: 14px;
        font-weight: 600;
        color: var(--text-color);
        margin-bottom: 4px;
      }
      
      .item-shop {
        font-size: 12px;
        color: var(--text-color-2);
        margin-bottom: 8px;
      }
      
      .item-price {
        font-size: 14px;
        font-weight: 600;
        color: var(--primary-color);
      }
    }
    
    .item-actions {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
  }
}

.cart-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: white;
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid var(--border-color);
  
  .total-info {
    display: flex;
    flex-direction: column;
    
    .total-text {
      font-size: 16px;
      font-weight: 600;
      color: var(--primary-color);
    }
    
    .total-count {
      font-size: 12px;
      color: var(--text-color-2);
    }
  }
}
</style>