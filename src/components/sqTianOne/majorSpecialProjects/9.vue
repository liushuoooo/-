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
    <BudgetTable
      :tableData="tableData2"
      :tableConfig="projectBudgetTable"
      :showIndex="true"
      :showSummary="true"
      :isReadOnly="true"
      :ps="true">
    </BudgetTable>
    <div class="section-title">项目预算基本测算说明（只测算直接费用，单价50万以上的设备须详细说明）</div>
    <p>{{ basicdescription }}</p>
    <div>
      <div class="section-title">单价50万以上的设备详细说明（无相关情况本栏填无）</div>
      <p>{{ detaileddescription }}</p>
    </div>
    <!-- 申报单位、合作单位经费预算明细表 -->
    <template v-for="(section) in sections" :key="section.title">
      <div class="section-title">
        <span>
          {{ section.title }}
        </span>
      </div>
      <Table
        :showIndex="true"
        :stripe="true"
        :tableData="section.tableData"
        :tableConfig="section.tableConfig"
        :isReadOnly="true">
      </Table>
    </template>
    <!-- 各子课题经费预算 -->
    <template v-if="subtopicBudgetData.length > 0">
      <div class="section-title">各子课题经费预算（单位：万元）</div>
      <el-table :data="subtopicBudgetData" border>
        <el-table-column
          v-for="(item, index) in subtopicBudgetTableConfig"
          :key="index"
          :label="item.label"
          :prop="item.prop"
          :width="item.width"
          :min-width="item.minWidth"
          align="center">
          <template #default="scope">
            <template v-if="item.type === 'display'">
              <span>{{ scope.row[item.prop] && scope.row[item.prop] > 0 ? scope.row[item.prop].toFixed(2) : '' }}</span>
            </template>
            <template v-else>
              <span>{{ scope.row[item.prop] }}</span>
            </template>
          </template>
        </el-table-column>
      </el-table>
    </template>
  </div>
</template>
<script setup>
import Table from '@/components/CustomTable/index.vue'
import BudgetTable from '@/components/BudgetTable/index.vue'
let props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
  },
})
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
let projectBudget1 = ref({})
let sections = ref([
  {
    title: '申报单位、合作单位经费预算明细表（单位：万元）（无此类情况可不填）',
    tableData: tableData4,
    tableConfig: tableConfig,
    formConfig: projectBudget_table_config_2,
    rules: projectBudget_table_config_2_rules
  }
])

// 子课题经费预算相关数据
let subtopicBudgetData = ref([])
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
let basicdescription = ref()
let detaileddescription = ref()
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
    if (Object.keys(newProjectData).length > 0) {
      setData(newProjectData)
    }
  },
  { immediate: true }
)
</script>
<style lang="scss" scoped>
.budget-validation-tip {
  margin: 10px 0;

  .el-alert {
    border-radius: 4px;
  }
}
.project-budget-container{
  display: flex;
  border: 1px solid #ebeef5;
  & > div{
    display: flex;
    .label{
      background-color: #f5f7fa;
      color: rgba(0, 0, 0, 0.7);
      padding: 10px;
      font-size: 12px;
      font-weight: 600;
    }
    .value{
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
