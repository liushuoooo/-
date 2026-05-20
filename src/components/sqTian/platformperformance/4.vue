<template>
  <div>
    <div class="section-title">
      <span>新增纵向科研项目列表（限填写5项）</span>
      <el-button v-if="!isReadOnly" type="primary" size="small" @click="handleAdd">新增</el-button>
    </div>
    <Table :tableConfig="finalTableConfig" :tableData="tableData" :showIndex="true" pageType="platformperformance"
      @modify="handleEditRow1" @sc="handleDeleteRow1"></Table>
    <p>
      注： 1. 此表仅限填写国家、省部级项目，与本科研平台无关的项目不得填写。
      2."项目来源"填写下达部门。 3."计划类别"按计划、专项、基金的名称据实填写。</p>

    <div class="section-title">
      <span>科研成果转化列表</span>
      <el-button v-if="!isReadOnly" type="primary" size="small" @click="handleAdd2">新增</el-button>
    </div>
    <Table :tableConfig="finalTableConfig2" :tableData="tableData2" :showIndex="true" :maxHeight="600"
      pageType="platformperformance" @modify="handleEditRow2" @sc="handleDeleteRow2"></Table>
    <p>注：技术类别：包含专利权转让、专利许可转让、专有技术使用权转让。</p>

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
const emit = defineEmits(['setData', 'dataChanged'])
const tableData = ref([])
const tableConfig = [
  { label: '项目来源', prop: '项目来源', type: 'input', minWidth: 100 },
  { label: '项目编号', prop: '项目编号', type: 'input', minWidth: 100 },
  { label: '项目名称', prop: '项目名称', type: 'input', minWidth: 100 },
  { label: '计划类别', prop: '计划类别', type: 'input', minWidth: 100 },
  { label: '项目负责人', prop: '项目负责人', type: 'input', minWidth: 100 },
  { label: '起始时间', prop: '起始时间', type: 'date', minWidth: 140 },
  { label: '截止时间', prop: '截止时间', type: 'date', minWidth: 140 },
  { label: '项目经费（万元）', prop: '项目经费', type: 'inputNumber', minWidth: 100 }
]
const tableData2 = ref([])
const tableConfig2 = [
  { label: '项目名称', prop: '项目名称', type: 'input' },
  { label: '转让单位（甲方）', prop: '转让单位', type: 'input' },
  { label: '受让单位（乙方）', prop: '受让单位', type: 'input' },
  { label: '负责人', prop: '负责人', type: 'input' },
  { label: '技术类别', prop: '技术类别', type: 'input' },
  { label: '合同金额（万元）', prop: '合同金额', type: 'inputNumber', minWidth: 80 }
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

// 弹框表单配置 - 纵向科研项目
const dialogFormConfig1 = [
  { label: '项目来源', key: '项目来源', type: 'input' },
  { label: '项目编号', key: '项目编号', type: 'input' },
  { label: '项目名称', key: '项目名称', type: 'input' },
  { label: '计划类别', key: '计划类别', type: 'input' },
  { label: '项目负责人', key: '项目负责人', type: 'input' },
  { label: '起始时间', key: '起始时间', type: 'time', width: '100%' },
  { label: '截止时间', key: '截止时间', type: 'time', width: '100%' },
  { label: '项目经费（万元）', key: '项目经费', type: 'inputNumber', precision: 2, width: '100%' }
]
const dialogRules1 = {
  项目来源: [{ required: true, message: '请输入项目来源' }],
  项目编号: [{ required: true, message: '请输入项目编号' }],
  项目名称: [{ required: true, message: '请输入项目名称' }],
  计划类别: [{ required: true, message: '请输入计划类别' }],
  项目负责人: [{ required: true, message: '请输入项目负责人' }],
  起始时间: [{ required: true, message: '请选择起始时间' }],
  截止时间: [{ required: true, message: '请选择截止时间' }],
  项目经费: [{ required: true, message: '请输入项目经费' }]
}

// 弹框表单配置 - 科研成果转化
const dialogFormConfig2 = [
  { label: '项目名称', key: '项目名称', type: 'input' },
  { label: '转让单位（甲方）', key: '转让单位', type: 'input' },
  { label: '受让单位（乙方）', key: '受让单位', type: 'input' },
  { label: '负责人', key: '负责人', type: 'input' },
  { label: '技术类别', key: '技术类别', type: 'input' },
  { label: '合同金额（万元）', key: '合同金额', type: 'inputNumber', precision: 2, width: '100%' }
]
const dialogRules2 = {
  项目名称: [{ required: true, message: '请输入项目名称' }],
  转让单位: [{ required: true, message: '请输入转让单位' }],
  受让单位: [{ required: true, message: '请输入受让单位' }],
  负责人: [{ required: true, message: '请输入负责人' }],
  技术类别: [{ required: true, message: '请输入技术类别' }],
  合同金额: [{ required: true, message: '请输入合同金额' }]
}

function openDialog(table, index, data) {
  editingTable.value = table
  editingIndex.value = index
  if (table === 'table1') {
    dialogTitle.value = index === -1 ? '新增纵向科研项目' : '编辑纵向科研项目'
    currentFormConfig.value = dialogFormConfig1
    tableRules.value = dialogRules1
  } else {
    dialogTitle.value = index === -1 ? '新增科研成果转化' : '编辑科研成果转化'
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
        新增纵向科研项目列表: tableData.value,
        科研成果转化列表: tableData2.value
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
        新增纵向科研项目列表: tableData.value,
        科研成果转化列表: tableData2.value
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
  if (data.新增纵向科研项目列表) {
    tableData.value = data.新增纵向科研项目列表.map((item) => ({
      ...item,
      项目经费: Number(item.项目经费)
    }))
  }
  if (data.科研成果转化列表) {
    tableData2.value = data.科研成果转化列表.map((item) => ({
      ...item,
      合同金额: Number(item.合同金额)
    }))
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
