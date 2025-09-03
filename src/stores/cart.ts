import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface CartItem {
  id: string
  name: string
  price: number
  image: string
  count: number
  shopId: string
  shopName: string
}

export const useCartStore = defineStore('cart', () => {
  const cartItems = ref<CartItem[]>([])

  // 计算总数量
  const totalCount = computed(() => {
    return cartItems.value.reduce((sum, item) => sum + item.count, 0)
  })

  // 计算总价格
  const totalPrice = computed(() => {
    return cartItems.value.reduce((sum, item) => sum + item.price * item.count, 0)
  })

  // 添加商品到购物车
  const addToCart = (item: Omit<CartItem, 'count'>) => {
    const existingItem = cartItems.value.find(
      cartItem => cartItem.id === item.id && cartItem.shopId === item.shopId
    )
    
    if (existingItem) {
      existingItem.count++
    } else {
      cartItems.value.push({ ...item, count: 1 })
    }
  }

  // 减少商品数量
  const decreaseCount = (id: string, shopId: string) => {
    const item = cartItems.value.find(
      cartItem => cartItem.id === id && cartItem.shopId === shopId
    )
    if (item && item.count > 1) {
      item.count--
    }
  }

  // 增加商品数量
  const increaseCount = (id: string, shopId: string) => {
    const item = cartItems.value.find(
      cartItem => cartItem.id === id && cartItem.shopId === shopId
    )
    if (item) {
      item.count++
    }
  }

  // 删除商品
  const removeItem = (id: string, shopId: string) => {
    const index = cartItems.value.findIndex(
      cartItem => cartItem.id === id && cartItem.shopId === shopId
    )
    if (index > -1) {
      cartItems.value.splice(index, 1)
    }
  }

  // 清空购物车
  const clearCart = () => {
    cartItems.value = []
  }

  return {
    cartItems,
    totalCount,
    totalPrice,
    addToCart,
    decreaseCount,
    increaseCount,
    removeItem,
    clearCart
  }
})
