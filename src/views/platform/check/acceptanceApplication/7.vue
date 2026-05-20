<template>
  <div>
    <h3 class="pagetitle">
      附件目录</h3>
    <div v-if="!isReadOnly">
      <el-alert style="margin-bottom: 10px" type="warning" show-icon :closable="false" title="
        项目验收大纲、项目经费决算表、任务书（盖章版）、成果佐证材料的附件必须上传!
    " />
      <el-table :data="fileData">
        <el-table-column label="序号" width="60" type="index" align="center" />
        <el-table-column label="附件名称" align="center">
          <template #default="{ row }">
            <span v-if="REQUIRED_FILENAMES.includes(row.filename)">
              {{ row.filename }}<span style="color: red;">&nbsp;*</span>
            </span>
            <span v-else>{{ row.filename }}</span>
          </template>
        </el-table-column>
        <el-table-column label="附件" align="center">
          <template #default="{ row }">
            <div v-if="row.isStamp">
              <el-link type="primary" @click="handleView(row)">查看</el-link>
              &nbsp;
              <el-link type="success" @click="handleDownload(row)">下载</el-link>
            </div>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center">
          <template #default="{ row, $index }">
            <el-button size="small" plain type="primary" @click="handleFileEdit(row, $index)">编辑</el-button>
            <el-button size="small" plain type="danger" :disabled="!row.isStamp"
              @click="handleFileDelete($index)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-button size="small" type="primary" @click="handleAddFile" style="margin-top: 10px">新增附件 / 佐证材料</el-button>
    </div>
    <div v-else>
      <template v-for="(item, index) in fileDataView" :key="item.filename || index">
        <h3 @click="handleView(item)" style="cursor: pointer;width: fit-content; color: #666;">{{ index +
          1 }}.&nbsp;&nbsp;{{ item.filename }}</h3>
      </template>
    </div>
    <el-dialog v-model="showUploadDialog" title="上传文件" class="acceptance-upload-dialog" width="50%"
      @close="handleCancel">
      <el-form ref="fileFormRef" :label-width="'120px'" label-position="left" :model="fileFormData" :rules="fileRules">
        <el-form-item prop="filename" label="附件名称">
          <el-input v-if="!fileFormData.isReadOnly" v-model="fileFormData.filename" />
          <span v-else>{{ fileFormData.filename }}</span>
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
        <el-button type="primary" plain @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
import {
  showApprovalFormApi, deleteFileApi, submitAcceptanceApi7
} from '@/api/platform/check'
import { binaryViewDownload, fileToDataURL } from '@/utils/ruoyi'
const props = defineProps({
  projectData: {
    type: Object,
    default: () => ({})
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['getData'])
const { proxy } = getCurrentInstance()
const fileDataIndex = ref(null)
const FIXED_FILE_LIST = [
  { filename: "项目验收大纲", isReadOnly: true },
  { filename: "项目经费决算表", isReadOnly: true },
  { filename: "任务书（盖章版）", isReadOnly: true },
  { filename: "成果佐证材料", isReadOnly: true },
  { filename: "河北省高等学校科学技术研究项目变更审批表", isReadOnly: true },
]
const fileData = ref([...FIXED_FILE_LIST])
const fileDataView = ref([])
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
    const res = await showApprovalFormApi({
      acceptanceid: props.projectData.acceptancesummary.acceptanceid
      , filetype: row.filename
    })
    binaryViewDownload(res.data, 'application/pdf')
  } catch (error) { }
}
async function handleDownload(row) {
  try {
    const res = await showApprovalFormApi({
      acceptanceid: props.projectData.acceptancesummary.acceptanceid
      , filetype: row.filename
    })
    binaryViewDownload(res.data, 'application/pdf', false, row.filename + '.pdf')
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
function deleteFile(index) {
  deleteFileApi({ acceptanceid: props.projectData.acceptancesummary.acceptanceid, filetype: fileData.value[index].filename }).then((response) => {
    if (response.code === 200) {
      proxy.$modal.msgSuccess('删除成功')
      emit('getData')
    }
  })
}
async function handleSave() {
  try {
    await fileFormRef.value.validateField('filename')
    let dataURL = ''
    const isRenameOnly = isEditWithExistingFile()
    if (isRenameOnly) {
      const res = await showApprovalFormApi({
        acceptanceid: props.projectData.acceptancesummary.acceptanceid,
        filetype: fileFormData.value.originalFiletype
      })
      dataURL = await fileToDataURL(res.data)
      if (fileFormData.value.originalFiletype !== fileFormData.value.filename) {
        await deleteFileApi({
          acceptanceid: props.projectData.acceptancesummary.acceptanceid,
          filetype: fileFormData.value.originalFiletype
        })
      }
    } else if (fileFormData.value.fileList?.[0]?.raw) {
      dataURL = await fileToDataURL(fileFormData.value.fileList[0].raw)
    }
    const payload = {
      acceptanceid: props.projectData.acceptancesummary.acceptanceid,
      filedata: dataURL,
      filetype: fileFormData.value.filename
    }
    if (fileFormData.value.id) {
      payload.id = fileFormData.value.id
    }
    const res = await submitAcceptanceApi7(payload)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('保存成功')
      emit('getData')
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
const FIXED_FILENAMES = FIXED_FILE_LIST.map((f) => f.filename)
const REQUIRED_FILENAMES = FIXED_FILE_LIST.slice(0, 4).map((f) => f.filename)
const setData = (res) => {
  const { files = [] } = res || {}
  const fixedRows = FIXED_FILE_LIST.map((item) => {
    const matched = files.find((f) => f.filetype === item.filename)
    return {
      ...item,
      isStamp: !!(matched && matched.fileurl),
      ...(matched && { fileurl: matched.fileurl, id: matched.id })
    }
  })
  const customRows = files
    .filter((f) => !FIXED_FILENAMES.includes(f.filetype))
    .map((f) => ({
      filename: f.filetype,
      isReadOnly: false,
      isStamp: !!f.fileurl,
      fileurl: f.fileurl,
      id: f.id
    }))
  fileData.value = [...fixedRows, ...customRows]
  fileDataView.value = [...fixedRows.filter((item) => item.isStamp), ...customRows.filter((item) => item.isStamp)]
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
:deep(.el-dialog__footer) {
  text-align: right;
}
</style>
<!-- 弹窗内容被 teleport 到 body，需用非 scoped 样式 + 唯一 class -->
<style lang="scss">
.acceptance-upload-dialog {
  .el-upload-list__item-file-name {
    overflow: visible;
    padding-right: 20px;
  }
}
</style>
