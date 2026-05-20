<!-- 待验收项目(近6个月验收期将到期项目) -->
<template>
  <div class="app-container toend-page">
    <!-- 蓝色标题栏 -->
    <div class="page-title-bar">
      待验收项目(近6个月验收期将到期项目)
    </div>

    <!-- 检索与筛选栏 -->
    <div class="toolbar">
      <el-form class="toolbar-left" :model="queryParams" ref="queryForm" :inline="true">
        <el-row :gutter="20">
          <el-col :span="8"><el-form-item label="关键字" prop="keyword" style="width: 100%">
              <el-input v-model="queryParams.keyword" placeholder="项目编号、项目名称、申请人" style="width: 100%" />
            </el-form-item></el-col>
          <el-col :span="8" style="display: flex;">
            <el-form-item>
              <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search')
                }}</el-button>
              <el-button size="small" icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
              <el-button size="small" icon="upload" @click="handleExport">导出</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div class="toolbar-tabs">
        <el-tag v-for="item in statusTabs" :key="item.label" :type="item.type" @click="handleStatusClick(item.status)"
          class="toolbar-tab-item">
          {{ item.label }}({{ item.count }}个)
        </el-tag>
      </div>
    </div>

    <!-- 说明文字 -->
    <div class="info-block">
      <p class="info-text">
        根据《河北省省级科技计划项目管理办法》(冀科规〔2020〕1号)、《河北省省级科技计划项目科研诚信管理办法》(冀科监规〔2021〕1号)有关要求，项目未按规定完成验收的，自逾期之日起，项目负责人自动记入科研失信行为记录，项目承担单位视情况记入科研失信行为记录。
      </p>
    </div>

    <!-- 表格 -->
    <el-table :data="dataList" :row-class-name="tableRowClassName">
      <el-table-column type="index" label="序号" align="center" min-width="60" />
      <el-table-column label="项目状态" prop="acceptancestatus" align="center" min-width="100" />
      <el-table-column label="待验收状态" prop="toinspectedstatus" align="center" min-width="140" />
      <el-table-column label="项目编号" prop="approvalno" align="center" min-width="120" />
      <el-table-column label="项目名称" prop="name" align="center" min-width="260">
      </el-table-column>
      <el-table-column label="单位名称" prop="undertakingunit" align="center" min-width="140" />
      <el-table-column label="负责人" prop="leader" align="center" min-width="90" />
      <el-table-column label="下达年度" prop="year" align="center" min-width="90" />
      <el-table-column label="起止年月" align="center" min-width="160">
        <template #default="{ row }">
          {{ parseTime(row.startdate, 'YYYY-MM') + ' - ' + parseTime(row.enddate, 'YYYY-MM') }}
        </template>
      </el-table-column>
      <el-table-column label="应完成验收日期" align="center" min-width="130">
        <template #default="{ row }">
          {{ parseTime(row.toEndDate, 'YYYY-MM-DD') }}
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" min-width="140" fixed="right">
        <template #default="{ row }">
          <div class="operation-links">
            <el-link type="primary" underline="never" @click="handleTaskBookView(row)">
              <el-icon>
                <Document />
              </el-icon>
              任务书
            </el-link>
            <el-link type="primary" underline="never" @click="handleDownloadPdf(row)">
              <el-icon>
                <Document />
              </el-icon>
              PDF
            </el-link>
          </div>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList" />
  </div>
</template>

<script setup>
import { Document } from '@element-plus/icons-vue'
import { listExpiredApi, exportToEndExpertApi, taskbookDCPdfApi } from '@/api/platform/summary'
import { binaryViewDownload } from '@/utils/ruoyi'
import { useRouter } from 'vue-router'
const { proxy } = getCurrentInstance()
const router = useRouter()
const dataList = ref([])
const total = ref(0)
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10,
  status: undefined
})

function handleQuery() {
  queryParams.pageNum = 1
  queryParams.status = undefined
  getList()
}

function resetQuery() {
  proxy.resetForm('queryForm')
  handleQuery()
}

function tableRowClassName({ row }) {
  const menu = {
    '逾期未完成验收': 'info',
    '1个月完成验收': 'success',
    '3个月完成验收': 'primary',
    '5个月完成验收': 'warning',
    '6个月完成验收': 'danger'
  }
  return menu[row.toinspectedstatus] || ''
}

function handleStatusClick(status) {
  queryParams.status = status
  queryParams.pageNum = 1
  getList()
}

function handleExport() {
  exportToEndExpertApi({ keyword: queryParams.keyword })
    .then((res) => {
      binaryViewDownload(res.data, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', false, '导出.xlsx')
    })
    .catch(() => { })
}
function handleDownloadPdf(row) {
  if (!row.routepath) return
  taskbookDCPdfApi({ appid: row.appid, routepath: row.routepath })
    .then((res) => {
      if (res.code == 200) {
        const link = document.createElement('a')
        const name = `${row.approvalno} - ${row.name}`
        const base64 = `data:application/pdf;base64,${res.data}`
        link.href = base64
        link.download = `${name}.pdf`
        link.click()
      }
    })
    .catch(() => { })
}

function handleTaskBookView(row) {
  if (!row.routepath) return
  const stateData = {
    appid: row.appid,
    tbStatus: row.tbStatus,
    batchid: row.batchId,
    userid: row.userid,
    isReadOnly: true,
    form: '/check/check/tbexpired'
  }
  router.push({
    path: row.routepath + 'RwCk',
    state: stateData
  })
}

const statusTabs = ref([])
function getList() {
  listExpiredApi({ ...queryParams })
    .then((res) => {
      if (res.code === 200) {
        const { countend, count1, count3, count5, count6 } = res.data
        dataList.value = res.data.page.result
        statusTabs.value = [
          { label: '逾期未完成验收', count: countend, type: 'info', status: 0 },
          { label: '1个月完成验收', count: count1, type: 'success', status: 1 },
          { label: '3个月完成验收', count: count3, type: 'primary', status: 3 },
          { label: '5个月完成验收', count: count5, type: 'warning', status: 5 },
          { label: '6个月完成验收', count: count6, type: 'danger', status: 6 }
        ]
        total.value = res.data.page.totalNum
      }
    })
    .catch(() => { })
}
onMounted(() => {
  getList()
})
</script>

<style lang="scss" scoped>
.page-title-bar {
  background: linear-gradient(90deg, #409eff 0%, #66b1ff 100%);
  color: #fff;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: 500;
  margin: -20px -20px 16px -20px;
}

.toolbar {
  display: flex;
  align-items: center;
  // justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 12px;

  .toolbar-left {
    flex: 1;

    .el-form-item {
      margin-bottom: 0;
    }
  }

  .toolbar-tabs {
    display: flex;
    gap: 4px;

    .toolbar-tab-item {
      cursor: pointer;
    }
  }
}

.info-block {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 14px;
  margin-bottom: 12px;
  background: #f5f7fa;
  border-radius: 4px;

  .info-text {
    flex: 1;
    margin: 0;
    font-size: 13px;
    line-height: 1.6;
    color: #606266;
  }

  .info-actions {
    display: flex;
    gap: 8px;
    flex-shrink: 0;

    .action-icon {
      font-size: 18px;
      color: #909399;
      cursor: pointer;

      &:hover {
        color: #409eff;
      }
    }
  }
}

.operation-links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;

  .el-link {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 13px;
    color: #333;
  }
}

:deep(.el-table) {
  .info {
    background-color: #b1b3b7;
  }

  .success {
    background-color: #94d475;
  }

  .warning {
    background-color: #edbe76;
  }

  .danger {
    background-color: #f89898;
  }

  .primary {
    background-color: #79bbff;
  }
}
</style>
