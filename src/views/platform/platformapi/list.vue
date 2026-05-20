<template>
  <div>
    <el-table :data="tableData">
      <el-table-column label="平台选择" align="center" min-width="200">
        <template #default="{ row }">
          <el-select v-model="row.selectedProject" placeholder="请选择批次对应的项目" style="width: 100%" filterable
            @change="setFillQueryParam(row)">
            <el-option v-for="project in row.businesss" :key="project.name" :label="project.name" :value="project.name">
            </el-option>
          </el-select>
        </template>
      </el-table-column>
      <el-table-column label="开始时间" align="center" min-width="80"> <template #default="{ row }"> {{
        dayjs(row.startdate).format('YYYY-MM-DD') }}
        </template>
      </el-table-column>
      <el-table-column label="结束时间" align="center" min-width="80"> <template #default="{ row }"> {{
        dayjs(row.enddate).format('YYYY-MM-DD') }}
        </template>
      </el-table-column>
      <el-table-column class-name="gazhangye" label="盖章页" align="center" min-width="100">
        <template #default="{ row }">
          <div v-if="hasSealFile(row)">
            <el-button text type="primary" size="small" @click="previewSeal">查看</el-button>
            <el-button text type="danger" size="small" @click="downloadSeal">下载</el-button>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" min-width="160">
        <template #default="{ row }">
          <el-button :type="operationType(row)" size="small" plain :disabled="isOperationDisabled(row)"
            @click="handleOperation(row)">{{
              operationText(row)
            }}</el-button>
          <el-button type="warning" size="small" plain :disabled="isUploadAnnualPerformanceSealPage(row)"
            @click="openSealDialog">上传盖章页</el-button>
          <el-button type="success" size="small" plain :disabled="isSubmit(row)" @click="handleSubmit">提交</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 上传盖章页对话框 -->
    <el-dialog v-model="sealDialogVisible" title="上传盖章页" width="40%" class="seal-dialog" @close="resetSealForm">
      <el-form ref="sealFormRef" label-position="top" :model="sealForm" :rules="sealRules">
        <el-form-item label="" prop="fileList">
          <el-upload v-model:file-list="sealForm.fileList" :auto-upload="false" :limit="1" accept=".pdf"
            :on-exceed="onSealExceed" :on-change="onSealChange">
            <el-button type="primary">选择文件</el-button>
          </el-upload>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="sealDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitSeal">上传</el-button>
      </template>
    </el-dialog>

    <!-- PDF预览对话框 -->
    <el-dialog v-model="previewVisible" title="PDF预览" fullscreen>
      <iframe :src="previewUrl" style="width: 100%; height: 70vh;"></iframe>
    </el-dialog>
  </div>
</template>
<script setup>
import {
  getAnnualPerformanceBatch,
  saveAnnualPerformanceSealPage,
  getAnnualPerformanceSealFile
} from '@/api/platform/annualperformance'
import { api1 } from '@/api/platform/summary'
import { fileToDataURL, base64ToBlobUrl, base64ToBlob, binaryViewDownload } from '@/utils/ruoyi'
import dayjs from 'dayjs'

const { proxy } = getCurrentInstance()
const router = useRouter()
const tableData = ref([])

// 盖章页相关
const sealDialogVisible = ref(false)
const sealFormRef = ref()
const previewUrl = ref('')
const previewVisible = ref(false)
const sealForm = reactive({
  fileList: []
})
const sealRules = {
  fileList: [
    {
      required: true,
      trigger: 'change',
      validator: (_rule, val, cb) => {
        if (val && val.length) cb()
        else cb(new Error('请上传 PDF 文件'))
      }
    }
  ]
}
/**
 * 未填写
 * 已填写
 * 已上传盖章页
 * 已提交
 * 学校审核通过
 * 学校退回修改
 * 学校审核不通过
 * 教育厅审核通过
 * 教育厅退回修改
 * 教育厅审核不通过
 */
function getAppStatusName(row) {
  const idx = row.businesss.findIndex((project) => project.name === row.selectedProject)
  return row.appStatusName[idx]
}

const fillQueryParam = reactive({
  appid: null,
  businessId: null,
  projectName: ''
})

function setFillQueryParam(row) {
  const idx = row.businesss.findIndex((project) => project.name === row.selectedProject)
  fillQueryParam.appid = row.appid[idx]
  fillQueryParam.businessId = row.businesss[idx].businessId
  fillQueryParam.projectName = row.selectedProject
}

function hasSealFile(row) {
  if (!row.selectedProject || !row.sealfile) return false
  const idx = row.businesss.findIndex((project) => project.name === row.selectedProject)
  return row.sealfile[idx] !== false
}

function isUploadAnnualPerformanceSealPage(row) {
  const status = getAppStatusName(row)
  return status != '已填写' && status != '已上传盖章页' && status != '学校退回修改' && status != '教育厅退回修改'
}

function openSealDialog() {
  sealForm.fileList = []
  sealDialogVisible.value = true
  nextTick(() => sealFormRef.value?.resetFields())
}

function resetSealForm() {
  sealForm.fileList = []
  nextTick(() => sealFormRef.value?.resetFields())
}

function onSealExceed() {
  proxy.$modal.msgWarning('当前限制选择 1 个文件')
}

function onSealChange(file, fileList) {
  const isPdf = file.raw?.type === 'application/pdf'
  if (isPdf) {
    nextTick(() => sealFormRef.value?.validateField('fileList'))
  } else {
    proxy.$modal.msgError('只能上传 PDF 文件！')
    fileList.pop()
  }
}

async function submitSeal() {
  try {
    await sealFormRef.value.validate()
    const raw = sealForm.fileList[0].raw
    const dataUrl = await fileToDataURL(raw)
    const res = await saveAnnualPerformanceSealPage({
      appid: fillQueryParam.appid,
      filename: raw.name,
      filedata: dataUrl
    })
    if (res.code == 200) {
      proxy.$modal.msgSuccess('上传成功')
      sealDialogVisible.value = false
      resetSealForm()
      getAnnualPerformanceBatch().then(res => {
        if (res.code == 200) {
          tableData.value = [{ ...res.data }]
        }
      })
    }
  } catch (e) {
  }
}

async function previewSeal() {
  try {
    const res = await getAnnualPerformanceSealFile({ appid: fillQueryParam.appid })
    if (res.code == 200) {
      const base64 = res.data.replace('data:application/pdf;base64,', '')
      previewUrl.value = base64ToBlobUrl(base64)
      previewVisible.value = true
    }
  } catch (e) {
    return
  }
}

async function downloadSeal() {
  try {
    const res = await getAnnualPerformanceSealFile({ appid: fillQueryParam.appid })
    if (res.code == 200) {
      const blob = base64ToBlob(res.data.replace('data:application/pdf;base64,', ''))
      binaryViewDownload(blob, 'application/pdf', false, '盖章页.pdf')
    }
  } catch (e) {
    return
  }
}

// 提交
function isSubmit(row) {
  const status = getAppStatusName(row)
  return status != '已填写' && status != '已上传盖章页'
}
async function handleSubmit() {
  try {
    await proxy.$modal.confirm({ content: '提交后将无法修改，确认提交吗？' })
    const res = await api1({ appid: fillQueryParam.appid })
    if (res.code == 200) {
      proxy.$modal.msgSuccess('提交成功')
      getList()
    }
  } catch (e) {
    return
  }
}

function operationText(row) {
  const status = getAppStatusName(row)
  const textMap = {
    '未填写': '开始填写',
    '已填写': '继续填写',
    '已上传盖章页': '继续填写',
    '已提交': '查看',
    '学校审核通过': '查看',
    '学校退回修改': '重新填写',
    '学校审核不通过': '查看',
    '教育厅审核通过': '查看',
    '教育厅退回修改': '重新填写',
    '教育厅审核不通过': '查看'
  }
  return textMap[status] || '填写'
}
function isOperationDisabled(row) {
  return !row.selectedProject
}
// 操作填写查看
function handleOperation(row) {
  const { batchid } = row
  const status = getAppStatusName(row)
  if (['未填写', '填写中', '已填写', '已上传盖章页', '学校退回修改', '教育厅退回修改'].includes(status)) {
    router.push({
      path: '/formance',
      state: {
        ...fillQueryParam,
        batchid
      }
    })
  } else {
    router.push({
      path: '/formance',
      state: {
        isReadOnly: true,
        ...fillQueryParam,
        batchid,
        form: '/research/apifillin'
      }
    })
  }
}
function operationType(row) {
  const status = getAppStatusName(row)
  const typeMap = {
    '未填写': 'success',
    '已填写': 'primary',
    '已上传盖章页': 'primary',
    '已提交': 'info',
    '学校审核通过': 'info',
    '学校退回修改': 'warning',
    '学校审核不通过': 'info',
    '教育厅审核通过': 'info',
    '教育厅退回修改': 'warning',
    '教育厅审核不通过': 'info'
  }
  return typeMap[status] || 'info'
}
async function getList() {
  const res = await getAnnualPerformanceBatch()
  if (res.code == 200) {
    tableData.value = [{ ...res.data }]
  }
}
onMounted(() => {
  getList()
})
</script>

<style lang='scss' scoped>
:deep(.seal-dialog) {
  .el-form-item__content>div {
    width: 100%;
  }
}

:deep(.el-table) {
  .gazhangye {
    .cell {
      padding: 0 4px;
    }

    .el-button {
      padding: 4px 6px;
    }
  }
}
</style>
