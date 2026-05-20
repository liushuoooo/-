<template>
  <div>
    <el-upload
      v-model:file-list="fileList"
      list-type="picture-card"
      :before-upload="onBeforeUpload"
      :accept="accept"
      :limit="maxCount"
      :auto-upload="false"
      :on-preview="showPreview"
      :on-exceed="handleExceed"
      :on-change="handleChange">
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
            <span class="el-upload-list__item-delete" @click="handleRemove(file)">
              <el-icon><Delete /></el-icon>
            </span>
          </span>
        </div>
      </template>
      <el-button type="primary" plain>{{ buttonText }}</el-button>
    </el-upload>
    <el-dialog v-model="previewVisible" title="图片预览" append-to-body :style="{ width: dialogWidth }">
      <div class="preview-container">
        <img ref="previewImg" @load="onImageLoad" :src="previewImage" alt="预览" />
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: Array,
    default: () => []
  },
  maxSizeKB: {
    type: Number,
    default: 500
  },
  maxCount: {
    type: Number,
    default: 5
  },
  accept: {
    type: String,
    default: '.jpg,.jpeg,.png'
  },
  buttonText: {
    type: String,
    default: '上传图片'
  }
})

const emit = defineEmits(['update:modelValue', 'validateField'])
const { proxy } = getCurrentInstance()
const fileList = ref([])
const base64List = ref([])
const previewVisible = ref(false)
const previewImage = ref('')
watch(
  () => props.modelValue,
  (newVal) => {
    if (newVal && newVal.length > 0) {
      const newFileList = newVal.map((base64, index) => {
        return {
          name: `image_${index + 1}.jpg`,
          status: 'success',
          percentage: 100,
          uid: Date.now() + index,
          url: base64
        }
      })
      fileList.value = newFileList
      base64List.value = [...newVal]
      emit('validateField')
    } else {
      fileList.value = []
      base64List.value = []
    }
  },
  { immediate: true, deep: true }
)
const showPreview = (file) => {
  previewImage.value = file.url || ''
  previewVisible.value = true
}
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
const onBeforeUpload = (file) => {
  return new Promise((resolve, reject) => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png']
    const isAllowedType = allowedTypes.includes(file.type)
    const isLtSize = file.size / 1024 <= props.maxSizeKB
    if (!isAllowedType) {
      proxy.$modal.msgError('只能上传 JPG、JPEG、PNG 格式图片')
      resolve(false)
      return
    }
    if (!isLtSize) {
      proxy.$modal.msgError(`"${file.name}" 超过 ${props.maxSizeKB}KB`)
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
      let newFileList = []
      let newBase64List = []
      if (props.maxCount === 1) {
        newFileList = [uploadFile]
        newBase64List = [base64]
      } else {
        newFileList = [...fileList.value, uploadFile]
        newBase64List = [...base64List.value, base64]
        fileList.value = newFileList
      }
      base64List.value = newBase64List
      emit('update:modelValue', newBase64List)
      resolve(true)
    }
    reader.onerror = () => {
      resolve(false)
    }
    reader.readAsDataURL(file)
  })
}
const handleRemove = (file) => {
  const index = fileList.value.findIndex((f) => f.uid === file.uid)
  proxy.$modal.confirm({ content: '确定要删除该图片吗？' })
    .then(() => {
      if (index !== -1) {
        const newFileList = [...fileList.value]
        const newBase64List = [...base64List.value]
        newFileList.splice(index, 1)
        newBase64List.splice(index, 1)
        fileList.value = newFileList
        base64List.value = newBase64List
        emit('update:modelValue', newBase64List)
        proxy.$modal.msgSuccess('删除成功')
      }
    })
    .catch(() => {
    })
}

const handleExceed = (files) => {
  proxy.$modal.msgWarning(`最多只能上传 ${props.maxCount} 张图片`)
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
    const maxWidth = 800 // 最大宽度限制
    const width = Math.min(imgWidth, maxWidth)
    dialogWidth.value = width + 'px'
  }
}
</script>

<style scoped lang="scss">
.el-upload-list__item-thumbnail {
  object-fit: fill;
}
.el-upload-list__item > div {
  width: 100%;
}
.preview-container img {
  max-width: 100%;
}
:deep(.el-dialog) {
  background: transparent;
  .el-dialog__body {
    background: white;
    padding: 10px;
  }
}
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
