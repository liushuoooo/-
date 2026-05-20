<!-- 任务书填报 -->
<template>
  <div>
    <el-row :gutter="12">
      <el-col v-for="(item, index) in assignmentList" :key="index" :span="16">
        <el-alert style="margin-bottom: 10px" v-if="item.batchId != 2"
          :title="item.tbStatus == '教育厅审核通过' ? '教育厅审核通过，请下载任务书盖章上传' : '待教育厅审核通过后下载任务书盖章上传'"
          :type="item.tbStatus == '教育厅审核通过' ? 'success' : 'warning'" show-icon :closable="false" />
        <el-card shadow="always">
          <template #header>
            <div class="card-header">
              <span style="font-size: 14px">{{ item.batch }}</span>
            </div>
          </template>
          <el-descriptions :title="item.name" class="margin-top" border>
            <el-descriptions-item label="填报时间：">{{ item.taskBookStartTime }}至{{ item.taskBookEndTime
              }}</el-descriptions-item>
            <el-descriptions-item v-if="item.batchId != 2" label="填报状态："> {{ item.tbStatus }} </el-descriptions-item>
            <el-descriptions-item v-else label="填报状态：">评审通过,已立项</el-descriptions-item>
          </el-descriptions>
          <div class="bottom">
            <el-button type="primary" size="small" plain @click="fillTaskAssignment(item)" :disabled="isFillTaskAssignment({
              tbStatus: item.tbStatus, taskBookEndTime: item.taskBookEndTime, batchId: item.batchId, routepath: item.routepath
            })">
              填写任务书</el-button>
            <el-button type="success" size="small" plain @click="submitTaskAssignment(item.appid)"
              :disabled="isSubmitTaskAssignment(item.tbStatus, item.routepath)">提交任务书</el-button>
            <el-button v-if="item.batchId != 2" type="danger" size="small" plain @click="viewTaskAssignment(item)"
              :disabled="isViewTaskAssignment(item.tbStatus, item.batchId, item.routepath)">查看</el-button>
            <el-button type="info" size="small" plain @click="downloadTaskAssignment(item)"
              :disabled="isDownloadTaskAssignment(item.tbStatus, item.batchId, item.routepath)">下载任务书</el-button>
            <el-button v-if="item.batchId != 2" type="warning" size="small" plain @click="uploadTaskAssignment(item)"
              :disabled="isUploadTaskAssignment(item.tbStatus, item.routepath)">任务书文件上传</el-button>
            <el-button v-if="item.batchId == 2" type="warning" size="small" plain
              @click="taskBookViewing(item)">任务书查看</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <el-dialog class="task-assignment-upload-dialog" v-model="isTaskAssignmentUploadDialog" title="任务书上传" width="50%"
      :close-on-click-modal="false" @close="close">
      <div class="pdf-upload">
        <el-upload ref="uploadRef" :auto-upload="false" accept=".pdf" :on-change="handleUploadChange"
          :show-file-list="false">
          <el-button type="primary" :icon="UploadFilled"> 选择文件 </el-button>
        </el-upload>
        <div v-if="uploadFileUiList.length > 0" class="file-list">
          <div v-for="file in uploadFileUiList" :key="file.uid" class="file-item">
            <div class="file-name">
              <div>{{ file.name }}</div>
            </div>
            <div class="file-actions">
              <el-button type="primary" link size="small" @click="showUploadPreview(file)" title="查看">
                <el-icon>
                  <View />
                </el-icon>
              </el-button>
              <el-button type="success" link size="small" @click="downloadUploadFile(file)" title="下载">
                <el-icon>
                  <Download />
                </el-icon>
              </el-button>
              <el-button type="danger" link size="small" @click="removeUploadFile(file)" title="删除">
                <el-icon>
                  <Delete />
                </el-icon>
              </el-button>
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button type="primary" @click="submitTaskAssignmentUpload"> 上传 </el-button>
        <el-button plain @click="close"> 关闭 </el-button>
      </template>
    </el-dialog>
    <el-dialog v-model="uploadPreviewVisible" title="PDF预览" append-to-body fullscreen>
      <iframe :src="uploadTaskBookBase64" style="width: 100%; height: 90vh; border: none" v-if="uploadTaskBookBase64">
      </iframe>
    </el-dialog>
    <el-dialog v-model="viewTaskBookBase64Dialog" title="任务书盖章页预览" width="90%" top="5vh" fullscreen>
      <iframe :src="taskBookBase64" style="width: 100%; height: 90vh; border: none" v-if="taskBookBase64"> </iframe>
    </el-dialog>
  </div>
</template>
<script setup>
import {
  getTaskAssignmentList,
  submitTaskBookApi,
  taskbookDCPdfApi,
  uploadTaskBookStampPageApi,
  getTaskBookStampPageApi
} from '@/api/platform/summary'
import { useRouter } from 'vue-router'
import { Delete, Download, UploadFilled, View } from '@element-plus/icons-vue'
import { base64ToBlobUrl } from '@/utils/ruoyi'
import dayjs from 'dayjs'
const { proxy } = getCurrentInstance()
const router = useRouter()
const taskBookBase64 = ref('')
const viewTaskBookBase64Dialog = ref(false)
function taskBookViewing(item) {
  getTaskBookStampPageApi({ appid: item.appid }).then((res) => {
    taskBookBase64.value = base64ToBlobUrl(res.data.replace('data:application/pdf;base64,', ''))
    viewTaskBookBase64Dialog.value = true
  })
}
// 填写任务书按钮状态
function isFillTaskAssignment(params) {
  const { tbStatus, taskBookEndTime, batchId, routepath } = params
  if (dayjs(taskBookEndTime).isBefore(dayjs(), 'day')) {
    return true
  } else if (batchId == 2) {
    return true
  }
  else if (!routepath) {
    return true
  }
  return tbStatus == '已提交' || tbStatus == '学校审核通过' || tbStatus == '教育厅审核通过' || tbStatus == '学校审核不通过' || tbStatus == '教育厅审核不通过' || tbStatus == '撤项'
}
// 提交任务书按钮状态
function isSubmitTaskAssignment(flag, routepath) {
  if (!routepath) {
    return true
  }
  return flag !== '已填写'
}
// 查看任务书按钮状态
function isViewTaskAssignment(flag, batchId, routepath) {
  if (!routepath) {
    return true
  }
  return batchId == 1 ? flag == '未填写' || flag == '填写中' || flag == '已填写' : true
}
// 下载任务书按钮状态
function isDownloadTaskAssignment(flag, batchId, routepath) {
  if (!routepath) {
    return true
  }
  return batchId == 1 ? flag !== '教育厅审核通过' : true
}
// 任务书上传按钮状态
function isUploadTaskAssignment(flag, routepath) {
  if (!routepath) {
    return true
  }
  return flag !== '教育厅审核通过'
}
// 填写任务书
function fillTaskAssignment(row) {
  const { routepath, batchId: batchid, appid, userId: userid, tbStatus, isJine } = row
  router.push({
    path: routepath + 'Rw',
    state: {
      batchid,
      appid,
      form: '/approval/taskbook/tblist',
      userid,
      tbStatus,
      isJine: isJine
    }
  })
}
// 提交任务书
async function submitTaskAssignment(appid) {
  try {
    await proxy.$modal.confirm({ content: '确定要提交任务书吗？' })
    const res = await submitTaskBookApi({ appid })
    if (res.code == 200) {
      proxy.$modal.msgSuccess('提交成功')
      getList()
    }
  } catch (error) { }
}
// 查看任务书
function viewTaskAssignment(row) {
  router.push({
    path: row.routepath + 'RwCk',
    state: {
      batchid: row.batchId,
      appid: row.appid,
      userid: row.userid,
      tbStatus: row.tbStatus,
      isJine: row.isJine,
      isReadOnly: true,
      form: '/approval/taskbook/tblist'
    }
  })
}
// 下载任务书
function downloadTaskAssignment(item) {
  taskbookDCPdfApi({ appid: item.appid, routepath: item.routepath })
    .then((res) => {
      if (res.code == 200) {
        const link = document.createElement('a')
        const result = item.batch.split('—')[1]
        const name = `${item.approvalno} - ${result} - ${item.name}`
        link.href = `data:application/pdf;base64,${res.data}`
        link.download = `${name}.pdf`
        link.click()
        document.body.removeChild(link)
        proxy.$modal.msgSuccess('导出成功')
      }
    })
    .catch(() => { })
}
// 点击任务书上传按钮
let appid
const fileList = ref([])
const uploadFileUiList = ref([])
const uploadPreviewVisible = ref(false)
const uploadTaskBookBase64 = ref('')
const isTaskAssignmentUploadDialog = ref(false)

function showUploadPreview(file) {
  uploadTaskBookBase64.value = base64ToBlobUrl(file.url.replace('data:application/pdf;base64,', ''))
  uploadPreviewVisible.value = true
}

async function handleUploadChange(uploadFile) {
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
    await convertPdfToBase64(uploadFile.raw)
  } catch (error) { }
}

function convertPdfToBase64(file) {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = () => {
      const base64 = reader.result
      fileList.value = [
        {
          filetype: 1,
          filename: file.name,
          filedata: base64
        }
      ]
      uploadFileUiList.value = [
        {
          name: file.name,
          status: 'success',
          percentage: 100,
          uid: Date.now(),
          url: base64
        }
      ]
      resolve(true)
    }
    reader.onerror = () => {
      proxy.$modal.msgError('文件读取失败')
      resolve(false)
    }
    reader.readAsDataURL(file)
  })
}

function removeUploadFile(file) {
  proxy.$modal
    .confirm({ content: '确定要删除该文件吗？' })
    .then(() => {
      const index = uploadFileUiList.value.findIndex((f) => f.uid === file.uid)
      if (index !== -1) {
        uploadFileUiList.value.splice(index, 1)
        fileList.value = []
        proxy.$modal.msgSuccess('删除成功')
      }
    })
    .catch(() => { })
}

function downloadUploadFile(file) {
  const link = document.createElement('a')
  link.href = file.url
  link.download = file.name
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

function uploadTaskAssignment(item) {
  getTaskBookStampPageApi({ appid: item.appid }).then((res) => {
    if (res.data) {
      fileList.value = [{ filename: '任务书', filedata: res.data }]
      uploadFileUiList.value = [
        {
          name: '任务书.pdf',
          status: 'success',
          percentage: 100,
          uid: Date.now(),
          url: res.data
        }
      ]
    }
    isTaskAssignmentUploadDialog.value = true
    appid = item.appid
  })
}
// 关闭任务书上传弹框
function close() {
  isTaskAssignmentUploadDialog.value = false
  fileList.value = []
  uploadFileUiList.value = []
}
// 任务书上传
async function submitTaskAssignmentUpload() {
  try {
    const res = await uploadTaskBookStampPageApi({ appid, filedata: fileList.value[0]?.filedata || '' })
    if (res.code == 200) {
      proxy.$modal.msgSuccess('上传成功')
      close()
    }
  } catch (error) { }
}
const assignmentList = ref()
function getList() {
  getTaskAssignmentList().then((res) => {
    if (res.code == 200) {
      assignmentList.value = res.data
    }
  })
}

onMounted(() => {
  getList()
})
</script>
<style lang="scss" scoped>
.bottom {
  margin-top: 10px;
  line-height: 12px;
  display: flex;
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

:deep(.el-dialog) {
  .el-dialog__body {
    height: 10vh;
  }
}
</style>
