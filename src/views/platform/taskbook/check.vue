<!-- 教育厅任务书审核 -->
<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true">
      <el-form-item label="批次" prop="batchName">
        <el-cascader v-model="queryParams.batchName" :options="batchList" placeholder="请选择批次" filterable clearable
          separator="" :show-all-levels="false" />
      </el-form-item>
      <el-form-item label="关键字" prop="keyword">
        <el-input v-model="queryParams.keyword" placeholder="请输入编号、项目名称、申请人" style="width: 200px" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择状态" filterable clearable>
          <el-option label="已填写" value="已填写" />
          <el-option label="已提交" value="已提交" />
          <el-option label="学校审核通过" value="学校审核通过" />
          <el-option label="学校审核不通过" value="学校审核不通过" />
          <el-option label="学校退回修改" value="学校退回修改" />
          <el-option label="教育厅审核通过" value="教育厅审核通过" />
          <el-option label="教育厅退回修改" value="教育厅退回修改" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button icon="refresh" size="small" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
      </el-form-item>
    </el-form>
    <el-table stripe :data="summaryList">
      <el-table-column label="项目编号" align="center" prop="approvalno" min-width="120" />
      <el-table-column label="项目名称" align="center" min-width="260">
        <template #default="{ row }">
          <span v-if="row.approvalno.slice(0, 3) === 'U40'"> {{ row.name }} </span>
          <el-link v-else-if="row.routepath" type="primary" @click="viewTaskBook(row)">{{ row.name
            }}</el-link>
          <span v-else> {{ row.name }} </span>
        </template>
      </el-table-column>
      <el-table-column label="项目类别" align="center" prop="businesstype" min-width="180" />
      <el-table-column label="学校名称" align="center" prop="relyuniversity" min-width="120" />
      <el-table-column label="申请人" align="center" prop="leader" min-width="80" />
      <el-table-column label="教育厅经费" align="center" prop="departmentfunding" min-width="100">
        <template #default="{ row }">
          <span>{{ row.departmentfunding ? row.departmentfunding : '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="年份" align="center" prop="year" min-width="80" />
      <el-table-column label="状态" align="center" min-width="140">
        <template #default="{ row }">
          <el-tag v-if="row.tbstatus && row.batchid != 2" :type="stateTagType(row.tbstatus)">{{ row.tbstatus }}
          </el-tag>
          <el-tag v-else type="success">评审通过,已立项</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="任务书文件" align="center" min-width="100">
        <template #default="{ row }">
          <el-link v-if="row.isStamp" type="primary" @click="viewTaskBookBase64(row)">查看</el-link>
          <span v-else>-</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="160" fixed="right">
        <template #default="{ row }">
          <el-button @click="pass(row)" size="small" type="success" plain :disabled="isPass(row)">通过</el-button>
          <el-button @click="back(row)" size="small" type="warning" plain :disabled="isBack(row)">强制退回</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList" />
    <el-dialog v-model="viewTaskBookBase64Dialog" title="任务书盖章页预览" fullscreen>
      <iframe :src="taskBookBase64" style="width: 100%; height: 90vh;" v-if="taskBookBase64"> </iframe>
    </el-dialog>
  </div>
</template>

<script setup>
import {
  api6,
  taskbookDepartmentOfEducationListApi,
  taskbookDepartmentOfEducationPassApi,
  taskbookDepartmentOfEducationBackApi,
  getTaskBookStampPageApi
} from '@/api/platform/summary'
import { useRouter } from 'vue-router'
const router = useRouter()
const { proxy } = getCurrentInstance()
const batchList = ref([])
const getSubject = async () => {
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
  } catch (error) { }
}
// 状态标签类型
function stateTagType(state) {
  const stateMap = {
    学校审核通过: 'success',
    学校审核不通过: 'danger',
    学校退回修改: 'warning',
    教育厅审核通过: 'success',
    教育厅退回修改: 'warning',
    撤项: 'info'
  }
  return stateMap[state]
}
// 查看任务书
function viewTaskBook(row) {
  const { batchName, keyword, status } = queryParams.value
  const stateData = {
    appid: row.appid,
    tbStatus: row.tbStatus,
    batchid: row.batchId,
    userid: row.userid,
    isReadOnly: true,
    form: '/approval/taskbook/tbcheck'
  }
  if (batchName) {
    stateData.queryBatchName = JSON.stringify(batchName)
  }
  if (keyword) {
    stateData.queryKeyword = keyword
  }
  if (status) {
    stateData.queryStatus = status
  }
  router.push({
    path: row.routepath + 'RwCk',
    state: stateData
  })
}
function base64ToBlob(base64, type = 'application/pdf') {
  const binary = atob(base64)
  const len = binary.length
  const buffer = new Uint8Array(len)
  for (let i = 0; i < len; i++) {
    buffer[i] = binary.charCodeAt(i)
  }
  return new Blob([buffer], { type })
}
// 查看任务书盖章页
const viewTaskBookBase64Dialog = ref(false)
const taskBookBase64 = ref('')
function viewTaskBookBase64(row) {
  const { isStamp } = row
  if (isStamp) {
    getTaskBookStampPageApi({ appid: row.appid }).then((res) => {
      if (res.code === 200) {
        const fileBlob = base64ToBlob(res.data.replace('data:application/pdf;base64,', ''), 'application/pdf')
        taskBookBase64.value = URL.createObjectURL(fileBlob)
        viewTaskBookBase64Dialog.value = true
      }
    })
  } else {
    proxy.$modal.msgWarning('未上传盖章页，无法查看')
  }
}
// 通过按钮是否禁用
function isPass(row) {
  const { tbstatus } = row
  return tbstatus !== '学校审核通过'
}
// 退回按钮是否禁用
function isBack(row) {
  const { tbstatus } = row
  return tbstatus !== '教育厅审核通过' && tbstatus !== '学校审核通过'
}
// 通过
async function pass(row) {
  try {
    await proxy.$modal.confirm({ content: '确定通过吗？' })
    const { appid } = row
    const res = await taskbookDepartmentOfEducationPassApi({ appid })
    if (res.code === 200) {
      proxy.$modal.msgSuccess('审核通过')
      getList()
    }
  } catch (error) { }
}
// 退回
async function back(row) {
  try {
    await proxy.$modal.confirm({ content: '确定退回吗？' })
    const { appid } = row
    const res = await taskbookDepartmentOfEducationBackApi({ appid })
    if (res.code === 200) {
      proxy.$modal.msgSuccess('退回成功')
      getList()
    }
  } catch (error) { }
}
/** 查询参数列表 */
const summaryList = ref([])
const total = ref(0)
const queryParams = ref({
  pageNum: 1,
  pageSize: 10
})
function getList(flag) {
  if (!flag) {
    if (history.state.queryBatchName) {
      queryParams.value.batchName = JSON.parse(history.state.queryBatchName)
    }
    if (history.state.queryKeyword) {
      queryParams.value.keyword = history.state.queryKeyword
    }
    if (history.state.queryStatus) {
      queryParams.value.status = history.state.queryStatus
    }
  }
  taskbookDepartmentOfEducationListApi({
    ...queryParams.value,
    batchName: queryParams.value.batchName?.[0],
    batchName1: queryParams.value.batchName?.[1]
  })
    .then((res) => {
      if (res.code === 200) {
        summaryList.value = res.data.result
        total.value = res.data.totalNum
      }
    })
    .catch(() => { })
}
/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm('queryForm')
  handleQuery()
}
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList('handleClick')
}
onMounted(() => {
  getList()
  getSubject()
})
</script>

<style lang="scss" scoped>
.el-button {
  margin-right: 6px;
}

.mb8 {
  background-color: rgb(244, 244, 245);
  border-radius: 4px;
  box-sizing: border-box;
  color: rgb(144, 147, 153);
  font-size: 12px;
}
</style>
