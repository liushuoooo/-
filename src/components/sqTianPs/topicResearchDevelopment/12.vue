<template>
  <div class="page-container">
    <h3 class="pagetitle">附件目录</h3>
    <template v-for="(item, index) in tableAll" :key="item.id">
      <h3 @click="handleFile(item)" style="cursor: pointer;">{{ index + 1 }}.{{ item.附件类型 }}</h3>
    </template>
    <div v-if="!props.isReadOnly" class="pagefooter">
      <el-button type="success" size="small" @click="submit" :disabled="props.isReadOnly"> 提交本页 </el-button>
    </div>
  </div>
</template>

<script setup>
let props = defineProps({
  projectData: {
    type: Object,
    default: () => { }
  },
  appid: {
    type: Number,
    default: null
  },
  batchid: {
    type: Number,
    default: null
  },
  isReadOnly: {
    type: Boolean,
    default: false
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
    附件类型: '首席专家主要论著首页及刊物封面扫描件',
    附件: ''
  },
  {
    id: 2,
    附件类型: '省部级以上科研项目批复函扫描件',
    附件: ''
  },
  { id: 3, 附件类型: '获奖或专利证书扫描件', 附件: '' },
  {
    id: 4,
    附件类型: '研究咨询报告采纳证明、领导批示扫描件',
    附件: ''
  },
  {
    id: 5,
    附件类型: '产生经济效益和社会效益证明材料',
    附件: ''
  },
  {
    id: 6,
    附件类型: '横向项目协议书和银行到款单扫描件',
    附件: ''
  },
  {
    id: 7,
    附件类型: '与合作单位签订的合作协议扫描件、合同到账经费证明材料',
    附件: ''
  },
  {
    id: 8,
    附件类型: '合作企业为"专精特新"、 "小巨人"、高新技术企业证明材料',
    附件: ''
  },
  { id: 9, 附件类型: '其他', 附件: '' }
])

// 自定义附件数据（可增删改）
const customTableData = ref([])
const tableAll = ref([])
let emit = defineEmits(['setData'])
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
            附件: [{ filedata: fileValue }],
            isEditing: false
          })
        }
      }
    }
    tableAll.value = [...tableData8.value, ...customTableData.value]
  }
}
function base64ToBlob(base64, type = 'application/pdf') {
  const binary = atob(base64) // 解码 base64
  const len = binary.length
  const buffer = new Uint8Array(len)
  for (let i = 0; i < len; i++) {
    buffer[i] = binary.charCodeAt(i)
  }
  return new Blob([buffer], { type })
}
const handleFile = (item) => {
  const blob = base64ToBlob(item.附件[0].filedata.replace('data:application/pdf;base64,', ''))
  const url = URL.createObjectURL(blob)
  window.open(url)
}
const clearValidate = () => {
  nextTick(() => {
    const errorFields = document.querySelectorAll('.el-form-item.is-error')
    errorFields.forEach((field) => {
      field.classList.remove('is-error')
    })
    const errorMessages = document.querySelectorAll('.el-form-item__error')
    errorMessages.forEach((message) => {
      message.remove()
    })
  })
}
defineExpose({
  clearValidate
})

onMounted(() => {
  setData(props.projectData)
})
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

.dialog-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 10px;
  box-sizing: border-box;
  z-index: 1000;
}
</style>
