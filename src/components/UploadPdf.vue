<template>
  <div class="upload-container">
    <div class="pdf-upload">
      <el-upload
        v-if="isButton"
        ref="uploadRef"
        :auto-upload="false"
        accept=".pdf"
        :before-upload="onBeforeUpload"
        :on-change="handleChange"
        :show-file-list="false"
        :disabled="disabled">
        <el-button type="primary" :icon="UploadFilled" :disabled="disabled"> 上传文件 </el-button>
      </el-upload>
      <!-- 已上传文件列表 -->
      <div v-if="fileList.length > 0" class="file-list">
        <div v-for="file in fileList" :key="file.uid" class="file-item">
          <div class="file-name">{{ file.name }}</div>
          <div class="file-actions">
            <el-button type="primary" link size="small" @click="showPreview(file)" title="查看">
              <el-icon><View /></el-icon>
            </el-button>
            <el-button :disabled="disabled" type="success" link size="small" @click="handleDownload(file)" title="下载">
              <el-icon><Download /></el-icon>
            </el-button>
            <el-button :disabled="disabled" type="danger" link size="small" @click="handleRemove(file)" title="删除">
              <el-icon><Delete /></el-icon>
            </el-button>
          </div>
        </div>
      </div>
    </div>
    <!-- 预览对话框 -->
    <el-dialog v-model="previewVisible" title="PDF预览" append-to-body width="80%" top="5vh">
      <div class="preview-container">
        <div class="pdf-preview">
          <iframe :src="previewFileUrl" style="width: 100%; height: 600px; border: none"> </iframe>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { View, Download, Delete, UploadFilled } from '@element-plus/icons-vue'
const props = defineProps({
  modelValue: {
    type: Array,
    default: () => []
  },
  disabled: {
    type: Boolean,
    default: false
  },
  isButton: {
    type: Boolean,
    default: true
  }
})
const emit = defineEmits(['update:modelValue'])
const fileList = ref([])
const appAttrsList = ref([])
// 预览逻辑
const previewVisible = ref(false)
const previewFileName = ref('')
const previewFileUrl = ref('')
const isImagePreview = ref(true)
// 查看预览
const showPreview = (file) => {
  previewFileName.value = file.name
  previewFileUrl.value = file.url
  isImagePreview.value = false
  previewVisible.value = true
}
// 文件变化方法
const handleChange = async (uploadFile) => {
  try {
    const result = await onBeforeUpload(uploadFile.raw)
    if (result === false) {
      // 如果返回 false，说明验证失败，从文件列表中移除这个文件
      const index = fileList.value.findIndex((f) => f.uid === uploadFile.uid)
      if (index !== -1) {
        fileList.value.splice(index, 1)
      }
    }
  } catch (error) {
    // 如果上传失败，从文件列表中移除这个文件
    const index = fileList.value.findIndex((f) => f.uid === uploadFile.uid)
    if (index !== -1) {
      fileList.value.splice(index, 1)
    }
  }
}
// 上传前校验并转base64
const onBeforeUpload = (file) => {
  return new Promise((resolve, reject) => {
    const isLtSize = file.size / 1024 <= 500
    if (file.type !== 'application/pdf') {
      ElMessage.error('只能上传 PDF 格式文件')
      resolve(false)
      return
    }
    if (!isLtSize) {
      ElMessage.error(`文件大小不能超过 500KB`)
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
        filetype: 1,
        filename: file.name,
        filedata: base64
      }
      const newFileList = [...fileList.value, uploadFile]
      const newAppAttrsList = [...appAttrsList.value, appAttrsItem]
      fileList.value = newFileList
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
  ElMessageBox.confirm('确定要删除该文件吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      const index = fileList.value.findIndex((f) => f.uid === file.uid)
      if (index !== -1) {
        fileList.value.splice(index, 1)
        appAttrsList.value.splice(index, 1)
        emit('update:modelValue', appAttrsList.value)
        ElMessage.success('删除成功')
      }
    })
    .catch(() => {})
}
// 下载文件
const handleDownload = (file) => {
  const link = document.createElement('a')
  link.href = file.url
  link.download = file.name
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
watch(
  () => props.modelValue,
  (newVal) => {
    if (Array.isArray(newVal) && newVal.length > 0) {
      const newFileList = newVal.map((item, index) => ({
        name: item.filename || `image_${index + 1}.jpg`,
        status: 'success',
        percentage: 100,
        uid: Date.now() + index,
        url: item.filedata
      }))
      fileList.value = newFileList
      appAttrsList.value = [...newVal]
    } else {
      fileList.value = []
      appAttrsList.value = []
    }
  },
  { immediate: true }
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
.el-upload-list__item > div {
  width: 100%;
}
// PDF上传样式
.pdf-upload {
  .file-list {
    margin-top: 12px;
    width: 16%;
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
