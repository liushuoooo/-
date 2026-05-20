<template>
  <div class="page-container">
    <div>
      <el-descriptions v-if="isReadOnly" size="small" border :column="1" label-width="30%">
        <el-descriptions-item label="年度标志性成果简介">{{ formData.年度标志性成果简介 }}</el-descriptions-item>
      </el-descriptions>
      <el-form v-else ref="formRef" label-position="top" :model="formData">
        <el-form-item :label="isReadOnly ? '' : '年度标志性成果简介'" prop="年度标志性成果简介"
          :rules="{ required: isReadOnly ? false : true, message: '年度标志性成果简介' }">
          <div v-if="isReadOnly" style="white-space: pre-wrap; line-height: 3vh">
            {{ formData.年度标志性成果简介 }}
          </div>
          <el-input v-else type="textarea" v-model="formData.年度标志性成果简介" maxlength="1000" show-word-limit
            placeholder="限填1-2项，包括成果名称，成果关键技术及创新点，国内外同行评价，转化应用情况，经济社会效益等" :autosize="{ minRows: 12, maxRows: 12 }"
            :disabled="isReadOnly" />
        </el-form-item>
      </el-form>
    </div>
    <div class="section-title">
      <span>科研奖励列表</span>
      <el-button v-if="!isReadOnly" type="primary" size="small" @click="handleAdd">新增</el-button>
    </div>
    <Table :tableConfig="finalTableConfig" :tableData="tableData" :showIndex="true" :maxHeight="600"
      pageType="platformperformance" @modify="handleEditRow1" @sc="handleDeleteRow1"></Table>
    <p>注： 1.以上数据均应为2024年11月13日-2025年7月31日新增。
      2.科研奖励仅填写平台固定人员作为国家级奖励额定人员、省部级一等奖前三人、省部级二等奖前二人、省部级三等奖第一人获得的奖励成果。</p>
    <div class="section-title">
      <span>学术论文/著作列表（论文、著作限填写5项）</span>
      <el-button v-if="!isReadOnly" type="primary" size="small" @click="handleAdd2">新增</el-button>
    </div>
    <Table :tableConfig="finalTableConfig2" :tableData="tableData2" :showIndex="true" pageType="platformperformance"
      @modify="handleEditRow2" @sc="handleDeleteRow2"></Table>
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
const formRef = ref(null)
const formData = ref({})
const tableData = ref([])
const tableConfig = [
  {
    label: '获奖项目名称',
    prop: '获奖项目名称',
    type: 'input'
  },
  {
    label: '奖励级别',
    prop: '奖励级别',
    type: 'input'
  },
  {
    label: '评奖单位',
    prop: '评奖单位',
    type: 'input'
  },
  {
    label: '奖励等级',
    prop: '奖励等级',
    type: 'input'
  },
  {
    label: '主持单位',
    prop: '主持单位',
    type: 'input'
  },
  {
    label: '本平台获奖人员及排序',
    prop: '本平台获奖人员及排序',
    type: 'input'
  }
]
const tableData2 = ref([])
const tableConfig2 = [
  {
    label: '论文题目',
    prop: '论文题目',
    type: 'input'
  },
  {
    label: '发表时间',
    prop: '发表时间',
    type: 'date'
  },
  {
    label: '作者姓名及排序',
    prop: '作者姓名及排序',
    type: 'input'
  },
  {
    label: '期刊名称/出版社',
    prop: '期刊名称_出版社',
    type: 'input'
  },
  {
    label: '期、卷、页码/字数（万字）',
    prop: '期_卷_页码_字数',
    type: 'input'
  },
  {
    label: '期刊类别',
    prop: '期刊类别',
    type: 'input'
  },
  {
    label: '期刊分区',
    prop: '期刊分区',
    type: 'input'
  }
]

// 操作列配置
const editActionColumn = { label: '操作', slot: 'cz', minWidth: 180, fixed: 'right' }

// 带操作列的表格配置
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

// 弹框表单配置 - 科研奖励
const dialogFormConfig1 = [
  { label: '获奖项目名称', key: '获奖项目名称', type: 'input' },
  { label: '奖励级别', key: '奖励级别', type: 'input' },
  { label: '评奖单位', key: '评奖单位', type: 'input' },
  { label: '奖励等级', key: '奖励等级', type: 'input' },
  { label: '主持单位', key: '主持单位', type: 'input' },
  { label: '本平台获奖人员及排序', key: '本平台获奖人员及排序', type: 'input' }
]
const dialogRules1 = {
  获奖项目名称: [{ required: true, message: '请输入获奖项目名称' }],
  奖励级别: [{ required: true, message: '请输入奖励级别' }],
  评奖单位: [{ required: true, message: '请输入评奖单位' }],
  奖励等级: [{ required: true, message: '请输入奖励等级' }],
  主持单位: [{ required: true, message: '请输入主持单位' }],
  '本平台获奖人员及排序': [{ required: true, message: '请输入本平台获奖人员及排序' }]
}

// 弹框表单配置 - 学术论文/著作
const dialogFormConfig2 = [
  { label: '论文题目', key: '论文题目', type: 'input' },
  { label: '发表时间', key: '发表时间', type: 'time', width: '100%' },
  { label: '作者姓名及排序', key: '作者姓名及排序', type: 'input' },
  { label: '期刊名称/出版社', key: '期刊名称_出版社', type: 'input' },
  { label: '期、卷、页码/字数（万字）', key: '期_卷_页码_字数', type: 'input' },
  { label: '期刊类别', key: '期刊类别', type: 'input' },
  { label: '期刊分区', key: '期刊分区', type: 'input' }
]
const dialogRules2 = {
  论文题目: [{ required: true, message: '请输入论文题目' }],
  发表时间: [{ required: true, message: '请选择发表时间' }],
  '作者姓名及排序': [{ required: true, message: '请输入作者姓名及排序' }],
  '期刊名称_出版社': [{ required: true, message: '请输入期刊名称/出版社' }],
  '期_卷_页码_字数': [{ required: true, message: '请输入期、卷、页码/字数（万字）' }],
  期刊类别: [{ required: true, message: '请输入期刊类别' }],
  期刊分区: [{ required: true, message: '请输入期刊分区' }]
}

// 打开弹框
function openDialog(table, index, data) {
  editingTable.value = table
  editingIndex.value = index
  if (table === 'table1') {
    dialogTitle.value = index === -1 ? '新增科研奖励' : '编辑科研奖励'
    currentFormConfig.value = dialogFormConfig1
    tableRules.value = dialogRules1
  } else {
    dialogTitle.value = index === -1 ? '新增学术论文/著作' : '编辑学术论文/著作'
    currentFormConfig.value = dialogFormConfig2
    tableRules.value = dialogRules2
  }
  const row = { ...data }
  tableFormData.value = row
  isDialog.value = true
}

// 关闭弹框
function cancelForm() {
  isDialog.value = false
  editingTable.value = ''
  editingIndex.value = -1
  tableFormData.value = {}
  currentFormConfig.value = []
  tableRules.value = {}
}

// 弹框提交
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
    const isEmpty = Object.values(row).every((item) => !item)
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

// 暂存本页
const submit = async () => {
  try {
    const res = await updateAnnualPerformance({
      appid: props.appid,
      formData: {
        平台年度标志性成果简介: formData.value.年度标志性成果简介,
        科研奖励列表: tableData.value,
        学术论文_著作列表: tableData2.value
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
// 保存本页
const submit2 = async () => {
  try {
    await formRef.value.validate()
    const data = {
      appid: props.appid,
      formData: {
        平台年度标志性成果简介: formData.value.年度标志性成果简介,
        科研奖励列表: tableData.value,
        学术论文_著作列表: tableData2.value
      }
    }
    const res = await updateAnnualPerformance(data)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('保存成功')
      getData()
    }
  } catch (error) {
    const firstErrorField = document.querySelector('.el-form-item.is-error')
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }
}
// 获取数据
async function getData() {
  try {
    const res = await getAnnualPerformanceShow({ appid: props.appid, batchid: history.state.batchid, businessid: history.state.businessId })
    if (res.code === 200) {
      emit('setData', res.data.data)
    }
  } catch (error) {
    return
  }
}
const setData = (data) => {
  const { 平台年度标志性成果简介, 科研奖励列表, 学术论文_著作列表 } = data
  formData.value.年度标志性成果简介 = 平台年度标志性成果简介 || ''
  tableData.value = 科研奖励列表 || []
  tableData2.value = 学术论文_著作列表 || []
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
.page-container {
  padding-bottom: 60px;
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;

  .el-button {
    margin-left: 20px;
  }
}
</style>
