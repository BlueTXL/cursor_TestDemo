<template>
  <div class="profile-page">
    <van-nav-bar title="我的" fixed />
    
    <div class="profile-content">
      <!-- 用户信息 -->
      <div class="user-info">
        <div class="user-avatar">
          <img src="https://picsum.photos/80/80?random=50" alt="头像" />
        </div>
        <div class="user-details">
          <h3 class="user-name">用户昵称</h3>
          <p class="user-phone">138****8888</p>
        </div>
        <van-button type="primary" size="mini" @click="onEditProfile">
          编辑资料
        </van-button>
      </div>
      
      <!-- 功能菜单 -->
      <div class="menu-section">
        <van-cell-group>
          <van-cell title="我的地址" is-link @click="onAddressManage" />
          <van-cell title="我的收藏" is-link @click="onFavorites" />
          <van-cell title="优惠券" is-link @click="onCoupons" />
          <van-cell title="客服中心" is-link @click="onCustomerService" />
        </van-cell-group>
      </div>
      
      <div class="menu-section">
        <van-cell-group>
          <van-cell title="设置" is-link @click="onSettings" />
          <van-cell title="关于我们" is-link @click="onAbout" />
        </van-cell-group>
      </div>
    </div>
    
    <TabBar />
  </div>
</template>

<script setup lang="ts">
import TabBar from '@/components/TabBar/index.vue'

const onEditProfile = () => {
  console.log('编辑资料')
}

const onAddressManage = () => {
  console.log('地址管理')
}

const onFavorites = () => {
  console.log('我的收藏')
}

const onCoupons = () => {
  console.log('优惠券')
}

const onCustomerService = () => {
  console.log('客服中心')
}

const onSettings = () => {
  console.log('设置')
}

const onAbout = () => {
  console.log('关于我们')
}
</script>

<style lang="scss" scoped>
.profile-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--background-color);
}

.profile-content {
  flex: 1;
  margin-top: 46px;
  padding-bottom: 50px;
}

.user-info {
  background-color: white;
  padding: 20px 16px;
  display: flex;
  align-items: center;
  margin-bottom: 12px;
  
  .user-avatar {
    margin-right: 16px;
    
    img {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      object-fit: cover;
    }
  }
  
  .user-details {
    flex: 1;
    
    .user-name {
      font-size: 16px;
      font-weight: 600;
      color: var(--text-color);
      margin-bottom: 4px;
    }
    
    .user-phone {
      font-size: 14px;
      color: var(--text-color-2);
    }
  }
}

.menu-section {
  margin-bottom: 12px;
}
</style>
