<template>
  <div class="app-container">
    <div v-if="!batchDetailOpen">
      <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch">
        <el-form-item label="申报批次" prop="name">
          <el-input v-model="queryParams.name" placeholder="申报批次" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
          <el-button icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
        </el-form-item>
      </el-form>
      <el-row :gutter="10" class="mb8">
        <el-col :span="1.5">
          <el-button type="primary" size="small" plain icon="plus" @click="handleAdd" v-hasPermi="['platform:batch:add']">{{
            $t('btn.add')
          }}</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button type="success" size="small" plain icon="edit" :disabled="single" @click="handleUpdate" v-hasPermi="['platform:batch:edit']">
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
            v-hasPermi="['platform:batch:delete']">
            {{ $t('btn.delete') }}
          </el-button>
        </el-col>
        <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
      </el-row>

      <el-table :data="batchList">
        <el-table-column prop="name" label="申报批次" align="center" min-width="220" />
        <el-table-column prop="batchstartdate" label="申请书开始时间" align="center" min-width="100">
          <template #default="scope">
            {{ formatDate(scope.row.batchstartdate) }}
          </template>
        </el-table-column>
        <el-table-column prop="batchenddate" label="申请书结束时间" align="center" min-width="100">
          <template #default="scope">
            {{ formatDate(scope.row.batchenddate) }}
          </template>
        </el-table-column>
        <el-table-column prop="signstartdate" label="任务书开始时间" align="center" min-width="100">
          <template #default="scope">
            {{ null }}
          </template>
        </el-table-column>
        <el-table-column prop="signenddate" label="任务书结束时间" align="center" min-width="100">
          <template #default="scope">
            {{ null }}
          </template>
        </el-table-column>
        <el-table-column prop="isreview" label="评审" align="center" min-width="80">
          <template #default="scope">
            {{ scope.row.isreview ? scope.row.reviewmethod : '否' }}
          </template>
        </el-table-column>
        <el-table-column label="状态" align="center" prop="isEnabled" min-width="60">
          <template #default="scope">
            <el-tag disable-transitions :type="scope.row.isEnabled ? 'success' : 'danger'">
              {{ scope.row.isEnabled ? '正常' : '停用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" min-width="240">
          <template #default="scope">
            <el-button
              link
              :type="scope.row.isEnabled ? 'warning' : 'info'"
              size="small"
              :icon="scope.row.isEnabled ? 'close' : 'check'"
              @click="handleEnabled(scope.row)"
              v-hasPermi="['platform:batch:indi']">
              {{ scope.row.isEnabled ? '禁用' : '发布' }}
            </el-button>
            <el-button link type="primary" size="small" icon="edit" @click="handleUpdate(scope.row)" v-hasPermi="['platform:batch:edit']">
              {{ $t('btn.edit') }}
            </el-button>
            <el-button link type="success" size="small" icon="grid" @click="handleBatch(scope.row)" v-hasPermi="['platform:batch:indi']">
              {{ $t('btn.batch') }}
            </el-button>
            <el-button type="danger" link size="small" icon="delete" @click="handleDelete(scope.row)" v-hasPermi="['platform:batch:delete']">
              {{ $t('btn.delete') }}
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getList" />
    </div>
    <!-- 指标 -->
    <div v-else class="batch-detail-container">
      <h3 class="section-title">
        <span> 批次名称：{{ currentBatch.name }} </span>
        <el-button size="small" class="button" plain @click="handleBack" style="float: right">返回</el-button>
      </h3>
      <!-- 导入 -->
      <el-button type="info" size="small" plain icon="Upload" @click="handleImport">
        {{ $t('btn.import') }}
      </el-button>
      <!-- 导出 -->
      <el-button type="warning" size="small" plain icon="Download" @click="handleExport">
        {{ $t('btn.export') }}
      </el-button>
      <div class="table-section" style="margin-top: 10px">
        <el-table :data="batchDetailList" stripe border style="width: 100%" max-height="500" @selection-change="handleSelectionChange">
          <el-table-column type="selection" width="55" align="center" />
          <el-table-column label="序号" type="index" width="60" align="center" />
          <el-table-column prop="universityName" label="学校名称" min-width="200" align="center" />
          <el-table-column
            v-for="(businessName, index) in businessNameList"
            :key="index"
            :prop="businessName"
            :label="businessName"
            min-width="150"
            align="center">
            <template #default="scope">
              {{ scope.row.assignedNumbers[businessName] === null ? '-' : scope.row.assignedNumbers[businessName] }}
            </template>
          </el-table-column>
          <el-table-column label="操作" min-width="160" align="center" fixed="right">
            <template #default="scope">
              <el-button link type="primary" icon="edit" size="small" @click="handleEdit(scope.row)" v-hasPermi="['platform:batch:edit']">
                编辑
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
    <!-- 添加或修改批次对话框 -->
    <el-dialog :title="title" v-model="open" width="90%" :close-on-click-modal="false" @close="reset">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="项目批次名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入项目批次名称" />
        </el-form-item>
        <el-form-item label="是否需要评审" prop="isreview">
          <el-select v-model="form.isreview" placeholder="请选择是否需要评审" style="width: 100%" filterable>
            <el-option label="是" :value="true" />
            <el-option label="否" :value="false" />
          </el-select>
        </el-form-item>
        <el-form-item label="评审方式" prop="reviewmethod" v-if="form.isreview">
          <el-select v-model="form.reviewmethod" placeholder="请选择评审方式" style="width: 100%">
            <el-option label="会议评审" value="会议评审" />
            <el-option label="网络评审" value="网络评审" />
          </el-select>
        </el-form-item>
        <el-form-item label="是否全部学校填报" prop="isall">
          <el-radio-group v-model="form.isall">
            <el-radio :label="true" :value="true">是</el-radio>
            <el-radio :label="false" :value="false">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-show="!form.isall" label="需填报的学校列表">
          <el-select v-model="form.respnseuniversitys" placeholder="请选择学校列表" style="width: 100%" filterable multiple>
            <el-option v-for="item in schoolList" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>

        <el-form-item label="申请书开始时间" prop="batchstartdate">
          <el-date-picker v-model="form.batchstartdate" type="date" placeholder="请选择申请书开始时间" style="width: 100%" format="YYYY-MM-DD" />
        </el-form-item>
        <el-form-item label="申请书结束时间" prop="batchenddate">
          <el-date-picker v-model="form.batchenddate" type="date" placeholder="请选择申请书结束时间" style="width: 100%" format="YYYY-MM-DD" />
        </el-form-item>
        <el-form-item label="任务书开始时间" prop="signstartdate">
          <el-date-picker v-model="form.signstartdate" type="date" placeholder="请选择任务书开始时间" style="width: 100%" format="YYYY-MM-DD" />
        </el-form-item>
        <el-form-item label="任务书结束时间" prop="signenddate">
          <el-date-picker v-model="form.signenddate" type="date" placeholder="请选择任务书结束时间" style="width: 100%" format="YYYY-MM-DD" />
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
    <!-- 编辑批次详情对话框 -->
    <el-dialog title="编辑批次详情" v-model="editDetailOpen" width="80%" body-class="edit-detail-body">
      <el-form ref="editDetailFormRef" :model="editDetailForm" label-width="auto" label-position="left">
        <el-form-item label="学校名称">
          <el-input v-model="editDetailForm.universityName" disabled />
        </el-form-item>
        <el-form-item
          v-for="(businessName, index) in businessNameList"
          :key="index"
          :label="businessName"
          :prop="'assignedNumbers.' + businessName">
          <el-input-number
            v-model="editDetailForm.assignedNumbers[businessName]"
            :min="0"
            :precision="0"
            style="width: 100%"
            placeholder="请输入数量" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button text @click="cancelEditDetail">取消</el-button>
        <el-button type="primary" @click="submitEditDetail">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import {
  listbatch,
  delbatch,
  addbatch,
  updatebatch,
  api1,
  api2,
  importbatch,
  exportbatch,
  disablepublish,
  alluniversity
} from '@/api/platform/batch'

const { proxy } = getCurrentInstance()
const single = ref(true)
const multiple = ref(true)
// 显示搜索条件
const showSearch = ref(true)
// 总条数
const total = ref(0)
// 批次表格数据
const batchList = ref([])
// 弹出层标题
const title = ref('')
// 是否显示弹出层
const open = ref(false)
const selectedRows = ref([])
// 批次详情相关
const batchDetailOpen = ref(false)
const batchDetailList = ref([])
const currentBatch = ref({})
const businessNameList = ref([])
// 批次详情查询参数
const batchDetailQuery = reactive({
  batchId: ''
})
// 编辑详情弹框相关
const editDetailOpen = ref(false)
const editDetailForm = ref({
  universityName: '',
  assignedNumbers: {}
})
const editDetailFormRef = ref(null)
// 查询参数
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10,
  name: undefined
})
// 表单校验
const state = reactive({
  form: {
    isall: true
  },
  rules: {
    name: [{ required: true, message: '批次名称不能为空', trigger: 'blur' }],
    batchstartdate: [{ required: true, message: '申请书开始时间不能为空', trigger: 'blur' }],
    batchenddate: [{ required: true, message: '申请书结束时间不能为空', trigger: 'blur' }],
    signstartdate: [{ required: true, message: '任务书开始时间不能为空', trigger: 'blur' }],
    signenddate: [{ required: true, message: '任务书结束时间不能为空', trigger: 'blur' }]
  }
})
const { form, rules } = toRefs(state)
const schoolList = ref([])
const formRef = ref()
function handleBack() {
  batchDetailOpen.value = false
  selectedRows.value = []
}
function handleImport() {
  // 创建文件输入元素
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.xlsx,.xls'
  input.style.display = 'none'
  // 监听文件选择
  input.onchange = (event) => {
    const file = event.target.files[0]
    if (!file) return
    // 验证文件格式
    const allowedTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
      'application/vnd.ms-excel' // .xls
    ]
    if (!allowedTypes.includes(file.type)) {
      proxy.$modal.msgError('请选择Excel格式的文件(.xlsx或.xls)')
      return
    }
    // 验证文件大小（限制为10MB）
    // const maxSize = 10 * 1024 * 1024 // 10MB
    // if (file.size > maxSize) {
    //   proxy.$modal.msgError('文件大小不能超过10MB')
    //   return
    // }
    // 创建FormData对象
    const formData = new FormData()
    formData.append('file', file)
    formData.append('batchid', currentBatch.value.batchId)
    // 调用导入API
    importbatch(formData)
      .then((response) => {
        if (response.code === 200) {
          proxy.$modal.msgSuccess('导入成功')
          // 重新加载数据
          getBatchDetailList()
        }
      })
      .catch(() => {
        proxy.$modal.msgError('导入失败')
      })
  }
  // 触发文件选择
  document.body.appendChild(input)
  input.click()
  // 清理DOM元素
  setTimeout(() => {
    document.body.removeChild(input)
  }, 100)
}
function handleEnabled(row) {
  const isEnabled = row.isEnabled
  let msg
  isEnabled ? (msg = '禁用成功') : (msg = '发布成功')
  proxy.$modal
    .confirm({ content: '是否' + (isEnabled ? '禁用' : '发布') + '批次？' })
    .then(() => {
      disablepublish({ batchid: row.batchId, isEnabled }).then((response) => {
        if (response.code == 200) {
          proxy.$modal.msgSuccess(msg)
          getList()
        } else {
          proxy.$modal.msgError(response.message)
        }
      })
    })
    .catch(() => {
      return
    })
}
function handleExport() {
  if (selectedRows.value.length == 0) {
    proxy.$modal.msgWarning('请选择要导出的批次')
    return
  }
  // 确保传递正确的参数，包含批次ID
  const exportParams = {
    batchid: currentBatch.value.batchId,
    selectedRows: selectedRows.value
  }

  exportbatch(exportParams)
    .then((response) => {
      // 创建Blob对象
      const blob = new Blob([response.data], {
        type: response.data.type || 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      })
      let filename = '指标.xlsx'
      // 创建下载链接
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      document.body.appendChild(link)
      link.click()

      // 清理
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)

      proxy.$modal.msgSuccess('导出成功')
    })
    .catch((error) => {
      proxy.$modal.msgError('导出失败')
    })
}
/** 查询批次列表 */
function getList() {
  listbatch(queryParams).then((response) => {
    if (response.data) {
      batchList.value = response.data.result || []
      total.value = response.data.totalNum || 0
    } else {
      batchList.value = response.result || []
      total.value = response.totalNum || 0
    }
  })
}
function handleSelectionChange(rows) {
  selectedRows.value = rows
}
/** 查询批次详情列表 */
function getBatchDetailList() {
  api1({ batchid: batchDetailQuery.batchId })
    .then((response) => {
      // 处理返回的数据
      let data = response
      if (data) {
        // 设置表头数组
        if (data.businessName && Array.isArray(data.businessName)) {
          businessNameList.value = data.businessName
        }
        // 设置表格数据 - 使用 schoolIndicators 数组
        if (data.schoolIndicators && Array.isArray(data.schoolIndicators)) {
          batchDetailList.value = data.schoolIndicators
        }
      }
    })
    .catch(() => {
      businessNameList.value = []
      batchDetailList.value = []
    })
}
function cancel() {
  open.value = false
  reset()
}
// 表单重置
function reset() {
  proxy.resetForm('formRef')
  form.value = {}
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
  form.value.isall = true
  open.value = true
  title.value = '添加批次'
}
/** 修改按钮操作 */
function handleUpdate(row) {
  open.value = true
  title.value = '修改批次'
  form.value = { ...row }
  if (row.respnseuniversitys.length > 0) {
    form.value.isall = false
    form.value.universitys = row.respnseuniversitys
  } else {
    form.value.isall = true
  }
}
/** 批次详情按钮操作 */
function handleBatch(row) {
  currentBatch.value = row
  batchDetailQuery.batchId = row.batchId
  batchDetailOpen.value = true
  getBatchDetailList()
}
/** 编辑 */
function handleEdit(row) {
  // 初始化编辑表单数据
  editDetailForm.value = {
    assignedNumbers: { ...row.assignedNumbers },
    universityCode: row.universityCode,
    universityName: row.universityName
  }
  editDetailOpen.value = true
}
/** 取消编辑详情 */
function cancelEditDetail() {
  editDetailOpen.value = false
  editDetailForm.value = {
    universityName: '',
    assignedNumbers: {}
  }
}
/** 提交编辑详情 */
function submitEditDetail() {
  api2({ ...editDetailForm.value, batchid: currentBatch.value.batchId, universityCode: editDetailForm.value.universityCode }).then((response) => {
    if (response.code == 200) {
      proxy.$modal.msgSuccess('修改成功')
      getBatchDetailList()
      editDetailOpen.value = false
    } else {
      proxy.$modal.msgError(response.message)
    }
  })
}
/** 提交按钮 */
function submitForm() {
  proxy.$refs['formRef'].validate((valid) => {
    if (valid) {
      form.value.universitys && delete form.value.universitys

      if (form.value.batchId != undefined) {
        updatebatch({ ...form.value }).then(() => {
          proxy.$modal.msgSuccess('修改成功')
          open.value = false
          getList()
        })
      } else {
        addbatch({ ...form.value }).then(() => {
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
  const batchIds = row.batchId
  proxy.$modal
    .confirm('是否确认删除批次编号为"' + batchIds + '"的数据项?', '警告')
    .then(function () {
      return delbatch(batchIds)
    })
    .then(() => {
      getList()
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => {
      return
    })
}
function formatDate(date) {
  const d = new Date(date)
  return d.toLocaleDateString().replace(/\//g, '-')
}
function getAllUniversity() {
  alluniversity().then((response) => {
    schoolList.value = response.data
  })
}
onMounted(() => {
  getList()
  getAllUniversity()
})
</script>

<style lang="scss" scoped>
:deep(.edit-detail-body) {
  max-height: 460px;
  overflow-y: auto;
}
</style>
