<!-- 执行期将结束 -->
<template>
  <div class="app-container">
    <el-form class="toolbar-left" :model="queryParams" ref="queryForm" :inline="true">
      <el-row :gutter="20">
        <el-col :span="5">
          <el-form-item label="关键字" prop="keyword" style="width: 100%">
            <el-input v-model="queryParams.keyword" placeholder="项目编号、项目名称、申请人" style="width: 100%" />
          </el-form-item>
        </el-col>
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
    <el-table stripe :data="dataList">
      <el-table-column type="index" label="序号" align="center" min-width="60" />
      <el-table-column label="项目状态" prop="acceptancestatus" align="center" min-width="100" />
      <el-table-column label="项目编号" prop="approvalno" align="center" min-width="120" />
      <el-table-column label="项目名称" prop="name" align="center" min-width="240" />
      <el-table-column label="单位名称" prop="undertakingunit" align="center" min-width="120" />
      <el-table-column label="负责人" prop="leader" align="center" min-width="100" />
      <el-table-column label="负责人手机" prop="telephone" align="center" min-width="160" />
      <el-table-column label="下达年度" prop="year" align="center" min-width="100" />
      <el-table-column label="起止年月" prop="endTime" align="center" min-width="160">
        <template #default="{ row }">
          {{ parseTime(row.startdate, 'YYYY-MM') + ' - ' + parseTime(row.enddate, 'YYYY-MM') }}
        </template>
      </el-table-column>
      <el-table-column label="应完成验收日期" prop="endTime" align="center" min-width="120"><template #default="{ row }">
          {{ parseTime(row.toEndDate, 'YYYY-MM') }}
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" min-width="220" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" plain size="small" @click="handleTaskBookView(row)">任务书</el-button>
          <el-button type="success" plain size="small" @click="handleDownload(row)">下载任务书</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList" />
  </div>
</template>

<script setup>
import {
  listToEndApi,
  exportToEndExpertApi,
  taskbookDCPdfApi
} from '@/api/platform/summary'
import { binaryViewDownload } from '@/utils/ruoyi'
import { useRouter } from 'vue-router'
const router = useRouter()
const { proxy } = getCurrentInstance()
/** 查询参数列表 */
const dataList = ref([])
const total = ref(0)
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
function handleExport() {
  exportToEndExpertApi({ keyword: queryParams.keyword })
    .then((res) => {
      binaryViewDownload(res.data, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', false, '导出.xlsx')
    })
    .catch(() => { })
}

// 附件下载
function handleDownload(row) {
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
// 任务书申请表对比
function handleTaskBookView(row) {
  if (!row.routepath) return
  const stateData = {
    appid: row.appid,
    tbStatus: row.tbStatus,
    batchid: row.batchId,
    userid: row.userid,
    isReadOnly: true,
    form: '/check/check/tbtoend'
  }
  router.push({
    path: row.routepath + 'RwCk',
    state: stateData
  })
}
// 获取列表
function getList() {
  listToEndApi({ ...queryParams })
    .then((res) => {
      if (res.code === 200) {
        dataList.value = res.data.result
        total.value = res.data.totalNum
      }
    })
    .catch(() => { })
}
onMounted(() => {
  getList()
})
</script>

<style lang="scss" scoped></style>
