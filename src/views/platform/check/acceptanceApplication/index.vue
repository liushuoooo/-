<template>
  <el-dialog v-model="isShowDialog" fullscreen center :close-on-press-escape="false" :show-close="false">
    <div class="main-content">
      <el-button class="close-btn" plain size="small" @click="$router.back()">关闭</el-button>
      <el-tabs v-model="activeTab" tab-position="top" class="demo-tabs" @tab-click="handleTabClick"
        :before-leave="beforeLeave">
        <el-tab-pane v-for="tab in tabList" :key="tab.name" :label="tab.label" :name="tab.name"
          :class="{ 'active-tab': activeTab === tab.name }">
          <component v-if="activeTab === tab.name" :is="tab.component" :key="tab.name"
            :ref="(el) => setComponentRef(el, tab.name)" :project-data="projectData" :is-read-only="isReadOnly"
            @setData="handleSetData" @close="$router.back()" @dataChanged="() => handleOperationChange(tab.name)"
            @dataSaved="() => handleDataSaved(tab.name)" @setReadOnly="setReadOnly" @getData="getData" />
        </el-tab-pane>
      </el-tabs>
    </div>
  </el-dialog>
</template>

<script setup>
import { getAcceptanceInfoApi } from '@/api/platform/check'
import { ElMessage, ElMessageBox } from 'element-plus'
const A1 = defineAsyncComponent(() => import('./1.vue'))
const A2 = defineAsyncComponent(() => import('./2.vue'))
const A3 = defineAsyncComponent(() => import('./3.vue'))
const A4 = defineAsyncComponent(() => import('./4.vue'))
const A5 = defineAsyncComponent(() => import('./5.vue'))
const A6 = defineAsyncComponent(() => import('./6.vue'))
const A7 = defineAsyncComponent(() => import('./7.vue'))
const A8 = defineAsyncComponent(() => import('./8.vue'))
const projectData = ref({})
const isShowDialog = ref(true)
const activeTab = ref('tab1')
const componentRefs = ref({})
const components = [A1, A2, A3, A4, A5, A6, A7, A8]
// 不需要暂存提示的页面
const noSavePromptPages = ['tab1', 'tab2', 'tab7', 'tab8']
// 需要跟踪数据变化的页面
const trackChangesPages = ['tab3', 'tab4', 'tab5', 'tab6']
// 跟踪每个页面的数据变化状态
const hasUnsavedChanges = ref({})
// 全局只读状态
const isReadOnly = ref(false)
// 是否是查看模式（通过URL参数进入的只读模式）
const isViewMode = ref(false)
// 设置只读状态的方法
const setReadOnly = (readonly) => {
  isReadOnly.value = readonly
}
const tabList = computed(() => {
  return components
    .map((component, index) => ({
      name: `tab${index + 1}`,
      label: `第${['一', '二', '三', '四', '五', '六', '七', '八'][index]}页`,
      component
    }))
    .filter((_, index) => {
      // 只有在查看模式下才不显示第十四页
      if (isViewMode.value && index === 7) {
        return false
      }
      return true
    })
})
const setComponentRef = (el, name) => {
  if (el) {
    componentRefs.value[name] = el
  }
}
const resetScrollPosition = () => {
  nextTick(() => {
    const tabsContent = document.querySelector('.demo-tabs .el-tabs__content')
    if (tabsContent) {
      tabsContent.scrollTop = 0
    }
  })
}
const clearFormValidation = () => {
  nextTick(() => {
    const errorFields = document.querySelectorAll('.el-form-item.is-error')
    errorFields.forEach((field) => {
      field.classList.remove('is-error')
    })
    const errorMessages = document.querySelectorAll('.el-form-item__error')
    errorMessages.forEach((message) => {
      message.remove()
    })
    const currentComponent = componentRefs.value[activeTab.value]
    if (currentComponent && typeof currentComponent.clearValidate === 'function') {
      try {
        currentComponent.clearValidate()
      } catch (error) {
      }
    }
  })
}
const beforeLeave = (activeName, oldActiveName) => {
  return new Promise((resolve, reject) => {
    // 如果是初始化或者同一个标签页，直接允许切换
    if (!oldActiveName || activeName === oldActiveName) {
      // 重置目标页面的未保存状态
      if (trackChangesPages.includes(activeName)) {
        hasUnsavedChanges.value[activeName] = false
      }
      resolve(true)
      return
    }
    // 如果是不需要暂存提示的页面，直接允许切换
    if (noSavePromptPages.includes(oldActiveName)) {
      // 重置目标页面的未保存状态
      if (trackChangesPages.includes(activeName)) {
        hasUnsavedChanges.value[activeName] = false
      }
      resolve(true)
      return
    }
    // 如果是需要跟踪变化的页面，但没有未保存的变化，直接允许切换
    if (trackChangesPages.includes(oldActiveName) && !hasUnsavedChanges.value[oldActiveName]) {
      // 重置目标页面的未保存状态
      if (trackChangesPages.includes(activeName)) {
        hasUnsavedChanges.value[activeName] = false
      }
      resolve(true)
      return
    }
    ElMessageBox.confirm('即将跳转，您可能会丢失当前页面数据，确认保存吗？', '提示', {
      confirmButtonText: '暂存本页',
      cancelButtonText: '放弃保存',
      type: 'warning'
    })
      .then(async () => {
        // 调用当前页面的submit方法暂存数据
        const currentComponent = componentRefs.value[oldActiveName]
        if (currentComponent && typeof currentComponent.submit === 'function') {
          try {
            await currentComponent.submit()
            // 暂存成功后标记为已保存
            hasUnsavedChanges.value[oldActiveName] = false
          } catch (error) {
            ElMessage.error('暂存失败')
            // 暂存失败时不允许切换
            reject(false)
            return
          }
        }
        // 切换成功后，重置目标页面的未保存状态
        if (trackChangesPages.includes(activeName)) {
          hasUnsavedChanges.value[activeName] = false
        }
        resolve(true)
      })
      .catch(() => {
        // 即使用户选择放弃保存，也要重置目标页面状态
        if (trackChangesPages.includes(activeName)) {
          hasUnsavedChanges.value[activeName] = false
        }
        resolve(true)
      })
  })
}
const handleTabClick = () => {
  resetScrollPosition()
  clearFormValidation()
}
const getData = async () => {
  try {
    const res = await getAcceptanceInfoApi({ appid: history.state.appid })
    if (res.code === 200) {
      projectData.value = res.data
    }
  } catch (error) {

  }
}
// 处理子组件操作状态变更
const handleOperationChange = (tabName) => {
  const targetTab = tabName || activeTab.value
  if (trackChangesPages.includes(targetTab)) {
    hasUnsavedChanges.value[targetTab] = true
  }
}
// 处理子组件数据保存（暂存或保存后清除变化状态）
const handleDataSaved = (tabName) => {
  const targetTab = tabName || activeTab.value
  if (trackChangesPages.includes(targetTab)) {
    hasUnsavedChanges.value[targetTab] = false
  }
}
const handleSetData = (data) => {
  projectData.value = data
}
watch(
  () => history.state,
  (newQuery) => {
    if (newQuery.isReadOnly) {
      isReadOnly.value = true
      isViewMode.value = true
    }
  },
  { immediate: true }
)
onMounted(() => {
  getData()
})
</script>

<style lang="scss" scoped>
.main-content {
  box-sizing: border-box;

  :deep(.el-tabs__header) {
    margin-top: 0;
    padding: 0;
    position: fixed;
    left: 0;
    top: 5px;
    height: 40px;
    width: 100%;
    z-index: 10;
  }

  :deep(.el-tabs__content) {
    top: 10px;
  }

  .close-btn {
    position: fixed;
    top: 15px;
    right: 10px;
    z-index: 11;
  }

  :deep(.demo-tabs .el-tabs__content) {
    overflow-y: auto;
  }

  :deep(.el-tabs__nav-wrap) {
    background-color: #ecf0f1;
    padding: 6px;

    .el-tabs__nav-scroll {
      background-color: #f8f8f8;
    }
  }

  :deep(.el-tabs__nav) {
    .el-tabs__item:nth-child(2) {
      padding-left: 20px;
    }

    .el-tabs__item:last-child {
      padding-right: 20px;
    }

    .el-tabs__item.is-active {
      color: #fff;
      background-color: #3ca2e0;
    }
  }
}
</style>
