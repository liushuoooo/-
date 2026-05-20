<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch">
      <el-form-item label="平台名称" prop="name">
        <el-input v-model="queryParams.name" placeholder="请输入平台" @keyup.enter="handleQuery" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" size="small" plain icon="plus" @click="handleAdd" v-hasPermi="['platform:business:add']">{{
          $t('btn.add')
        }}</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" size="small" plain icon="edit" :disabled="single" @click="handleUpdate" v-hasPermi="['platform:business:edit']">
          {{ $t('btn.edit') }}
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          size="small"
          plain
          icon="delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['platform:business:delete']">
          {{ $t('btn.delete') }}
        </el-button>
      </el-col>
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table :data="businessList">
      <el-table-column label="序号" type="index" min-width="50" align="center" />
      <el-table-column prop="batchName" label="申报批次" align="center" min-width="180" />
      <el-table-column prop="name" label="平台名称" align="center" min-width="180" />
      <el-table-column prop="funding" label="经费限额" align="center" min-width="180" />
      <el-table-column label="状态" align="center" prop="isEnabled" min-width="60">
        <template #default="scope">
          <el-tag disable-transitions :type="scope.row.isEnabled ? 'success' : 'danger'">
            {{ scope.row.isEnabled ? '正常' : '停用' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="150">
        <template #default="scope">
          <el-button type="primary" link size="small" icon="edit" @click="handleUpdate(scope.row)" v-hasPermi="['platform:business:edit']">
            {{ $t('btn.edit') }}
          </el-button>
          <el-button type="danger" link size="small" icon="delete" @click="handleDelete(scope.row)" v-hasPermi="['platform:business:delete']">
            {{ $t('btn.delete') }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getList" />

    <!-- 添加或修改平台对话框 -->
    <el-dialog :title="title" v-model="open" width="500px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="auto" label-position="right">
        <el-form-item label="申报批次" prop="batchId">
          <el-select v-model="form.batchId" placeholder="请选择批次" style="width: 100%" filterable>
            <el-option v-for="item in batchOptions" :key="item.batchId" :label="item.name" :value="item.batchId"> </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="平台名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入平台名称" />
        </el-form-item>
        <el-form-item label="平台编码" prop="businesscode">
          <el-input v-model="form.businesscode" placeholder="请输入编码" />
        </el-form-item>
        <el-form-item label="表单路径" prop="routepath">
          <el-select v-model="form.routepath" placeholder="请选择表单路径" style="width: 100%">
            <el-option v-for="item in batchPath" :key="item.value" :label="item.name" :value="item.value"> </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="经费限额(万元)" prop="funding">
          <el-input-number v-model="form.funding" placeholder="请输入经费限额" :min="0" :precision="2" :step="0.1" style="width: 100%" />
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

<script setup>
import { allbatch } from '@/api/platform/batch'
import { listbusiness, getbusiness, delbusiness, addbusiness, updatebusiness } from '@/api/platform/business'

const { proxy } = getCurrentInstance()
const single = ref(true)
const multiple = ref(true)
const batchOptions = ref([])
const batchPath = ref([
  {
    name: '产业重大专项',
    value: '/majorSpecialProjects'
  },
  {
    name: '科学研究',
    value: '/scientificResearch'
  },
  {
    name: '重大课题攻关',
    value: '/topicResearchDevelopment'
  },
  {
    name: 'u40',
    value: '/u40'
  }
])
// 显示搜索条件
const showSearch = ref(true)
// 总条数
const total = ref(0)
// 平台表格数据
const businessList = ref([])
// 弹出层标题
const title = ref('')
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
    batchId: [{ required: true, message: '请选择批次', trigger: 'blur' }],
    name: [{ required: true, message: '平台名称不能为空', trigger: 'blur' }],
    routepath: [{ required: true, message: '表单路径不能为空', trigger: 'blur' }],
    funding: [{ required: true, message: '经费限额不能为空', trigger: 'blur' }]
  }
})
const { form, rules } = toRefs(state)
const formRef = ref()
function getList() {
  listbusiness(queryParams).then((response) => {
    businessList.value = response.data.result
    total.value = response.data.totalNum
  })
}
/** 查询批次表 */
function getBatch() {
  allbatch().then((response) => {
    batchOptions.value = response.data
  })
}
function cancel() {
  open.value = false
  form.value = {}
  // proxy.resetForm('formRef')
  formRef.value.clearValidate()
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
/** 新增按钮操作 */
function handleAdd() {
  open.value = true
  title.value = '添加平台'
}
/** 修改按钮操作 */
function handleUpdate(row) {
  const businessId = row.businessId
  getbusiness(businessId).then((response) => {
    form.value = response.data
    open.value = true
    title.value = '修改平台'
  })
}
/** 提交按钮 */
function submitForm() {
  proxy.$refs['formRef'].validate((valid) => {
    if (valid) {
      if (form.value.businessId != undefined) {
        updatebusiness(form.value).then(() => {
          proxy.$modal.msgSuccess('修改成功')
          open.value = false
          getList()
        })
      } else {
        addbusiness(form.value).then(() => {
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
  const businessIds = row.businessId
  proxy.$modal
    .$confirm({content: '是否确认删除平台编号为"' + businessIds + '"的数据项?'})
    .then(function () {
      return delbusiness(businessIds)
    })
    .then(() => {
      getList()
      proxy.$modal.msgSuccess('删除成功')
    })
}
onMounted(() => {
  getList()
  getBatch()
})
</script>
