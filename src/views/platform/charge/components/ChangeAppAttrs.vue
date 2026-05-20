<template>
  <div class="upload-container">
    <!-- 图片上传模式 -->
    <el-upload v-model:file-list="fileList" list-type="picture-card" :accept="accept" :auto-upload="false"
      :before-upload="onBeforeUpload" :on-preview="showPreview" :on-change="handleChange">
      <template #file="{ file }">
        <div>
          <img class="el-upload-list__item-thumbnail" :src="file.url" alt="" />
          <span class="el-upload-list__item-actions">
            <span class="el-upload-list__item-preview" @click="showPreview(file)">
              <el-icon><zoom-in /></el-icon>
            </span>
            <span class="el-upload-list__item-delete" @click="handleDownload(file)">
              <el-icon>
                <Download />
              </el-icon>
            </span>
            <span class="el-upload-list__item-delete" @click="handleRemove(file)">
              <el-icon>
                <Delete />
              </el-icon>
            </span>
          </span>
        </div>
      </template>
      <el-button type="primary" :icon="Plus" plain>
        上传文件
      </el-button>
    </el-upload>
    <!-- 文件大小提示 -->
    <div class="upload-tip">
      <el-text size="small" type="info">
        {{ '支持 JPG、PNG 格式，文件大小不超过 300KB' }}
      </el-text>
    </div>
    <!-- 预览对话框 -->
    <el-dialog v-model="previewVisible" title="图片预览" append-to-body width="30%" top="5vh">
      <div class="preview-container">
        <img ref="previewImg" @load="onImageLoad" :src="previewImage" alt="预览" />
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { Download, Delete, Plus, ZoomIn } from '@element-plus/icons-vue'

const props = defineProps({
  modelValue: {
    type: [Array, String],
    default: () => []
  },
  formData: {
    type: Object,
    default: () => { }
  }
})
const emit = defineEmits(['update:modelValue', 'validateField'])
const accept = 'image/jpeg,image/png,.jpg,.jpeg,.png'
const fileList = ref([])
const appAttrsList = ref([])
// 预览逻辑
const previewVisible = ref(false)
const previewImage = ref('')
const rowItem = ref()
const showPreview = (file) => {
  previewImage.value = file.url || ''
  previewVisible.value = true
}
// 处理文件变化
const handleChange = async (uploadFile) => {
  if (uploadFile.status === 'ready') {
    try {
      const result = await onBeforeUpload(uploadFile.raw)
      if (result === false) {
        const index = fileList.value.findIndex((f) => f.uid === uploadFile.uid)
        if (index !== -1) {
          fileList.value.splice(index, 1)
        }
      }
    } catch (error) {
      const index = fileList.value.findIndex((f) => f.uid === uploadFile.uid)
      if (index !== -1) {
        fileList.value.splice(index, 1)
      }
    }
  }
}

// 上传前校验并转 base64
const onBeforeUpload = (file) => {
  return new Promise((resolve, reject) => {
    const currentCount = Array.isArray(props.modelValue) ? props.modelValue.length : 0
    if (currentCount >= 1) {
      ElMessage.warning(`最多只能上传1张图片`)
      resolve(false)
      return
    }
    let isValidType = file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/jpg'
    let errorMessage = ''
    let maxSizeKB = 0
    errorMessage = '只能上传图片格式'
    maxSizeKB = 300
    const isLtSize = file.size / 1024 <= maxSizeKB
    if (!isValidType) {
      ElMessage.error(errorMessage)
      resolve(false)
      return
    }
    if (!isLtSize) {
      ElMessage.error(`文件大小不能超过 ${maxSizeKB}KB`)
      resolve(false)
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      const base64 = reader.result
      const uploadFile = {
        name: file.name,
        size: file.size,
        status: 'ready',
        percentage: 100,
        uid: Date.now(),
        raw: file,
        url: base64
      }
      // 创建新的 appAttrs 对象
      const appAttrsItem = {
        ...rowItem.value,
        filetype: 1,
        filename: file.name,
        filedata: base64
      }
      let newFileList = []
      let newAppAttrsList = []
      newFileList = [uploadFile]
      newAppAttrsList = [appAttrsItem]
      appAttrsList.value = newAppAttrsList
      emit('update:modelValue', newAppAttrsList)
      resolve(true)
    }
    reader.onerror = () => {
      ElMessage.error('文件读取失败')
      resolve(false)
    }
    reader.readAsDataURL(file)
  })
}
// 删除时同步 appAttrs 数组
const handleRemove = (file) => {
  const index = fileList.value.findIndex((f) => f.uid === file.uid)
  ElMessageBox.confirm('确定要删除该图片吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      if (index !== -1) {
        const newFileList = [...fileList.value]
        const newAppAttrsList = [...appAttrsList.value]
        newFileList.splice(index, 1)
        newAppAttrsList.splice(index, 1)
        fileList.value = newFileList
        appAttrsList.value = newAppAttrsList
        emit('update:modelValue', newAppAttrsList)
        ElMessage.success('删除成功')
      }
    })
    .catch(() => { })
}
const handleDownload = (file) => {
  const link = document.createElement('a')
  link.href = file.url
  link.download = file.name
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
const previewImg = ref(null)
const dialogWidth = ref('auto')
const onImageLoad = () => {
  if (previewImg.value) {
    const imgWidth = previewImg.value.naturalWidth
    const maxWidth = 800
    const width = Math.min(imgWidth, maxWidth)
    dialogWidth.value = width + 'px'
  }
}
onMounted(() => {
  if (props.formData?.appAttrs) rowItem.value = props.formData.appAttrs[0]
})
watch(
  () => props.modelValue,
  (newVal) => {
    let processedVal = newVal
    if (typeof newVal === 'string') {
      processedVal = [newVal]
    }
    if (Array.isArray(processedVal) && processedVal.length > 0) {
      const newFileList = processedVal.map((item, index) => {
        if (typeof item === 'string') {
          return {
            name: `image_${index + 1}.jpg`,
            status: 'success',
            percentage: 100,
            uid: Date.now() + index,
            url: item
          }
        }
        return {
          name: item.filename || `image_${index + 1}.jpg`,
          status: 'success',
          percentage: 100,
          uid: Date.now() + index,
          url: item.filedata
        }
      })
      fileList.value = newFileList
      appAttrsList.value = [...processedVal]
      emit('validateField')
    } else {
      fileList.value = []
      appAttrsList.value = []
    }
  },
  { immediate: true, deep: true }
)
</script>

<style scoped lang="scss">
.upload-container {
  width: 100%;
}

.upload-tip {
  margin-bottom: 12px;
  padding: 8px 12px;
  background-color: #f5f7fa;
  border-radius: 4px;
  border-left: 3px solid #409eff;
}

// 图片上传样式
.el-upload-list__item-thumbnail {
  object-fit: fill;
}

.el-upload-list__item>div {
  width: 100%;
}

// PDF上传样式
.pdf-upload {
  .file-list {
    margin-top: 12px;
    width: 16%;
  }

  .file-list-renlei {
    margin-top: 12px;
  }

  .file-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 12px;
    border: 1px solid #e4e7ed;
    border-radius: 4px;
    background: #fafafa;
    margin-bottom: 8px;

    .file-name {
      flex: 1;
      font-size: 14px;
      color: #303133;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      margin-right: 12px;
    }

    .file-actions {
      display: flex;
      gap: 4px;

      .el-button {
        padding: 4px;

        .el-icon {
          font-size: 14px;
        }
      }
    }
  }
}

// 预览对话框样式
.preview-container img {
  max-width: 100%;
}

:deep(.el-dialog) {
  background: transparent;

  .el-dialog__header {
    padding: 20px 20px 10px;
  }

  .el-dialog__body {
    background: white;
    padding: 0 20px 20px;
  }
}

// 图片上传的原有样式
:deep(.el-upload-list) {
  .el-upload-list__item {
    width: 100px;
    height: 50px;
  }

  .el-upload--picture-card {
    width: 100px;
    height: 50px;

    .el-button {
      width: 100%;
      height: 100%;
      font-size: 14px;
      margin: 0;
    }
  }
}
</style>
