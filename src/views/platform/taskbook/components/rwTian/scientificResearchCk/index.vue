<template>
  <el-dialog v-model="isShowDialog" fullscreen center :close-on-press-escape="false" :show-close="false">
    <div class="main-content">
      <el-button class="close-btn" plain size="small" @click="close"> 关闭 </el-button>
      <el-tabs v-model="activeTab" tab-position="top" class="demo-tabs" @tab-click="handleTabClick" :before-leave="beforeLeave">
        <el-tab-pane v-for="tab in tabList" :key="tab.name" :label="tab.label" :name="tab.name" :class="{ 'active-tab': activeTab === tab.name }">
          <component
            v-if="activeTab === tab.name"
            :is="tab.component"
            :key="tab.name"
            :ref="(el) => setComponentRef(el, tab.name)"
            :projectData="projectData"
            :appid="getAppid"
            :batchid="getBatchid"
            :isReadOnly="isReadOnly"
            :isJine="getJineNum"
            @setData="handleSetData"
            @close="close"
            @goTwoPage="goTwoPage"
            @dataChanged="() => handleOperationChange(tab.name)"
            @dataSaved="() => handleDataSaved(tab.name)"
            @setReadOnly="setReadOnly" />
        </el-tab-pane>
      </el-tabs>
    </div>
  </el-dialog>
</template>

<script setup>
import { getTaskAssignmentDataScience } from '@/api/platform/summary'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useRouter } from 'vue-router'
const emit = defineEmits(['timeFun', 'close'])
const router = useRouter()
const getAppid = computed(() => {
  return history.state.appid ? Number(history.state.appid) : null
})
const getBatchid = computed(() => {
  return history.state.batchid ? Number(history.state.batchid) : null
})
const getJineNum = computed(() => {
  return history.state.isJine ? Number(history.state.isJine) : null
})
const A1 = defineAsyncComponent(() => import('./1.vue'))
const A2 = defineAsyncComponent(() => import('./2.vue'))
const A3 = defineAsyncComponent(() => import('./3.vue'))
const A3_1 = defineAsyncComponent(() => import('./3.1.vue'))
const A4 = defineAsyncComponent(() => import('./4.vue'))
const A5 = defineAsyncComponent(() => import('./5.vue'))
const A6 = defineAsyncComponent(() => import('./6.vue'))
const A7 = defineAsyncComponent(() => import('./7.vue'))
const A8 = defineAsyncComponent(() => import('./8.vue'))
const A9 = defineAsyncComponent(() => import('./9.vue'))
const projectData = ref({})
const isShowDialog = ref(true)
const isViewMode = ref(false)
const activeTab = ref('tab1')
const componentRefs = ref({})
const components = [A1, A2, A3, A3_1, A4, A5, A6, A7, A8, A9]
// 不需要暂存提示的页面
const noSavePromptPages = ['tab1', 'tab2', 'tab4', 'tab5', 'tab7', 'tab8', 'tab9', 'tab10', 'tab11']
// 需要跟踪数据变化的页面
const trackChangesPages = ['tab3', 'tab6']
// 跟踪每个页面的数据变化状态
const hasUnsavedChanges = ref({})
// 全局只读状态
const isReadOnly = ref(false)
// 设置只读状态的方法
const setReadOnly = (readonly) => {
  isReadOnly.value = readonly
}
const tabList = computed(() => {
  return components
    .map((component, index) => ({
      name: `tab${index + 1}`,
      label: `第${['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一'][index]}页`,
      component
    }))
    .filter((_, index) => {
      if (isViewMode.value && index === 10) {
        return false
      }
      return true
    })
})
function goTwoPage() {
  activeTab.value = 'tab2'
}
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
const close = () => {
  const { queryBatchName, queryKeyword, queryStatus } = history.state
  const stateData = {}
  if (queryBatchName) {
    stateData.queryBatchName = queryBatchName
  }
  if (queryKeyword) {
    stateData.queryKeyword = queryKeyword
  }
  if (queryStatus) {
    stateData.queryStatus = queryStatus
  }
  router.push({
    path: history.state.form,
    state: stateData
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
        console.log('无法调用组件的clearValidate方法')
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
            console.error('暂存失败:', error)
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
    const res = await getTaskAssignmentDataScience({ appid: getAppid.value, tbStatus: history.state.tbStatus })
    if (res.code === 200) {
      projectData.value = res.data
    }
  } catch (error) {}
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
:deep(.el-tabs__header) {
  margin-top: 0;
  padding: 0;
  position: fixed;
  left: 0;
  top: 5px;
  height: 40px;
  z-index: 10;
  width: 100%;
}

:deep(.el-tabs__content) {
  top: 10px;
}

.main-content {
  box-sizing: border-box;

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
.close-btn {
  position: fixed;
  top: 15px;
  right: 10px;
  z-index: 11;
}
</style>
