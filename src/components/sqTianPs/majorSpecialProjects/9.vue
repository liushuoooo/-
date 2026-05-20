<template>
  <div class="page-container">
    <h3 class="pagetitle">项目经费预算</h3>
    <div>
      <div class="section-title">
        <span>
          项目经费预算
        </span>
      </div>
      <div class="project-budget-container">
        <div>
          <div class="label">申请省教育厅经费</div>
          <div class="value">{{ projectBudget1.departmentfunding }}</div>
        </div>
        <div>
          <div class="label">依托单位支持经费</div>
          <div class="value">{{ projectBudget1.relyingunitsfunding }}</div>
        </div>
        <div>
          <div class="label">承担人自筹经费</div>
          <div class="value">{{ projectBudget1.selffunding }}</div>
        </div>
        <div>
          <div class="label">总经费</div>
          <div class="value">{{ projectBudget1.totalfunding }}</div>
        </div>
      </div>
    </div>
    <div class="section-title">经费预算表（单位：万元）</div>
    <BudgetTable :tableData="tableData2" :tableConfig="projectBudgetTable" :showIndex="true" :showSummary="true"
      :isReadOnly="isReadOnly" :ps="true" @dataChanged="handleBudgetTableChange">
    </BudgetTable>
    <div class="section-title">项目预算基本测算说明（只测算直接费用，单价50万以上的设备须详细说明）</div>
    <p>{{ basicdescription }}</p>
    <div>
      <div class="section-title">单价50万以上的设备详细说明（无相关情况本栏填无）</div>
      <p>{{ detaileddescription }}</p>
    </div>
    <!-- 申报单位、合作单位经费预算明细表 -->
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
    <!-- 各子课题经费预算 -->
    <template v-if="subtopicBudgetData.length > 0">
      <div class="section-title">各子课题经费预算（单位：万元）</div>
      <el-table :data="subtopicBudgetData" :header-cell-style="{ color: 'rgba(0, 0, 0, 0.7)' }" border>
        <el-table-column v-for="(item, index) in subtopicBudgetTableConfig" :key="index" :label="item.label"
          :prop="item.prop" :width="item.width" :min-width="item.minWidth" align="center">
          <template #default="scope">
            <template v-if="item.type === 'input'">
              <span>{{ scope.row[item.prop] }}</span>
            </template>
            <template v-else-if="item.type === 'display'">
              <span>{{ scope.row[item.prop] && scope.row[item.prop] > 0 ? scope.row[item.prop].toFixed(2) : '' }}</span>
            </template>
            <template v-else-if="item.type === 'action'">
              <el-button type="primary" link size="small" icon="edit" @click="handleSubtopicBudgetEdit(scope.$index)"
                :disabled="isReadOnly">修改</el-button>
            </template>
            <template v-else>
              <span>{{ scope.row[item.prop] }}</span>
            </template>
          </template>
        </el-table-column>
      </el-table>
    </template>
    <Dialog v-if="isDialog" :formConfig="dialogTableConfig" :formData="projectBudget" :rules="currentFormRules"
      @close="cancelForm" @submit="submitForm">
    </Dialog>

    <!-- 子课题经费编辑弹窗 -->
    <el-dialog v-model="isSubtopicBudgetDialog" title="编辑" width="600px" :close-on-click-modal="false">
      <el-form :model="subtopicBudgetForm" label-width="auto" label-position="left">
        <!-- <el-form-item label="子课题名称">
          <span>{{ subtopicBudgetData[currentSubtopicIndex]?.subtopicName }}</span>
        </el-form-item> -->
        <el-form-item label="子课题承担单位">
          <el-input v-model="subtopicBudgetForm.subtopicunit" placeholder="请输入子课题承担单位" />
        </el-form-item>
        <el-form-item label="子课题负责人">
          <el-input v-model="subtopicBudgetForm.subtopicleader" placeholder="请输入子课题负责人" />
        </el-form-item>
        <el-form-item label="直接经费">
          <el-input-number v-model="subtopicBudgetForm.directfunds" :min="0" :precision="2" :step="0.1"
            style="width: 100%" @change="
              () => {
                const directFunds = Number(subtopicBudgetForm.directfunds || 0)
                const indirectFunds = Number(subtopicBudgetForm.indirectfunds || 0)
                subtopicBudgetForm.totalfunds = directFunds > 0 || indirectFunds > 0 ? Number((directFunds + indirectFunds).toFixed(2)) : null
              }
            " />
        </el-form-item>
        <el-form-item label="间接经费">
          <el-input-number v-model="subtopicBudgetForm.indirectfunds" :min="0" :precision="2" :step="0.1"
            style="width: 100%" @change="
              () => {
                const directFunds = Number(subtopicBudgetForm.directfunds || 0)
                const indirectFunds = Number(subtopicBudgetForm.indirectfunds || 0)
                subtopicBudgetForm.totalfunds = directFunds > 0 || indirectFunds > 0 ? Number((directFunds + indirectFunds).toFixed(2)) : null
              }
            " />
        </el-form-item>
        <el-form-item label="合计">
          <el-input-number v-model="subtopicBudgetForm.totalfunds" :disabled="true" :precision="2"
            style="width: 100%" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="cancelSubtopicBudgetEdit">取消</el-button>
          <el-button type="primary" @click="confirmSubtopicBudgetEdit">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
import Table from '@/components/CustomTable/index.vue'
import BudgetTable from '@/components/BudgetTable/index.vue'
import Dialog from '@/components/CustomDialog/index.vue'
const { proxy } = getCurrentInstance()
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
const projectBudget_table_config_2 = [
  {
    type: 'input',
    label: '单位名称',
    key: 'unitname'
  },
  {
    type: 'select',
    label: '单位类型',
    key: 'unittype',
    width: '100%',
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
    key: 'taskdivision'
  },
  {
    type: 'input',
    label: '研究任务负责人',
    key: 'taskleader'
  },
  {
    type: 'inputNumber',
    label: '合计',
    key: 'totalfunds',
    width: '100%'
  },
  {
    type: 'inputNumber',
    label: '专项经费：小计',
    key: 'specialfunds',
    width: '100%'
  },
  {
    type: 'inputNumber',
    label: '间接经费',
    key: 'indirectfunds',
    width: '100%'
  },
  {
    type: 'inputNumber',
    label: '自筹经费',
    key: 'selffunds',
    width: '100%'
  }
  // {
  //   type: "inputNumber",
  //   label: "自筹经费：小计（万元）",
  //   key: "自筹经费小计",
  // },
]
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
]
const emit = defineEmits(['setData', 'dataChanged', 'dataSaved'])
const projectBudget1 = ref({})
const formRef1 = ref(null)
const isDialog = ref(false)
const sections = ref([
  {
    title: '申报单位、合作单位经费预算明细表（单位：万元）（无此类情况可不填）',
    tableData: tableData4,
    tableConfig: tableConfig,
    formConfig: projectBudget_table_config_2,
    rules: projectBudget_table_config_2_rules
  }
])

// 子课题经费预算相关数据
const subtopicBudgetData = ref([])
const subtopicBudgetTableConfig = [
  {
    type: 'input',
    label: '子课题名称',
    prop: 'subtopicname'
  },
  {
    type: 'input',
    label: '子课题承担单位',
    prop: 'subtopicunit'
  },
  {
    type: 'input',
    label: '子课题负责人',
    prop: 'subtopicleader'
  },
  {
    type: 'display',
    label: '直接经费',
    prop: 'directfunds'
  },
  {
    type: 'display',
    label: '间接经费',
    prop: 'indirectfunds'
  },
  {
    type: 'display',
    label: '合计',
    prop: 'totalfunds'
  },
]

// 根据子课题情况初始化子课题经费预算sections
const initializeSubtopicBudgetSections = (appSubtopics) => {
  let str
  subtopicBudgetData.value = [
    ...appSubtopics.map((subtopic, index) => {
      subtopic.name == null ? (str = '子课题' + (index + 1)) : (str = `子课题${index + 1}: ${subtopic.name}`)
      return {
        subtopicname: str,
        subtopicunit: subtopic.undertakingunit || '',
        subtopicleader: subtopic.leader || '',
        directfunds: null,
        indirectfunds: null,
        totalfunds: null
      }
    })
  ]
}

const dialogTableConfig = ref()
const basicdescription = ref()
const detaileddescription = ref()
const tableIndex = ref()
const currentSectionIndex = ref()
const type = ref()
const tableType = ref()

// 子课题经费编辑相关
const isSubtopicBudgetDialog = ref(false)
const currentSubtopicIndex = ref(0)
const subtopicBudgetForm = ref({
  subtopicunit: '',
  subtopicleader: '',
  directfunds: null,
  indirectfunds: null,
  totalfunds: null
})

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
  proxy.$modal
    .confirm('确定删除该行吗？')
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

// 处理子课题经费编辑
const handleSubtopicBudgetEdit = (index) => {
  currentSubtopicIndex.value = index
  const subtopic = subtopicBudgetData.value[index]
  subtopicBudgetForm.value = {
    subtopicunit: subtopic.subtopicunit || '',
    subtopicleader: subtopic.subtopicleader || '',
    directfunds: subtopic.directfunds || null,
    indirectfunds: subtopic.indirectfunds || null,
    totalfunds: subtopic.totalfunds || null
  }
  isSubtopicBudgetDialog.value = true
  emit('dataChanged')
}

// 取消子课题经费编辑
const cancelSubtopicBudgetEdit = () => {
  isSubtopicBudgetDialog.value = false
  subtopicBudgetForm.value = {
    subtopicunit: '',
    subtopicleader: '',
    directfunds: null,
    indirectfunds: null,
    totalfunds: null
  }
}

// 确认子课题经费编辑
const confirmSubtopicBudgetEdit = () => {
  const directFunds = Number(subtopicBudgetForm.value.directfunds || 0)
  const indirectFunds = Number(subtopicBudgetForm.value.indirectfunds || 0)
  const totalFunds = directFunds > 0 || indirectFunds > 0 ? Number((directFunds + indirectFunds).toFixed(2)) : null

  subtopicBudgetData.value[currentSubtopicIndex.value] = {
    ...subtopicBudgetData.value[currentSubtopicIndex.value],
    subtopicunit: subtopicBudgetForm.value.subtopicunit || '',
    subtopicleader: subtopicBudgetForm.value.subtopicleader || '',
    directfunds: subtopicBudgetForm.value.directfunds || null,
    indirectfunds: subtopicBudgetForm.value.indirectfunds || null,
    totalfunds: totalFunds
  }

  isSubtopicBudgetDialog.value = false
  emit('dataChanged')
}

const handleBudgetInputChange = () => {
  // 预算输入变更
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
  // projectBudget1.value.departmentfunding = total === 0 ? null : Number(total.toFixed(2))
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
const setData = (res) => {
  const { appBudget, appUnitbudgetdetails, appSubtopics, appSubtopicsbudgetdetails } = res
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
  // 处理子课题经费预算数据
  if (appSubtopicsbudgetdetails && appSubtopicsbudgetdetails.length > 0 && appSubtopicsbudgetdetails.length == appSubtopics.length) {
    subtopicBudgetData.value = appSubtopicsbudgetdetails
  }
  if (appSubtopics && appSubtopics.length > 0 && appSubtopics.length > appSubtopicsbudgetdetails.length) {
    initializeSubtopicBudgetSections(appSubtopics, appSubtopicsbudgetdetails)
  }
  if (appSubtopics && appSubtopics.length > 0 && appSubtopics.length < appSubtopicsbudgetdetails.length) {
    subtopicBudgetData.value = []
  }
}
watch(
  () => [projectBudget1.value.departmentfunding, projectBudget1.value.relyingunitsfunding, projectBudget1.value.selffunding],
  ([education, support, self]) => {
    // 当任何一个经费发生变化时，自动计算总经费
    const educationNum = Number(education || 0)
    const supportNum = Number(support || 0)
    const selfNum = Number(self || 0)
    const total = educationNum + supportNum + selfNum

    // 如果所有字段都为空或0，则总经费也设为null，否则设为计算结果
    if ((education === null || education === undefined) && (support === null || support === undefined) && (self === null || self === undefined)) {
      projectBudget1.value.totalfunding = null
    } else {
      projectBudget1.value.totalfunding = total
    }
  },
  { immediate: true }
)

// 监听整个projectData的变化，更新所有数据
watch(
  () => props.projectData,
  (newProjectData) => {
    if (newProjectData && Object.keys(newProjectData).length > 0) {
      setData(newProjectData)
    }
  },
  { immediate: true }
)
onMounted(() => { })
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

.project-budget-container {
  display: flex;
  border: 1px solid #ebeef5;

  &>div {
    display: flex;

    .label {
      background-color: #f5f7fa;
      color: rgba(0, 0, 0, 0.7);
      padding: 10px;
      font-size: 12px;
      font-weight: 600;
    }

    .value {
      display: flex;
      align-items: center;
      min-width: 100px;
      padding: 5px;
      font-size: 12px;
      color: #303133;
    }
  }
}
</style>
