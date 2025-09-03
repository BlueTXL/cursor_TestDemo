import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface UserInfo {
  id: string
  name: string
  avatar: string
  phone: string
  address: string
}

export const useUserStore = defineStore('user', () => {
  const userInfo = ref<UserInfo | null>(null)
  const isLogin = ref(false)

  const login = (info: UserInfo) => {
    userInfo.value = info
    isLogin.value = true
  }

  const logout = () => {
    userInfo.value = null
    isLogin.value = false
  }

  return {
    userInfo,
    isLogin,
    login,
    logout
  }
}) 