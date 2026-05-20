<template>
  <div class="page-container">
    <h3 class="pagetitle">附件目录</h3>
    <el-table :data="allTableData" border>
      <el-table-column type="index" width="60" label="序号" align="center" />
      <el-table-column prop="附件类型" label="附件类型" min-width="100">
        <template #default="scope">
          <span v-if="scope.$index < 9 || !scope.row.isEditing">{{ scope.row.附件类型 }}</span>
          <el-input 
            v-else
            v-model="scope.row.附件类型" 
            placeholder="请输入自定义附件类型"
            size="small"
            @blur="handleTypeBlur(scope.row)"
            ref="typeInput"
          />
        </template>
      </el-table-column>
      <el-table-column prop="附件" label="附件" min-width="200">
        <template #default="scope">
          <div v-if="scope.row.附件">
            <el-button type="primary" link size="small" @click="handleView(scope.row)">查看</el-button>
            <el-button type="success" link size="small" @click="handleDownload(scope.row)">下载</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(scope.row, scope.$index)" :disabled="isReadOnly">删除</el-button>
          </div>
          <el-upload v-else :on-change="handleChange" :show-file-list="false" :auto-upload="false" accept=".pdf">
            <el-button type="primary" size="small" @click="shangchuan(scope.$index)" :disabled="isReadOnly">点击上传</el-button>
          </el-upload>
        </template>
      </el-table-column>
    </el-table>
    
    <div class="custom-section">
      <div class="custom-header">
        <span>自定义附件 ({{ customTableData.length }}/5)</span>
        <el-button 
          type="primary" 
          size="small" 
          @click="addCustomRow"
          :disabled="customTableData.length >= 5 || isReadOnly"
        >
          新增自定义附件
        </el-button>
      </div>
    </div>
    
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="success" size="small" @click="submit"> 提交本页 </el-button>
      <el-button plain size="small" @click="close"> 关闭 </el-button>
    </div>
    <div v-if="isReadOnly" class="pagefooter">
      <el-button plain size="small" @click="close"> 关闭 </el-button>
    </div>
    <!-- PDF预览弹窗 -->
    <el-dialog v-model="previewVisible" title="PDF预览" width="80%">
      <iframe :src="previewUrl" style="width: 100%; height: 600px"></iframe>
    </el-dialog>
  </div>
</template>

<script setup>
import { api3, api18 } from '@/api/sqs_tian'
import { nextTick, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
let props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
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
    附件类型: '项目负责人主要论著首页及刊物封面扫描件',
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

// 合并所有表格数据
const allTableData = computed(() => {
  return [...tableData8.value, ...customTableData.value]
})

let emit = defineEmits(['setData', 'close'])
const previewVisible = ref(false)
const previewUrl = ref('')
const tableIndex = ref()

// 新增自定义行函数
const addCustomRow = () => {
  if (customTableData.value.length >= 5) {
    ElMessage.warning('最多只能添加5条自定义附件')
    return
  }
  
  const newRow = {
    id: generateId(),
    附件类型: '',
    附件: '',
    isEditing: true
  }
  customTableData.value.push(newRow)
}

// 处理附件类型输入框失去焦点
const handleTypeBlur = (row) => {
  row.isEditing = false
}

const fileToDataURL = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
const submit = async () => {
  try {
    // 构建提交数据，每个附件作为单独字段
    const appFiles = {}

    // 处理固定的9条数据 (filedata1-filedata9)
    tableData8.value.forEach((item, index) => {
      const fieldName = `filedata${index + 1}`
      
      // 确保只传递字符串类型的数据
      if (typeof item.附件 === 'string' && item.附件 !== '') {
        appFiles[fieldName] = item.附件
      } else {
        appFiles[fieldName] = ''
      }
    })

    // 处理自定义附件数据，存储在filedata10.morepi对象中
    const filedata10 = {}
    customTableData.value.forEach((item, index) => {
      const typeKey = `附件类型${index + 1}`
      const fileKey = `附件${index + 1}`
      
      filedata10[typeKey] = item.附件类型 || ''
      filedata10[fileKey] = item.附件 || ''
    })
    
    // 确保至少有5对字段（即使是空的）
    for (let i = customTableData.value.length + 1; i <= 5; i++) {
      filedata10[`附件类型${i}`] = ''
      filedata10[`附件${i}`] = ''
    }
    
    appFiles.filedata10 = filedata10

    const res = await api18({
      appid: props.appid,
      batchid: props.batchid,
      appFiles
    })
    if (res.code === 200) {
      ElMessage.success('保存成功')
      getData()
    } else {
      ElMessage.error('保存失败')
    }
  } catch (error) {
    console.log(error)
    ElMessage.error('提交失败')
  }
}
const shangchuan = (index) => {
  tableIndex.value = index
}
const handleChange = async (file, fileList) => {
  const isPDF = file.raw.type === 'application/pdf'
  if (file.raw.size > 500 * 1024) {
    ElMessage.error('文件大小不能超过500KB')
    return
  }
  if (isPDF) {
    // 直接转换为base64，确保数据格式一致
    try {
      const dataURL = await fileToDataURL(file.raw)
      if (tableIndex.value < 9) {
        // 固定数据区域
        tableData8.value[tableIndex.value].附件 = dataURL
      } else {
        // 自定义数据区域
        customTableData.value[tableIndex.value - 9].附件 = dataURL
      }
    } catch (error) {
      console.error('文件转换失败:', error)
      ElMessage.error('文件转换失败')
    }
  } else {
    ElMessage.error('只能上传PDF文件！')
  }
}
const handleView = (row) => {
  // 现在所有文件都是Base64数据
  if (typeof row.附件 === 'string' && row.附件.startsWith('data:')) {
    previewUrl.value = row.附件
    previewVisible.value = true
  } else {
    ElMessage.error('无法预览该文件')
  }
}

const handleDownload = (row) => {
  if (typeof row.附件 === 'string' && row.附件.startsWith('data:')) {
    const link = document.createElement('a')
    link.href = row.附件
    link.download = `${row.附件类型}.pdf`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  } else {
    ElMessage.error('无法下载该文件')
  }
}

const handleDelete = (row, index) => {
  ElMessageBox.confirm('您确定要删除吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    if (index < 9) {
      // 固定数据区域，只清空附件内容
      row.附件 = ''
    } else {
      // 自定义数据区域，删除整行
      const customIndex = index - 9
      customTableData.value.splice(customIndex, 1)
    }
    ElMessage.success('删除成功')
  }).catch(() => {
    return
  })
}
const getData = async () => {
  try {
    const res = await api3({ appid: props.appid })
    if (res.code === 200) {
      emit('setData', res.data)
    } else {
      ElMessage.error(res.Message)
    }
  } catch (error) {
    ElMessage.error('获取申请书数据失败')
  }
}
const setData = (res) => {
  const { appFiles, applicationArrayDto } = res
  if (appFiles) {
    // 先处理固定的9条数据
    tableData8.value.forEach((item, index) => {
      const fieldName = `filedata${index + 1}`
      const fileData = appFiles[fieldName]
      
      if (fileData && fileData !== '' && fileData !== null) {
        item.附件 = fileData
      } else {
        item.附件 = ''
      }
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
        if (typeValue || fileValue) {
          customTableData.value.push({
            id: generateId(),
            附件类型: typeValue || '',
            附件: fileValue || '',
            isEditing: false
          })
        }
      }
    }
  }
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
const close = () => {
  emit('close')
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
