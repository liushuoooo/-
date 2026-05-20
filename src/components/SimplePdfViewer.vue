<template>
  <div class="simple-pdf-viewer">
    <div class="pdf-display">
      <iframe :src="pdfUrl" class="pdf-iframe"></iframe>
    </div>
  </div>
</template>

<script setup>
import { ElMessage } from 'element-plus'
const props = defineProps({
  filedata: {
    type: String,
    default: ''
  }
})

// 响应式数据
const loading = ref(true)
const error = ref('')
const pdfUrl = ref('')

// 创建PDF URL
const createPdfUrl = () => {
  try {
    if (!props.filedata) {
      error.value = '没有提供PDF数据'
      loading.value = false
      return
    }

    loading.value = true
    error.value = ''

    // 处理base64数据
    let base64Data = props.filedata
    if (base64Data.startsWith('data:application/pdf;base64,')) {
      base64Data = base64Data.replace('data:application/pdf;base64,', '')
    }

    // 将base64转换为Blob
    const binaryString = atob(base64Data)
    const bytes = new Uint8Array(binaryString.length)
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i)
    }

    const blob = new Blob([bytes], { type: 'application/pdf' })
    const url = URL.createObjectURL(blob)
    // 添加参数隐藏PDF查看器的工具栏和侧边栏，并去除边框
    pdfUrl.value = `${url}#toolbar=0&navpanes=0&scrollbar=0&view=FitH&pagemode=none&disableworker=true`
    loading.value = false
  } catch (err) {
    error.value = 'PDF数据格式错误'
    loading.value = false
  }
}

// 下载PDF
const downloadPdf = () => {
  try {
    let base64Data = props.filedata
    if (base64Data.startsWith('data:application/pdf;base64,')) {
      base64Data = base64Data.replace('data:application/pdf;base64,', '')
    }

    const binaryString = atob(base64Data)
    const bytes = new Uint8Array(binaryString.length)
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i)
    }

    const blob = new Blob([bytes], { type: 'application/pdf' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'document.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    ElMessage.success('PDF下载成功')
  } catch (err) {
    ElMessage.error('PDF下载失败')
  }
}

// 监听filedata变化
watch(
  () => props.filedata,
  () => {
    if (props.filedata) {
      createPdfUrl()
    }
  },
  { immediate: true }
)

onMounted(() => {
  // if (props.filedata) {
  //   createPdfUrl()
  // }
})
</script>

<style scoped lang="scss">

.pdf-display {
  padding: 0;
  background: #fff;
  display: flex;
  justify-content: center;

  .pdf-iframe {
    width: 60%;
    height: 500px;
    border: none !important;

    // 强制去除iframe内部可能的边框
    :deep(*) {
      border: none !important;
      outline: none !important;
      box-shadow: none !important;
    }
  }
}
</style>
