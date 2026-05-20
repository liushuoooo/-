<!-- 项目验收证书教育厅审核 -->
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
      <el-table-column prop="projectname" label="项目名称" align="center" min-width="220" />
      <el-table-column prop="businesstype" label="项目类别" align="center" min-width="200"> </el-table-column>
      <el-table-column label="项目起止时间" align="center" min-width="180">
        <template #default="{ row }">
          {{ parseTime(row.startdate, 'YYYY-MM') + ' - ' +
            parseTime(row.enddate, 'YYYY-MM') }}
        </template>
      </el-table-column>
      <el-table-column prop="year" label="年份" align="center" min-width="80" />
      <el-table-column prop="undertakinginstitution" label="学校名称" align="center" min-width="140" />
      <el-table-column prop="leader" label="申请人" align="center" min-width="80" />
      <el-table-column label="附件查看" align="center" min-width="80">
        <template #default="{ row }">
          <el-link type="primary" size="small" @click="handleViewAttachment(row)">查看</el-link>
        </template>
      </el-table-column>
      <el-table-column prop="acceptancecertStatus" label="状态" align="center" min-width="100" />
      <el-table-column class-name="operation" label="操作" align="center" min-width="420" fixed="right">
        <template #default="{ row }">
          <el-button v-for="item in operationList" :key="item.type" :type="item.types"
            @click="handleOperation(row, item.type)" size="small" :color="item.color" plain
            :disabled="isOperation(row.acceptancecertStatus, item.type) && item.type != 'view' && item.type != 'acceptanceCertView' && item.type != 'downloadZip' && item.type != 'record'">
            {{ item.label }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList" />
    <!-- 附件弹框 -->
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
        <iframe :src="acceptanceFile" style="width: 100%; height: 100%;"></iframe>
        <iframe :src="acceptanceCertFile" style="width: 100%; height: 100%;"></iframe>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { listJytAcceptanceCertApi, jytReturnAcceptanceCertApi, jytForceReturnAcceptanceCertApi, jytPassAcceptanceCertApi, getRecordsApi, downloadZipApi, getPdfFileApiCert, getAcceptanceInfoApi, getApprovalFormApi } from '@/api/platform/checkcert.js'
import { api6 } from '@/api/platform/summary'
import { binaryViewDownload, base64ToBlobUrl } from '@/utils/ruoyi'
import { useRouter } from 'vue-router'
const router = useRouter()
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
const { proxy } = getCurrentInstance()
const attachDialogVisible = ref(false)
const attachmentList = ref([])
const previewAcceptanceCertId = ref('')
const attachCache = ref({})
const operationList = [
  {
    type: 'view',
    label: '查看',
    color: '#f47172'
  },
  {
    type: 'acceptanceCertView',
    label: '任务书',
    types: 'primary'
  },
  // {
  //   type: 'downloadZip',
  //   label: '附件下载',
  //   types: 'success'
  // },
  {
    type: 'check',
    label: '审核',
    color: '#1ad55f'
  },
  {
    type: 'return',
    label: '退回',
    types: 'warning'
  },
  {
    type: 'forceReturn',
    label: '强制退回',
    color: '#ff0000'
  },
  {
    type: 'record',
    label: '审核记录',
    color: '#bcadff'
  }
]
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
// 是否可以操作
function isOperation(status, type) {
  if (type == 'check') {
    return status != '学校审核通过'
  } else if (type == 'return') {
    return status != '学校审核通过'
  } else {
    return status != '教育厅审核通过'
  }
}
// 验收证书和验收申请表pdf对比
let acceptanceFile = ''
let acceptanceCertFile = ''
let isShowPdf = false
// 审核记录
const recordsData = ref([])
const isDialog = ref(false)
// 操作
function handleOperation(row, type) {
  if (type == 'view') {
    router.push({
      path: '/acceptanceCertificateApplication',
      state: {
        appid: row.appid,
        isHumanitiesNature: row.category,
        isReadOnly: true,
      }
    })
  } else if (type == 'acceptanceCertView') {
    const { acceptancecertid, appid } = row
    getPdfFileApiCert({ acceptancecertid, appid }).then((response) => {
      if (response.code === 200) {
        acceptanceFile = base64ToBlobUrl(response.data.taskbookFile)
        acceptanceCertFile = base64ToBlobUrl(response.data.acceptancecertFile)
        isDialog.value = true
        isShowPdf = true
      }
    })
  } else if (type == 'check') {
    proxy.$modal.confirm({ content: '确定审核通过吗？' }).then(() => {
      jytPassAcceptanceCertApi({ acceptancecertid: row.acceptancecertid }).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess('审核成功')
          getList()
        }
      }).catch(() => { })
    }).catch(() => { })
  } else if (type == 'return') {
    proxy.$modal.prompt('请输入退回原因').then(({ value }) => {
      jytReturnAcceptanceCertApi({ acceptancecertid: row.acceptancecertid, reason: value }).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess('退回成功')
          getList()
        }
      }).catch(() => { })
    }).catch(() => { })
  } else if (type == 'forceReturn') {
    proxy.$modal.prompt('请输入退回原因').then(({ value }) => {
      jytForceReturnAcceptanceCertApi({ acceptancecertid: row.acceptancecertid, reason: value }).then((response) => {
        if (response.code === 200) {
          proxy.$modal.msgSuccess('强制退回成功')
          getList()
        }
      })
    }).catch(() => { })
  } else if (type == 'downloadZip') {
    downloadZipApi({ acceptancecertid: row.acceptancecertid }).then((res) => {
      binaryViewDownload(res.data, 'application/zip', false, '附件下载.zip')
    }).catch(() => { })
  } else {
    getRecordsApi({ acceptancecertid: row.acceptancecertid }).then((res) => {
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

function tryOpenAttachDialog(certId, list) {
  if (!list.length) {
    proxy.$modal.msgWarning('暂无已上传附件')
    return
  }
  previewAcceptanceCertId.value = certId
  attachmentList.value = list
  attachDialogVisible.value = true
}

async function handleViewAttachment(row) {
  const appid = row.appid
  const cached = attachCache.value[appid]
  if (cached) {
    tryOpenAttachDialog(cached.certId, cached.list)
    return
  }
  try {
    const res = await getAcceptanceInfoApi({ appid })
    if (res.code !== 200) return
    const certId = res.data.acceptancesummary?.acceptancecertid
    const list = buildAttachList(res.data.files)
    attachCache.value = { ...attachCache.value, [appid]: { certId, list } }
    tryOpenAttachDialog(certId, list)
  } catch (e) { }
}

async function previewAttachment(item) {
  try {
    const res = await getApprovalFormApi({
      acceptancecertid: previewAcceptanceCertId.value,
      filetype: item.filetype
    })
    binaryViewDownload(res.data, 'application/pdf')
  } catch (e) { }
}
/** 查询列表 */
const total = ref(0)
const dataList = ref([])
function getList() {
  listJytAcceptanceCertApi({ ...queryParams, batchName: queryParams.batchName?.[0], batchName1: queryParams.batchName?.[1] }).then((response) => {
    if (response.code === 200) {
      attachCache.value = {}
      dataList.value = response.data
      total.value = response.data.length
    }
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
  } catch (error) { }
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

.attach-name-list {
  margin: 0;
  padding-left: 20px;
  line-height: 2;
}

.attach-empty {
  color: #909399;
  text-align: center;
  padding: 16px 0;
}
</style>
