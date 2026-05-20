<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch">
      <el-form-item label="批次" prop="batchName">
        <el-cascader v-model="queryParams.batchName" :options="batchList" placeholder="请选择批次" filterable clearable
          separator="" :show-all-levels="false" style="width: 240px" />
      </el-form-item>
      <el-form-item label="关键字" prop="businesstype">
        <el-input v-model="queryParams.businesstype" placeholder="请输入编号或项目名称或负责人" style="width: 200px" />
      </el-form-item>
      <el-form-item label="学校名称" prop="univerityName">
        <el-input v-model="queryParams.univerityName" placeholder="请输入学校名称" />
      </el-form-item>
      <el-form-item label="项目状态" prop="appStatusName">
        <el-select v-model="queryParams.appStatusName" placeholder="请选择项目状态" clearable filterable>
          <el-option label="填写中" value="填写中" />
          <el-option label="已填写" value="已填写" />
          <el-option label="已提交盖章页" value="已提交盖章页" />
          <el-option label="已提交" value="已提交" />
          <el-option label="学校审核通过" value="学校审核通过" />
          <el-option label="学校审核不通过" value="学校审核不通过" />
          <el-option label="学校退回修改" value="学校退回修改" />
          <el-option label="教育厅审核通过" value="教育厅审核通过" />
          <el-option label="教育厅审核不通过" value="教育厅审核不通过" />
          <el-option label="教育厅退回修改" value="教育厅退回修改" />
          <el-option label="教育厅评审中" value="教育厅评审中" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button size="small" icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
        <el-button type="primary" size="small" plain @click="handleBatchPass">批量通过</el-button>
        <el-button type="danger" size="small" plain @click="handleBatchFail">批量不通过</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>
    <el-table :data="businessList" @selection-change="handleSelectionChange" max-height="430">
      <el-table-column type="selection" min-width="40" align="center" :selectable="checkSelectable" />
      <el-table-column label="项目名称" prop="name" align="center" min-width="280">
        <template #default="{ row }">
          <el-link type="primary" @click="handleView(row)">{{ row.name }}</el-link>
        </template>
      </el-table-column>
      <el-table-column label="项目类别" prop="businesstype" align="center" min-width="220">
        <template #default="{ row }">
          <span>{{ row.businesstype }}</span>
          <el-tag v-if="row.routepath === '/u40'" :type="row.isspare ? 'success' : 'danger'" size="small"
            style="margin-left: 8px">
            {{ row.isspare ? '备选' : '非备选' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="学校名称" prop="relyuniversity" align="center" min-width="180" />
      <el-table-column label="申请人" prop="leader" align="center" min-width="80" />
      <el-table-column label="项目状态" prop="appStatusName" align="center" min-width="100" />
      <el-table-column label="操作" align="center" min-width="280">
        <template #default="{ row }">
          <el-button plain type="warning" size="small" @click="handleBack(row)"
            :disabled="row.appStatus != 4">退回</el-button>
          <el-button plain type="success" size="small" @click="handlePass(row)"
            :disabled="row.appStatus != 4">通过</el-button>
          <el-button plain type="danger" size="small" @click="handleFail(row)"
            :disabled="row.appStatus != 4">不通过</el-button>
          <el-button plain size="small" @click="handleDown(row)">下载PDF</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize" @pagination="getList('pagination')" />
  </div>
</template>

<script setup>
import { getListJyt } from '@/api/platform/business'
import { api6, downloadPDF, jytBatchPass, jytBatchFail, jytBack, jytPass } from '@/api/platform/summary'
import { base64ToBlob, binaryViewDownload } from '@/utils/ruoyi'
import { useRouter } from 'vue-router'
const { proxy } = getCurrentInstance()
const router = useRouter()
const multipleSelection = ref([])
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
const showSearch = ref(true)
// 选择是否禁用
function checkSelectable(row) {
  return row.appStatusName == '学校审核通过'
}
// 选择变化
function handleSelectionChange(selection) {
  multipleSelection.value = selection
}
// 批量审核通过
function handleBatchPass() {
  if (multipleSelection.value.length == 0) {
    proxy.$modal.msgWarning('请选择要操作的项目')
    return
  }
  const arr = multipleSelection.value.map((item) => ({ appid: item.appid }))
  proxy.$modal
    .confirm({ content: '是否批量通过？' })
    .then(() => {
      jytBatchPass(arr).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess('批量操作成功')
          getList()
        }
      })
    })
    .catch((err) => {
      return
    })
}
// 批量审核不通过
function handleBatchFail() {
  if (multipleSelection.value.length == 0) {
    proxy.$modal.msgWarning('请选择要操作的项目')
    return
  }
  const arr = multipleSelection.value.map((item) => ({ appid: item.appid }))
  proxy.$modal
    .confirm({ content: '是否批量不通过？' })
    .then(() => {
      jytBatchFail(arr).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess('批量操作成功')
          getList()
        }
      })
    })
    .catch((err) => {
      return
    })
}
// 退回
function handleBack(row) {
  proxy.$modal
    .confirm({ content: '确定要退回吗？' })
    .then(() => {
      jytBack({ appid: row.appid }).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess('退回成功')
          getList()
        }
      })
    })
    .catch((err) => {
      return
    })
}
// 通过
function handlePass(row) {
  proxy.$modal
    .confirm({ content: '确定要通过吗？' })
    .then(() => {
      jytPass({ appid: row.appid }).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess('通过成功')
          getList()
        }
      })
    })
    .catch((err) => {
      return
    })
}
// 不通过
function handleFail(row) {
  proxy.$modal
    .confirm({ content: '确定要不通过吗？' })
    .then(() => {
      jytBatchFail([{ appid: row.appid }]).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess('不通过成功')
          getList()
        }
      })
    })
    .catch((err) => {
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
  proxy.resetForm('queryForm')
  handleQuery()
}
function handleView(row) {
  if (row.routepath) {
    const returnQuery = {
      pageNum: queryParams.pageNum,
      pageSize: queryParams.pageSize,
      batchName: Array.isArray(queryParams.batchName) ? [...queryParams.batchName] : queryParams.batchName,
      businesstype: queryParams.businesstype,
      univerityName: queryParams.univerityName,
      appStatusName: queryParams.appStatusName
    }
    router.push({
      path: row.routepath + 'Ps',
      state: {
        batchid: row.batchId,
        appid: row.appid,
        form: '/basic/prototal',
        isReadOnly: true,
        xiangmuMing: row.businesstype,
        userid: row.userId,
        pageNum: queryParams.pageNum,
        queryParams: returnQuery
      }
    })
  }
}
async function handleDown(row) {
  downloadPDF({ appid: row.appid, routepath: row.routepath })
    .then((res) => {
      if (res.code == 200) {
        const blob = base64ToBlob(res.data, 'application/pdf')
        const appno = row.appno ? row.appno + '-' : ''
        binaryViewDownload(blob, 'application/pdf', false, `${appno} ${row.businesstype} - ${row.name}.pdf`)
      }
    })
    .catch((err) => {
      proxy.$modal.msgError('导出失败')
    })
}
const businessList = ref([])
const total = ref(0)
function getList(flag) {
  const shouldRestore = history.state.returnKeepQuery === true
  const pageNum = history.state.pageNum
  if (shouldRestore && pageNum && flag !== 'pagination') {
    queryParams.pageNum = pageNum
    getListApi()
  } else {
    getListApi()
  }
}
function getListApi() {
  getListJyt({
    ...queryParams,
    batchName: queryParams.batchName?.[0],
    batchName1: queryParams.batchName?.[1]
  })
    .then((response) => {
      businessList.value = response.data.result
      total.value = response.data.totalNum
    })
    .catch(() => {
      return
    })
}
function clearReturnState() {
  const { returnKeepQuery, queryParams, pageNum, batchName, businesstype, univerityName, ...rest } = history.state || {}
  if (returnKeepQuery || queryParams || batchName || businesstype || univerityName) {
    window.history.replaceState(rest, '')
  }
}
function getQuery() {
  if (history.state.queryParams) {
    Object.assign(queryParams, history.state.queryParams)
  } else {
    // 兼容旧字段回传
    if (history.state.batchName && history.state.businesstype) {
      queryParams.batchName = [history.state.batchName, history.state.businesstype]
    } else if (history.state.batchName) {
      queryParams.batchName = [history.state.batchName]
    }
    queryParams.univerityName = history.state.univerityName
  }
  getList()
}
const batchList = ref([])
/*获取批次列表*/
async function getSubject() {
  try {
    const res = await api6()
    if (res.code === 200) {
      batchList.value = Object.entries(res.data).map(([key, value]) => ({
        label: key,
        value: key,
        children: Array.isArray(value)
          ? value.map((item) => ({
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
  getSubject()
  const hasQueryState =
    history.state.returnKeepQuery ||
    history.state.queryParams ||
    history.state.batchName ||
    history.state.businesstype ||
    history.state.univerityName
  if (hasQueryState) {
    getQuery()
    clearReturnState()
  } else {
    getList()
  }
})
</script>
