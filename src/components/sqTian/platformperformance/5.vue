<template>
  <div>
    <div class="section-title">
      <span>学术会议列表（限填写5项）</span>
      <el-button v-if="!isReadOnly" type="primary" size="small" @click="handleAdd">新增</el-button>
    </div>
    <Table :tableConfig="finalTableConfig" :tableData="tableData" :showIndex="true" pageType="platformperformance"
      @modify="handleEditRow1" @sc="handleDeleteRow1"></Table>
    <p>注：学术、技术委员会会议也需在本表格填写。</p>

    <div class="section-title">
      <span>采纳智库决策列表（限填写10项）</span>
      <el-button v-if="!isReadOnly" type="primary" size="small" @click="handleAdd2">新增</el-button>
    </div>
    <Table :tableConfig="finalTableConfig2" :tableData="tableData2" :showIndex="true" :maxHeight="600"
      pageType="platformperformance" @modify="handleEditRow2" @sc="handleDeleteRow2"></Table>
    <p>注：学术、技术委员会会议也需在本表格填写。</p>
    <Dialog v-if="isDialog" width="90%" :title="dialogTitle" :formConfig="currentFormConfig" :formData="tableFormData"
      :rules="tableRules" @close="cancelForm" @submit="submitForm"></Dialog>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit"> 暂存本页 </el-button>
      <el-button type="success" size="small" @click="submit2"> 提交本页 </el-button>
      <el-button plain size="small" @click="router.back()"> 关闭 </el-button>
    </div>
  </div>
</template>
<script setup>
import { updateAnnualPerformance, getAnnualPerformanceShow } from '@/api/platform/annualperformance'
import Table from '@/components/CustomTable/index.vue'
import Dialog from '@/components/CustomDialog/index.vue'
const { proxy } = getCurrentInstance()
const router = useRouter()
const props = defineProps({
  projectData: {
    type: Object,
    default: () => { }
  },
  isReadOnly: {
    type: Boolean,
    default: false
  },
  appid: {
    type: Number,
    default: null
  }
})
const emit = defineEmits(['setData'])
const tableData = ref([])
const tableConfig = [
  { label: '会议名称', prop: '会议名称', type: 'input' },
  { label: '举办时间', prop: '举办时间', type: 'date' },
  { label: '会议内容', prop: '会议内容', type: 'input' },
  { label: '参会单位数', prop: '参会单位数', type: 'input' },
  { label: '类别', prop: '类别', type: 'input' },
  { label: '主办/承办', prop: '主办_承办', type: 'input' }
]
const tableData2 = ref([])
const tableConfig2 = [
  { label: '批示/报告名称', prop: '批示_报告名称', type: 'input' },
  { label: '时间', prop: '时间', type: 'date' },
  { label: '批示人/采纳单位', prop: '批示人_采纳单位', type: 'input' },
  { label: '成果落实执行情况及影响', prop: '成果落实执行情况及影响', type: 'input' }
]

// 操作列配置
const editActionColumn = { label: '操作', slot: 'cz', minWidth: 180, fixed: 'right' }
const finalTableConfig = computed(() => [...tableConfig, ...(props.isReadOnly ? [] : [editActionColumn])])
const finalTableConfig2 = computed(() => [...tableConfig2, ...(props.isReadOnly ? [] : [editActionColumn])])

// ====== 弹框相关状态 ======
const isDialog = ref(false)
const dialogTitle = ref('')
const currentFormConfig = ref([])
const tableFormData = ref({})
const tableRules = ref({})
const editingTable = ref('')
const editingIndex = ref(-1)

// 弹框表单配置 - 学术会议
const dialogFormConfig1 = [
  { label: '会议名称', key: '会议名称', type: 'input' },
  { label: '举办时间', key: '举办时间', type: 'time', width: '100%' },
  { label: '会议内容', key: '会议内容', type: 'input' },
  { label: '参会单位数', key: '参会单位数', type: 'input' },
  { label: '类别', key: '类别', type: 'input' },
  { label: '主办/承办', key: '主办_承办', type: 'input' }
]
const dialogRules1 = {
  会议名称: [{ required: true, message: '请输入会议名称' }],
  举办时间: [{ required: true, message: '请选择举办时间' }],
  会议内容: [{ required: true, message: '请输入会议内容' }],
  参会单位数: [{ required: true, message: '请输入参会单位数' }],
  类别: [{ required: true, message: '请输入类别' }],
  '主办_承办': [{ required: true, message: '请输入主办/承办' }]
}

// 弹框表单配置 - 采纳智库决策
const dialogFormConfig2 = [
  { label: '批示/报告名称', key: '批示_报告名称', type: 'input' },
  { label: '时间', key: '时间', type: 'time', width: '100%' },
  { label: '批示人/采纳单位', key: '批示人_采纳单位', type: 'input' },
  { label: '成果落实执行情况及影响', key: '成果落实执行情况及影响', type: 'input' }
]
const dialogRules2 = {
  '批示_报告名称': [{ required: true, message: '请输入批示/报告名称' }],
  时间: [{ required: true, message: '请选择时间' }],
  '批示人_采纳单位': [{ required: true, message: '请输入批示人/采纳单位' }],
  '成果落实执行情况及影响': [{ required: true, message: '请输入成果落实执行情况及影响' }]
}

function openDialog(table, index, data) {
  editingTable.value = table
  editingIndex.value = index
  if (table === 'table1') {
    dialogTitle.value = index === -1 ? '新增学术会议' : '编辑学术会议'
    currentFormConfig.value = dialogFormConfig1
    tableRules.value = dialogRules1
  } else {
    dialogTitle.value = index === -1 ? '新增采纳智库决策' : '编辑采纳智库决策'
    currentFormConfig.value = dialogFormConfig2
    tableRules.value = dialogRules2
  }
  const row = { ...data }
  tableFormData.value = row
  isDialog.value = true
}

function cancelForm() {
  isDialog.value = false
  editingTable.value = ''
  editingIndex.value = -1
  tableFormData.value = {}
  currentFormConfig.value = []
  tableRules.value = {}
}

function submitForm(data) {
  if (editingTable.value === 'table1') {
    if (editingIndex.value === -1) {
      tableData.value.push({ ...data })
    } else {
      tableData.value[editingIndex.value] = { ...data }
    }
  } else {
    if (editingIndex.value === -1) {
      tableData2.value.push({ ...data })
    } else {
      tableData2.value[editingIndex.value] = { ...data }
    }
  }
  cancelForm()
}

// 表格1 - 新增
function handleAdd() {
  if (tableData.value.length >= 5) {
    proxy.$modal.msgWarning('最多添加5项')
    return
  }
  openDialog('table1', -1, {})
}
// 表格1 - 编辑行
function handleEditRow1(row, index) {
  openDialog('table1', index, row)
}
// 表格1 - 删除行
async function handleDeleteRow1(row, index) {
  try {
    if (tableData.value.length <= 1) {
      proxy.$modal.msgWarning('最少保留1项')
      return
    }
    const isEmpty = Object.values(row).every((item) => item == null || item === '')
    if (isEmpty) {
      tableData.value.splice(index, 1)
    } else {
      await proxy.$modal.confirm({ content: '是否删除该项' })
      tableData.value.splice(index, 1)
    }
  } catch (error) { }
}

// 表格2 - 新增
function handleAdd2() {
  if (tableData2.value.length >= 10) {
    proxy.$modal.msgWarning('最多添加10项')
    return
  }
  openDialog('table2', -1, {})
}
// 表格2 - 编辑行
function handleEditRow2(row, index) {
  openDialog('table2', index, row)
}
// 表格2 - 删除行
async function handleDeleteRow2(row, index) {
  try {
    if (tableData2.value.length <= 1) {
      proxy.$modal.msgWarning('最少保留1项')
      return
    }
    const isEmpty = Object.values(row).every((item) => item == null || item === '')
    if (isEmpty) {
      tableData2.value.splice(index, 1)
    } else {
      await proxy.$modal.confirm({ content: '是否删除该项' })
      tableData2.value.splice(index, 1)
    }
  } catch (error) { }
}

const submit = async () => {
  try {
    const res = await updateAnnualPerformance({
      appid: props.appid,
      formData: {
        学术会议列表: tableData.value,
        采纳智库决策列表: tableData2.value
      }
    })
    if (res.code === 200) {
      proxy.$modal.msgSuccess('暂存成功')
      getData()
    }
  } catch (error) {
    const firstErrorField = document.querySelector('.el-form-item.is-error')
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }
}

async function submit2() {
  try {
    const res = await updateAnnualPerformance({
      appid: props.appid,
      formData: {
        学术会议列表: tableData.value,
        采纳智库决策列表: tableData2.value
      }
    })
    if (res.code === 200) {
      proxy.$modal.msgSuccess('提交成功')
      getData()
    }
  } catch (error) {
    const firstErrorField = document.querySelector('.el-form-item.is-error')
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }
}
async function getData() {
  try {
    const res = await getAnnualPerformanceShow({ appid: props.appid, batchid: history.state.batchid, businessid: history.state.businessId })
    if (res.code === 200) {
      emit('setData', res.data.data)
    }
  } catch (error) { }
}

const setData = (data) => {
  if (data.学术会议列表) {
    tableData.value = data.学术会议列表
  }
  if (data.采纳智库决策列表) {
    tableData2.value = data.采纳智库决策列表
  }
}

watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      setData(newVal)
    }
  },
  { immediate: true }
)
</script>
<style lang="scss" scoped>
.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;

  .el-button {
    margin-left: 20px;
  }
}
</style>
