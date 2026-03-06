<template>
  <div class="app-container">
    <!-- 侧边栏 -->
    <el-aside :width="isMobile ? '0' : '200px'" class="sidebar">
      <div class="logo">
        <h1>非油大客管理系统</h1>
      </div>
      <el-menu
        :default-active="activeMenu"
        class="el-menu-vertical-demo"
        @select="handleMenuSelect"
      >
        <el-menu-item index="/dashboard">
          <el-icon><HomeFilled /></el-icon>
          <span>工作台</span>
        </el-menu-item>
        <el-menu-item index="/customer/list">
          <el-icon><UserFilled /></el-icon>
          <span>客户管理</span>
        </el-menu-item>
        <el-menu-item index="/visit/list">
          <el-icon><Position /></el-icon>
          <span>拜访管理</span>
        </el-menu-item>
        <el-menu-item index="/sales/list">
          <el-icon><GoodsFilled /></el-icon>
          <span>销售记录</span>
        </el-menu-item>
        <el-menu-item index="/statistics">
          <el-icon><DataAnalysis /></el-icon>
          <span>数据统计</span>
        </el-menu-item>
        <el-menu-item index="/system/account">
          <el-icon><Setting /></el-icon>
          <span>系统管理</span>
        </el-menu-item>
      </el-menu>
    </el-aside>
    
    <!-- 主内容区 -->
    <el-container>
      <!-- 顶部导航栏 -->
      <el-header class="header">
        <div class="header-left">
          <el-button
            type="primary"
            plain
            @click="toggleSidebar"
            v-if="!isMobile"
          >
            <el-icon><Menu /></el-icon>
          </el-button>
          <el-button
            type="primary"
            plain
            @click="toggleSidebar"
            v-else
          >
            <el-icon><Close /></el-icon>
          </el-button>
        </div>
        <div class="header-right">
          <el-dropdown>
            <span class="user">
              <el-avatar>张</el-avatar>
              <span>张三</span>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item>个人中心</el-dropdown-item>
                <el-dropdown-item>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      
      <!-- 内容区域 -->
      <el-main class="main">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </el-main>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { HomeFilled, UserFilled, Position, GoodsFilled, DataAnalysis, Setting, Menu, Close } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const isMobile = ref(false)
const sidebarOpen = ref(true)

// 监听路由变化，更新当前激活的菜单
const activeMenu = computed(() => {
  return route.path
})

// 处理菜单选择
const handleMenuSelect = (key: string) => {
  router.push(key)
}

// 切换侧边栏
const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

// 检测屏幕尺寸
const checkScreenSize = () => {
  isMobile.value = window.innerWidth < 768
  if (isMobile.value) {
    sidebarOpen.value = false
  } else {
    sidebarOpen.value = true
  }
}

// 监听屏幕尺寸变化
onMounted(() => {
  checkScreenSize()
  window.addEventListener('resize', checkScreenSize)
})
</script>

<style scoped>
.app-container {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

.sidebar {
  background-color: #001529;
  color: #fff;
  transition: width 0.3s;
}

.logo {
  padding: 20px;
  text-align: center;
  border-bottom: 1px solid #002140;
}

.logo h1 {
  font-size: 16px;
  margin: 0;
  color: #fff;
}

.el-menu-vertical-demo {
  border-right: none;
  height: calc(100vh - 60px);
}

.el-menu {
  background-color: #001529;
  border-right: none;
}

.el-menu-item {
  color: rgba(255, 255, 255, 0.65);
  margin: 0 20px;
  height: 48px;
  line-height: 48px;
  border-radius: 4px;
}

.el-menu-item:hover {
  background-color: rgba(255, 255, 255, 0.08);
  color: #fff;
}

.el-menu-item.is-active {
  background-color: #1890ff;
  color: #fff;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  background-color: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.09);
  height: 60px;
}

.header-left {
  display: flex;
  align-items: center;
}

.header-right {
  display: flex;
  align-items: center;
}

.user {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.user span {
  margin-left: 8px;
}

.main {
  overflow-y: auto;
  padding: 20px;
  background-color: #f5f5f5;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    left: 0;
    top: 0;
    height: 100vh;
    z-index: 1000;
  }
  
  .main {
    padding: 10px;
  }
}

/* 动画效果 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>