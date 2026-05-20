<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="80px">
      <el-form-item label="研究类型" prop="name">
        <el-input v-model="queryParams.name" placeholder="请输入研究类型" clearable @keyup.enter="handleQuery" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" size="small" plain icon="plus" @click="handleAdd"
          v-hasPermi="['platform:researchtype:add']">
          {{ $t('btn.add') }}
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" size="small" plain icon="edit" :disabled="single" @click="handleUpdate"
          v-hasPermi="['platform:researchtype:edit']">
          {{ $t('btn.edit') }}
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" size="small" plain icon="delete" :disabled="multiple" @click="handleDelete"
          v-hasPermi="['platform:researchtype:remove']">
          {{ $t('btn.delete') }}
        </el-button>
      </el-col>
      <right-toolbar :showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" stripe :data="researchtypeList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="序号" type="index" min-width="50" align="center" />
      <el-table-column label="研究类型" align="center" prop="name" />
      <el-table-column prop="isEnabled" label="状态" align="center">
        <template #default="{ row }">
          <el-tag disable-transitions :type="row.isEnabled ? 'success' : 'danger'">
            {{ row.isEnabled ? "正常" : "停用" }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" align="center" prop="createTime" width="180">
        <template #default="scope">
          <span>{{ scope.row.createTime }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="160">
        <template #default="scope">
          <el-button size="small" type="primary" link icon="edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['platform:researchtype:edit']">
            {{ $t('btn.edit') }}
          </el-button>
          <el-button size="small" type="danger" link icon="delete" @click="handleDelete(scope.row)"
            v-hasPermi="['platform:researchtype:remove']">
            {{ $t('btn.delete') }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList" />

    <el-dialog :title="title" v-model="open" width="90%" append-to-body>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="研究类型" prop="name">
          <el-input v-model="form.name" placeholder="请输入研究类型" />
        </el-form-item>
        <el-form-item label="状态" prop="isEnabled">
          <el-switch v-model="form.isEnabled"></el-switch>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button text @click="cancel">{{ $t('btn.cancel') }}</el-button>
        <el-button type="primary" @click="submitForm">{{ $t('btn.submit') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup name="researchtype">
import { listresearchtype, getresearchtype, delresearchtype, addresearchtype, updateresearchtype } from '@/api/platform/researchtype'

// 遮罩层
const loading = ref(true)
// 选中数组
const ids = ref([])
// 非单个禁用
const single = ref(true)
// 非多个禁用
const multiple = ref(true)
// 显示搜索条件
const showSearch = ref(true)
// 总条数
const total = ref(0)
// 参数表格数据
const researchtypeList = ref([])
// 弹出层标题
const title = ref('')
// 是否显示弹出层
const open = ref(false)
// 日期范围
const dateRange = ref([])
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10,
  name: undefined,
})
const state = reactive({
  form: {},
  rules: {
    name: [{ required: true, message: '名称不能为空', trigger: 'blur' }],
  }
})
const formRef = ref()
const { form, rules } = toRefs(state)
const { proxy } = getCurrentInstance()

/** 查询参数列表 */
function getList() {
  loading.value = true
  listresearchtype(proxy.addDateRange(queryParams, dateRange.value)).then((response) => {
    researchtypeList.value = response.data.result
    total.value = response.data.totalNum
    loading.value = false
  })
}
// 取消按钮
function cancel() {
  open.value = false
  reset()
}
// 表单重置
function reset() {
  form.value = {
    researchTypeId: undefined,
    name: undefined,
  }
  proxy.resetForm('formRef')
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
/** 新增按钮操作 */
function handleAdd() {
  reset()
  open.value = true
  title.value = '添加参数'
}
// 多选框选中数据
function handleSelectionChange(selection) {
  ids.value = selection.map((item) => item.researchTypeId)
  single.value = selection.length != 1
  multiple.value = !selection.length
}
/** 修改按钮操作 */
function handleUpdate(row) {
  reset()
  const researchTypeId = row.researchTypeId || ids.value
  getresearchtype(researchTypeId).then((response) => {
    form.value = response.data
    open.value = true
    title.value = '修改参数'
  })
}
/** 提交按钮 */
function submitForm() {
  proxy.$refs['formRef'].validate((valid) => {
    if (valid) {
      if (form.value.researchTypeId != undefined) {
        updateresearchtype(form.value).then((response) => {
          proxy.$modal.msgSuccess('修改成功')
          open.value = false
          getList()
        })
      } else {
        addresearchtype(form.value).then((response) => {
          proxy.$modal.msgSuccess('新增成功')
          open.value = false
          getList()
        })
      }
    }
  })
}
/** 删除按钮操作 */
function handleDelete(row) {
  const researchTypeIds = row.researchTypeId || ids.value
  proxy
    .$confirm('是否确认删除参数编号为"' + researchTypeIds + '"的数据项？')
    .then(function () {
      return delresearchtype(researchTypeIds)
    })
    .then(() => {
      getList()
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => { })
}
getList()
</script>
