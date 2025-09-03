import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface ShopInfo {
  id: string
  name: string
  image: string
  rating: number
  sales: number
  deliveryTime: string
  deliveryFee: number
  minPrice: number
  distance: string
  tags: string[]
}

export const useShopStore = defineStore('shop', () => {
  const shopList = ref<ShopInfo[]>([])
  const currentShop = ref<ShopInfo | null>(null)

  const setShopList = (shops: ShopInfo[]) => {
    shopList.value = shops
  }

  const setCurrentShop = (shop: ShopInfo) => {
    currentShop.value = shop
  }

  return {
    shopList,
    currentShop,
    setShopList,
    setCurrentShop
  }
})
