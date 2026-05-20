<template>
  <!-- 平台验收审核(学校) -->
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true">
      <el-form-item label="关键字" prop="keyword">
        <el-input v-model="queryParams.keyword" placeholder="平台名称、依托单位、平台负责人" style="width: 200px" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择状态" style="width: 200px" clearable>
          <el-option label="已填写" value="已填写" />
          <el-option label="已提交" value="已提交" />
          <el-option label="学校审核通过" value="学校审核通过" />
          <el-option label="学校退回修改" value="学校退回修改" />
          <el-option label="学校审核不通过" value="学校审核不通过" />
          <el-option label="教育厅审核通过" value="教育厅审核通过" />
          <el-option label="教育厅退回修改" value="教育厅退回修改" />
          <el-option label="教育厅审核不通过" value="教育厅审核不通过" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button icon="refresh" size="small" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
      </el-form-item>
    </el-form>
    <el-table stripe :data="dataList">
      <el-table-column prop="name" label="平台名称" align="center" min-width="180">
        <template #default="{ row }">
          <el-link type="primary" @click="viewDetail(row)">{{ row.name }}</el-link>
        </template>
      </el-table-column>
      <el-table-column prop="platform" label="平台类别" align="center" min-width="140" />
      <el-table-column prop="relyuniversity" label="依托单位" align="center" min-width="100" />
      <el-table-column prop="username" label="平台负责人" align="center" min-width="80" />
      <el-table-column label="状态" align="center" min-width="140">
        <template #default="{ row }">
          <el-tag :type="stateType(row.plstatus)">{{ row.plstatus }} </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="420" fixed="right">
        <template #default="{ row }">
          <el-button v-if="row.plstatus === '教育厅退回修改'" size="small" type="info" plain
            @click="handleReturnComments(row)">查看教育厅退回意见</el-button>
          <el-button size="small" type="success" plain :disabled="isPass(row)" @click="handlePass(row)">通过</el-button>
          <el-button size="small" type="warning" plain :disabled="isReturn(row)"
            @click="handleReturn(row)">退回修改</el-button>
          <el-button size="small" type="danger" plain :disabled="isReject(row)"
            @click="handleReject(row)">不通过</el-button>
          <el-button size="small" type="primary" plain :disabled="isComments(row)"
            @click="handleComments(row)">审核意见</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList" />
    <el-dialog v-model="dialogVisible" title="教育厅退回意见" width="50%">
      <p style="font-size: 16px;">{{ returnComments }}</p>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="dialogVisible = false">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { listUniApi, passApi, returnApi, rejectApi } from '@/api/platform/placceptance'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
const { proxy } = getCurrentInstance()
const router = useRouter()
const queryForm = ref(null)
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
function stateType(state) {
  const stateMap = {
    已填写: 'primary',
    已提交: 'success',
    学校审核通过: 'success',
    学校退回修改: 'warning',
    学校审核不通过: 'danger',
    教育厅审核通过: 'success',
    教育厅退回修改: 'warning',
    教育厅审核不通过: 'danger'
  }
  return stateMap[state]
}
// 审核意见按钮
function isComments(row) {
  return (row.plstatus != '教育厅审核通过' && row.plstatus != '教育厅审核不通过') || row.comment === null
}
// 查看教育厅退回意见
const returnComments = ref('')
const dialogVisible = ref(false)
function handleReturnComments(row) {
  dialogVisible.value = true
  returnComments.value = row.result
}
// 点击审核意见按钮
async function handleComments(row) {
  ElMessageBox.alert(`<p>评审意见：${row.comment}</p><p>评审结果：${row.plstatus}</p>`, {
    dangerouslyUseHTMLString: true
  }).catch(() => { })
}
// 点击平台名称查看
function viewDetail(row) {
  const { platform } = row
  if (platform === '高校应用技术研发中心') {
    router.push({
      path: '/R&DCenter',
      state: {
        form: '/pl/placceptance/plmanage',
        platform: row.platform,
        isReadOnly: true,
        id: row.id
      }
    })
  } else if (platform === '高等学校人文社会科学重点研究基地') {
    router.push({
      path: '/researchBase',
      state: {
        form: '/pl/placceptance/plmanage',
        platform: row.platform,
        isReadOnly: true,
        id: row.id
      }
    })
  } else {
    router.push({
      path: '/InnovationCenter',
      state: {
        form: '/pl/placceptance/plmanage',
        platform: row.platform,
        isReadOnly: true,
        id: row.id
      }
    })
  }
}
// 搜索按钮操作
function handleQuery() {
  queryParams.pageNum = 1
  getList()
}
// 重置按钮操作
function resetQuery() {
  proxy.resetForm('queryForm')
  handleQuery()
}
// 是否通过
function isPass(row) {
  return row.plstatus != '已提交'
}
// 是否退回修改
function isReturn(row) {
  return row.plstatus != '已提交'
}
// 是否不通过
function isReject(row) {
  return row.plstatus != '已提交'
}
// 通过
async function handlePass(row) {
  try {
    await ElMessageBox.confirm('确定要通过吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    const res = await passApi({ id: row.id })
    if (res.code === 200) {
      ElMessage.success('通过成功')
      getList()
    }
  } catch (error) { }
}
// 退回修改
async function handleReturn(row) {
  try {
    await ElMessageBox.confirm('确定要退回修改吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    const res = await returnApi({ id: row.id })
    if (res.code === 200) {
      ElMessage.success('退回成功')
      getList()
    }
  } catch (error) { }
}
// 不通过
async function handleReject(row) {
  try {
    await ElMessageBox.confirm('确定要不通过吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    const res = await rejectApi({ id: row.id })
    if (res.code === 200) {
      ElMessage.success('不通过成功')
      getList()
    }
  } catch (error) { }
}
const total = ref(0)
const dataList = ref([{}])
// 查询列表
function getList() {
  listUniApi(queryParams).then((response) => {
    dataList.value = response.data.result
    total.value = response.data.totalNum
  })
}
onMounted(() => {
  getList()
})
</script>
<style lang="scss" scoped>
.search-form {
  margin-bottom: 10px;

  .el-form-item {
    margin: 0;
  }
}
</style>
