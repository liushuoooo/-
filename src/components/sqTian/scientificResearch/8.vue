<template>
  <div class="page-container">
    <h3 class="pagetitle">项目经费预算</h3>
    <div v-if="isJine" style="font-size:13px; padding:10px;font-weight:600">提示: 当前项目申请省教育厅经费不超过 {{ isJine }} 万元。</div>
    <div style="display: flex; border: 1px solid #ebeef5">
      <div style="width: 200px; border-right: 1px solid #ebeef5; text-align: center; line-height: 140px">申请经费（单位：万元）
      </div>
      <div style="flex: 1; display: flex; align-items: center; justify-content: center; padding: 10px">
        <el-form ref="formRef1" :model="projectBudget1" :rules="projectBudget_rules" label-width="auto"
          label-position="left" style="display: flex; flex-wrap: wrap; gap: 20px">
          <el-form-item v-for="item in projectBudget_config" :key="item.key" :prop="item.key" :label="item.label"
            style="width: calc(50% - 14px); margin-bottom: 20px">
            <el-input-number v-model.number="projectBudget1[item.key]" :step="0.1" :min="0" :precision="2"
              :disabled="item.key === 'totalfunding' || item.key === 'departmentfunding' || props.isReadOnly"
              style="width: 100%" @change="handleBudgetInputChange" />
          </el-form-item>
        </el-form>
      </div>
    </div>
    <div class="section-title">经费预算表（单位：万元）</div>
    <BudgetTable :tableData="tableData2" :tableConfig="projectBudgetTable" :showIndex="true" :showSummary="true"
      @dataChanged="handleBudgetTableChange">
    </BudgetTable>
    <h4>项目预算基本测算说明（只测算直接费用，单价50万以上的设备须详细说明）</h4>
    <el-input v-model="basicdescription" maxlength="1000" placeholder="" show-word-limit type="textarea"
      :autosize="{ minRows: 6, maxRows: 6 }" @input="emit('dataChanged')" :disabled="isReadOnly" />
    <div>
      <h4>单价50万以上的设备详细说明（无相关情况本栏填无）</h4>
      <el-input v-model="detaileddescription" maxlength="1000" placeholder="" show-word-limit type="textarea"
        :autosize="{ minRows: 6, maxRows: 6 }" @input="emit('dataChanged')" :disabled="isReadOnly" />
    </div>
    <template v-for="(section, indexs) in sections" :key="section.title">
      <div class="section-title">
        <span>
          {{ section.title }}
        </span>
        <el-button type="primary" size="small" @click="handleAdd(section.formConfig, indexs)" style="float: right"
          :disabled="isReadOnly" v-show="!isReadOnly">新增</el-button>
      </div>
      <Table :showIndex="true" :stripe="true" :tableData="section.tableData" :tableConfig="section.tableConfig"
        @modify="(data, index) => modify(data, index, section.formConfig, indexs)"
        @sc="(data, index) => handleDelete(data, indexs, index)" :isReadOnly="isReadOnly">
      </Table>
    </template>

    <Dialog v-if="isDialog" :formConfig="dialogTableConfig" :formData="projectBudget" :rules="currentFormRules"
      @close="cancelForm" @submit="submitForm"> </Dialog>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit"> 暂存本页 </el-button>
      <el-button type="success" size="small" @click="submit2"> 提交本页 </el-button>
      <el-button plain size="small" @click="close"> 关闭 </el-button>
    </div>
    <div v-if="isReadOnly" class="pagefooter">
      <el-button plain size="small" @click="close"> 关闭 </el-button>
    </div>
  </div>
</template>
<script setup>
import Table from '@/components/CustomTable/index.vue'
import BudgetTable from '@/components/BudgetTable/index.vue'
import Dialog from '@/components/CustomDialog/index.vue'
import { api28, api9 } from '@/api/sqs_tian'
import { ElMessage, ElMessageBox } from 'element-plus'
import { validateBudget } from '@/utils/budgetValidation'
const props = defineProps({
  projectData: {
    type: Object,
    default: () => { }
  },
  appid: {
    type: Number,
    default: null
  },
  batchid: {
    type: Number,
    default: null
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})
const projectBudget = ref({})
const projectBudget_config = [
  {
    type: 'inputNumber',
    label: '申请省教育厅经费',
    key: 'departmentfunding',
    width: '50%'
  },
  {
    type: 'inputNumber',
    label: '依托单位支持经费',
    key: 'relyingunitsfunding',
    width: '50%'
  },
  {
    type: 'inputNumber',
    label: '承担人自筹经费',
    key: 'selffunding',
    width: '50%'
  },
  {
    type: 'inputNumber',
    label: '总经费',
    key: 'totalfunding',
    width: '50%'
  }
]
const projectBudget_table_config_2 = [
  {
    type: 'input',
    label: '单位名称',
    key: 'unitname',
    disabled: computed(() => props.isReadOnly)
  },
  {
    type: 'select',
    label: '单位类型',
    key: 'unittype',
    width: '100%',
    disabled: computed(() => props.isReadOnly),
    options: [
      {
        value: '合作单位',
        label: '合作单位'
      },
      {
        value: '协作单位',
        label: '协作单位'
      },
      {
        value: '申报单位',
        label: '申报单位'
      }
    ]
  },
  {
    type: 'input',
    label: '任务分工',
    key: 'taskdivision',
    disabled: computed(() => props.isReadOnly)
  },
  {
    type: 'input',
    label: '研究任务负责人',
    key: 'taskleader',
    disabled: computed(() => props.isReadOnly)
  },
  {
    type: 'inputNumber',
    label: '合计',
    key: 'totalfunds',
    width: '100%',
    disabled: computed(() => props.isReadOnly)
  },
  {
    type: 'inputNumber',
    label: '专项经费：小计',
    key: 'specialfunds',
    width: '100%',
    disabled: computed(() => props.isReadOnly)
  },
  {
    type: 'inputNumber',
    label: '间接经费',
    key: 'indirectfunds',
    width: '100%',
    disabled: computed(() => props.isReadOnly)
  },
  {
    type: 'inputNumber',
    label: '自筹经费',
    key: 'selffunds',
    width: '100%',
    disabled: computed(() => props.isReadOnly)
  }
  // {
  //   type: "inputNumber",
  //   label: "自筹经费：小计（万元）",
  //   key: "自筹经费小计",
  // },
]
const projectBudget_rules = {
  // departmentfunding字段不需要验证，因为它是自动计算的
  relyingunitsfunding: [{ required: true, message: '请输入依托单位支持经费', trigger: 'change' }],
  selffunding: [{ required: true, message: '请输入承担人自筹经费', trigger: 'change' }]
  // totalfunding字段不需要验证，因为它是自动计算的
}
const projectBudget_table_config_2_rules = {
  unitname: [
    {
      required: true,
      message: '请输入单位名称',
      trigger: 'blur'
    }
  ],
  unittype: [
    {
      required: true,
      message: '请输入单位类型',
      trigger: 'blur'
    }
  ],
  taskdivision: [
    {
      required: true,
      message: '请输入任务分工',
      trigger: 'blur'
    }
  ],
  taskleader: [
    {
      required: true,
      message: '请输入研究任务负责人',
      trigger: 'blur'
    }
  ],
  totalfunds: [
    {
      required: true,
      message: '请输入合计',
      trigger: 'change'
    }
  ],
  specialfunds: [
    {
      required: true,
      message: '请输入专项经费：小计',
      trigger: 'change'
    }
  ],
  indirectfunds: [
    {
      required: true,
      message: '请输入专项经费：间接经费',
      trigger: 'change'
    }
  ],
  selffunds: [
    {
      required: true,
      message: '请输入自筹经费',
      trigger: 'change'
    }
  ],
  selffunds: [
    {
      required: true,
      message: '请输入自筹经费',
      trigger: 'change'
    }
  ]
}
const projectBudgetTable = [
  {
    prop: '预算科目名称',
    label: '预算科目名称'
  },
  {
    prop: '总预算经费',
    label: '总预算经费',
    name: '经费预算表'
  },
  {
    prop: '其中拟申请省教育厅资助',
    label: '其中拟申请省教育厅资助',
    name: '经费预算表'
  },
  {
    prop: '其他',
    label: '其他',
    name: '经费预算表'
  }
]
const tableData2 = ref([
  {
    预算科目名称: '(一) 直接经费'
  },
  {
    预算科目名称: '1.设备费'
  },
  {
    预算科目名称: '其中: 购置设备费'
  },
  {
    预算科目名称: '2.业务费'
  },
  {
    预算科目名称: '3.劳务费'
  },
  {
    预算科目名称: '(二) 间接费用'
  },
  {
    预算科目名称: '其中: 绩效支出'
  }
])
const tableData4 = ref([])
const tableConfig = [
  {
    prop: 'unitname',
    label: '单位名称'
  },
  {
    prop: 'unittype',
    label: '单位类型'
  },
  {
    prop: 'taskdivision',
    label: '任务分工'
  },
  {
    prop: 'taskleader',
    label: '研究任务负责人'
  },
  {
    prop: 'totalfunds',
    label: '合计'
  },
  {
    prop: 'specialfunds',
    label: '专项经费：小计'
  },
  {
    prop: 'indirectfunds',
    label: '专项经费：间接经费'
  },
  {
    prop: 'selffunds',
    label: '自筹经费'
  },
  // {
  //   prop: "自筹经费小计",
  //   label: "自筹经费：小计",
  // },
  {
    slot: 'cz',
    label: '操作'
  }
]
let emit = defineEmits(['setData', 'close', 'dataChanged', 'dataSaved'])
let isJine = ref(JSON.parse(localStorage.getItem('isJine')))
let projectBudget1 = ref({})
let formRef1 = ref(null)
let isDialog = ref(false)
let sections = ref([
  {
    title: '申报单位、合作单位经费预算明细表（单位：万元）（无此类情况可不填）',
    tableData: tableData4,
    tableConfig: tableConfig,
    formConfig: projectBudget_table_config_2,
    rules: projectBudget_table_config_2_rules
  }
])
let dialogTableConfig = ref()
let basicdescription = ref()
let detaileddescription = ref()
let tableIndex = ref()
let currentSectionIndex = ref()
let type = ref()
let tableType = ref()
const currentFormRules = computed(() => {
  return sections.value[currentSectionIndex.value]?.rules
})
const convertCellDataToTableData = (cellData) => {
  if (!cellData || typeof cellData !== 'object') {
    return tableData2.value
  }
  // 定义默认的预算科目名称，与tableData2保持一致
  const defaultSubjectNames = ['(一) 直接经费', '1.设备费', '其中: 购置设备费', '2.业务费', '3.劳务费', '(二) 间接费用', '其中: 绩效支出']

  // 简化的科目名称用于映射后端字段
  const simpleSubjectNames = ['直接经费', '设备费', '购置设备费', '业务费', '劳务费', '间接费用', '绩效支出']
  const columnProps = ['总预算经费', '其中拟申请省教育厅资助', '其他']

  const result = defaultSubjectNames.map((defaultSubjectName, index) => {
    const simpleSubjectName = simpleSubjectNames[index]
    const row = {
      预算科目名称: defaultSubjectName // 使用完整的科目名称
    }
    columnProps.forEach((columnProp) => {
      let fieldMapping = {
        直接经费: {
          总预算经费: 'zhijiejingfeiall',
          其中拟申请省教育厅资助: 'zhijiejingfeidepartment',
          其他: 'zhijiejingfeiother'
        },
        设备费: {
          总预算经费: 'shebeifeiall',
          其中拟申请省教育厅资助: 'shebeifeidepartment',
          其他: 'shebeifeiother'
        },
        购置设备费: {
          总预算经费: 'gouzhifeiall',
          其中拟申请省教育厅资助: 'gouzhifeidepartment',
          其他: 'gouzhifeiother'
        },
        业务费: {
          总预算经费: 'yewufeiall',
          其中拟申请省教育厅资助: 'yewufeidepartment',
          其他: 'yewufeiother'
        },
        劳务费: {
          总预算经费: 'laowufeiall',
          其中拟申请省教育厅资助: 'laowufeidepartment',
          其他: 'laowufeiother'
        },
        间接费用: {
          总预算经费: 'jianjiefeiall',
          其中拟申请省教育厅资助: 'jianjiefeidepartment',
          其他: 'jianjiefeiother'
        },
        绩效支出: {
          总预算经费: 'jixiaozhichuall',
          其中拟申请省教育厅资助: 'jixiaozhichudepartment',
          其他: 'jixiaozhichuother'
        }
      }
      const backendField = fieldMapping[simpleSubjectName][columnProp]
      const value = cellData[backendField]
      row[columnProp] = value !== null && value !== undefined && value !== '' ? Number(value) : null
    })
    return row
  })
  return result
}

const convertTableDataToCellData = (tableData) => {
  const result = {}
  // 完整科目名称到简化名称的映射
  const subjectNameMapping = {
    '(一) 直接经费': '直接经费',
    '1.设备费': '设备费',
    '其中: 购置设备费': '购置设备费',
    '2.业务费': '业务费',
    '3.劳务费': '劳务费',
    '(二) 间接费用': '间接费用',
    '其中: 绩效支出': '绩效支出'
  }

  const fieldMapping = {
    直接经费: {
      总预算经费: 'Zhijiejingfeiall',
      其中拟申请省教育厅资助: 'Zhijiejingfeidepartment',
      其他: 'Zhijiejingfeiother'
    },
    设备费: {
      总预算经费: 'Shebeifeiall',
      其中拟申请省教育厅资助: 'Shebeifeidepartment',
      其他: 'Shebeifeiother'
    },
    购置设备费: {
      总预算经费: 'Gouzhifeiall',
      其中拟申请省教育厅资助: 'Gouzhifeidepartment',
      其他: 'Gouzhifeiother'
    },
    业务费: {
      总预算经费: 'Yewufeiall',
      其中拟申请省教育厅资助: 'Yewufeidepartment',
      其他: 'Yewufeiother'
    },
    劳务费: {
      总预算经费: 'Laowufeiall',
      其中拟申请省教育厅资助: 'Laowufeidepartment',
      其他: 'Laowufeiother'
    },
    间接费用: {
      总预算经费: 'Jianjiefeiall',
      其中拟申请省教育厅资助: 'Jianjiefeidepartment',
      其他: 'Jianjiefeiother'
    },
    绩效支出: {
      总预算经费: 'Jixiaozhichuall',
      其中拟申请省教育厅资助: 'Jixiaozhichudepartment',
      其他: 'Jixiaozhichuother'
    }
  }
  tableData.forEach((row) => {
    const fullSubjectName = row['预算科目名称']
    // 将完整科目名称转换为简化名称
    const simpleSubjectName = subjectNameMapping[fullSubjectName] || fullSubjectName

    if (fieldMapping[simpleSubjectName]) {
      Object.keys(fieldMapping[simpleSubjectName]).forEach((columnProp) => {
        const backendField = fieldMapping[simpleSubjectName][columnProp]
        result[backendField] = row[columnProp]
      })
    }
  })
  return result
}
const modify = (row, index, config, indexs) => {
  isDialog.value = true
  projectBudget.value = Object.assign({}, row)
  dialogTableConfig.value = config
  tableType.value = indexs
  tableIndex.value = index
  currentSectionIndex.value = indexs
  type.value = 1
  emit('dataChanged')
}
const handleDelete = (row, indexs, index) => {
  // 数据已变更
  emit('dataChanged')
  ElMessageBox.confirm('确定删除该行吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      sections.value[indexs].tableData.splice(index, 1)
    })
    .catch(() => {
      return
    })
}
const cancelForm = () => {
  isDialog.value = false
  projectBudget.value = {}
}
const submitForm = (data) => {
  isDialog.value = false
  let currentSection = sections.value[currentSectionIndex.value]
  if (type.value == 1) {
    if (tableType.value == 0) {
      sections.value[currentSectionIndex.value].tableData[tableIndex.value] = data
    } else if (tableType.value == 1) {
      sections.value[currentSectionIndex.value].tableData[tableIndex.value] = data
    }
  } else {
    currentSection.tableData.push(data)
  }
  projectBudget.value = {}
  // 数据已变更
  emit('dataChanged')
}
const handleAdd = (formConfig, index) => {
  isDialog.value = true
  type.value = 0
  currentSectionIndex.value = index
  dialogTableConfig.value = formConfig
  // 操作状态变更
  emit('dataChanged')
}

const handleBudgetTableChange = () => {
  // 更新申请省教育厅经费
  updateDepartmentFunding()
  // 经费预算表数据变更
  emit('dataChanged')
}

const handleBudgetInputChange = () => {
  emit('dataChanged')
}

// 计算申请省教育厅经费（经费预算表中"其中拟申请省教育厅资助"列的合计）
const updateDepartmentFunding = () => {
  // 辅助函数：根据简化名称查找表格行，支持完整格式的科目名称
  const findItemBySubjectName = (simpleName) => {
    // 科目名称映射：完整格式 -> 简化格式
    const subjectMapping = {
      '(一) 直接经费': '直接经费',
      '1.设备费': '设备费',
      '其中: 购置设备费': '购置设备费',
      '2.业务费': '业务费',
      '3.劳务费': '劳务费',
      '(二) 间接费用': '间接费用',
      '其中: 绩效支出': '绩效支出'
    }

    // 先尝试直接匹配简化名称
    let item = tableData2.value.find((item) => item.预算科目名称 === simpleName)

    // 如果没找到，尝试匹配完整格式
    if (!item) {
      for (const [fullName, shortName] of Object.entries(subjectMapping)) {
        if (shortName === simpleName) {
          item = tableData2.value.find((item) => item.预算科目名称 === fullName)
          break
        }
      }
    }

    return item
  }

  // 只计算直接经费和间接经费的"其中拟申请省教育厅资助"
  const directCost = Number(findItemBySubjectName('直接经费')?.['其中拟申请省教育厅资助'] || 0)
  const indirectCost = Number(findItemBySubjectName('间接费用')?.['其中拟申请省教育厅资助'] || 0)

  const total = directCost + indirectCost
  projectBudget1.value.departmentfunding = total === 0 ? 0 : Number(total.toFixed(2))
}

// 验证"其他"列合计是否等于依托单位支持经费和承担人自筹经费的和
const validateOtherColumnSum = () => {
  // 辅助函数：根据简化名称查找表格行，支持完整格式的科目名称
  const findItemBySubjectName = (simpleName) => {
    const subjectMapping = {
      '(一) 直接经费': '直接经费',
      '1.设备费': '设备费',
      '其中: 购置设备费': '购置设备费',
      '2.业务费': '业务费',
      '3.劳务费': '劳务费',
      '(二) 间接费用': '间接费用',
      '其中: 绩效支出': '绩效支出'
    }

    let item = tableData2.value.find((item) => item.预算科目名称 === simpleName)

    if (!item) {
      for (const [fullName, shortName] of Object.entries(subjectMapping)) {
        if (shortName === simpleName) {
          item = tableData2.value.find((item) => item.预算科目名称 === fullName)
          break
        }
      }
    }

    return item
  }

  // 计算"其他"列的合计（只计算直接经费和间接经费）
  const directCostOther = Number(findItemBySubjectName('直接经费')?.['其他'] || 0)
  const indirectCostOther = Number(findItemBySubjectName('间接费用')?.['其他'] || 0)
  const otherColumnSum = directCostOther + indirectCostOther

  // 计算依托单位支持经费和承担人自筹经费的和
  const relyingUnitsFunding = Number(projectBudget1.value.relyingunitsfunding || 0)
  const selfFunding = Number(projectBudget1.value.selffunding || 0)
  const expectedSum = relyingUnitsFunding + selfFunding

  // 允许小数点精度误差
  const tolerance = 0.01
  const isValid = Math.abs(otherColumnSum - expectedSum) <= tolerance

  return {
    isValid,
    message: isValid ? '' : `经费预算表"其他"合计应和依托单位支持经费和承担人自筹经费的和（${expectedSum.toFixed(2)}万元）相等`
  }
}
const submit = async () => {
  try {
    emit('dataSaved')

    // 验证申请省教育厅经费是否超过限制
    const currentDepartmentFunding = projectBudget1.value.departmentfunding || 0
    const maxFunding = isJine.value

    // 当isJine为0时表示不限制，跳过验证
    if (maxFunding > 0 && currentDepartmentFunding > maxFunding) {
      ElMessage({
        message: `申请省教育厅经费（${currentDepartmentFunding}万元）超过了项目经费限额（${maxFunding}万元），请调整预算`,
        type: 'error',
        duration: 5000,
        showClose: true
      })
      return
    }
    const convertedBudgetData = convertTableDataToCellData(tableData2.value)
    let obj = {
      appid: props.appid,
      batchid: props.batchid,
      budgetDto: {
        ...projectBudget1.value,
        ...convertedBudgetData,
        basicdescription: basicdescription.value,
        detaileddescription: detaileddescription.value
      },
      appUnitbudgetdetails: sections.value[0].tableData
    }
    const res = await api9(obj)
    if (res.code === 200) {
      ElMessage.success('暂存成功')
      getData()
    } else {
      ElMessage.error('暂存失败')
    }
  } catch (error) {
    const firstErrorField = document.querySelector('.el-form-item.is-error')
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }
}
const submit2 = async () => {
  try {
    await formRef1.value.validate()
    emit('dataSaved')
    // 验证申请省教育厅经费是否超过限制
    const currentDepartmentFunding = projectBudget1.value.departmentfunding || 0
    const maxFunding = isJine.value

    // 当isJine为0时表示不限制，跳过验证
    if (maxFunding > 0 && currentDepartmentFunding > maxFunding) {
      ElMessage({
        message: `申请省教育厅经费（${currentDepartmentFunding}万元）超过了项目经费限额（${maxFunding}万元），请调整预算`,
        type: 'error',
        duration: 5000,
        showClose: true
      })
      return
    }
    const { isValid, errors } = validateBudget(tableData2.value)
    if (!isValid) {
      ElMessage({
        message: '经费预算表存在以下问题：\n' + errors.join('\n'),
        type: 'error',
        duration: 5000,
        showClose: true,
        grouping: true
      })
      return
    }

    // 验证"其他"列合计是否等于依托单位支持经费和承担人自筹经费的和
    const otherValidation = validateOtherColumnSum()
    if (!otherValidation.isValid) {
      ElMessage({
        message: otherValidation.message,
        type: 'error',
        duration: 5000,
        showClose: true
      })
      return
    }

    const convertedBudgetData = convertTableDataToCellData(tableData2.value)
    let obj = {
      appid: props.appid,
      batchid: props.batchid,
      budgetDto: {
        ...projectBudget1.value,
        ...convertedBudgetData,
        basicdescription: basicdescription.value,
        detaileddescription: detaileddescription.value
      },
      appUnitbudgetdetails: sections.value[0].tableData
    }
    const res = await api9(obj)
    if (res.code === 200) {
      ElMessage.success('保存成功')
      getData()
    } else {
      ElMessage.error('保存失败')
    }
  } catch (error) {
    const firstErrorField = document.querySelector('.el-form-item.is-error')
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }
}
const getData = async () => {
  try {
    const res = await api28({ appid: props.appid })
    if (res.code === 200) {
      emit('setData', res.data)
    } else {
      ElMessage.error(res.Message)
    }
  } catch (error) {
    ElMessage.error('获取申请书数据失败')
  }
}
const setData = (res) => {
  const { appBudget, appUnitbudgetdetails } = res
  if (appBudget) {
    projectBudget1.value = {
      departmentfunding: appBudget.departmentfunding || null,
      relyingunitsfunding: appBudget.relyingunitsfunding,
      selffunding: appBudget.selffunding,
      totalfunding: appBudget.totalfunding || null
    }
    tableData2.value = convertCellDataToTableData(appBudget)
    basicdescription.value = appBudget.basicdescription || ''
    detaileddescription.value = appBudget.detaileddescription || ''
    sections.value[0].tableData = appUnitbudgetdetails || []

    // 在数据加载完成后更新申请省教育厅经费
    nextTick(() => {
      updateDepartmentFunding()
    })
  }
}
const clearValidate = () => {
  if (formRef1.value) {
    formRef1.value.clearValidate()
  }
}
const close = () => {
  emit('close')
}

defineExpose({
  clearValidate,
  submit
})
watch(
  () => [projectBudget1.value.departmentfunding, projectBudget1.value.relyingunitsfunding, projectBudget1.value.selffunding],
  ([education, support, self]) => {
    // 当任何一个经费发生变化时，自动计算总经费
    const educationNum = Number(education || 0)
    const supportNum = Number(support || 0)
    const selfNum = Number(self || 0)
    const total = educationNum + supportNum + selfNum

    // 如果所有字段都为空或null，则总经费也设为null，否则设为计算结果（包括0）
    if ((education === null || education === undefined) && (support === null || support === undefined) && (self === null || self === undefined)) {
      projectBudget1.value.totalfunding = null
    } else {
      projectBudget1.value.totalfunding = total
    }

    const currentFunding = education || 0
    const maxFunding = isJine.value

    // 当isJine为0时表示不限制，跳过验证
    if (maxFunding > 0 && currentFunding > maxFunding) {
      ElMessage.warning(`申请省教育厅经费（${currentFunding}万元）超过了项目经费限额（${maxFunding}万元）`)
    }
  },
  { immediate: true }
)

onMounted(() => {
  setData(props.projectData)
})
</script>
<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}

.budget-validation-tip {
  margin: 10px 0;

  .el-alert {
    border-radius: 4px;
  }
}
</style>
