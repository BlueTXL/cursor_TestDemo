<template>
  <div class="home-page">
    <!-- 顶部搜索栏 -->
    <div class="search-bar">
      <van-search
        v-model="searchValue"
        placeholder="搜索商家、商品"
        @search="onSearch"
        @click="onSearchClick"
      />
    </div>

    <!-- 轮播图 -->
    <div class="banner-section">
      <van-swipe :autoplay="3000" indicator-color="white">
        <van-swipe-item v-for="banner in banners" :key="banner.id">
          <img :src="banner.image" :alt="banner.title" class="banner-image" />
        </van-swipe-item>
      </van-swipe>
    </div>

    <!-- 分类导航 -->
    <div class="category-section">
      <div class="category-grid">
        <div
          v-for="category in categories"
          :key="category.id"
          class="category-item"
          @click="onCategoryClick(category)"
        >
          <img :src="category.icon" :alt="category.name" class="category-icon" />
          <span class="category-name">{{ category.name }}</span>
        </div>
      </div>
    </div>

    <!-- 推荐商家 -->
    <div class="shop-section">
      <div class="section-header">
        <h3>推荐商家</h3>
        <van-button type="primary" size="mini" @click="onViewMore">更多</van-button>
      </div>
      <div class="shop-list">
        <div
          v-for="shop in shopList"
          :key="shop.id"
          class="shop-item"
          @click="onShopClick(shop)"
        >
          <img :src="shop.image" :alt="shop.name" class="shop-image" />
          <div class="shop-info">
            <h4 class="shop-name">{{ shop.name }}</h4>
            <div class="shop-rating">
              <van-rate v-model="shop.rating" readonly size="12" />
              <span class="rating-text">{{ shop.rating }}</span>
            </div>
            <div class="shop-details">
              <span class="delivery-time">{{ shop.deliveryTime }}</span>
              <span class="delivery-fee">配送费¥{{ shop.deliveryFee }}</span>
              <span class="min-price">起送¥{{ shop.minPrice }}</span>
            </div>
            <div class="shop-tags">
              <van-tag
                v-for="tag in shop.tags"
                :key="tag"
                size="mini"
                type="primary"
                plain
              >
                {{ tag }}
              </van-tag>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 底部导航栏 -->
    <TabBar />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useShopStore } from '@/stores/shop'
import TabBar from '@/components/TabBar/index.vue'

const router = useRouter()
const shopStore = useShopStore()

const searchValue = ref('')

// 轮播图数据
const banners = ref([
  {
    id: '1',
    title: '新用户专享',
    image: 'https://picsum.photos/400/200?random=1'
  },
  {
    id: '2',
    title: '满减优惠',
    image: 'https://picsum.photos/400/200?random=2'
  },
  {
    id: '3',
    title: '限时特价',
    image: 'https://picsum.photos/400/200?random=3'
  }
])

// 分类数据
const categories = ref([
  { id: '1', name: '美食', icon: 'https://picsum.photos/60/60?random=10' },
  { id: '2', name: '超市', icon: 'https://picsum.photos/60/60?random=11' },
  { id: '3', name: '水果', icon: 'https://picsum.photos/60/60?random=12' },
  { id: '4', name: '鲜花', icon: 'https://picsum.photos/60/60?random=13' },
  { id: '5', name: '医药', icon: 'https://picsum.photos/60/60?random=14' },
  { id: '6', name: '蛋糕', icon: 'https://picsum.photos/60/60?random=15' },
  { id: '7', name: '夜宵', icon: 'https://picsum.photos/60/60?random=16' },
  { id: '8', name: '更多', icon: 'https://picsum.photos/60/60?random=17' }
])

// 商家列表
const shopList = ref([
  {
    id: '1',
    name: '肯德基（万达店）',
    image: 'https://picsum.photos/80/80?random=20',
    rating: 4.5,
    sales: 1234,
    deliveryTime: '30分钟',
    deliveryFee: 5,
    minPrice: 20,
    distance: '1.2km',
    tags: ['满减', '新店']
  },
  {
    id: '2',
    name: '麦当劳（中心店）',
    image: 'https://picsum.photos/80/80?random=21',
    rating: 4.3,
    sales: 987,
    deliveryTime: '25分钟',
    deliveryFee: 6,
    minPrice: 25,
    distance: '0.8km',
    tags: ['满减', '特价']
  },
  {
    id: '3',
    name: '星巴克咖啡',
    image: 'https://picsum.photos/80/80?random=22',
    rating: 4.7,
    sales: 567,
    deliveryTime: '20分钟',
    deliveryFee: 8,
    minPrice: 30,
    distance: '1.5km',
    tags: ['品质', '现做']
  }
])

// 搜索功能
const onSearch = (value: string) => {
  console.log('搜索:', value)
}

const onSearchClick = () => {
  console.log('点击搜索框')
}

// 分类点击
const onCategoryClick = (category: any) => {
  console.log('点击分类:', category)
}

// 商家点击
const onShopClick = (shop: any) => {
  shopStore.setCurrentShop(shop)
  router.push(`/shop/${shop.id}`)
}

// 查看更多
const onViewMore = () => {
  console.log('查看更多商家')
}

onMounted(() => {
  shopStore.setShopList(shopList.value)
})
</script>

<style lang="scss" scoped>
.home-page {
  background-color: var(--background-color);
  min-height: 100vh;
  padding-bottom: 50px;
}

.search-bar {
  background-color: var(--primary-color);
  padding: 12px 16px;
  
  :deep(.van-search) {
    background-color: transparent;
    padding: 0;
  }
  
  :deep(.van-search__content) {
    background-color: white;
    border-radius: 20px;
  }
}

.banner-section {
  margin: 12px 16px;
  border-radius: 8px;
  overflow: hidden;
  
  .banner-image {
    width: 100%;
    height: 160px;
    object-fit: cover;
  }
}

.category-section {
  background-color: white;
  margin: 0 16px 12px;
  border-radius: 8px;
  padding: 16px;
  
  .category-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }
  
  .category-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    
    .category-icon {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      margin-bottom: 8px;
    }
    
    .category-name {
      font-size: 12px;
      color: var(--text-color);
    }
  }
}

.shop-section {
  background-color: white;
  margin: 0 16px;
  border-radius: 8px;
  padding: 16px;
  
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    
    h3 {
      font-size: 16px;
      font-weight: 600;
      color: var(--text-color);
    }
  }
  
  .shop-list {
    .shop-item {
      display: flex;
      padding: 12px 0;
      border-bottom: 1px solid var(--border-color);
      cursor: pointer;
      
      &:last-child {
        border-bottom: none;
      }
      
      .shop-image {
        width: 60px;
        height: 60px;
        border-radius: 4px;
        margin-right: 12px;
        object-fit: cover;
      }
      
      .shop-info {
        flex: 1;
        
        .shop-name {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-color);
          margin-bottom: 4px;
        }
        
        .shop-rating {
          display: flex;
          align-items: center;
          margin-bottom: 4px;
          
          .rating-text {
            font-size: 12px;
            color: var(--text-color-2);
            margin-left: 4px;
          }
        }
        
        .shop-details {
          display: flex;
          gap: 12px;
          margin-bottom: 8px;
          
          span {
            font-size: 12px;
            color: var(--text-color-2);
          }
        }
        
        .shop-tags {
          display: flex;
          gap: 4px;
        }
      }
    }
  }
}
</style>