<!-- 项目验收教育厅审核 -->
<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true">
      <el-row :gutter="20">
        <el-col :span="4"><el-form-item label="关键字" prop="keyword" style="width: 100%">
            <el-input v-model="queryParams.keyword" placeholder="项目编号、项目名称、申请人" style="width: 100%" />
          </el-form-item></el-col>
        <el-col :span="5"><el-form-item label="批次" prop="batchName" style="width: 100%">
            <el-cascader v-model="queryParams.batchName" :options="batchList" placeholder="请选择批次" filterable clearable
              separator="" :show-all-levels="false" style="width: 100%" />
          </el-form-item></el-col>
        <el-col :span="4"><el-form-item label="状态" prop="status" style="width: 100%">
            <el-select v-model="queryParams.status" clearable filter-multiple style="width: 100%">
              <el-option label="已提交" value="已提交" />
              <el-option label="学校退回修改" value="学校退回修改" />
              <el-option label="学校审核通过" value="学校审核通过" />
              <el-option label="教育厅退回修改" value="教育厅退回修改" />
              <el-option label="教育厅审核通过" value="教育厅审核通过" />
            </el-select>
          </el-form-item></el-col>
        <el-col :span="6" style="display: flex;">
          <el-form-item>
            <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
            <el-button size="small" icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-table stripe :data="dataList">
      <el-table-column prop="approvalno" label="项目编号" align="center" min-width="120" />
      <el-table-column prop="name" label="项目名称" align="center" min-width="220" />
      <el-table-column prop="businesstype" label="项目类别" align="center" min-width="200"> </el-table-column>
      <el-table-column label="项目起止时间" align="center" min-width="180">
        <template #default="{ row }">
          {{ parseTime(row.startdate, 'YYYY-MM') + ' - ' +
            parseTime(row.enddate, 'YYYY-MM') }}
        </template>
      </el-table-column>
      <el-table-column prop="leader" label="申请人" align="center" min-width="80" />
      <el-table-column label="附件查看" align="center" min-width="80">
        <template #default="{ row }">
          <el-link type="primary" size="small" @click="handleViewAttachment(row)">查看</el-link>
        </template>
      </el-table-column>
      <el-table-column prop="acceptancestatus" label="申请状态" align="center" min-width="100" />
      <el-table-column prop="departmentfunding" label="经费(万元)" align="center" min-width="120" />
      <el-table-column class-name="operation" label="操作" align="center" min-width="400" fixed="right">
        <template #default="{ row }">
          <el-button @click="handleView(row)" size="small" color="#f47172" plain>查看</el-button>
          <el-button @click="handleTaskBookView(row)" size="small" type="primary" plain>任务书</el-button>
          <!-- <el-button v-if="row.isStamp" @click="handleDownloadZip(row)" size="small" type="success"
            plain>附件下载</el-button> -->
          <el-button @click="handleCheck(row)" :disabled="isCheck(row)" size="small" color="#1ad55f"
            plain>审核</el-button>
          <el-button @click="handleReturn(row)" :disabled="isReturn(row)" size="small" color="#eab567"
            plain>退回</el-button>
          <el-button @click="handleForceReturn(row)" :disabled="isForceReturn(row)" size="small" color="#ff0000"
            plain>强制退回</el-button>
          <el-button @click="handleRecord(row)" size="small" color="#bcadff" plain>审核记录</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList" />
    <el-dialog v-model="attachDialogVisible" title="附件" width="50%" destroy-on-close>
      <h3 v-for="(item, i) in attachmentList" :key="item.filetype + i"
        style="cursor: pointer;width: fit-content; color: #666;">
        <el-link type="primary" @click="previewAttachment(item)">{{ i + 1 }}. {{ item.label }}</el-link>
      </h3>
    </el-dialog>
    <!-- 弹框显示所有功能内容 -->
    <el-dialog v-model="isDialog" :title="isShowPdf ? '任务书申请书对比' : ''" fullscreen>
      <el-card v-if="!isShowPdf" style="width: 96%;height: 90vh;margin: 0 auto;overflow: auto;" shadow="never">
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
      <div v-else style="display: flex; justify-content: space-between; gap: 10px; width: 100%; height: 90vh;">
        <iframe :src="`${taskbookFile}#navpanes=0`" style="width: 100%; height: 100%;"></iframe>
        <iframe :src="`${acceptanceFile}#navpanes=0`" style="width: 100%; height: 100%;"></iframe>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { listJytAcceptanceApi, updateAcceptanceStatus6Api, updateAcceptanceStatus6qzApi, updateAcceptanceStatus7Api, getRecordsApi, getPdfFileApi, downloadAcceptanceZipApi, getAcceptanceInfoApi, showApprovalFormApi } from '@/api/platform/check.js'
import { api6 } from '@/api/platform/summary'
import { useRouter } from 'vue-router'
import { binaryViewDownload } from '@/utils/ruoyi'
const router = useRouter()
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
const { proxy } = getCurrentInstance()
const attachDialogVisible = ref(false)
const attachmentList = ref([])
const previewAcceptanceId = ref('')
const attachCache = ref({})
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.pageNum = 1
  getList()
}
/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm('queryForm')
  handleQuery()
}
// 查看验收申请
function handleView(row) {
  router.push({
    path: '/acceptanceApplication',
    state: {
      appid: row.appid,
      isReadOnly: true
    }
  })
}
function buildAttachList(files) {
  const formatLabel = (type = '') => {
    if (type === '验收函审表') return '验收函审表1'
    if (type.startsWith('专家签到表')) return '专家签到表'
    if (type.startsWith('验收意见')) return '验收意见'
    return type
  }
  return (files || [])
    .filter((f) => f.fileurl)
    .map((f) => ({ filetype: f.filetype, label: formatLabel(f.filetype) }))
}
function tryOpenAttachDialog(acceptanceId, list) {
  if (!list.length) {
    proxy.$modal.msgWarning('暂无已上传附件')
    return
  }
  previewAcceptanceId.value = acceptanceId
  attachmentList.value = list
  attachDialogVisible.value = true
}
async function handleViewAttachment(row) {
  const appid = row.appid
  const cached = attachCache.value[appid]
  if (cached) {
    tryOpenAttachDialog(cached.acceptanceId, cached.list)
    return
  }
  try {
    const res = await getAcceptanceInfoApi({ appid })
    if (res.code !== 200) return
    const acceptanceId = res.data.acceptancesummary?.acceptanceid
    const list = buildAttachList(res.data.files)
    attachCache.value = { ...attachCache.value, [appid]: { acceptanceId, list } }
    tryOpenAttachDialog(acceptanceId, list)
  } catch (e) { }
}
async function previewAttachment(item) {
  try {
    const res = await showApprovalFormApi({
      acceptanceid: previewAcceptanceId.value,
      filetype: item.filetype
    })
    binaryViewDownload(res.data, 'application/pdf')
  } catch (e) { }
}
// 是否可以审核
function isCheck(row) {
  return row.acceptancestatus != '学校审核通过'
}
// 是否可以退回
function isReturn(row) {
  return row.acceptancestatus != '学校审核通过'
}
// 是否可以强制退回
function isForceReturn(row) {
  return row.acceptancestatus != '教育厅审核通过'
}
// 附件下载
function handleDownloadZip(row) {
  downloadAcceptanceZipApi({ acceptanceid: row.acceptanceid }).then((res) => {
    binaryViewDownload(res.data, 'application/zip', false, '附件下载.zip')
  }).catch(() => { })
}
// 任务书申请表对比
let acceptanceFile = ''
let taskbookFile = ''
let isShowPdf = false
function handleTaskBookView(row) {
  const { acceptanceid, appid, routepath } = row
  getPdfFileApi({ acceptanceid, appid, routepath }).then((response) => {
    if (response.code === 200) {
      acceptanceFile = 'data:application/pdf;base64,' + response.data.acceptanceFile
      taskbookFile = 'data:application/pdf;base64,' + response.data.taskbookFile
      isDialog.value = true
      isShowPdf = true
    }
  })
}
// 审核
function handleCheck(row) {
  proxy.$modal.confirm({ content: '确定审核通过吗？' }).then(() => {
    updateAcceptanceStatus7Api({ acceptanceid: row.acceptanceid }).then((res) => {
      if (res.code == 200) {
        proxy.$modal.msgSuccess('审核成功')
        getList()
      }
    }).catch(() => { })
  }).catch(() => { })
}
// 退回
function handleReturn(row) {
  proxy.$modal.prompt('请输入退回原因').then(({ value }) => {
    updateAcceptanceStatus6Api({ acceptanceid: row.acceptanceid, reason: value }).then((res) => {
      if (res.code == 200) {
        proxy.$modal.msgSuccess('退回成功')
        getList()
      }
    }).catch(() => { })
  }).catch(() => { })
}
// 强制退回
function handleForceReturn(row) {
  proxy.$modal.prompt('请输入退回原因').then(({ value }) => {
    updateAcceptanceStatus6qzApi({ acceptanceid: row.acceptanceid, reason: value }).then((response) => {
      if (response.code === 200) {
        proxy.$modal.msgSuccess('强制退回成功')
        getList()
      }
    })
  }).catch(() => { })
}
// 审核记录
const recordsData = ref([])
const isDialog = ref(false)
function handleRecord(row) {
  getRecordsApi({ acceptanceid: row.acceptanceid }).then((res) => {
    if (res.code == 200) {
      if (res.data.length > 0) {
        recordsData.value = res.data.reverse()
        isDialog.value = true
        isShowPdf = false
        return
      }
      proxy.$modal.msgWarning('暂无审核记录')
    }
  }).catch(() => { })
}
/** 查询列表 */
const total = ref(0)
const dataList = ref([])
function getList() {
  listJytAcceptanceApi({ ...queryParams, batchName: queryParams.batchName?.[0], batchName1: queryParams.batchName?.[1] }).then((response) => {
    attachCache.value = {}
    dataList.value = response.data.result
    total.value = response.data.totalNum
  })
}
const batchList = ref([])
async function getSubject() {
  try {
    const res = await api6()
    if (res.code === 200) {
      batchList.value = Object.entries(res.data).map(([key, value]) => ({
        label: key,
        value: key,
        children: Array.isArray(value)
          ? value.map((item, index) => ({
            label: item,
            value: item
          }))
          : []
      }))
    }
    return res
  } catch (error) {
    return
  }
}
onMounted(() => {
  getList()
  getSubject()
})
</script>
<style lang="scss" scoped>
.el-link.is-underline:after {
  bottom: 3px;
}

.el-tab-pane {
  height: 100%;
  overflow-y: auto;
}
</style>
