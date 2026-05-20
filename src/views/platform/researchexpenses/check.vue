<template>
  <!-- 基本科研业务费审核 -->
  <div>
    <el-form :model="queryParams" ref="queryForm" :inline="true">
      <el-form-item label="关键字" prop="keyword">
        <el-input v-model="queryParams.keyword" placeholder="请输入学校名称、填报人" style="width: 200px" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
      </el-form-item>
    </el-form>
    <el-table :data="tableData" stripe>
      <el-table-column label="序号" type="index" width="60" align="center" />
      <el-table-column prop="batchName" label="批次名称" align="center" min-width="80" />
      <el-table-column prop="relyuniversity" label="学校名称" align="center" min-width="60" />
      <el-table-column prop="leader" label="填报人" align="center" min-width="50" />
      <el-table-column label="盖章页" align="center" min-width="60">
        <template #default="{ row }">
          <div v-if="row.isStamp">
            <el-link type="primary" @click="handleView(row)">查看</el-link>
            &nbsp;
            <el-link type="success" @click="handleDownload(row)">下载</el-link>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="appStatusName" label="状态" align="center" min-width="60">
        <template #default="{ row }">
          <el-tag type="primary">{{ row.appStatusName }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" min-width="140">
        <template #default="{ row }">
          <el-button @click="approved(row)" size="small" type="success" plain>审核通过</el-button>
          <el-button @click="returnforModification(row)" size="small" type="danger" plain>退回修改</el-button>
          <el-button @click="exportPDF(row)" size="small" type="warning" plain>导出PDF</el-button>
          <el-button @click="viewDetail(row)" size="small" type="info" plain>查看</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList" />
    <el-dialog body-class="pdf-preview-dialog" destroy-on-close v-model="previewVisible" width="80%">
      <iframe :src="previewUrl" style="width: 100%; height: 70vh;"></iframe>
    </el-dialog>
    <!-- 基本科研业务费查看 -->
    <el-dialog v-model="isShowDialog" title="查看" width="90%" class="dialog">
      <el-form :model="formData" label-position="top">
        <el-form-item label="基本科研业务费投入机制和规章制度建立完善情况">
          <div style="line-height: 3vh; font-size: 12px">
            {{ formData.establishmentsituation }}
          </div>
        </el-form-item>
        <el-form-item label="基本科研业务费详细使用情况">
          <div style="line-height: 3vh; font-size: 12px">
            {{ formData.usage }}
          </div>
        </el-form-item>
        <el-form-item label="总体绩效目标完成情况">
          <div style="line-height: 3vh; font-size: 12px">
            {{ formData.performancecompletion }}
          </div>
        </el-form-item>
        <el-form-item label="存在主要问题及整改措施">
          <div style="line-height: 3vh; font-size: 12px">
            {{ formData.problemimprovement }}
          </div>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>
<script setup>
import {
  getBasicResearchBusinessFee,
  downloadPDF,
  jytPass,
  backBasicResearchBusinessFee,
  getBasicResearchBusinessFeeSealFile
} from '@/api/platform/summary'
import { base64ToBlobUrl, base64ToBlob, binaryViewDownload } from '@/utils/ruoyi'
import { ElMessage, ElMessageBox } from 'element-plus'
const { proxy } = getCurrentInstance()
const tableData = ref([])
const total = ref()
const previewUrl = ref('')
const previewVisible = ref(false)
const isShowDialog = ref(false)
const formData = ref({})
const queryForm = ref()
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
function handleQuery() {
  queryParams.pageNum = 1
  getList()
}
function resetQuery() {
  proxy.resetForm('queryForm')
  handleQuery()
}
async function approved(row) {
  try {
    await ElMessageBox.confirm('确定要审核通过吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    const res = await jytPass({
      appid: row.appid
    })
    if (res.code == 200) {
      ElMessage.success('审核通过')
      getList()
    }
  } catch (error) {
    return
  }
}
async function returnforModification(row) {
  try {
    await ElMessageBox.confirm('确定要退回吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    const res = await backBasicResearchBusinessFee({
      appid: row.appid
    })
    if (res.code == 200) {
      ElMessage.success('退回成功')
      getList()
    }
  } catch (error) {
    return
  }
}
function viewDetail(row) {
  isShowDialog.value = true
  formData.value = row
}
async function exportPDF(row) {
  try {
    const res = await downloadPDF({ appid: row.appid, routepath: '/researchexpenses' })
    if (res.code == 200) {
      const blob = base64ToBlob(res.data)
      binaryViewDownload(blob, 'application/pdf', false, `${row.batchName} - ${row.relyuniversity} - ${row.leader}.pdf`)
    }
  } catch (error) {
    return
  }
}
async function getList() {
  try {
    const res = await getBasicResearchBusinessFee(queryParams)
    if (res.code == 200) {
      tableData.value = res.data.result
      total.value = res.data.totalNum
    }
  } catch (error) {
    return
  }
}
// 预览pdf
async function handleView(row) {
  try {
    const res = await getBasicResearchBusinessFeeSealFile({ appid: row.appid })
    if (res.code == 200) {
      previewUrl.value = base64ToBlobUrl(res.data.replace('data:application/pdf;base64,', ''))
      previewVisible.value = true
    }
  } catch (error) {
    return
  }
}
// 下载pdf
async function handleDownload(row) {
  try {
    const res = await getBasicResearchBusinessFeeSealFile({ appid: row.appid })
    if (res.code == 200) {
      const blob = base64ToBlob(res.data.replace('data:application/pdf;base64,', ''))
      binaryViewDownload(blob, 'application/pdf', false, '盖章页.pdf')
    }
  } catch (error) {
    return
  }
}
onMounted(() => {
  getList()
})
</script>
<style lang="scss" scoped>
:deep(.dialog) {
  .el-dialog__body {
    height: 500px;
    overflow-y: auto;
  }
}

:deep(.pdf-preview-dialog) {
  overflow: auto;
}
</style>
