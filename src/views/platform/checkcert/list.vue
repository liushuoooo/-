<!-- 项目验收证书申请 -->
<template>
  <div>
    <el-row>
      <el-alert v-if="isListEnd" style="margin-bottom: 10px" type="warning" show-icon :closable="false" title="
        验收申请暂未通过
    " />
      <el-col v-else :span="16">
        <el-alert style="margin-bottom: 10px" type="warning" show-icon :closable="false" title="
        请在项目规定时间内完成验收!
    " />
        <el-card shadow="always" style="width: 100%;">
          <template #header>
            <div class="card-header">
              <span style="font-size: 14px">
                {{ acceptanceList.businesstype }}
              </span>
            </div>
          </template>
          <el-descriptions :title="acceptanceList.approvalno + ': ' + acceptanceList.projectname" :column="2" border>
            <el-descriptions-item label="项目起止时间：">{{ parseTime(acceptanceList.startdate, 'YYYY-MM-DD') + ' - ' +
              parseTime(acceptanceList.enddate, 'YYYY-MM-DD') }}</el-descriptions-item>
            <el-descriptions-item label="项目验收时间：">{{ parseTime(acceptanceList.acceptancedate, 'YYYY-MM-DD')
            }}</el-descriptions-item>
            <el-descriptions-item label="下载专区：">
              <el-link type="primary" underline="always" @click="handleShowAllDialog('downloadTemplate')">模版下载</el-link>
            </el-descriptions-item>
            <el-descriptions-item label="验收状态：">{{ acceptanceList.acceptancecertStatus }}</el-descriptions-item>
          </el-descriptions>
          <div class="bottom">
            <el-button type="primary" size="small" plain
              :disabled="isFillInDisabled(acceptanceList.acceptancecertStatus)"
              @click="handleFillIn(acceptanceList.category)">
              填写</el-button>
            <el-button type="success" size="small" plain
              :disabled="isSubmitDisabled(acceptanceList.acceptancecertStatus)" @click="handleSubmit">提交</el-button>
            <el-button type="danger" size="small" plain :disabled="isViewDisabled(acceptanceList.acceptancecertStatus)"
              @click="handleView(acceptanceList.type)">查看</el-button>
            <el-button size="small" plain
              :disabled="isDownloadApplicationFormDisabled(acceptanceList.acceptancecertStatus)"
              @click="handleDownloadApplicationForm">下载验收证书</el-button>
            <el-button type="warning" size="small" plain
              :disabled="isUploadOutlineDisabled(acceptanceList.acceptancecertStatus)"
              @click="handleUploadOutline(acceptanceList.isStamp)">上传验收证书</el-button>
            <el-button type="primary" size="small" plain
              :disabled="isAuditRecordDisabled(acceptanceList.acceptancecertStatus)"
              @click="handleAuditRecord">审核记录</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <!-- 弹框显示所有功能内容 -->
    <el-dialog v-model="isAllDialog" fullscreen>
      <div v-if="isAllDialogType == 'downloadTemplate'">
        <el-card style="width: 96%;height: 90vh;margin: 0 auto;overflow: auto;" shadow="never">
          <template #header>
            <span style="font-size: 16px;font-weight: bold;">模版下载</span>
          </template>
          <template v-for="item in [
            { name: '高校项目验收函审表（人文）', type: 'primary' },
            { name: '高校项目验收函审表(自然科学)', type: 'success' },
            { name: '高校项目装订封面和参考目录（人文）', type: 'info' },
            { name: '高校项目装订封面和参考目录（自然科学）', type: 'warning' },
            { name: '验收意见', type: 'danger' }
          ]" :key="item.name">
            <el-tag :type="item.type" solid effect="dark" size="large" style="margin: 10px; cursor: pointer"
              @click="handleDownloadTemplate(item.name)">
              {{ item.name }}
            </el-tag>
          </template>
        </el-card>
      </div>
      <div v-else-if="isAllDialogType == 'auditRecord'">
        <el-card style="width: 96%;height: 90vh;margin: 0 auto;overflow: auto;" shadow="never">
          <template #header>
            <span style="font-size: 16px;font-weight: bold;">审核记录</span>
          </template>
          <el-timeline style="width: 80%;">
            <el-timeline-item v-for="item in recordsData" :key="item.id" :timestamp="item.createTime" placement="top"
              type="primary">
              <el-card>
                <h4>{{ item.checktype }}</h4>
                <p>提交人/审核人：{{ item.createBy }}</p>
                <p>{{ item.opinion }}</p>
              </el-card>
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </div>
    </el-dialog>
    <el-dialog class="upload-acceptance-cert-dialog" v-model="isUploadAcceptanceCertDialog" title="上传验收证书" width="40%"
      :close-on-click-modal="false" @close="close">
      <div class="upload-container">
        <div class="pdf-upload">
          <el-upload ref="uploadRef" :auto-upload="false" accept=".pdf" :on-change="handleChange"
            :show-file-list="false">
            <el-button type="primary" :icon="UploadFilled"> 选择文件 </el-button>
          </el-upload>
          <div v-if="uploadFileList.length > 0" class="file-list">
            <div v-for="file in uploadFileList" :key="file.uid" class="file-item">
              <div class="file-name">
                <div>{{ file.name }}</div>
              </div>
              <div class="file-actions">
                <el-button type="primary" link size="small" @click="showPreview(file)" title="查看">
                  <el-icon>
                    <View />
                  </el-icon>
                </el-button>
                <el-button type="success" link size="small" @click="handleDownload(file)" title="下载">
                  <el-icon>
                    <Download />
                  </el-icon>
                </el-button>
                <el-button type="danger" link size="small" @click="handleRemove(file)" title="删除">
                  <el-icon>
                    <Delete />
                  </el-icon>
                </el-button>
              </div>
            </div>
          </div>
        </div>
        <el-dialog v-model="previewVisible" title="PDF预览" append-to-body fullscreen>
          <iframe :src="pdfBase64" style="width: 100%; height: 90vh; border: none" v-if="pdfBase64"> </iframe>
        </el-dialog>
      </div>
      <template #footer>
        <el-button type="primary" @click="submitUploadAcceptanceCert"> 上传 </el-button>
        <el-button plain @click="close"> 关闭 </el-button>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
import { acceptanceListApi, getRecordsApi, submitAcceptanceCertApi, downloadAcceptanceCertApi, uploadAcceptanceCertApi, getApprovalFormApi } from '@/api/platform/checkcert'
import { downloadAcceptanceApi } from '@/api/platform/check'
import { binaryViewDownload, fileToDataURL } from '@/utils/ruoyi'
import { useRouter } from 'vue-router'
import { View, Download, Delete, UploadFilled } from '@element-plus/icons-vue'
const { proxy } = getCurrentInstance()
const router = useRouter()
const acceptanceList = ref({})
const isAllDialog = ref(false)
let isAllDialogType = ''
// 是否禁用填写按钮
function isFillInDisabled(acceptancecertStatus) {
  return acceptancecertStatus == '已提交' ||
    acceptancecertStatus == '学校审核通过' ||
    acceptancecertStatus == '教育厅审核通过' ||
    acceptancecertStatus == '学校审核不通过' ||
    acceptancecertStatus == '教育厅审核不通过'
}
// 是否禁用提交按钮
function isSubmitDisabled(acceptancecertStatus) {
  return acceptancecertStatus !== '已填写'
}
// 是否禁用下载验收证书按钮
function isDownloadApplicationFormDisabled(acceptancecertStatus) {
  return acceptancecertStatus != '教育厅审核通过'
}
// 是否禁用审核记录按钮
function isAuditRecordDisabled(acceptancecertStatus) {
  return acceptancecertStatus == '未填写'
}
// 是否禁用查看按钮
function isViewDisabled(acceptancecertStatus) {
  return acceptancecertStatus == '未填写'
}
// 是否禁用上传验收证书按钮
function isUploadOutlineDisabled(acceptancecertStatus) {
  return acceptancecertStatus != '教育厅审核通过'
}
const isListEnd = ref(false)
function getList() {
  acceptanceListApi().then((res) => {
    if (res.msg === "没有更多数据") {
      isListEnd.value = true
      return
    }
    if (res.code == 200) {
      acceptanceList.value = res.data
    }
  }).catch(() => { })
}
// 打开弹框
function handleShowAllDialog(type) {
  if (type === 'downloadTemplate') {
    isAllDialogType = type
  }
  else if (type === 'auditRecord') {
    isAllDialogType = type
  }
  isAllDialog.value = true
}
// 下载模版
function handleDownloadTemplate(name) {
  downloadAcceptanceApi({ filetype: name }).then((res) => {
    binaryViewDownload(res.data, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', false, `${name}.docx`)
  }).catch(() => { })
}
// 填写验收申请
function handleFillIn(isHumanitiesNature) {
  router.push({
    path: '/acceptanceCertificateApplication',
    state: {
      appid: acceptanceList.value.appid,
      businesstype: acceptanceList.value.businesstype,
      isHumanitiesNature
    }
  })
}
// 提交验收申请
function handleSubmit() {
  proxy.$modal.confirm({ content: '确定要提交吗？' }).then(() => {
    submitAcceptanceCertApi({ acceptancecertid: acceptanceList.value.acceptancecertid }).then((res) => {
      if (res.code == 200) {
        proxy.$modal.msgSuccess('提交成功')
        getList()
      }
    }).catch(() => { })
  }).catch(() => { })
}
// 查看验收证书
function handleView(isHumanitiesNature) {
  router.push({
    path: '/acceptanceCertificateApplication',
    state: {
      appid: acceptanceList.value.appid,
      isReadOnly: true,
      isHumanitiesNature
    }
  })
}
// 下载验收证书
function handleDownloadApplicationForm() {
  downloadAcceptanceCertApi({
    appid: acceptanceList.value.appid
  }).then((res) => {
    binaryViewDownload(res.data, 'application/pdf', false, '验收证书.pdf')
  }).catch(() => { })
}
// 上传验收证书
const fileList = ref([]) // 存储 { filetype, filename, filedata } 数组
const uploadFileList = ref([]) // 用于 el-upload 展示的文件列表
const previewVisible = ref(false)
const pdfBase64 = ref('')
const uploadRef = ref()
const isUploadAcceptanceCertDialog = ref(false)
async function handleUploadOutline(flag) {
  if (flag) {
    const res = await getApprovalFormApi({ acceptancecertid: acceptanceList.value.acceptancecertid, filetype: `验收证书PDF${acceptanceList.value.approvalno}` })
    if (res.data) {
      fileList.value = [{ filetype: 1, filename: '验收证书', filedata: res.data }]
    }
  }
  isUploadAcceptanceCertDialog.value = true
}
async function submitUploadAcceptanceCert() {
  try {
    const res = await uploadAcceptanceCertApi({ acceptancecertid: acceptanceList.value.acceptancecertid, filedata: fileList.value[0]?.filedata || '' })
    if (res.code == 200) {
      proxy.$modal.msgSuccess('上传成功')
      close()
    }
  } catch (error) { }
}
function close() {
  isUploadAcceptanceCertDialog.value = false
  fileList.value = []
}
// 审核记录
const recordsData = ref([])
function handleAuditRecord() {
  getRecordsApi({ acceptancecertid: acceptanceList.value.acceptancecertid }).then((res) => {
    if (res.code == 200) {
      if (res.data.length > 0) {
        recordsData.value = res.data.reverse()
      }
      handleShowAllDialog('auditRecord')
    }
  }).catch(() => { })
}
onMounted(() => {
  getList()
})

const showPreview = async (file) => {
  const fileBlob = await fileToDataURL(file.url)
  pdfBase64.value = fileBlob
  previewVisible.value = true
}

const handleChange = async (uploadFile) => {
  if (fileList.value.length === 1) {
    proxy.$modal.msgWarning('只能上传一个文件')
    return
  }
  if (uploadFile.raw.type !== 'application/pdf') {
    proxy.$modal.msgWarning('只能上传 PDF 格式文件')
    return
  }
  if (uploadFile.raw.size / 1024 > 5000) {
    proxy.$modal.msgWarning('文件大小不能超过 5MB')
    return
  }
  try {
    const result = await onBeforeUpload(uploadFile.raw)
    if (result === false) {
      const index = uploadFileList.value.findIndex((f) => f.uid === uploadFile.uid)
      if (index !== -1) {
        uploadFileList.value.splice(index, 1)
      }
    }
  } catch (error) {
    const index = uploadFileList.value.findIndex((f) => f.uid === uploadFile.uid)
    if (index !== -1) {
      uploadFileList.value.splice(index, 1)
    }
  }
}

const onBeforeUpload = (file) => {
  return new Promise((resolve) => {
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
      const appAttrsItem = {
        filetype: 1,
        filename: file.name,
        filedata: base64
      }
      const newFileList = [...uploadFileList.value, uploadFile]
      const newAppAttrsList = [...fileList.value, appAttrsItem]
      uploadFileList.value = newFileList
      fileList.value = newAppAttrsList
      resolve(true)
    }
    reader.onerror = () => {
      proxy.$modal.msgError('文件读取失败')
      resolve(false)
    }
    reader.readAsDataURL(file)
  })
}

const handleRemove = (file) => {
  proxy.$modal
    .confirm({ content: '确定要删除该文件吗？' })
    .then(() => {
      const index = uploadFileList.value.findIndex((f) => f.uid === file.uid)
      if (index !== -1) {
        uploadFileList.value.splice(index, 1)
        fileList.value.splice(index, 1)
        proxy.$modal.msgSuccess('删除成功')
      }
    })
    .catch(() => { })
}

const handleDownload = (file) => {
  binaryViewDownload(file.url, 'application/pdf', false, file.name)
}

watch(
  fileList,
  (newVal) => {
    if (Array.isArray(newVal) && newVal.length > 0) {
      const newFileList = newVal.map((item, index) => ({
        name: item.filename,
        status: 'success',
        percentage: 100,
        uid: Date.now() + index,
        url: item.filedata
      }))
      uploadFileList.value = newFileList
    } else {
      uploadFileList.value = []
    }
  },
  { immediate: true }
)
</script>
<style lang="scss" scoped>
.bottom {
  margin-top: 10px;
  line-height: 12px;
  display: flex;
}

:deep(.el-dialog) {
  .el-dialog__body {
    height: 10vh;
  }
}

/* 全屏时 body 需填满剩余空间，否则只显示一小块 */
:deep(.el-dialog.is-fullscreen) {
  display: flex;
  flex-direction: column;

  .el-dialog__body {
    flex: 1;
    height: auto;
    min-height: 0;
    overflow: auto;
  }
}

:deep(.upload-acceptance-cert-dialog .el-dialog__body) {
  height: 16vh;
}

.pdf-upload {
  .file-list {
    margin-top: 12px;
    width: 50%;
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
</style>
