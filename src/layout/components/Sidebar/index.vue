<template>
  <el-aside :data-theme="sideTheme" class="sidebar">
    <div v-if="showLogo">
      <logo :collapse="isCollapse" />
      <div v-if="!isCollapse" style="background-color: #f1f9f2; padding: 5px">
        <p style="text-align: center; font-size: 12px; font-weight: bold">欢迎: {{ userStore.name }}</p>
        <p style="text-align: center; font-size: 14px">{{ type }}</p>
      </div>
    </div>
    <el-scrollbar wrap-class="scrollbar-wrapper">
      <el-menu :default-active="activeMenu" :collapse="isCollapse" :unique-opened="true" :active-text-color="theme"
        :collapse-transition="false" background-color="transparent" mode="vertical">
        <sidebar-item v-for="(route, index) in validSidebarRouters" :key="route.path + index" :item="route"
          :base-path="route.path" :isCollapse="isCollapse" />
      </el-menu>
    </el-scrollbar>
  </el-aside>
</template>

<script setup>
import Logo from './Logo.vue'
import SidebarItem from './SidebarItem.vue'
import useAppStore from '@/store/modules/app'
import useSettingsStore from '@/store/modules/settings'
import usePermissionStore from '@/store/modules/permission'
import useUserStore from '@/store/modules/user'

const route = useRoute()
const appStore = useAppStore()
const settingsStore = useSettingsStore()
const permissionStore = usePermissionStore()
const userStore = useUserStore()

// const sidebarRouters = computed(() => permissionStore.sidebarRouters)
const validSidebarRouters = computed(() => {
  if (!permissionStore.sidebarRouters || !Array.isArray(permissionStore.sidebarRouters)) {
    return []
  }
  return permissionStore.sidebarRouters.filter((route) => {
    // 确保route是一个有效的对象
    if (!route || typeof route !== 'object') {
      return false
    }
    // 确保route不是一个函数
    if (typeof route === 'function') {
      return false
    }
    // 确保route有path属性
    if (!route.path) {
      return false
    }
    return true
  })
})
const showLogo = computed(() => settingsStore.sidebarLogo)
const sideTheme = computed(() => settingsStore.sideTheme)
const theme = computed(() => settingsStore.theme)
const isCollapse = computed(() => !appStore.sidebar.opened)
const device = computed(() => appStore.device)
const activeMenu = computed(() => {
  const { meta, path } = route
  if (meta.activeMenu) {
    return meta.activeMenu
  }
  return path
})
const type = computed(() => {
  if (userStore.schoolName) {
    return userStore.schoolName + ': ' + userStore.type
  } else {
    return userStore.type
  }
})
watch(route, (val) => {
  if (device.value === 'mobile') {
    appStore.closeSideBar()
  }
})
</script>
