<template>
  <!-- 形式审查 -->
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch">
      <el-form-item label="关键字" prop="businesstype">
        <el-input v-model="queryParams.businesstype" style="width: 150px" placeholder="项目、学校或者申报人" />
      </el-form-item>
      <el-form-item label="批次" prop="batchName">
        <el-cascader
          v-model="queryParams.batchName"
          :options="batchList"
          style="width: 240px"
          placeholder="请选择批次"
          filterable
          clearable
          separator=""
          :show-all-levels="false" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择状态" filterable clearable style="width: 140px">
          <el-option label="形式审查通过" value="形式审查通过" />
          <el-option label="形式审查不通过" value="形式审查不通过" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button icon="refresh" size="small" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
        <el-button type="primary" size="small" icon="finished" plain @click="handleBatchPass(undefined)">批量通过</el-button>
        <el-button type="danger" size="small" icon="close" plain @click="handleBatchFail(undefined)">批量不通过</el-button>
        <el-button type="info" size="small" icon="download" @click="handleExport" v-hasPermi="['platform:reviewformal:export']"
          >导出审查结果</el-button
        >
        <el-button type="success" size="small" icon="tickets" @click="handleAutoFormalReview" v-hasPermi="['platform:reviewformal:auto']"
          >自动形式审查</el-button
        >
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <right-toolbar v-model:showSearch="showSearch" :showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>
    <el-table :data="summaryList" @selection-change="handleSelectionChange" :row-class-name="setRowClass" max-height="430">
      <el-table-column type="selection" min-width="40" align="center" />
      <el-table-column prop="name" label="项目名称" align="center" min-width="320">
        <template #default="{ row }">
          <el-link type="primary" @click="handleOpen(row)">{{ row.name }}</el-link>
        </template>
      </el-table-column>
      <el-table-column prop="businesstype" label="项目类别" align="center" min-width="220"> </el-table-column>
      <el-table-column prop="relyuniversity" label="学校名称" align="center" min-width="140" />
      <el-table-column prop="subject" label="学科" align="center" min-width="140" />
      <el-table-column label="申请人" width="80" align="center">
        <template #default="scope">
          <el-popover effect="light" trigger="hover" placement="top" width="auto">
            <template #default>
              <div>职称: {{ scope.row.protitle }}</div>
              <div>出生年月: {{ formatDate(scope.row.birthDate) }}</div>
              <div>学历: {{ scope.row.degree }}</div>
              <div>学位: {{ scope.row.educational }}</div>
            </template>
            <template #reference>
              <el-tag type="warning">{{ scope.row.leader }}</el-tag>
            </template>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column prop="reviewstatus" label="审查结果" align="center" min-width="120" />
      <el-table-column type="expand">
        <template #default="props">
          <div m="4">
            <h3 m="t-0 b-2">原因: {{ props.row.result }}</h3>
          </div>
        </template>
      </el-table-column>
      <el-table-column class-name="operation" label="操作" align="center" width="150" fixed="right">
        <template #default="scope">
          <el-button
            @click="handleBatchPass(scope.row)"
            size="small"
            type="success"
            plain
            v-if="scope.row.reviewstatus == '形式审查不通过' || scope.row.reviewstatus == '未审查'"
            >通过</el-button
          >
          <el-button
            @click="handleBatchFail(scope.row)"
            size="small"
            type="danger"
            plain
            v-if="scope.row.reviewstatus == '形式审查通过' || scope.row.reviewstatus == '未审查'"
            >不通过</el-button
          >
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getList" />
    <!-- 项目单页面查看 -->
    <el-dialog
      title=""
      v-model="openDetail"
      width="80%"
      @close="etailCancel"
      :destroy-on-close="true"
      :close-on-click-modal="false"
      style="height: 78vh; overflow-y: auto">
      <majorSpecialProjects
        v-if="rowDetail.routepath == '/majorSpecialProjects'"
        :appid="rowDetail.appid"
        :batchid="rowDetail.batchId"
        :xiangmuMing="rowDetail.businesstype"
        :userid="rowDetail.userId" />
      <scientificResearch
        v-else-if="rowDetail.routepath == '/scientificResearch'"
        :appid="rowDetail.appid"
        :batchid="rowDetail.batchId"
        :xiangmuMing="rowDetail.businesstype"
        :userid="rowDetail.userId" />
      <topicResearchDevelopment
        v-else-if="rowDetail.routepath == '/topicResearchDevelopment'"
        :appid="rowDetail.appid"
        :batchid="rowDetail.batchId"
        :xiangmuMing="rowDetail.businesstype"
        :userid="rowDetail.userId" />
      <u40
        v-else="rowDetail.routepath == '/u40'"
        :appid="rowDetail.appid"
        :batchid="rowDetail.batchId"
        :xiangmuMing="rowDetail.businesstype"
        :userid="rowDetail.userId" />
    </el-dialog>
  </div>
</template>

<script setup>
import { getListXssc, autoFormalReview, passFormalReview, failFormalReview, exportFormalReview } from '@/api/platform/review'
import { api6 } from '@/api/platform/summary'
import dayjs from 'dayjs'
import scientificResearch from '@/components/sqTianOne/scientificResearch'
import majorSpecialProjects from '@/components/sqTianOne/majorSpecialProjects'
import topicResearchDevelopment from '@/components/sqTianOne/topicResearchDevelopment'
import u40 from '@/components/sqTianOne/u40'

const { proxy } = getCurrentInstance()
// 显示搜索条件
const showSearch = ref(true)
// 日期范围
const dateRange = ref([])
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
const batchList = ref([])
const multipleSelection = ref([])
function formatDate(date) {
  if (!date) return '-'
  return dayjs(date).isValid() ? dayjs(date).format('YYYY-MM') : ''
}
const rowDetail = ref({})
const openDetail = ref(false)
function etailCancel() {
  openDetail.value = false
}
function handleOpen(row) {
  rowDetail.value = row
  openDetail.value = true
}
function handleExport() {
  exportFormalReview({
    businesstype: queryParams.businesstype,
    batchName: queryParams.batchName?.[0],
    batchName1: queryParams.batchName?.[1],
    status: queryParams.status
  })
    .then((response) => {
      // 创建Blob对象
      const blob = new Blob([response.data], {
        type: response.data.type || 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      })
      // 创建下载链接
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = '形式审查.xlsx'
      document.body.appendChild(link)
      link.click()
      // 清理
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      proxy.$modal.msgSuccess('导出成功')
    })
    .catch(() => {
      return
    })
}
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.pageNum = 1
  getList()
}
/** 重置按钮操作 */
function resetQuery() {
  dateRange.value = []
  proxy.resetForm('queryForm')
  handleQuery()
}
function handleSelectionChange(val) {
  multipleSelection.value = val
}
function handleBatchPass(row) {
  if (multipleSelection.value.length == 0 && row == undefined) return proxy.$modal.msgWarning('请选择要操作的项目')

  if (multipleSelection.value.length > 0 && row == undefined) {
    const arr = multipleSelection.value.map((item) => {
      return {
        appid: item.appid,
        batchId: item.batchId
      }
    })
    proxy.$modal
      .confirm({ content: '是否批量通过？' })
      .then(() => {
        passFormalReview(arr)
          .then((res) => {
            if (res.code == 200) {
              proxy.$modal.msgSuccess('批量操作成功')
              getList()
            }
          })
          .catch((err) => {
            proxy.$modal.msgError(err.msg)
          })
      })
      .catch((err) => {
        return
      })
  } else {
    proxy.$modal
      .confirm({ content: '是否通过？' })
      .then(() => {
        passFormalReview([
          {
            appid: row.appid,
            batchId: row.batchId
          }
        ])
          .then((res) => {
            if (res.code == 200) {
              proxy.$modal.msgSuccess('操作成功')
              getList()
            }
          })
          .catch((err) => {
            proxy.$modal.msgError(err.msg)
          })
      })
      .catch((err) => {
        return
      })
  }
}
function handleBatchFail(row) {
  if (multipleSelection.value.length == 0 && row == undefined) return proxy.$modal.msgWarning('请选择要操作的项目')

  if (multipleSelection.value.length > 0 && row == undefined) {
    const arr = multipleSelection.value.map((item) => {
      return {
        appid: item.appid,
        batchId: item.batchId
      }
    })
    proxy.$modal
      .confirm({ content: '是否批量不通过？' })
      .then(() => {
        failFormalReview(arr)
          .then((res) => {
            if (res.code == 200) {
              proxy.$modal.msgSuccess('批量操作成功')
              getList()
            }
          })
          .catch((err) => {
            proxy.$modal.msgError(err.msg)
          })
      })
      .catch((err) => {
        return
      })
  } else {
    proxy.$modal
      .confirm({ content: '是否不通过？' })
      .then(() => {
        failFormalReview([
          {
            appid: row.appid,
            batchId: row.batchId
          }
        ])
          .then((res) => {
            if (res.code == 200) {
              proxy.$modal.msgSuccess('操作成功')
              getList()
            }
          })
          .catch((err) => {
            proxy.$modal.msgError(err.msg)
          })
      })
      .catch((err) => {
        return
      })
  }
}
// 自动形式审查
function handleAutoFormalReview() {
  autoFormalReview().then((res) => {
    if (res.code == 200) {
      queryParams.pageNum = 1
      const allCount = res.data.agreeapprovedCount + res.data.disAgreeapprovedCount
      const str = `${allCount}个项目完成了形式审查，其中${res.data.agreeapprovedCount}个项目通过，${res.data.disAgreeapprovedCount}个项目不通过`
      proxy.$modal.msgSuccess(str)
      getListXssc(queryParams).then((res) => {
        if (res.code == 200) {
          summaryList.value =
            res.data.result.length > 0
              ? res.data.result.map((item) => {
                  item.birthDate = dayjs(item.birthDate).format('YYYY-MM')
                  return item
                })
              : [{}]
          total.value = res.data.totalNum
        }
      })
    }
  })
}
function setRowClass({ row }) {
  if (row.reviewstatus == '形式审查不通过') {
    return 'danger-row'
  }
  return 'success-row'
}
/** 查询列表 */
const total = ref(0)
const summaryList = ref([])
function getList() {
  getListXssc({ ...queryParams, batchName: queryParams.batchName?.[0], batchName1: queryParams.batchName?.[1] }).then((res) => {
    if (res.code == 200) {
      summaryList.value = res.data.result.map((item) => {
        item.birthDate = dayjs(item.birthDate).format('YYYY-MM')
        return item
      })
      total.value = res.data.totalNum
    }
  })
}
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
:deep(.el-dialog__headerbtn) {
  position: fixed;
  top: 15%;
  right: 11%;
  z-index: 10;
}
:deep(.el-table) {
  .danger-row {
    background-color: #ffeded;
  }
  .success-row {
    background-color: #edfff5;
    .el-table__expand-icon {
      display: none;
    }
  }
}
.el-button {
  margin-right: 6px;
}
</style>
