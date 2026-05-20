<template>
  <!-- 网评自动分配专家 -->
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch">
      <el-form-item label="平台名称" prop="name">
        <el-input v-model="queryParams.name" @keyup.enter="handleQuery" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button size="small" icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table :data="businessList">
      <el-table-column label="序号" type="index" min-width="50" align="center" />
      <el-table-column prop="batchName" label="申报批次" align="center" min-width="200" />
      <el-table-column prop="name" label="平台名称" align="center" min-width="200" />
      <el-table-column label="状态" align="center" prop="isEnabled" min-width="60">
        <template #default="scope">
          <el-tag disable-transitions :type="scope.row.isEnabled ? 'success' : 'danger'">
            {{ scope.row.isEnabled ? '正常' : '停用' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="项目数" prop="businessCount" align="center" min-width="100"> </el-table-column>
      <el-table-column label="已分配项目数" prop="allocatedCount" align="center" min-width="100"></el-table-column>
      <el-table-column label="已分配专家" prop="expertCount" align="center" min-width="100"> </el-table-column>
      <el-table-column label="操作" align="center" width="120">
        <template #default="scope">
          <el-button
            v-if="scope.row.expertCount > 0"
            size="small"
            type="warning"
            plain
            @click="handleExpert(scope.row)"
            v-hasPermi="['platform:expertnetallocation:auto']">
            已分配专家
          </el-button>
          <el-button
            v-else
            size="small"
            color="#44a0ff"
            plain
            @click="handleUpdate(scope.row, scope.$index)"
            v-hasPermi="['platform:expertnetallocation:auto']">
            开始自动分配
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getList" />
    <el-dialog title="自动分配" v-model="open" width="500px" @close="cancel">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="auto" label-position="top">
        <el-form-item label="分配数量" prop="expertsNum">
          <el-input-number v-model="form.expertsNum" placeholder="请输入分配数量" :min="1" :step="1" :max="5" @change="handleChange" />
        </el-form-item>
        <el-form-item label="是否分配财务专家" prop="isFinancial">
          <el-radio-group v-model="form.isFinancial">
            <el-radio label="是" :value="true">是</el-radio>
            <el-radio label="否" :value="false">否</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button text @click="cancel">{{ $t('btn.cancel') }}</el-button>
        <el-button type="primary" @click="submitForm">{{ $t('btn.submit') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { listbusinessnet, autoAssignExperts } from '@/api/platform/expert'
import { useRouter } from 'vue-router'
const router = useRouter()
const { proxy } = getCurrentInstance()

// 显示搜索条件
const showSearch = ref(true)
// 总条数
const total = ref(0)
// 平台表格数据
const businessList = ref([])
// 是否显示弹出层
const open = ref(false)
// 查询参数
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10,
  name: undefined,
  isEnabled: undefined
})
// 表单校验
const state = reactive({
  form: {},
  rules: {
    expertsNum: [{ required: true, message: '请输入分配数量', trigger: 'blur' }],
    isFinancial: [{ required: true, message: '请选择是否分配财务专家', trigger: 'change' }]
  }
})
const formRef = ref()
const { form, rules } = toRefs(state)
const rowIndex = ref(0)
function cancel() {
  open.value = false
  formRef.value.resetFields()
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
/** 开始自动分配按钮操作 */
function handleUpdate(row, index) {
  open.value = true
  rowIndex.value = index
  form.value = {
    batchid: row.batchId,
    businesstype: row.name,
    businessId: row.businessId,
    businesscode: row.businesscode
  }
}
function handleExpert(row) {
  router.push({ path: history.state.flag ? 'meetingallocation' : 'netallocation', state: { businessId: row.businessId, batchName: row.batchName, name: row.name, reviewstatus: '是' } })
}
/** 提交按钮 */
function submitForm() {
  proxy.$refs['formRef'].validate((valid) => {
    if (valid) {
      autoAssignExperts(form.value).then((response) => {
        if (response.code == 200) {
          listbusinessnet(queryParams).then((response) => {
            businessList.value = response.data.result
            total.value = response.data.totalNum
            open.value = false
            const allocatedCount = businessList.value[rowIndex.value].businessCount
            const num = businessList.value[rowIndex.value].allocatedCount
            const num2 = businessList.value[rowIndex.value].expertCount
            const allstr = allocatedCount > 0 ? `共${allocatedCount}个项目` : '暂无可分配项目'
            const str = num > 0 ? `，已分配${num}个项目` : ''
            const str2 = num2 > 0 ? `，已分配${num2}个专家` : ''
            proxy.$modal.msgSuccess(`${allstr}${str}${str2}`)
          })
        }
      })
    }
  })
}
function handleChange() {
  formRef.value.validateField('expertsNum')
}
function getList() {
  listbusinessnet(queryParams).then((response) => {
    businessList.value = response.data.result
    total.value = response.data.totalNum
  })
}
onMounted(() => {
  getList()
})
</script>
