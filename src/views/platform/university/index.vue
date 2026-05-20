<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch">
      <el-form-item label="学校名称" prop="name">
        <el-input v-model="queryParams.name" placeholder="请输入学校" clearable @keyup.enter="handleQuery" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" size="small" plain icon="plus" @click="handleAdd"
          v-hasPermi="['platform:university:add']">
          {{ $t('btn.add') }}
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" size="small" plain icon="edit" :disabled="single" @click="handleUpdate"
          v-hasPermi="['platform:university:edit']">
          {{ $t('btn.edit') }}
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" size="small" plain icon="delete" :disabled="multiple" @click="handleDelete"
          v-hasPermi="['platform:university:remove']">
          {{ $t('btn.delete') }}
        </el-button>
      </el-col>
      <right-toolbar :showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" stripe :data="universityList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="序号" type="index" min-width="50" align="center" />
      <el-table-column label="学校" align="center" min-width="120" prop="name" />
      <el-table-column label="学校标识码" align="center" min-width="120" prop="universitycode" />
      <el-table-column label="学校类型" align="center" min-width="120" prop="universitytype" />
      <el-table-column label="学校级别" align="center" min-width="120" prop="universitylevel" />
      <el-table-column label="主校区所在地" align="center" min-width="120" prop="location" />
      <el-table-column label="管理部门" align="center" min-width="120" prop="superior" />
      <el-table-column prop="isEnabled" label="状态" align="center">
        <template #default="{ row }">
          <el-tag disable-transitions :type="row.isEnabled ? 'success' : 'danger'">
            {{ row.isEnabled ? "正常" : "停用" }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="160">
        <template #default="scope">
          <el-button size="small" type="primary" link icon="edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['platform:university:edit']">
            {{ $t('btn.edit') }}
          </el-button>
          <el-button size="small" type="danger" link icon="delete" @click="handleDelete(scope.row)"
            v-hasPermi="['platform:university:remove']">
            {{ $t('btn.delete') }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList" />

    <el-dialog :title="title" v-model="open" width="90%" append-to-body>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="学校" prop="name">
          <el-input v-model="form.name" placeholder="请输入学校" />
        </el-form-item>
        <el-form-item label="学校编码" prop="universitycode">
          <el-input v-model="form.universitycode" placeholder="请输入学校编码" />
        </el-form-item>
        <el-form-item label="主校区所在地" prop="location">
          <el-input v-model="form.location" placeholder="请输入主校区所在地" />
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

<script setup name="university">
import { listuniversity, getuniversity, adduniversity, updateuniversity } from '@/api/platform/university'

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
const universityList = ref([])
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
    universitycode: [{ required: true, message: '编码不能为空', trigger: 'blur' }],
  }
})
const formRef = ref()
const { form, rules } = toRefs(state)
const { proxy } = getCurrentInstance()

/** 查询参数列表 */
function getList() {
  loading.value = true
  listuniversity(proxy.addDateRange(queryParams, dateRange.value)).then((response) => {
    universityList.value = response.data.result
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
    universityId: undefined,
    name: undefined,
    universitycode: undefined,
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
  ids.value = selection.map((item) => item.universityId)
  single.value = selection.length != 1
  multiple.value = !selection.length
}
/** 修改按钮操作 */
function handleUpdate(row) {
  reset()
  const universityId = row.universityId || ids.value
  getuniversity(universityId).then((response) => {
    form.value = response.data
    open.value = true
    title.value = '修改参数'
  })
}
/** 提交按钮 */
function submitForm() {
  proxy.$refs['formRef'].validate((valid) => {
    if (valid) {
      if (form.value.universityId != undefined) {
        updateuniversity(form.value).then((response) => {
          proxy.$modal.msgSuccess('修改成功')
          open.value = false
          getList()
        })
      } else {
        adduniversity(form.value).then((response) => {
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
  const universityIds = row.universityId || ids.value
  proxy
    .$confirm('是否确认删除参数编号为"' + universityIds + '"的数据项？')
    .then(function () {
      return deluniversity(universityIds)
    })
    .then(() => {
      getList()
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => { })
}
getList()
</script>
