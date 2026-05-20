<template>
  <div class="page-container">
    <h3 class="pagetitle">经费决算表</h3>
    <el-form :model="formData" label-width="auto" label-position="left">
      <template v-if="!isReadOnly">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="总经费" prop="totalfunding">
              <el-input-number v-model="formData.totalfunding" :min="0" :precision="2" :step="0.1" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="教育厅资助经费" prop="departmentfunding">
              <el-input-number v-model="formData.departmentfunding" :min="0" :precision="2" :step="0.1" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="学校自筹" prop="selffunding">
              <el-input-number v-model="formData.selffunding" :min="0" :precision="2" :step="0.1" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="	其它经费" prop="otherfunding">
              <el-input-number v-model="formData.otherfunding" :min="0" :precision="2" :step="0.1" disabled />
            </el-form-item>
          </el-col>
        </el-row>
      </template>
      <template v-else>
        <el-descriptions size="small" :column="2" border label-width="10%" style="margin-bottom: 20px;">
          <el-descriptions-item label="总经费" label-align="center">{{ formData.totalfunding }}</el-descriptions-item>
          <el-descriptions-item label="教育厅资助经费" label-align="center">{{ formData.departmentfunding
          }}</el-descriptions-item>
          <el-descriptions-item label="学校自筹" label-align="center">{{ formData.selffunding }}</el-descriptions-item>
          <el-descriptions-item label="其它经费" label-align="center">{{ formData.otherfunding }}</el-descriptions-item>
        </el-descriptions>
      </template>
    </el-form>
    <div class="section-title">
      经费决算明细
    </div>
    <BudgetTables :tableData="displayTableData" :tableConfig="tableConfig" :isReadOnly="isReadOnly"
      :summarySubjectNames="summarySubjectNames" :tableValidationErrors="tableValidationErrors"
      @dataChanged="handleBudgetTableChange">
    </BudgetTables>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit"> 暂存 </el-button>
      <el-button type="success" size="small" @click="submit2"> 保存 </el-button>
    </div>
  </div>
</template>
<script setup>
import { submitAcceptanceApi5 } from '@/api/platform/check'
import BudgetTables from './BudgetTables.vue'
const { proxy } = getCurrentInstance()
const props = defineProps({
  projectData: {
    type: Object,
    default: () => { }
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['dataChanged', 'dataSaved', 'getData'])
const formData = ref({})
const tableConfig = [
  { prop: '预算科目名称', label: '科目' },
  { prop: '预算经费', label: '预算经费', name: '经费决算表', readonly: true },
  { prop: '经费支出', label: '经费支出', name: '经费决算表' }
]
const SUBJECT_NAMES = ['(一) 直接经费', '1.设备费', '其中:购置设备费', '2.业务费', '3.劳务费', '(二) 间接经费', '其中:绩效支出']
const emptyDetailRow = () => ({ 预算科目名称: '', 预算经费: null, 经费支出: null })
const tableData = ref(
  SUBJECT_NAMES.map((name) => ({ ...emptyDetailRow(), 预算科目名称: name }))
)
const summarySubjectNames = ['合计', '结余']
const TOTAL_SUBJECT_NAMES = ['(一) 直接经费', '(二) 间接经费']
const toFixed2 = (num) => (num == null || num === '') ? num : Number(Number(num).toFixed(2))
const displayTableData = computed(() => {
  const detail = tableData.value
  const rowsForTotal = detail.filter((r) => TOTAL_SUBJECT_NAMES.includes(r.预算科目名称))
  const sumBudget = rowsForTotal.reduce((s, r) => s + Number(r.预算经费 || 0), 0)
  const sumExpenditure = rowsForTotal.reduce((s, r) => s + Number(r.经费支出 || 0), 0)
  const balance = sumBudget - sumExpenditure
  return [
    ...detail,
    { 预算科目名称: '合计', 预算经费: sumBudget, 经费支出: sumExpenditure },
    { 预算科目名称: '结余', 预算经费: balance, 经费支出: null }
  ]
})
const budgetExpenditureKeys = {
  '(一) 直接经费': { 预算经费: ['zhijiejingfeiyusuan', 'zhijiejingfeiBudget'], 经费支出: ['zhijiejingfeizhichu', 'zhijiejingfeiExpenditure'] },
  '1.设备费': { 预算经费: ['shebeifeiyusuan', 'shebeifeiBudget'], 经费支出: ['shebeifeizhichu', 'shebeifeiExpenditure'] },
  '其中:购置设备费': { 预算经费: ['gouzhifeiyusuan', 'gouzhifeiBudget'], 经费支出: ['gouzhifeizhichu', 'gouzhifeiExpenditure'] },
  '2.业务费': { 预算经费: ['yewufeiyusuan', 'yewufeiBudget'], 经费支出: ['yewufeizhichu', 'yewufeiExpenditure'] },
  '3.劳务费': { 预算经费: ['laowufeiyusuan', 'laowufeiBudget'], 经费支出: ['laowufeizhichu', 'laowufeiExpenditure'] },
  '(二) 间接经费': { 预算经费: ['jianjiefeiyusuan', 'jianjiefeiBudget'], 经费支出: ['jianjiefeizhichu', 'jianjiefeiExpenditure'] },
  '其中:绩效支出': { 预算经费: ['jixiaozhichuyusuan', 'jixiaozhichuBudget'], 经费支出: ['jixiaozhichuzhichu', 'jixiaozhichuExpenditure'] }
}
const pickFirst = (obj, keys) => {
  const k = Array.isArray(keys) ? keys.find((key) => obj[key] != null && obj[key] !== '') : keys
  const v = k != null ? obj[k] : undefined
  return v != null && v !== '' ? toFixed2(Number(v)) : null
}
const convertCellDataToTableData = (cellData) => {
  if (!cellData || typeof cellData !== 'object') return SUBJECT_NAMES.map((name) => ({ ...emptyDetailRow(), 预算科目名称: name }))
  return SUBJECT_NAMES.map((name) => {
    const keys = budgetExpenditureKeys[name]
    const 预算经费 = keys ? pickFirst(cellData, keys.预算经费) : null
    const 经费支出 = keys ? pickFirst(cellData, keys.经费支出) : null
    return { 预算科目名称: name, 预算经费, 经费支出 }
  })
}
const fieldKey = (keys, prop) => (Array.isArray(keys[prop]) ? keys[prop][0] : keys[prop])
const convertTableDataToCellData = (rows) => {
  const result = {}
  rows.forEach((row) => {
    const keys = budgetExpenditureKeys[row.预算科目名称]
    if (keys) {
      result[fieldKey(keys, '预算经费')] = row.预算经费 != null ? toFixed2(row.预算经费) : row.预算经费
      result[fieldKey(keys, '经费支出')] = row.经费支出 != null ? toFixed2(row.经费支出) : row.经费支出
    }
  })
  return result
}
const tableValidationErrors = ref({})
const handleBudgetTableChange = (rowIndex, prop) => {
  if (rowIndex != null && prop != null) {
    const next = { ...tableValidationErrors.value }
    if (next[rowIndex]) {
      const nextRow = { ...next[rowIndex] }
      delete nextRow[prop]
      if (Object.keys(nextRow).length === 0) delete next[rowIndex]
      else next[rowIndex] = nextRow
    }
    tableValidationErrors.value = next
  } else {
    tableValidationErrors.value = {}
  }
  emit('dataChanged')
}
// const validateTableBudget = () => {
//   const byRow = {}
//   const detail = tableData.value
//   const msg = '此项为必填项'
//   const need = (val) => val !== null && val !== undefined && val !== ''
//   for (let i = 0; i < detail.length; i++) {
//     const row = detail[i]
//     const cell = {}
//     // 预算经费列为只读，不参与必填校验
//     if (!need(row.经费支出)) cell.经费支出 = msg
//     if (Object.keys(cell).length) byRow[i] = cell
//   }
//   tableValidationErrors.value = byRow
//   return { valid: Object.keys(byRow).length === 0, errors: byRow }
// }
const buildSubmitPayload = () => ({
  appid: history.state.appid,
  totalfunding: toFixed2(formData.value.totalfunding),
  departmentfunding: toFixed2(formData.value.departmentfunding),
  selffunding: toFixed2(formData.value.selffunding),
  otherfunding: toFixed2(formData.value.otherfunding),
  ...convertTableDataToCellData(tableData.value)
})
const submit = async () => {
  try {
    const obj = buildSubmitPayload()
    const res = await submitAcceptanceApi5(obj)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('暂存成功')
      emit('dataSaved')
      emit('getData')
    }
  } catch (error) {

  }
}
const submit2 = async () => {
  try {
    // const { valid } = validateTableBudget()
    // if (!valid) {
    //   return
    // }
    const obj = buildSubmitPayload()
    const res = await submitAcceptanceApi5(obj)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('保存成功')
      emit('getData')
      emit('dataSaved')
    }
  } catch (error) { }
}
const setData = (res) => {
  const { final } = res
  if (final) {
    formData.value = {
      totalfunding: toFixed2(final.totalfunding),
      departmentfunding: toFixed2(final.departmentfunding),
      selffunding: toFixed2(final.selffunding),
      otherfunding: toFixed2(final.otherfunding)
    }
    tableData.value = convertCellDataToTableData(final)
  }
}
defineExpose({
  submit
})
watch(
  () => props.projectData,
  (newProjectData) => {
    if (Object.keys(newProjectData).length > 0) {
      setData(newProjectData)
    }
  },
  { immediate: true }
)
</script>
<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}
</style>
