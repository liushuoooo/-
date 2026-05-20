<template>
  <div style="padding: 20px;">
    <div v-if="!historView">
      <h3>变更申请表</h3>
      <el-table :data="fileData">
        <el-table-column label="序号" width="60" type="index" align="center" />
        <el-table-column label="附件名称" prop="filename" align="center" />
        <el-table-column label="附件" align="center">
          <template #default="{ row }">
            <div v-if="row.isStamp">
              <el-link type="primary" @click="handleView(row)">查看</el-link>
              &nbsp;
              <el-link type="success" @click="handleDownload(row)">下载</el-link>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center">
          <template #default="{ row, $index }">
            <el-button size="small" plain type="primary" @click="handleFileEdit(row, $index)">编辑</el-button>
            <el-button size="small" plain type="danger" @click="handleFileDelete($index)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-button size="small" type="primary" @click="handleAddFile" style="margin-top: 10px"> 新增附件</el-button>
    </div>
    <div v-else>
      <el-card style="width: 100%;height: 90vh;overflow: auto;" shadow="never">
        <template #header>
          <span style="font-size: 16px;font-weight: bold;">变更申请表</span>
        </template>
        <template v-for="(item, index) in fileData" :key="item.filename || item.id || index">
          <h4 @click="handleView(item)" style="cursor: pointer;width: fit-content; color: #666;">{{ index +
            1 }}.&nbsp;&nbsp;{{ item.filename }}</h4>
        </template>
      </el-card>
    </div>
    <el-button plain size="small" style="position: absolute; right: 20px; top: 5%;"
      @click="handleClose">关闭</el-button>
    <el-dialog v-model="showUploadDialog" title="上传文件" width="50%" @close="handleCancel">
      <el-form ref="fileFormRef" :label-width="'120px'" label-position="left" :model="fileFormData" :rules="fileRules">
        <el-form-item prop="filename" label="附件名称">
          <el-input :readonly="fileFormData.filename == '河北省高等学校科学技术研究项目变更审批表'" v-model="fileFormData.filename" />
        </el-form-item>
        <el-form-item>
          <el-upload v-model:file-list="fileFormData.fileList" :auto-upload="false" :limit="1" :on-change="handleChange"
            accept=".pdf">
            <el-button type="primary">选择文件</el-button>
          </el-upload>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
import {
  getFileListApi, deleteFileApi, saveApprovalFormApi, showApprovalFormApi
} from '@/api/platform/change'
const router = useRouter()
const { proxy } = getCurrentInstance()
const fileDataIndex = ref(null)
const fileData = ref([])
const fileFormData = ref({})
const fileRules = ref({
  filename: [{ required: true, message: '请输入附件名称', trigger: 'blur' }]
})
const isEditWithExistingFile = () => fileFormData.value.isStamp && (!fileFormData.value.fileList?.[0]?.raw)
const showUploadDialog = ref(false)
const fileFormRef = ref(null)
function handleFileEdit(row, index) {
  fileDataIndex.value = index
  fileFormData.value = { ...row }
  if (fileFormData.value.isStamp) {
    fileFormData.value.fileList = [{ name: '附件' }]
    fileFormData.value.originalFiletype = row.filename
  } else {
    fileFormData.value.fileList = fileFormData.value.fileList || []
  }
  showUploadDialog.value = true
}
async function handleView(row) {
  try {
    const res = await showApprovalFormApi({ changeid: history.state.changeid, filetype: row.filename })
    const reader = new FileReader()
    reader.readAsText(res.data, 'utf-8')
    reader.onload = function (e) {
      try {
        const responseData = JSON.parse(e.target.result)
        if (responseData.code === 1) {
          ElMessage.error('连接超时，请刷新浏览器重新查看。')
          return
        }
      } catch (parseErr) {
        const pdfBlob = new Blob([res.data], { type: 'application/pdf' })
        const pdfUrl = URL.createObjectURL(pdfBlob)
        window.open(pdfUrl)
        setTimeout(() => URL.revokeObjectURL(pdfUrl), 1000)
      }
    }
  } catch (error) { }
}
async function handleDownload(row) {
  try {
    const res = await showApprovalFormApi({ changeid: history.state.changeid, filetype: row.filename })
    const reader = new FileReader()
    reader.readAsText(res.data, 'utf-8')
    reader.onload = function (e) {
      try {
        const responseData = JSON.parse(e.target.result)
        if (responseData.code === 1) {
          ElMessage.error('连接超时，请刷新浏览器重新查看。')
          return
        }
      } catch (parseErr) {
        const pdfBlob = new Blob([res.data], { type: 'application/pdf' })
        const link = document.createElement('a')
        link.href = URL.createObjectURL(pdfBlob)
        link.download = row.filename + '.pdf'
        document.body.appendChild(link)
        link.click()
        setTimeout(() => URL.revokeObjectURL(link.href), 1000)
      }
    }
  } catch (error) { }
}
function handleFileDelete(index) {
  if (index === 0) {
    proxy.$modal
      .confirm({ content: '确定删除该附件吗？' })
      .then(() => {
        deleteFile(index)
      })
      .catch(() => { })
  } else {
    proxy.$modal
      .confirm({ content: '确定删除当前记录吗？' })
      .then(() => {
        deleteFile(index)
      })
      .catch(() => { })
  }
}
function handleAddFile() {
  fileData.value.push({})
}
function updateFileList() {
  getFileListApi({ changeid: history.state.changeid }).then((response) => {
    if (response.code === 200) {
      fileData.value = response.data || []
    }
  })
}
function deleteFile(index) {
  deleteFileApi({ changeid: history.state.changeid, filetype: fileData.value[index].filename }).then((response) => {
    if (response.code === 200) {
      proxy.$modal.msgSuccess('删除成功')
      updateFileList()
    }
  })
}
function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
function blobToDataURL(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target.result)
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })
}
async function handleSave() {

  try {
    await fileFormRef.value.validateField('filename')
    let dataURL = ''
    const isRenameOnly = isEditWithExistingFile()
    if (isRenameOnly) {
      const res = await showApprovalFormApi({
        changeid: history.state.changeid,
        filetype: fileFormData.value.originalFiletype
      })
      dataURL = await blobToDataURL(new Blob([res.data], { type: 'application/pdf' }))
      if (fileFormData.value.originalFiletype !== fileFormData.value.filename) {
        await deleteFileApi({
          changeid: history.state.changeid,
          filetype: fileFormData.value.originalFiletype
        })
      }
    } else if (fileFormData.value.fileList?.[0]?.raw) {
      dataURL = await fileToDataURL(fileFormData.value.fileList[0].raw)
    }
    const payload = {
      changeid: history.state.changeid,
      filedata: dataURL,
      filetype: fileFormData.value.filename
    }
    if (fileFormData.value.id) {
      payload.id = fileFormData.value.id
    }
    const res = await saveApprovalFormApi(payload)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('保存成功')
      updateFileList()
    }
    showUploadDialog.value = false
    fileFormData.value = {}
  } catch (error) { }

}
function handleChange(file) {
  const isPDF = file.raw.type === 'application/pdf'
  const isFileSize = file.raw.size > 20000 * 1024
  if (!isPDF) {
    proxy.$modal.msgWarning('只能上传PDF文件！')
    return
  }
  if (isFileSize) {
    proxy.$modal.msgWarning('文件大小不能超过20MB')
    return
  }
  fileFormData.value.fileList = [file]
  fileFormRef.value.clearValidate('fileList')
}
function handleCancel() {
  showUploadDialog.value = false
  fileFormRef.value.clearValidate()
  fileFormData.value = {}
}
function viewFileList() {
  getFileListApi({ changeid: history.state.changeid }).then((response) => {
    if (response.code === 200) {
      fileData.value = (response.data || []).filter((item) => item.isStamp)
    }
  })
}
const historView = computed(() => {
  return history.state.isView
})
function handleClose() {
  const { form, pageNum, keyword, batchName, status } = history.state
  if (pageNum) {
    router.push({
      path: form,
      state: {
        pageNum,
        keyword,
        batchName,
        status
      }
    })
  } else {
    router.back()
  }
}
onMounted(() => {
  if (history.state.isView) {
    return viewFileList()
  }
  updateFileList()
})
</script>
<style lang="scss" scoped></style>
