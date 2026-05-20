<template>
  <div>
    <el-form-item label="是否同意参加本年度评审">
      <el-radio-group v-model="isagree">
        <el-radio label="是" :value="true">是</el-radio>
        <el-radio label="否" :value="false">否</el-radio>
      </el-radio-group>
    </el-form-item>
    <el-upload
      v-model:file-list="fileList"
      class="upload"
      accept=".pdf"
      :auto-upload="false"
      :show-file-list="true"
      :limit="1"
      :on-exceed="handleExceed"
      :on-change="handleChange"
      :on-preview="handlePreview">
      <el-button type="warning" icon="Upload" size="small">上传信誉承诺书</el-button>
    </el-upload>
    <el-button type="success" icon="Download" size="small" @click="download">下载信誉承诺书</el-button>
    <el-button type="primary" icon="Check" size="small" @click="submit">{{ $t('btn.save') }}</el-button>
    <el-dialog v-model="previewVisible" title="信誉承诺书" append-to-body width="80%" top="5vh">
      <iframe :src="previewUrl" style="width: 100%; height: 600px; border: none"></iframe>
    </el-dialog>
  </div>
</template>

<script setup>
import { exportDownload, saveParticipationConfirmation } from '@/api/platform/summary'
const props = defineProps({
  obj: {
    type: Object,
    default: () => {}
  },
  form: {
    type: Object,
    default: () => ({})
  }
})
const { proxy } = getCurrentInstance()
const isagree = ref()
const fileList = ref([])
const previewVisible = ref(false)
const previewUrl = ref('')
function submit() {
  // const formData = new FormData()
  // formData.append('isagree', isagree.value)
  // formData.append('userid', props.obj.userid)
  // Object.keys(fileData).length > 0 && formData.append('file1', fileData.raw)
  saveParticipationConfirmation({ isagree: isagree.value, userid: props.obj.userid, file1: previewUrl.value }).then((res) => {
    if (res.code == 200) {
      proxy.$modal.msgSuccess('保存成功')
    }
  })
}
function download() {
  exportDownload()
    .then((res) => {
      if (res.status == 200) {
        // 创建Blob对象
        const blob = new Blob([res.data], {
          type: res.data.type || 'application/pdf'
        })
        // 创建下载链接
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = '信誉承诺书.pdf'
        document.body.appendChild(link)
        link.click()
        // 清理
        document.body.removeChild(link)
        window.URL.revokeObjectURL(url)
        proxy.$modal.msgSuccess('导出成功')
      }
    })
    .catch(() => {
      return
    })
}
// 上传文件变化
function handleChange(file) {
  fileTobase64(file.raw)
}
// 预览文件
function handlePreview(file) {
  if (!file.raw) {
    fileTobase64(file)
    return
  }
  previewUrl.value = fileTobase64(file.raw)
  previewVisible.value = true
}
// 将文件转换为base64
function fileTobase64(file) {
  const reader = new FileReader()
  reader.readAsDataURL(file)
  reader.onload = () => {
    previewUrl.value = reader.result
  }
  reader.onerror = () => {
    proxy.$modal.msgError('文件读取失败')
  }
}
function base64ToBlob(base64Data, name = '文件.pdf', type = 'application/pdf') {
  const pureBase64 = base64Data.replace(/^data:.*;base64,/, '')
  const byteCharacters = atob(pureBase64)
  const byteNumbers = new Array(byteCharacters.length)
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i)
  }
  const byteArray = new Uint8Array(byteNumbers)
  const blob = new Blob([byteArray], { type })

  return {
    name,
    status: 'success',
    url: URL.createObjectURL(blob),
    raw: blob
  }
}
function handleExceed() {
  proxy.$modal.msgWarning('最多上传1个文件')
}
onMounted(() => {
  if (props.form) {
    isagree.value = props.form.isAgree
    if(props.form.file1) {
      fileList.value = [base64ToBlob(props.form.file1)]
    }
  }
})
</script>

<style lang="scss" scoped>
:deep(.el-upload-list) {
  max-width: 20%;
}
.upload .el-upload-list__item.is-success:focus:not(:hover) {
  display: none !important;
}
</style>
