<template>
  <el-dialog v-model="isShowDialog" fullscreen center :close-on-press-escape="false" :show-close="false">
    <div class="main-content">
      <el-button v-if="isReadOnly" class="close-btn" plain size="small" @click="close"> 关闭 </el-button>
      <el-tabs v-model="activeTab" tab-position="top" class="demo-tabs" :class="{ 'no-top-tabs-content': activeTab === 'tab6' }" @tab-click="handleTabClick">
        <el-tab-pane v-for="tab in tabList" :key="tab.name" :label="tab.label" :name="tab.name"
          :class="{ 'active-tab': activeTab === tab.name }">
          <component v-if="activeTab === tab.name" :is="tab.component" :key="tab.name"
            :ref="(el) => setComponentRef(el, tab.name)" :projectData="projectData" :isReadOnly="isReadOnly"
            :appid="appid" @setData="handleSetData" @dataChanged="() => handleOperationChange(tab.name)"
            @dataSaved="() => handleDataSaved(tab.name)" @setReadOnly="setReadOnly" />
        </el-tab-pane>
      </el-tabs>
    </div>
  </el-dialog>
</template>

<script setup>
import { getAnnualPerformanceShow } from '@/api/platform/annualperformance'
import { useRouter } from 'vue-router'
const { proxy } = getCurrentInstance()
const router = useRouter()
const A1 = defineAsyncComponent(() => import('./1.vue'))
const A2 = defineAsyncComponent(() => import('./2.vue'))
const A3 = defineAsyncComponent(() => import('./3.vue'))
const A4 = defineAsyncComponent(() => import('./4.vue'))
const A5 = defineAsyncComponent(() => import('./5.vue'))
const A6 = defineAsyncComponent(() => import('./6.vue'))
const A7 = defineAsyncComponent(() => import('./7.vue'))
const projectData = ref({})
const isShowDialog = ref(true)
const activeTab = ref('tab1')
const componentRefs = ref({})
const components = [A1, A2, A3, A4, A5, A6, A7]
// 不需要暂存提示的页面
const noSavePromptPages = ['tab6', 'tab7']
// 需要跟踪数据变化的页面
const trackChangesPages = ['tab1', 'tab2', 'tab3', 'tab4', 'tab5']
// 跟踪每个页面的数据变化状态
const hasUnsavedChanges = ref({})
// 全局只读状态
const isReadOnly = ref(false)
// 是否是查看模式（通过URL参数进入的只读模式）
const isViewMode = ref(false)
const tabList = computed(() => {
  return components
    .map((component, index) => ({
      name: `tab${index + 1}`,
      label: `第${['一', '二', '三', '四', '五', '六', '七'][index]}页`,
      component
    }))
    .filter((tab, index) => {
      // 只有在查看模式下才不显示第十四页
      if (isViewMode.value && index === 6) {
        return false
      }
      return true
    })
})
// 设置只读状态的方法
function setReadOnly(readonly) {
  isReadOnly.value = readonly
}
function setComponentRef(el, name) {
  if (el) {
    componentRefs.value[name] = el
  }
}
function resetScrollPosition() {
  nextTick(() => {
    const tabsContent = document.querySelector('.demo-tabs .el-tabs__content')
    if (tabsContent) {
      tabsContent.scrollTop = 0
    }
  })
}
function close() {
  if (history.state.form) {
    router.push({
      path: history.state.form,
      state: {
        pageNum: history.state.pageNum
      }
    })
  }
}
function clearFormValidation() {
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
function handleTabClick(tab) {
  const targetTab = tab.props.name
  const sourceTab = activeTab.value

  // 如果是同一标签页，直接返回
  if (targetTab === sourceTab) return

  // 如果是不需要暂存提示的页面，直接切换
  if (noSavePromptPages.includes(sourceTab)) {
    activeTab.value = targetTab
    resetScrollPosition()
    clearFormValidation()
    return
  }

  // 如果是需要跟踪变化的页面但没有未保存的变化，直接切换
  if (trackChangesPages.includes(sourceTab) && !hasUnsavedChanges.value[sourceTab]) {
    activeTab.value = targetTab
    resetScrollPosition()
    clearFormValidation()
    return
  }

  // 有未保存变化，弹窗确认
  proxy.$modal.confirm({
    content: '当前页面有未保存的更改，是否暂存数据？'
  }).then(async () => {
    // 用户确认暂存
    try {
      const currentComponent = componentRefs.value[sourceTab]
      if (currentComponent && typeof currentComponent.submit === 'function') {
        await currentComponent.submit()
        hasUnsavedChanges.value[sourceTab] = false
      }
      // 切换到目标页面
      activeTab.value = targetTab
      resetScrollPosition()
      clearFormValidation()
    } catch (error) {
    }
  }).catch(() => {

  })
}
// 处理子组件操作状态变更
function handleOperationChange(tabName) {
  const targetTab = tabName || activeTab.value
  if (trackChangesPages.includes(targetTab)) {
    hasUnsavedChanges.value[targetTab] = true
  }
}
// 处理子组件数据保存（暂存或保存后清除变化状态）
function handleDataSaved(tabName) {
  const targetTab = tabName || activeTab.value
  if (trackChangesPages.includes(targetTab)) {
    hasUnsavedChanges.value[targetTab] = false
  }
}
function handleSetData(data) {
  projectData.value = data
}
let appid
async function getData() {
  try {
    const res = await getAnnualPerformanceShow({ appid: history.state.appid, batchid: history.state.batchid, businessid: history.state.businessId })
    if (res.code === 200) {
      projectData.value = res.data.data
      appid = res.data.appid
    }
  } catch (error) {
    return
  }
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
  z-index: 9999;
  width: 100%;
}

:deep(.el-tabs__content) {
  top: 40px;
}

.no-top-tabs-content :deep(.el-tabs__content) {
  top: 10px;
}

.main-content {
  box-sizing: border-box;

  .close-btn {
    position: fixed;
    top: 15px;
    right: 10px;
    z-index: 10000;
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
