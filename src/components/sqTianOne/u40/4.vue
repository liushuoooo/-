<template>
  <div class="page-container">
    <h3 class="pagetitle">附件目录</h3>
    <template v-for="(item, index) in tableAll" :key="item.id">
      <h3>{{ index + 1 }}.{{ item.附件类型 }}</h3>
      <SimplePdfViewer v-if="item.附件[0]?.filedata" :filedata="item.附件[0]?.filedata" />
    </template>
  </div>
</template>

<script setup>
import SimplePdfViewer from '@/components/SimplePdfViewer.vue'
let props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
  }
})

// 生成唯一ID的函数
const generateId = () => {
  return Date.now() + Math.random()
}

// 固定的附件类型数据（不可修改）
const tableData8 = ref([
  {
    id: 1,
    附件类型: '经费预算方案',
    附件: ''
  },
  {
    id: 2,
    附件类型: '学校配套支持方案',
    附件: ''
  },
  { id: 3, 附件类型: '佐证材料-项目申请人入职相关证明材料', 附件: '' },
  {
    id: 4,
    附件类型: '佐证材料-项目经费预算必要性说明',
    附件: ''
  },
  {
    id: 5,
    附件类型: '佐证材料-代表性成果佐证材料',
    附件: ''
  },
  {
    id: 6,
    附件类型: '佐证材料-学校党委公函',
    附件: ''
  },
  {
    id: 7,
    附件类型: '推荐表',
    附件: ''
  }
])
const tableAll = ref([])
// 自定义附件数据（可增删改）
const customTableData = ref([])

const setData = (res) => {
  const { appFiles, applicationArrayDto } = res
  if (appFiles) {
    // 先处理固定的9条数据
    tableData8.value = tableData8.value.filter((item, index) => {
      const fieldName = `filedata${index + 1}`
      const fileData = appFiles[fieldName]
      if (fileData && fileData !== '' && fileData !== null) {
        item.附件 = [{ filedata: fileData }]
        return true // 保留该对象
      }
      return false // 移除该对象
    })

    // 清空自定义数据
    customTableData.value = []

    // 处理自定义附件数据（从applicationArrayDto里面的fileData10对象中获取）
    if (applicationArrayDto && applicationArrayDto.fileData10 && typeof applicationArrayDto.fileData10 === 'object') {
      const fileData10 = applicationArrayDto.fileData10

      // 遍历5对可能的自定义附件
      for (let i = 1; i <= 5; i++) {
        const typeKey = `附件类型${i}`
        const fileKey = `附件${i}`

        const typeValue = fileData10[typeKey]
        const fileValue = fileData10[fileKey]

        // 只有当有数据时才添加到自定义列表
        if (fileValue) {
          customTableData.value.push({
            id: generateId(),
            附件类型: typeValue,
            附件: [ { filedata: fileValue } ],
            isEditing: false
          })
        }
      }
    }
    tableAll.value = [...tableData8.value, ...customTableData.value]
  }
}

// 监听 projectData 的变化
watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      setData(newVal)
    }
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}

.custom-section {
  margin-top: 16px;
  margin-bottom: 16px;
}

.custom-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  font-weight: bold;
  color: #666;
}

.pagefooter {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 10px;
  box-sizing: border-box;
  z-index: 1000;
}
</style>

