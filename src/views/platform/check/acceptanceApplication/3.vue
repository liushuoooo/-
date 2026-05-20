<template>
  <div class="page-container">
    <h3 class="pagetitle">绩效指标完成情况</h3>
    <el-table :data="tableData" size="small" :header-cell-style="{ color: 'rgba(0, 0, 0, 0.7)' }" border>
      <el-table-column v-for="(item, index) in tableConfig" :key="index" :label="item.label" :prop="item.prop"
        :width="item.width" :min-width="item.minWidth" align="center">
        <template #default="scope">
          <template v-if="item.type === 'input'">
            <el-input v-model="scope.row[item.prop]" :placeholder="`请输入${item.label}`" @input="handleDataChange"
              :disabled="isReadOnly" />
          </template>
          <template v-else-if="item.type === 'inputNumber'">
            <el-input-number v-model="scope.row[item.prop]" :min="0" :precision="scope.row.precision ? 2 : 0"
              :step="scope.row.precision ? 0.01 : 1" style="width: 100%" @input="handleDataChange"
              :disabled="isReadOnly" />
          </template>
          <template v-else>
            {{ scope.row[item.prop] }}
          </template>
        </template>
      </el-table-column>
    </el-table>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit('暂存')"> 暂存 </el-button>
      <el-button type="success" size="small" @click="submit()"> 保存 </el-button>
    </div>
  </div>
</template>
<script setup>
import { submitAcceptanceApi3 } from '@/api/platform/check'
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
// 基础字段映射
const fieldMapping = {
  '发表学术论文(篇)': {
    指标说明: 'fabiaolunwendescription',
    任务书约定指标: 'fabiaolunwenquantity',
    完成指标情况: 'fabiaolunwenactuallygoal'
  },
  '出版著作(本)': {
    指标说明: 'chubanzhuzuodescription',
    任务书约定指标: 'chubanzhuzuoquantity',
    完成指标情况: 'chubanzhuzuoactuallygoal'
  },
  '成果转化数量(个)': {
    指标说明: 'chengguozhuanhuandescription',
    任务书约定指标: 'chengguozhuanhuanquantity',
    完成指标情况: 'chengguozhuanhuanactuallygoal'
  },
  '横向到账经费(万元)': {
    指标说明: 'hengxiangdaozhangdescription',
    任务书约定指标: 'hengxiangdaozhangquantity',
    完成指标情况: 'hengxiangdaozhangactuallygoal'
  },
  '培养研究生(人)': {
    指标说明: 'peiyangyanjiushengdescription',
    任务书约定指标: 'peiyangyanjiushengquantity',
    完成指标情况: 'peiyangyanjiushengactuallygoal'
  },
  '立项省级以上项目(项)': {
    指标说明: 'lixiangshengjidescription',
    任务书约定指标: 'lixiangshengjiquantity',
    完成指标情况: 'lixiangshengjiactuallygoal'
  },
  '获省级以上奖励(项)': {
    指标说明: 'huoshengjiyishangdescription',
    任务书约定指标: 'huoshengjiyishangquantity',
    完成指标情况: 'huoshengjiyishangactuallygoal'
  },
  '制定企业/地方/行业/国家/国际标准(项)': {
    指标说明: 'zhidingbiaozhundescription',
    任务书约定指标: 'zhidingbiaozhunquantity',
    完成指标情况: 'zhidingbiaozhunactuallygoal'
  },
  '用户使用报告/采纳证明(个)': {
    指标说明: 'yonghubaogaodescription',
    任务书约定指标: 'yonghubaogaoquantity',
    完成指标情况: 'yonghubaogaoactuallygoal'
  },
  '(申请/授权)知识产权(件)': {
    指标说明: 'zhishichanquandescription',
    任务书约定指标: 'zhishichanquanquantity',
    完成指标情况: 'zhishichanquanactuallygoal'
  },
  '撰写决策参考/调研/研究报告(件)': {
    指标说明: 'zuanxiebaogaodescription',
    任务书约定指标: 'zuanxiebaogaoquantity',
    完成指标情况: 'zuanxiebaogaoactuallygoal'
  },
  '获领导批示(件)': {
    指标说明: 'huolingdaopishidescription',
    任务书约定指标: 'huolingdaopishiquantity',
    完成指标情况: 'huolingdaopishiactuallygoal'
  },
  '形成相关新产品(件)': {
    指标说明: 'xingchengxinchanpindescription',
    任务书约定指标: 'xingchengxinchanpinquantity',
    完成指标情况: 'xingchengxinchanpinactuallygoal'
  },
  '企业研发投入增加额(万元)': {
    指标说明: 'qiyeyanfadescription',
    任务书约定指标: 'qiyeyanfaquantity',
    完成指标情况: 'qiyeyanfaactuallygoal'
  },
  '软件著作权(个)': {
    指标说明: 'ruanjianzhuzuodescription',
    任务书约定指标: 'ruanjianzhuzuoquantity',
    完成指标情况: 'ruanjianzhuzuoactuallygoal'
  },
  '植物新品种(个)': {
    指标说明: 'zhiwuxinwuzhongdescription',
    任务书约定指标: 'zhiwuxinwuzhongquantity',
    完成指标情况: 'zhiwuxinwuzhongactuallygoal'
  },
  '新技术/新产品/新工艺(个)': {
    指标说明: 'sanxindescription',
    任务书约定指标: 'sanxinquantity',
    完成指标情况: 'sanxinactuallygoal'
  },
  '突破卡脖子技术难题(个)': {
    指标说明: 'kabozidescription',
    任务书约定指标: 'kaboziquantity',
    完成指标情况: 'kaboziactuallygoal'
  },
  '落地成果转化项目(项)': {
    指标说明: 'luandichengguodescription',
    任务书约定指标: 'luandichengguoquantity',
    完成指标情况: 'luandichengguoactuallygoal'
  },
  '打造创新应用场景(个)': {
    指标说明: 'chaunxinyingyongdescription',
    任务书约定指标: 'chaunxinyingyongquantity',
    完成指标情况: 'chaunxinyingyongactuallygoal'
  }
}
// 预定义指标名称列表
const subjectNames = Object.keys(fieldMapping)
const tableData = ref([
  {
    指标名称: '发表学术论文(篇)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  },
  {
    指标名称: '出版著作(本)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  },
  {
    指标名称: '成果转化数量(个)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  },
  {
    指标名称: '横向到账经费(万元)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null,
    precision: true,
  },
  {
    指标名称: '培养研究生(人)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  },
  {
    指标名称: '立项省级以上项目(项)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  },
  {
    指标名称: '获省级以上奖励(项)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  },
  {
    指标名称: '制定企业/地方/行业/国家/国际标准(项)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  },
  {
    指标名称: '用户使用报告/采纳证明(个)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  },
  {
    指标名称: '(申请/授权)知识产权(件)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  },
  {
    指标名称: '撰写决策参考/调研/研究报告(件)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  },
  {
    指标名称: '获领导批示(件)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  },
  {
    指标名称: '形成相关新产品(件)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  },
  {
    指标名称: '企业研发投入增加额(万元)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null,
    precision: true,
  },
  {
    指标名称: '软件著作权(个)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  },
  {
    指标名称: '植物新品种(个)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  },
  {
    指标名称: '新技术/新产品/新工艺(个)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  },
  {
    指标名称: '突破卡脖子技术难题(个)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  },
  {
    指标名称: '落地成果转化项目(项)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  },
  {
    指标名称: '打造创新应用场景(个)',
    具体指标说明: '',
    任务书约定指标: null,
    完成指标情况: null
  }
])
const tableConfig = [
  {
    prop: '指标名称',
    label: '指标名称'
  },
  {
    prop: '任务书约定指标',
    label: '任务书约定指标'
  },
  {
    prop: '指标说明',
    label: '指标说明',
    type: props.isReadOnly ? '' : 'input'
  },
  {
    prop: '完成指标情况',
    label: '完成指标情况',
    type: props.isReadOnly ? '' : 'inputNumber'
  }
]
const convertCellDataToTableData = (cellData) => {
  if (!cellData || typeof cellData !== 'object') {
    return tableData.value
  }
  // 先获取预定义指标的结果
  const precisionIndicators = ['横向到账经费(万元)', '企业研发投入增加额(万元)']
  const result = subjectNames.map((subjectName) => {
    const row = {
      指标名称: subjectName,
      指标说明: '',
      任务书约定指标: null,
      完成指标情况: null,
      isCustom: false
    }
    if (precisionIndicators.includes(subjectName)) {
      row.precision = true
    }
    // 为每一列填充数据
    if (fieldMapping[subjectName]) {
      row['指标说明'] = cellData[fieldMapping[subjectName]['指标说明']] || ''
      const taskBookAgreementIndicator = cellData[fieldMapping[subjectName]['任务书约定指标']]
      const completedIndicator = cellData[fieldMapping[subjectName]['完成指标情况']]
      row['任务书约定指标'] = taskBookAgreementIndicator !== null && taskBookAgreementIndicator !== undefined ? taskBookAgreementIndicator : null
      row['完成指标情况'] = completedIndicator !== null && completedIndicator !== undefined ? completedIndicator : null
    }
    return row
  })
  // 处理自定义指标
  if (cellData.morepi) {
    for (let i = 1; i <= 5; i++) {
      const customPrefix = `custom_indicator_${i}_`
      if (cellData.morepi[customPrefix + 'name']) {
        result.push({
          指标名称: cellData.morepi[customPrefix + 'name'],
          指标说明: cellData.morepi[customPrefix + 'description'] || '',
          任务书约定指标: cellData.morepi[customPrefix + 'quantity'] !== null && cellData.morepi[customPrefix + 'quantity'] !== undefined ? Number(cellData.morepi[customPrefix + 'quantity']) : null,
          完成指标情况: cellData.morepi[customPrefix + 'completedIndicator'] !== null && cellData.morepi[customPrefix + 'completedIndicator'] !== undefined ? Number(cellData.morepi[customPrefix + 'completedIndicator']) : null,
          isCustom: true
        })
      }
    }
  }
  return result
}
const convertTableDataToCellData = (tableData) => {
  const result = {}
  // 自定义指标：指标名称不在预定义 fieldMapping 中的即为自定义
  const customIndicators = tableData.filter((item) => !fieldMapping[item.指标名称])
  const filledCustom = customIndicators.filter((ind) => ind.指标名称 != null && String(ind.指标名称).trim() !== '')
  if (filledCustom.length > 0) {
    result.morepi = {}
    filledCustom.forEach((indicator, index) => {
      if (index >= 5) return
      const prefix = `custom_indicator_${index + 1}_`
      if (indicator.指标名称 != null && String(indicator.指标名称).trim() !== '') {
        result.morepi[prefix + 'name'] = indicator.指标名称
      }
      if (indicator.指标说明 != null && String(indicator.指标说明).trim() !== '') {
        result.morepi[prefix + 'description'] = indicator.指标说明
      }
      if (indicator.任务书约定指标 != null && indicator.任务书约定指标 !== '') {
        result.morepi[prefix + 'quantity'] = indicator.任务书约定指标
      }
      const completed = indicator.完成指标情况
      if (completed !== undefined && completed !== null && completed !== '') {
        const num = Number(completed)
        if (!isNaN(num)) result.morepi[prefix + 'completedIndicator'] = num
      }
    })
  }
  // 预定义指标
  tableData.forEach((row) => {
    if (!fieldMapping[row.指标名称]) return
    Object.keys(fieldMapping[row.指标名称]).forEach((columnProp) => {
      const backendField = fieldMapping[row.指标名称][columnProp]
      if (columnProp === '完成指标情况') {
        const value = row[columnProp]
        result[backendField] = value === undefined || value === '' || value === null ? null : Number(value)
      } else {
        result[backendField] = columnProp === '任务书约定指标' ? null : row[columnProp]
      }
    })
  })
  return result
}
// 处理数据变化
const handleDataChange = () => {
  if (!isInitializing.value) {
    emit('dataChanged')
  }
}
// 初始化标志
const isInitializing = ref(true)
// 校验：任务书约定指标有数据的，完成指标情况必填
const validateCompletionRequired = () => {
  for (const row of tableData.value) {
    const hasTask = !!row['任务书约定指标'];
    const hasCompletion = !!row['完成指标情况'];
    if (hasTask && !hasCompletion) {
      return { valid: false, name: row['指标名称'] }
    }
  }
  return { valid: true }
}

const submit = async (flag = '保存') => {
  if (flag === '保存') {
    const { valid, name } = validateCompletionRequired()
    if (!valid) {
      proxy.$modal.msgError2({
        message: `指标「${name}」的任务书约定指标已填写，请填写对应的完成指标情况`,
        type: 'error',
        showClose: true
      })
      return
    }
  }
  try {
    const obj = {
      appid: history.state.appid,
      ...convertTableDataToCellData(tableData.value)
    }
    const res = await submitAcceptanceApi3(obj)
    if (res.code === 200) {
      proxy.$modal.msgSuccess(flag + '成功')
      emit('dataSaved')
      emit('getData')
    }
  } catch (error) {

  }
}
const setData = (res) => {
  isInitializing.value = true
  const { acceptancePi } = res
  if (acceptancePi) {
    const dataWithMorepi = { ...acceptancePi, morepi: JSON.parse(acceptancePi.morepi) }
    tableData.value = convertCellDataToTableData(dataWithMorepi)
  }
  // 数据设置完成后，延迟设置初始化标志为false
  nextTick(() => {
    setTimeout(() => {
      isInitializing.value = false
    }, 100)
  })
}
defineExpose({
  submit
})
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
</style>
