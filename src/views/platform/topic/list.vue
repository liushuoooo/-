<!-- 选题填报 -->
<template>
  <div>
    <el-alert style="margin-bottom: 10px" :title="alertTitle" type="warning" show-icon :closable="false" />
    <el-row :gutter="8">
      <el-col v-for="(item, index) in topicDataList" :key="index" :span="12" class="topic-card-col">
        <el-card shadow="always">
          <el-descriptions :title="item.batchName" class="margin-top" border>
            <el-descriptions-item label="选题填报情况：" label-width="150">{{ item.indicators ?
              `限报${item.toatlIndicators}个，已填报${item.indicators}个` : `限报${item.toatlIndicators}个，还未填报`
            }}</el-descriptions-item>
            <el-descriptions-item label="填报状态：" label-width="100">{{ item.tpState ? item.tpState : '未填报'
            }}</el-descriptions-item>
          </el-descriptions>
          <div class="bottom">
            <el-button type="danger" size="small" plain @click="fillTopic(item)" :disabled="isFillTopic(item)">
              {{ item.tpState === '教育厅退回修改' ? '重新填写' : '开始填报' }}</el-button>
            <el-button type="primary" size="small" plain @click="viewTopic(item)"
              :disabled="isViewTopic(item)">查看</el-button>
            <el-button v-if="isMajorTopic(item)" type="info" size="small" plain :disabled="isUploadWordTopic(item)"
              @click="openTopicImportAndStamp({ item, type: 'importWord' })">
              指南建议书上传
            </el-button>
            <el-button type="success" size="small" plain @click="openTopicImportAndStamp({ item, type: 'upload' })"
              :disabled="isUploadTopic(item, index)">盖章页上传</el-button>
            <el-button type="warning" size="small" plain @click="submitTopic(item)"
              :disabled="isSubmitTopic(item)">提交</el-button>
            <el-button v-if="item.tpState !== '已提交'" size="small" plain
              @click="downloadSummaryTemplate(item)">汇总表模板下载</el-button>
            <el-button v-if="isMajorTopic(item)" type="primary" size="small" plain @click="downloadWordTemplate(item)">
              指南建议书下载
            </el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <!-- 指南建议书上传与盖章页上传 -->
    <el-dialog class="topic-import-stamp-dialog" v-model="isTopicManageDialog"
      :title="isImportDialog ? importDialogTitle : '盖章页上传'" width="50%" :close-on-click-modal="false"
      @close="closeTopicManageDialog">
      <!-- 指南建议书上传 -->
      <div v-if="isImportDialog" class="word-upload">
        <el-upload :auto-upload="false" :limit="1" :accept="importAccept" :on-change="handleImportFileChange"
          :on-exceed="handleImportFileExceed" :show-file-list="false">
          <el-button type="primary">选择文件</el-button>
        </el-upload>
        <p class="section-desc">{{ importTips }}</p>
        <div v-if="importFileList.length" class="file-list">
          <div class="file-item">
            <div class="file-name">
              <div>{{ importFileList[0].name }}</div>
            </div>
            <div class="file-actions">
              <el-button type="success" link size="small" @click="downloadImportFile(importFileList[0])" title="下载">
                <el-icon>
                  <Download />
                </el-icon>
              </el-button>
              <el-button type="danger" link size="small" @click="removeImportFile" title="删除">
                <el-icon>
                  <Delete />
                </el-icon>
              </el-button>
            </div>
          </div>
        </div>
      </div>
      <!-- 盖章页上传 -->
      <div v-else>
        <div class="pdf-upload">
          <el-upload :auto-upload="false" accept=".pdf" :on-change="handleUploadChange" :show-file-list="false">
            <el-button type="primary" :icon="UploadFilled">选择文件</el-button>
          </el-upload>
          <p class="section-desc">请上传 PDF 盖章页（单个文件，不超过 5MB）</p>
          <div v-if="uploadSealFile" class="file-list">
            <div class="file-item">
              <div class="file-name">
                <div>{{ uploadSealFile.name }}</div>
              </div>
              <div class="file-actions">
                <el-button type="primary" link size="small" @click="showUploadPreview(uploadSealFile)" title="查看">
                  <el-icon>
                    <View />
                  </el-icon>
                </el-button>
                <el-button type="success" link size="small" @click="downloadUploadFile(uploadSealFile)" title="下载">
                  <el-icon>
                    <Download />
                  </el-icon>
                </el-button>
                <el-button type="danger" link size="small" @click="removeUploadFile" title="删除">
                  <el-icon>
                    <Delete />
                  </el-icon>
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button plain @click="closeTopicManageDialog">关闭</el-button>
        <el-button type="success" plain @click="submitTopicImportAndStamp">{{ isImportDialog ?
          '提交导入' : '上传盖章页' }}</el-button>
      </template>
    </el-dialog>
    <el-dialog v-model="uploadPreviewVisible" title="PDF预览" append-to-body fullscreen>
      <iframe :src="uploadBlobUrl" style="width: 100%; height: 90vh; border: none;">
      </iframe>
    </el-dialog>
  </div>
</template>
<script setup>
import {
  topicDataApi,
  importTopicWordApi,
  topicSummaryTemplateApi,
  insertTopicSummaryApi,
  submitTopicStatusApi,
  showSealPageApi,
  uploadSealPageApi
} from '@/api/platform/topic'
import { useRouter } from 'vue-router'
import { Delete, Download, UploadFilled, View } from '@element-plus/icons-vue'
import { base64ToBlob, binaryViewDownload, fileToDataURL } from '@/utils/ruoyi'
import dayjs from 'dayjs'

const { proxy } = getCurrentInstance()
const router = useRouter()

const FILL_TOPIC_DISABLED_STATES = ['已提交', '教育厅审核通过', '教育厅审核不通过']
const isAfterDeadline = computed(() => {
  if (!topicData.value.endDate) return false
  return now.value.isAfter(topicData.value.endDate, 'second')
})
// 是否禁用填写按钮
function isFillTopic(item) {
  if (isAfterDeadline.value) return true
  return FILL_TOPIC_DISABLED_STATES.includes(item.tpState)
}
// 是否禁用查看按钮
function isViewTopic(item) {
  return !item.indicators
}
// 是否禁用指南建议书上传按钮
function isUploadWordTopic(item) {
  if (isAfterDeadline.value) return true
  const allowedStates = ['已提交', '教育厅审核通过', '教育厅退回修改'];
  return allowedStates.includes(item.tpState)
}
// 是否禁用盖章页上传按钮
function isUploadTopic(item, index) {
  if (isAfterDeadline.value) return true
  const allowedStates = ['已提交', '教育厅审核通过', '教育厅退回修改'];
  return !item.tpState || allowedStates.includes(item.tpState) || (index === 1 && !item.wordurl);
}
// 是否禁用提交按钮
function isSubmitTopic(item) {
  return item.tpState !== '已上传盖章页'
}
// 填写选题
async function fillTopic(row) {
  try {
    const { toatlIndicators } = row
    if (row.id === 0) {
      const res = await insertTopicSummaryApi({ batchName: row.batchName, batchId: topicData.value.batchid })
      if (res.code === 200) {
        router.push({
          path: '/fillInAndView',
          state: {
            topicName: row.batchName,
            topid: res.data,
            isTotal: toatlIndicators,
            batchId: topicData.value?.batchid
          }
        })
      }
    } else {
      router.push({
        path: '/fillInAndView',
        state: {
          topid: row.id,
          topicName: row.batchName,
          isTotal: toatlIndicators,
          batchId: topicData.value?.batchid
        }
      })
    }
  } catch (error) { }
}

// 查看选题
function viewTopic(row) {
  router.push({
    path: '/fillInAndView',
    state: {
      topicName: row.batchName,
      topid: row.id,
      isView: true,
      batchId: topicData.value?.batchid
    }
  })
}
// 提交选题
async function submitTopic(item) {
  try {
    if (item.indicators === 0) return proxy.$modal.msgWarning('发现您选题列表为空，请先填报选题！')
    await proxy.$modal.confirm({ content: '确定要提交吗？' })
    const res = await submitTopicStatusApi({ topicid: item.id })
    if (res.code === 200) {
      proxy.$modal.msgSuccess('提交成功')
      getList()
    }
  } catch (error) { }
}
// 下载汇总表模板
async function downloadSummaryTemplate(item) {
  try {
    const res = await topicSummaryTemplateApi({ fileName: item.batchName })
    if (res.code === 200) {
      const excelMime = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      const blob = base64ToBlob(res.data, excelMime)
      binaryViewDownload(blob, excelMime, false, `${item.batchName}.xlsx`)
    }
  } catch (error) { }
}
function isMajorTopic(item) {
  return item?.batchName?.includes('科技重大专项') && item.tpState !== '已提交'
}
const isImportDialog = computed(() => isDialogType.value === 'importWord')
const importDialogTitle = '指南建议书上传'
const importAccept = '.doc'
const importTips = '请上传 Word 文件（.doc）'
// 下载Word模板
async function downloadWordTemplate(item) {
  try {
    const res = await topicSummaryTemplateApi({ fileName: '科技重大指南建议书' })
    if (res.code === 200) {
      const wordMime = 'application/msword'
      const blob = base64ToBlob(res.data, wordMime)
      binaryViewDownload(blob, wordMime, false, `${item.batchName}.doc`)
    }
  } catch (error) { }
}

let currentTopicRow = null
let importRawFile = null
const isTopicManageDialog = ref(false)
const isDialogType = ref('')
const importFileList = ref([])
const uploadSealFile = ref(null)
const uploadPreviewVisible = ref(false)
const uploadBlobUrl = ref('')

function handleImportFileExceed() {
  proxy.$modal.msgWarning('仅可选择一个文件')
}

async function handleImportFileChange(uploadFile) {
  const raw = uploadFile.raw
  const fileName = raw?.name || ''
  const ok = fileName.endsWith('.doc')
  if (!ok) {
    proxy.$modal.msgWarning('请选择 Word 文件（.doc）')
    return
  }
  importRawFile = raw
  const dataUrl = await fileToDataURL(raw)
  importFileList.value = [{ ...uploadFile, url: dataUrl, status: 'success' }]
}
// 打开选题导入与盖章页上传弹框
async function openTopicImportAndStamp(params) {
  const { item, type } = params
  currentTopicRow = item
  isDialogType.value = type
  importRawFile = null
  importFileList.value = []
  isTopicManageDialog.value = true
  if (type === 'upload' && item.attrurl) {
    try {
      const res = await showSealPageApi({ attrurl: item.attrurl })
      const pdfBlob = res.data
      const fileName = '盖章页.pdf'
      const dataUrl = await fileToDataURL(pdfBlob)
      uploadSealFile.value = {
        name: fileName,
        uid: Date.now(),
        url: dataUrl
      }
    } catch (error) { }
  }
  if (type === 'importWord' && item.wordurl) {
    try {
      const res = await showSealPageApi({ wordurl: item.wordurl })
      const wordBlob = res.data
      const fileName = '指南建议书.doc'
      importRawFile = wordBlob
      const dataUrl = await fileToDataURL(wordBlob)
      importFileList.value = [
        {
          name: fileName,
          uid: Date.now(),
          status: 'success',
          raw: wordBlob,
          url: dataUrl
        }
      ]

    } catch (error) { }
  }
}
function closeTopicManageDialog() {
  isTopicManageDialog.value = false
  currentTopicRow = null
  uploadSealFile.value = null
  importRawFile = null
  importFileList.value = []
  isDialogType.value = ''
  uploadBlobUrl.value = ''
}

// 提交 Word 上传或盖章页上传
async function submitTopicImportAndStamp() {
  try {
    if (isImportDialog.value) {
      if (!importRawFile) {
        proxy.$modal.msgWarning('请先选择 Word 文件')
        return
      }
      await importTopicWordApi({
        topicId: currentTopicRow.id,
        fileData: await fileToDataURL(importRawFile)
      })
      proxy.$modal.msgSuccess('上传成功')
      closeTopicManageDialog()
      getList()
    } else {
      if (!uploadSealFile.value?.url) {
        proxy.$modal.msgWarning('请先选择 PDF 文件')
        return
      }
      const res = await uploadSealPageApi({
        topicId: currentTopicRow.id,
        fileData: uploadSealFile.value.url
      })
      if (res.code === 200) {
        proxy.$modal.msgSuccess('上传成功')
        closeTopicManageDialog()
        getList()
      }
    }
  } catch (error) { }
}


function showUploadPreview(file) {
  uploadBlobUrl.value = file.url || ''
  uploadPreviewVisible.value = true
}

async function handleUploadChange(uploadFile) {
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
      uploadSealFile.value = {
        name: file.name,
        uid: Date.now(),
        url: base64
      }
      resolve(true)
    }
    reader.onerror = () => {
      proxy.$modal.msgError('文件读取失败')
      resolve(false)
    }
    reader.readAsDataURL(file)
  })
}

function removeUploadFile() {
  proxy.$modal
    .confirm({ content: '确定要删除该文件吗？' })
    .then(() => {
      uploadSealFile.value = null
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => { })
}

function removeImportFile() {
  proxy.$modal
    .confirm({ content: '确定要删除该文件吗？' })
    .then(() => {
      importRawFile = null
      importFileList.value = []
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => { })
}

async function downloadImportFile(file) {
  if (!file) return
  try {
    let blob = null
    if (file.raw instanceof Blob) {
      blob = file.raw
    } else if (file.url?.startsWith('data:')) {
      const res = await fetch(file.url)
      blob = await res.blob()
    }
    if (!blob) {
      proxy.$modal.msgWarning('文件数据无效，无法下载')
      return
    }
    const objectUrl = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = objectUrl
    link.download = file.name || '指南建议书.docx'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(objectUrl)
  } catch (error) {
    proxy.$modal.msgError('下载失败')
  }
}

function downloadUploadFile(file) {
  const link = document.createElement('a')
  link.href = file.url
  link.download = file.name || '盖章页.pdf'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

const topicDataList = ref()
const topicData = ref()
const alertTitle = computed(() => {
  const startDate = topicData.value?.startDate
  const endDate = topicData.value?.endDate
  return `请于${dayjs(startDate).format('YYYY-MM-DD')} 至 ${dayjs(endDate).format('YYYY-MM-DD')}期间，将推荐选题统一汇总并完成填报工作。`
})
function getList() {
  topicDataApi().then((res) => {
    if (res.code === 200) {
      topicDataList.value = res.data.topicType
      topicData.value = res.data
    }
  })
}
let timer = null
const now = ref(dayjs())
onMounted(() => {
  getList()
  timer = setInterval(() => { now.value = dayjs() }, 1000)
})
onUnmounted(() => {
  clearInterval(timer)
})
</script>
<style lang="scss" scoped>
.topic-card-col {
  margin-bottom: 12px;
}

:deep(.el-card__header) {
  padding: 0 10px;
}

.bottom {
  margin-top: 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.pdf-upload,
.word-upload {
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

:deep(.topic-import-stamp-dialog) {
  .el-dialog__body {
    min-height: auto;
    padding-top: 8px;
  }
}

:deep(.el-descriptions__title) {
  font-size: 14px;
}
</style>
