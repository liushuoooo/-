<template>
  <div class="page-container">
    <h3 class="pagetitle">项目经费使用情况表</h3>
    <BudgetTable :tableData="tableData" :tableConfig="tableConfig" :showIndex="true" :showSummary="true"
      :isReadOnly="isReadOnly" :totalOnlySubjectNames="['二、经费来源', '1.省教育厅拨款', '2.自筹经费']"
      @dataChanged="handleBudgetTableChange">
    </BudgetTable>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit('暂存')"> 暂存 </el-button>
      <el-button type="success" size="small" @click="submit()"> 保存 </el-button>
    </div>
  </div>
</template>
<script setup>
import { submitAcceptanceApi4 } from '@/api/platform/check'
import BudgetTable from './BudgetTable.vue'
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
// 预算科目名称，与表格行一一对应
const defaultSubjectNames = ['一、经费支出', '(一) 直接经费', '1.设备费', '其中: 购置设备费', '2.业务费', '3.劳务费', '(二) 间接费用', '其中: 绩效支出', '二、经费来源', '1.省教育厅拨款', '2.自筹经费']
// 简化名称，用于后端字段映射
const simpleSubjectNames = ['经费支出', '直接经费', '设备费', '购置设备费', '业务费', '劳务费', '间接费用', '绩效支出', '经费来源', '省教育厅拨款', '自筹经费来源']
// 每行 6 个单元格：合计预算、合计决算、专项预算、专项决算、自筹预算、自筹决算（合计预算由专项+自筹计算，只读）
const tableConfig = [
  { prop: '预算科目名称', label: '预算科目名称' },
  {
    label: '合计（万元）',
    children: [
      { prop: '合计预算', label: '预算', name: '经费预算表', readonly: true },
      { prop: '合计决算', label: '决算', name: '经费预算表' }
    ]
  },
  {
    label: '专项经费（万元）',
    children: [
      { prop: '专项预算', label: '预算', name: '经费预算表', readonly: true },
      { prop: '专项决算', label: '决算', name: '经费预算表' }
    ]
  },
  {
    label: '自筹经费（万元）',
    children: [
      { prop: '自筹预算', label: '预算', name: '经费预算表', readonly: true },
      { prop: '自筹决算', label: '决算', name: '经费预算表' }
    ]
  }
]

const emptyRow = () => ({
  预算科目名称: '',
  合计预算: null,
  合计决算: null,
  专项预算: null,
  专项决算: null,
  自筹预算: null,
  自筹决算: null
})
const tableData = ref(
  defaultSubjectNames.map((name) => ({ ...emptyRow(), 预算科目名称: name }))
)
// 后端字段映射：每科目 6 个字段（合计预算/决算、专项预算/决算、自筹预算/决算）
const backendFieldMap = {
  直接经费: { 合计预算: 'zhijiejingfeiyusuan', 合计决算: 'zhijiejingfeijuesuan', 专项预算: 'zhijiejingfeizhuanxiangyusuan', 专项决算: 'zhijiejingfeizhuanxiangjuesuan', 自筹预算: 'zhijiejingfeizichouyusuan', 自筹决算: 'zhijiejingfeizichoujuesuan' },
  设备费: { 合计预算: 'shebeifeiyusuan', 合计决算: 'shebeifeijuesuan', 专项预算: 'shebeifeizhuanxiangyusuan', 专项决算: 'shebeifeizhuanxiangjuesuan', 自筹预算: 'shebeifeizichouyusuan', 自筹决算: 'shebeifeizichoujuesuan' },
  购置设备费: { 合计预算: 'gouzhifeiyusuan', 合计决算: 'gouzhifeijuesuan', 专项预算: 'gouzhifeizhuanxiangyusuan', 专项决算: 'gouzhifeizhuanxiangjuesuan', 自筹预算: 'gouzhifeizichouyusuan', 自筹决算: 'gouzhifeizichoujuesuan' },
  业务费: { 合计预算: 'yewufeiyusuan', 合计决算: 'yewufeijuesuan', 专项预算: 'yewufeizhuanxiangyusuan', 专项决算: 'yewufeizhuanxiangjuesuan', 自筹预算: 'yewufeizichouyusuan', 自筹决算: 'yewufeizichoujuesuan' },
  劳务费: { 合计预算: 'laowufeiyusuan', 合计决算: 'laowufeijuesuan', 专项预算: 'laowufeizhuanxiangyusuan', 专项决算: 'laowufeizhuanxiangjuesuan', 自筹预算: 'laowufeizichouyusuan', 自筹决算: 'laowufeizichoujuesuan' },
  间接费用: { 合计预算: 'jianjiefeiyusuan', 合计决算: 'jianjiefeijuesuan', 专项预算: 'jianjiefeizhuanxiangyusuan', 专项决算: 'jianjiefeizhuanxiangjuesuan', 自筹预算: 'jianjiefeizichouyusuan', 自筹决算: 'jianjiefeizichoujuesuan' },
  绩效支出: { 合计预算: 'jixiaozhichuyusuan', 合计决算: 'jixiaozhichujuesuan', 专项预算: 'jixiaozhichuzhuanxiangyusuan', 专项决算: 'jixiaozhichuzhuanxiangjuesuan', 自筹预算: 'jixiaozhichuzichouyusuan', 自筹决算: 'jixiaozhichuzichoujuesuan' },
  经费支出: { 合计预算: 'zhichutotalyusuan', 合计决算: 'zhichutotaljuesuan', 专项预算: 'zhichutotalzhuanxiangyusuan', 专项决算: 'zhichutotalzhuanxiangjuesuan', 自筹预算: 'zhichutotalzichouyusuan', 自筹决算: 'zhichutotalzichoujuesuan' },
  经费来源: { 合计预算: 'laiyuantotalyusuan', 合计决算: 'laiyuantotaljuesuan', 专项预算: null, 专项决算: null, 自筹预算: null, 自筹决算: null },
  省教育厅拨款: { 合计预算: 'laiyuandepartmentyusuan', 合计决算: 'laiyuandepartmentjuesuan', 专项预算: null, 专项决算: null, 自筹预算: null, 自筹决算: null },
  自筹经费来源: { 合计预算: 'laiyuanzichouyusuan', 合计决算: 'laiyuanzichoujuesuan', 专项预算: null, 专项决算: null, 自筹预算: null, 自筹决算: null }
}
const colProps = ['合计预算', '合计决算', '专项预算', '专项决算', '自筹预算', '自筹决算']
const toNum = (v) => (v !== null && v !== undefined && v !== '' ? Number(v) : null)
const convertCellDataToTableData = (cellData) => {
  if (!cellData || typeof cellData !== 'object') {
    return defaultSubjectNames.map((name) => ({ ...emptyRow(), 预算科目名称: name }))
  }
  return defaultSubjectNames.map((name, index) => {
    const simple = simpleSubjectNames[index]
    const map = backendFieldMap[simple]
    const row = { 预算科目名称: name }
    colProps.forEach((prop) => {
      const key = map?.[prop]
      row[prop] = key ? toNum(cellData[key]) : null
    })
    return row
  })
}
const subjectNameMapping = Object.fromEntries(
  defaultSubjectNames.map((name, i) => [name, simpleSubjectNames[i]])
)

const convertTableDataToCellData = (data) => {
  const result = {}
  data.forEach((row) => {
    const simple = subjectNameMapping[row.预算科目名称]
    const map = backendFieldMap[simple]
    if (!map) return
    colProps.forEach((prop) => {
      const key = map[prop]
      if (key) result[key] = row[prop]
    })
  })
  return result
}
const handleBudgetTableChange = () => {
  // 经费预算表数据变更
  emit('dataChanged')
}
const submit = async (flag = '保存') => {
  try {
    const obj = {
      appid: history.state.appid,
      ...convertTableDataToCellData(tableData.value)
    }
    const res = await submitAcceptanceApi4(obj)
    if (res.code === 200) {
      proxy.$modal.msgSuccess(flag + '成功')
      emit('getData')
      emit('dataSaved')
    }
  } catch (error) {

  }
}
const setData = (res) => {
  tableData.value = convertCellDataToTableData(res.budget)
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
