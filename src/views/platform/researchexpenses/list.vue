<template>
  <!-- 基本科研业务费填报 -->
  <div>
    <el-table :data="tableData" stripe max-height="600" style="margin-top: 10px">
      <el-table-column label="序号" type="index" width="60" align="center" />
      <el-table-column label="状态" align="center" min-width="100">
        <template #default="{ row }">
          <el-tag :type="stateTypeComputed(row.appStatusName)">
            {{ row.appStatusName }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="batchname" label="批次/年度" align="center" min-width="100" />
      <el-table-column prop="schoolname" label="学校名称" align="center" min-width="100" />
      <el-table-column prop="reporter" label="填报人" align="center" min-width="80" />
      <el-table-column class-name="gazhangye" label="盖章页" align="center" min-width="100">
        <template #default="{ row }">
          <div v-if="row.sealfile">
            <el-button text type="primary" size="small" @click="previewSeal(row)">查看</el-button>
            <el-button text type="danger" size="small" @click="downloadSeal(row)">下载</el-button>
          </div>
        </template>
      </el-table-column>
      <el-table-column class-name="operation" label="操作" align="center" min-width="220">
        <template #default="{ row }">
          <el-button :disabled="cannotFill(row)" size="small" color="#44a0ff" plain @click="openFillDialog(row)">
            填写
          </el-button>
          <el-button size="small" color="#83cc60" plain @click="exportRowPdf(row)">
            导出PDF
          </el-button>
          <el-button :disabled="cannotUploadSeal(row)" size="small" color="#989ba1" plain @click="openSealDialog(row)">
            上传盖章页
          </el-button>
          <el-button :disabled="cannotTijiao(row)" size="small" color="#eab567" plain @click="confirmTijiao(row)">
            提交
          </el-button>
          <el-button plain size="small" @click="openDetailReadonly(row)">查看</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 上传盖章页 -->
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

    <el-dialog v-model="previewVisible" title="PDF预览" fullscreen>
      <iframe :src="previewUrl" style="width: 100%; height: 70vh;">
      </iframe>
    </el-dialog>
  </div>
</template>

<script setup>
import {
  getBasicResearchBusinessFeeShowSchool,
  getBasicResearchBusinessFeeSealFile,
  saveBasicResearchBusinessFeeSealPage,
  downloadPDF,
  submitBasicResearchBusinessFeeTijiao
} from '@/api/platform/summary'
import { useRouter } from 'vue-router'
import { fileToDataURL, base64ToBlobUrl, base64ToBlob, binaryViewDownload } from '@/utils/ruoyi'
const { proxy } = getCurrentInstance()
const tableData = ref([])
const sealFormRef = ref()
const router = useRouter()

const sealDialogVisible = ref(false)
const sealRow = ref(null)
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

const previewUrl = ref('')
const previewVisible = ref(false)
function stateTypeComputed(state) {
  const stateMap = {
    填写中: 'warning',
    已填写: 'primary',
    已提交: 'success',
    已提交盖章页: 'success',
    教育厅审核通过: 'success',
    教育厅审核不通过: 'danger',
  }
  return stateMap[state]
}

function cannotFill(row) {
  const n = row.appStatusName
  return n === '已提交' || n === '已提交盖章页' || n === '教育厅审核通过' || n === '学校审核通过'
}

function cannotUploadSeal(row) {
  const n = row.appStatusName
  return n === '填写中' || n === '已提交' || n === '已提交盖章页'
}

function cannotTijiao(row) {
  const n = row.appStatusName
  return n === '填写中' || n === '已填写' || n === '已提交' || n === '学校审核通过' || n === '教育厅审核通过'
}

function resetSealForm() {
  sealForm.fileList = []
  sealRow.value = null
  nextTick(() => sealFormRef.value?.resetFields())
}

function openFillDialog(row) {
  router.push({
    path: '/researchexpensesFillInAndView',
    state: {
      appid: row.appid,
      batchid: row.batchid,
      isView: false
    }
  })
}
function openDetailReadonly(row) {
  router.push({
    path: '/researchexpensesFillInAndView',
    state: {
      appid: row.appid,
      batchid: row.batchid,
      isView: true
    }
  })
}
function openSealDialog(row) {
  sealRow.value = row
  sealForm.fileList = []
  sealDialogVisible.value = true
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
    const res = await saveBasicResearchBusinessFeeSealPage({
      appid: sealRow.value.appid,
      fileData: dataUrl
    })
    if (res.code == 200) {
      proxy.$modal.msgSuccess('上传成功')
      sealDialogVisible.value = false
      resetSealForm()
      getList()
    }
  } catch (e) {
  }
}

async function previewSeal(row) {
  try {
    const res = await getBasicResearchBusinessFeeSealFile({ appid: row.appid })
    if (res.code == 200) {
      const base64 = res.data.replace('data:application/pdf;base64,', '')
      previewUrl.value = base64ToBlobUrl(base64)
      previewVisible.value = true
    }
  } catch (e) {
    return
  }
}

async function downloadSeal(row) {
  try {
    const res = await getBasicResearchBusinessFeeSealFile({ appid: row.appid })
    if (res.code == 200) {
      const base64 = res.data.replace('data:application/pdf;base64,', '')
      const blob = base64ToBlob(base64)
      binaryViewDownload(blob, 'application/pdf', false, '盖章页.pdf')
    }
  } catch (e) {
    return
  }
}

async function exportRowPdf(row) {
  try {
    const res = await downloadPDF({ appid: row.appid, routepath: '/researchexpenses' })
    if (res.code == 200) {
      const link = document.createElement('a')
      link.href = `data:application/pdf;base64,${res.data}`
      link.download = `${row.batchName || '批次'}-${row.relyuniversity || '学校'}-${row.leader || '填报'}.pdf`
      link.click()
      proxy.$modal.msgSuccess('导出成功')
    }
  } catch (e) {
    return
  }
}

async function confirmTijiao(row) {
  try {
    await proxy.$modal.confirm({ content: '确定提交吗？' })
    const res = await submitBasicResearchBusinessFeeTijiao({ appid: row.appid })
    if (res.code == 200) {
      proxy.$modal.msgSuccess('提交成功')
      getList()
    }
  } catch (error) {
    return
  }
}

async function getList() {
  try {
    const res = await getBasicResearchBusinessFeeShowSchool()
    if (res.code == 200) {
      tableData.value = [res.data]
    }
  } catch (e) {

  }
}

onMounted(() => {
  getList()
})
</script>

<style lang="scss" scoped>
:deep(.seal-dialog) {
  .el-form-item__content>div {
    width: 100%;
  }
}

:deep(.el-table) {

  .gazhangye,
  .operation {
    .cell {
      padding: 0 4px;
    }

    .el-button {
      padding: 4px 6px;
    }
  }
}

:deep(.pdf-preview-dialog) {
  overflow: auto;
}
</style>
