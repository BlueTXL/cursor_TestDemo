<template>
  <div class="order-page">
    <van-nav-bar title="订单" fixed />
    
    <van-tabs v-model:active="activeTab" class="order-tabs">
      <van-tab title="全部" name="all">
        <div class="order-list">
          <div
            v-for="order in allOrders"
            :key="order.id"
            class="order-item"
            @click="onOrderClick(order)"
          >
            <div class="order-header">
              <span class="shop-name">{{ order.shopName }}</span>
              <span class="order-status">{{ order.status }}</span>
            </div>
            <div class="order-content">
              <img :src="order.image" :alt="order.name" class="order-image" />
              <div class="order-info">
                <h4 class="order-name">{{ order.name }}</h4>
                <p class="order-desc">{{ order.description }}</p>
                <div class="order-price">¥{{ order.price }}</div>
              </div>
            </div>
            <div class="order-footer">
              <span class="order-time">{{ order.time }}</span>
              <div class="order-actions">
                <van-button size="mini" type="default" @click.stop="onReorder(order)">
                  再来一单
                </van-button>
                <van-button size="mini" type="primary" @click.stop="onRate(order)">
                  评价
                </van-button>
              </div>
            </div>
          </div>
        </div>
      </van-tab>
      
      <van-tab title="待付款" name="pending">
        <div class="empty-state">
          <van-empty description="暂无待付款订单" />
        </div>
      </van-tab>
      
      <van-tab title="待收货" name="delivering">
        <div class="empty-state">
          <van-empty description="暂无配送中订单" />
        </div>
      </van-tab>
    </van-tabs>
    
    <TabBar />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TabBar from '@/components/TabBar/index.vue'

const activeTab = ref('all')

const allOrders = ref([
  {
    id: '1',
    shopName: '肯德基（万达店）',
    name: '香辣鸡腿堡套餐',
    description: '香辣鸡腿堡 + 薯条 + 可乐',
    price: 32.5,
    image: 'https://picsum.photos/60/60?random=40',
    status: '已完成',
    time: '2024-01-15 12:30'
  },
  {
    id: '2',
    shopName: '麦当劳（中心店）',
    name: '巨无霸套餐',
    description: '巨无霸 + 薯条 + 可乐',
    price: 28.0,
    image: 'https://picsum.photos/60/60?random=41',
    status: '配送中',
    time: '2024-01-15 18:20'
  }
])

const onOrderClick = (order: any) => {
  console.log('查看订单详情:', order)
}

const onReorder = (order: any) => {
  console.log('再来一单:', order)
}

const onRate = (order: any) => {
  console.log('评价订单:', order)
}
</script>

<style lang="scss" scoped>
.order-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.order-tabs {
  flex: 1;
  margin-top: 46px;
  
  :deep(.van-tabs__content) {
    height: calc(100vh - 46px - 50px);
    overflow-y: auto;
  }
}

.order-list {
  padding: 16px;
}

.order-item {
  background-color: white;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  cursor: pointer;
  
  .order-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
    
    .shop-name {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-color);
    }
    
    .order-status {
      font-size: 12px;
      color: var(--success-color);
    }
  }
  
  .order-content {
    display: flex;
    margin-bottom: 12px;
    
    .order-image {
      width: 60px;
      height: 60px;
      border-radius: 4px;
      margin-right: 12px;
      object-fit: cover;
    }
    
    .order-info {
      flex: 1;
      
      .order-name {
        font-size: 14px;
        color: var(--text-color);
        margin-bottom: 4px;
      }
      
      .order-desc {
        font-size: 12px;
        color: var(--text-color-2);
        margin-bottom: 8px;
      }
      
      .order-price {
        font-size: 14px;
        font-weight: 600;
        color: var(--primary-color);
      }
    }
  }
  
  .order-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    
    .order-time {
      font-size: 12px;
      color: var(--text-color-2);
    }
    
    .order-actions {
      display: flex;
      gap: 8px;
    }
  }
}

.empty-state {
  padding: 60px 16px;
}
</style> 