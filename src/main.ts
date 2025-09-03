import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'


// 引入 Vant 样式
import 'vant/lib/index.css'
// 引入全局样式
import './styles/index.scss'

// 移动端适配
import '@vant/touch-emulator'

const app = createApp(App)
const pinia = createPinia()

// 确保 Pinia 在路由之前初始化
app.use(pinia)
app.use(router)

app.mount('#app') 