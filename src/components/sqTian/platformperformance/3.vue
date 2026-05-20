<template>
  <div>
    <div class="section-title">
      <span>知识产权列表（限填写10项）</span>
      <el-button v-if="!isReadOnly" type="primary" size="small" @click="handleAdd">新增</el-button>
    </div>
    <Table :tableConfig="finalTableConfig" :tableData="tableData" :showIndex="true" :maxHeight="600"
      pageType="platformperformance" @modify="handleEditRow1" @sc="handleDeleteRow1"></Table>
    <p>注：
      1."知识产权"部分统计范围包括发明专利、实用新型、外观设计、软件著作权、动植物新品种权、集成电路布图设计权、国际专利、新药证书等。
      2. 国防专利纳入发明专利统计。
      3.仅填写申请公告日或授权公告日在2024年11月13日-2025年7月31日间的知识产权；证号填相应证书的编号。</p>

    <div class="section-title">
      <span>制定标准/工法列表（限填写5项）</span>
      <el-button v-if="!isReadOnly" type="primary" size="small" @click="handleAdd2">新增</el-button>
    </div>
    <Table :tableConfig="finalTableConfig2" :tableData="tableData2" :showIndex="true" pageType="platformperformance"
      @modify="handleEditRow2" @sc="handleDeleteRow2"></Table>
    <p>
      注：
      1."标准"统计范围包括国家标准、行业标准、地方标准、企业标准四项；"工法"统计范围包括国家工法、省级工法、企业工法。
      2.只填写由本平台参与起草或平台人员参加起草的已经颁布的标准，与平台没有关系的不计入。
      3."平台作用"填写"主持"或"参与"。</p>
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
  { label: '知识产权名称', prop: '知识产权名称', type: 'input' },
  { label: '类别', prop: '类别', type: 'input' },
  { label: '权属单位', prop: '权属单位', type: 'input' },
  { label: '授权人', prop: '授权人', type: 'input' },
  { label: '申请公告日', prop: '申请公告日', type: 'date' },
  { label: '授权公告日', prop: '授权公告日', type: 'date' },
  { label: '证号', prop: '证号', type: 'input' }
]
const tableData2 = ref([])
const tableConfig2 = [
  { label: '标准/工法名称', prop: '标准_工法名称', type: 'input' },
  { label: '标准/工法范围', prop: '标准_工法范围', type: 'input' },
  { label: '标准/工法', prop: '标准_工法', type: 'input' },
  { label: '编号', prop: '编号', type: 'input' },
  { label: '起草单位及排序', prop: '起草单位及排序', type: 'input' },
  { label: '起草人及排序', prop: '起草人及排序', type: 'input' },
  { label: '平台作用', prop: '平台作用', type: 'input' },
  { label: '颁布日期', prop: '颁布日期', type: 'date' }
]

// 操作列配置
const editActionColumn = { label: '操作', slot: 'cz', width: 130, fixed: 'right' }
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

// 弹框表单配置 - 知识产权
const dialogFormConfig1 = [
  { label: '知识产权名称', key: '知识产权名称', type: 'input' },
  { label: '类别', key: '类别', type: 'input' },
  { label: '权属单位', key: '权属单位', type: 'input' },
  { label: '授权人', key: '授权人', type: 'input' },
  { label: '申请公告日', key: '申请公告日', type: 'time', width: '100%' },
  { label: '授权公告日', key: '授权公告日', type: 'time', width: '100%' },
  { label: '证号', key: '证号', type: 'input' }
]
const dialogRules1 = {
  知识产权名称: [{ required: true, message: '请输入知识产权名称' }],
  类别: [{ required: true, message: '请输入类别' }],
  权属单位: [{ required: true, message: '请输入权属单位' }],
  授权人: [{ required: true, message: '请输入授权人' }],
  申请公告日: [{ required: true, message: '请选择申请公告日' }],
  授权公告日: [{ required: true, message: '请选择授权公告日' }],
  证号: [{ required: true, message: '请输入证号' }]
}

// 弹框表单配置 - 制定标准/工法
const dialogFormConfig2 = [
  { label: '标准/工法名称', key: '标准_工法名称', type: 'input' },
  { label: '标准/工法范围', key: '标准_工法范围', type: 'input' },
  { label: '标准/工法', key: '标准_工法', type: 'input' },
  { label: '编号', key: '编号', type: 'input' },
  { label: '起草单位及排序', key: '起草单位及排序', type: 'input' },
  { label: '起草人及排序', key: '起草人及排序', type: 'input' },
  { label: '平台作用', key: '平台作用', type: 'input' },
  { label: '颁布日期', key: '颁布日期', type: 'time', width: '100%' }
]
const dialogRules2 = {
  '标准_工法名称': [{ required: true, message: '请输入标准/工法名称' }],
  '标准_工法范围': [{ required: true, message: '请输入标准/工法范围' }],
  '标准_工法': [{ required: true, message: '请输入标准/工法' }],
  编号: [{ required: true, message: '请输入编号' }],
  '起草单位及排序': [{ required: true, message: '请输入起草单位及排序' }],
  '起草人及排序': [{ required: true, message: '请输入起草人及排序' }],
  平台作用: [{ required: true, message: '请输入平台作用' }],
  颁布日期: [{ required: true, message: '请选择颁布日期' }]
}

function openDialog(table, index, data) {
  editingTable.value = table
  editingIndex.value = index
  if (table === 'table1') {
    dialogTitle.value = index === -1 ? '新增知识产权' : '编辑知识产权'
    currentFormConfig.value = dialogFormConfig1
    tableRules.value = dialogRules1
  } else {
    dialogTitle.value = index === -1 ? '新增标准/工法' : '编辑标准/工法'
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
  if (tableData.value.length >= 10) {
    proxy.$modal.msgWarning('最多添加10项')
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
  if (tableData2.value.length >= 5) {
    proxy.$modal.msgWarning('最多添加5项')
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
      FormData: {
        知识产权列表: tableData.value,
        制定标准_工法列表: tableData2.value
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
        知识产权列表: tableData.value,
        制定标准_工法列表: tableData2.value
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
  if (data.知识产权列表) {
    tableData.value = data.知识产权列表
  }
  if (data.制定标准_工法列表) {
    tableData2.value = data.制定标准_工法列表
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
