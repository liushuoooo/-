<template>
  <!-- 平台验收审核(教育厅) -->
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true">
      <el-form-item label="关键字" prop="keyword">
        <el-input v-model="queryParams.keyword" placeholder="平台名称、依托学校、负责人" style="width: 200px" />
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
      <el-table-column prop="universityname" label="所属高校" align="center" min-width="100" />
      <el-table-column prop="relyuniversity" label="依托单位" align="center" min-width="100" />
      <el-table-column prop="username" label="平台负责人" align="center" min-width="80" />
      <el-table-column label="状态" align="center" min-width="140">
        <template #default="{ row }">
          <el-tag :type="stateType(row.plstatus)">{{ row.plstatus }} </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="320" fixed="right">
        <template #default="{ row }">
          <el-button v-if="row.plstatus === '教育厅退回修改'" size="small" type="info" plain
            @click="handleReturnComments(row)">查看退回意见</el-button>
          <el-button size="small" type="success" plain :disabled="isReview(row)"
            @click="handleReview(row)">审核</el-button>
          <el-button size="small" type="warning" plain :disabled="isReturn(row)"
            @click="handleReturn(row)">退回修改</el-button>
          <el-button size="small" type="primary" plain :disabled="isComments(row)"
            @click="handleComments(row)">审核意见</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList" />
    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="50%" @close="handleClose">
      <el-form :model="formData" ref="formRef">
        <el-form-item v-if="dialogTitle == '平台验收审核'" label="是否通过" prop="isReview"
          :rules="[{ required: true, message: '请选择是否通过', trigger: 'change' }]">
          <el-radio-group v-model="formData.isReview">
            <el-radio :value="true">通过</el-radio>
            <el-radio :value="false">不通过</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="dialogTitle == '平台验收审核' || dialogTitle == '退回修改'" label="审核意见" prop="reviewComments"
          :rules="[{ required: true, message: '请输入审核意见', trigger: 'blur' }]">
          <el-input v-model="formData.reviewComments" type="textarea" placeholder="请输入审核意见" :rows="6" />
        </el-form-item>
        <p style="font-size: 16px;" v-if="dialogTitle == '退回意见'">{{ formData.returnComments }}</p>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <template v-if="dialogTitle == '平台验收审核' || dialogTitle == '退回修改'">
            <el-button @click="handleClose">取消</el-button>
            <el-button type="primary" @click="handleSave">保存</el-button>
          </template>
          <template v-else>
            <el-button type="primary" @click="handleClose">确定</el-button>
          </template>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { listJytApi, returnJytApi, auditJytApi } from '@/api/platform/placceptance'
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
    已填写: 'info',
    已提交: 'primary',
    学校审核通过: 'success',
    学校退回修改: 'warning',
    学校审核不通过: 'danger',
    教育厅审核通过: 'success',
    教育厅退回修改: 'warning',
    教育厅审核不通过: 'danger'
  }
  return stateMap[state]
}
// 查看退回意见
function handleReturnComments(row) {
  dialogVisible.value = true
  dialogTitle.value = '退回意见'
  formData.value.returnComments = row.result
}
// 点击平台名称查看
function viewDetail(row) {
  const { platform } = row
  if (platform === '高校应用技术研发中心') {
    router.push({
      path: '/R&DCenter',
      state: {
        form: '/pl/placceptance/plcheck',
        platform: row.platform,
        isReadOnly: true,
        id: row.id
      }
    })
  } else if (platform === '高等学校人文社会科学重点研究基地') {
    router.push({
      path: '/researchBase',
      state: {
        form: '/pl/placceptance/plcheck',
        platform: row.platform,
        isReadOnly: true,
        id: row.id
      }
    })
  } else {
    router.push({
      path: '/InnovationCenter',
      state: {
        form: '/pl/placceptance/plcheck',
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
const formData = ref({})
const dialogVisible = ref(false)
const formRef = ref(null)
const dialogTitle = ref('')
// 审核关闭
function handleClose() {
  dialogVisible.value = false
  proxy.resetForm('formRef')
}
// 审核保存
let rowId = null
let isReviews = 0
async function handleSave() {
  try {
    // 审核
    if (isReviews === 0) {
      await formRef.value.validate()
      const res = await auditJytApi({ id: rowId, comment: formData.value.reviewComments, isReview: formData.value.isReview })
      if (res.code === 200) {
        dialogVisible.value = false
        getList()
      }
    }
    // 退回
    else {
      await formRef.value.validate()
      const res = await returnJytApi({ id: rowId, result: formData.value.reviewComments })
      if (res.code === 200) {
        ElMessage.success('退回成功')
        dialogVisible.value = false
        getList()
      }
    }
  } catch (error) { }
}
// 审核按钮
function isReview(row) {
  return row.plstatus != '学校审核通过'
}
// 退回修改按钮
function isReturn(row) {
  return row.plstatus != '学校审核通过'
}
// 审核意见按钮
function isComments(row) {
  return (row.plstatus != '教育厅审核通过' && row.plstatus != '教育厅审核不通过') || row.comment === null
}
// 点击审核意见按钮
async function handleComments(row) {
  ElMessageBox.alert(`<p>评审意见：${row.comment}</p><p>评审结果：${row.plstatus}</p>`, {
    dangerouslyUseHTMLString: true
  }).catch(() => { })
}
// 点击审核按钮
async function handleReview(row) {
  dialogVisible.value = true
  dialogTitle.value = '平台验收审核'
  rowId = row.id
}
// 退回修改
async function handleReturn(row) {
  try {
    dialogVisible.value = true
    dialogTitle.value = '退回修改'
    rowId = row.id
    isReviews = 1
  } catch (error) { }
}
const total = ref(0)
const dataList = ref([{}])
// 查询列表
function getList() {
  listJytApi(queryParams).then((response) => {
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
