<template>
  <div class="upload-container">
    <!-- 文件大小提示 -->
    <div class="upload-tip" v-if="!ps">
      <el-text size="small" type="info">
        {{ isImageType ? '支持 JPG、PNG 格式，文件大小不超过 300KB' : '支持 PDF 格式，文件大小不超过 500KB' }}
      </el-text>
    </div>

    <!-- 图片上传模式 -->
    <el-upload
      v-if="isImageType"
      v-model:file-list="fileList"
      list-type="picture-card"
      :accept="accept"
      :auto-upload="false"
      :before-upload="onBeforeUpload"
      :on-preview="showPreview"
      :on-change="handleChange"
      :disabled="disabled">
      <template #file="{ file }">
        <div>
          <img class="el-upload-list__item-thumbnail" :src="file.url" alt="" />
          <span class="el-upload-list__item-actions">
            <span class="el-upload-list__item-preview" @click="showPreview(file)">
              <el-icon><zoom-in /></el-icon>
            </span>
            <span class="el-upload-list__item-delete" @click="handleDownload(file)">
              <el-icon><Download /></el-icon>
            </span>
            <span v-if="!disabled" class="el-upload-list__item-delete" @click="handleRemove(file)">
              <el-icon><Delete /></el-icon>
            </span>
          </span>
        </div>
      </template>
      <el-button type="primary" :icon="Plus" plain :disabled="disabled">
        {{ buttonText }}
      </el-button>
    </el-upload>

    <!-- PDF上传模式 -->
    <div v-else class="pdf-upload">
      <!-- 上传按钮 -->
      <el-upload
        v-if="!ps"
        ref="uploadRef"
        :auto-upload="false"
        accept=".pdf"
        :before-upload="onBeforeUpload"
        :on-change="handleChange"
        :show-file-list="false"
        :disabled="disabled">
        <el-button v-if="isButton" type="primary" :icon="UploadFilled" :disabled="disabled">
          {{ buttonText }}
        </el-button>
      </el-upload>

      <!-- 已上传文件列表 -->
      <div v-if="fileList.length > 0" :class="isRenLei ? 'file-list-renlei' : 'file-list'">
        <div v-for="file in fileList" :key="file.uid" class="file-item">
          <div class="file-name">{{ file.name }}</div>
          <div class="file-actions">
            <el-button type="primary" link size="small" @click="showPreview(file)" title="查看">
              <el-icon><View /></el-icon>
            </el-button>
            <el-button v-if="!ps" :disabled="disabled" type="success" link size="small" @click="handleDownload(file)" title="下载">
              <el-icon><Download /></el-icon>
            </el-button>
            <el-button v-if="!ps" :disabled="disabled" type="danger" link size="small" @click="handleRemove(file)" title="删除">
              <el-icon><Delete /></el-icon>
            </el-button>
          </div>
        </div>
      </div>
    </div>
    <!-- 预览对话框 -->
    <el-dialog v-model="previewVisible" :title="previewTitle" append-to-body width="80%" top="5vh">
      <div class="preview-container">
        <img v-if="isImagePreview" ref="previewImg" @load="onImageLoad" :src="previewImage" alt="预览" />
        <div v-else class="pdf-preview">
          <iframe :src="previewFileUrl" style="width: 100%; height: 600px; border: none" v-if="previewFileUrl"> </iframe>
          <div v-else class="pdf-fallback">
            <el-icon size="48" class="pdf-icon"><Document /></el-icon>
            <p class="pdf-name">{{ previewFileName }}</p>
            <div class="pdf-actions">
              <el-button type="primary" @click="downloadPreviewFile">
                <el-icon><Download /></el-icon>
                下载文件
              </el-button>
            </div>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { Document, View, Download, Delete, Plus, UploadFilled, ZoomIn } from '@element-plus/icons-vue'
const props = defineProps({
  modelValue: {
    type: [Array, String],
    default: () => []
  },
  maxCount: {
    type: Number,
    default: 5
  },
  accept: {
    type: String,
    default: 'image/jpeg,image/png,.jpg,.jpeg,.png'
  },
  buttonText: {
    type: String,
    default: '上传文件'
  },
  filetype: {
    type: Number,
    default: 1
  },
  fileFormat: {
    type: String,
    default: 'image' // 'image' 或 'pdf'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  formData: {
    type: Object,
    default: () => { }
  },
  ps: {
    type: Boolean,
    default: false
  },
  isRenLei: {
    type: Boolean,
    default: false
  },
  isButton: {
    type: Boolean,
    default: true
  }
})
const emit = defineEmits(['update:modelValue', 'validateField'])
const { proxy } = getCurrentInstance()
const fileList = ref([])
const appAttrsList = ref([])
// 根据fileFormat判断是否为图片类型
const isImageType = computed(() => props.fileFormat == 'image')
// 预览逻辑
const previewVisible = ref(false)
const previewImage = ref('')
const previewFileName = ref('')
const previewFileUrl = ref('')
const isImagePreview = ref(true)
const rowItem = ref()
const previewTitle = computed(() => (isImagePreview.value ? '图片预览' : 'PDF文件'))

function base64ToBlob(base64, type = 'application/pdf') {
  const binary = atob(base64) // 解码 base64
  const len = binary.length
  const buffer = new Uint8Array(len)
  for (let i = 0; i < len; i++) {
    buffer[i] = binary.charCodeAt(i)
  }
  return new Blob([buffer], { type })
}
const showPreview = (file) => {
  if (props.ps) {
    const blob = base64ToBlob(file.url.replace('data:application/pdf;base64,', ''))
    const url = URL.createObjectURL(blob)
    window.open(url)
    return
  }

  if (isImageType.value) {
    previewImage.value = file.url || ''
    isImagePreview.value = true
  } else {
    previewFileName.value = file.name || ''
    previewFileUrl.value = file.url || ''
    isImagePreview.value = false
  }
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
    if (currentCount >= props.maxCount) {
      const fileType = isImageType.value ? '图片' : 'PDF文件'
      proxy.$modal.msgWarning(`最多只能上传 ${props.maxCount} 个${fileType}`)
      resolve(false)
      return
    }
    let isValidType = false
    let errorMessage = ''
    let maxSizeKB = 0
    if (isImageType.value) {
      isValidType = file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/jpg'
      errorMessage = '只能上传图片格式'
      maxSizeKB = 300
    } else {
      isValidType = file.type === 'application/pdf'
      errorMessage = '只能上传 PDF 格式文件'
      maxSizeKB = 500
    }
    const isLtSize = file.size / 1024 <= maxSizeKB
    if (!isValidType) {
      proxy.$modal.msgError(errorMessage)
      resolve(false)
      return
    }
    if (!isLtSize) {
      const fileType = isImageType.value ? '图片' : 'PDF文件'
      proxy.$modal.msgError(`"${file.name}" 超过 ${maxSizeKB}KB，${fileType}文件大小不能超过 ${maxSizeKB}KB`)
      resolve(false)
      return
    }
    const reader = new FileReader()
    if (isImageType.value) {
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
          filetype: props.filetype,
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
    } else {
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
        const appAttrsItem = {
          filetype: props.filetype,
          filename: file.name,
          filedata: base64
        }
        let newFileList = []
        let newAppAttrsList = []
        if (props.maxCount === 1) {
          newFileList = [uploadFile]
          newAppAttrsList = [appAttrsItem]
        } else {
          newFileList = [...fileList.value, uploadFile]
          newAppAttrsList = [...appAttrsList.value, appAttrsItem]
          fileList.value = newFileList
        }
        appAttrsList.value = newAppAttrsList
        emit('update:modelValue', newAppAttrsList)
        resolve(true)
      }
    }
    reader.onerror = () => {
      resolve(false)
    }
    reader.readAsDataURL(file)
  })
}
// 删除时同步 appAttrs 数组
const handleRemove = (file) => {
  const index = fileList.value.findIndex((f) => f.uid === file.uid)
  const confirmText = isImageType.value ? '确定要删除该图片吗？' : '确定要删除该文件吗？'
  const successText = isImageType.value ? '删除成功' : '删除成功'
  proxy.$modal.confirm({ content: confirmText })
    .then(() => {
      if (index !== -1) {
        const newFileList = [...fileList.value]
        const newAppAttrsList = [...appAttrsList.value]
        newFileList.splice(index, 1)
        newAppAttrsList.splice(index, 1)
        fileList.value = newFileList
        appAttrsList.value = newAppAttrsList
        emit('update:modelValue', newAppAttrsList)
        proxy.$modal.msgSuccess(successText)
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
const downloadPreviewFile = () => {
  const link = document.createElement('a')
  link.href = previewFileUrl.value
  link.download = previewFileName.value
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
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

.pdf-preview {
  width: 100%;
  height: 100%;

  iframe {
    border-radius: 4px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
}

.pdf-fallback {
  text-align: center;
  padding: 40px 20px;

  .pdf-icon {
    color: #f56565;
    margin-bottom: 16px;
  }

  .pdf-name {
    margin: 0 0 20px 0;
    font-size: 16px;
    color: #303133;
    font-weight: 500;
    word-break: break-all;
  }

  .pdf-actions {
    .el-button {
      padding: 10px 20px;

      .el-icon {
        margin-right: 6px;
      }
    }
  }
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
