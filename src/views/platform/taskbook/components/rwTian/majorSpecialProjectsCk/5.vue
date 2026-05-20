<template>
  <div class="page-container">
    <h3 class="pagetitle">项目经费预算</h3>
    <el-alert
      v-if="isFinancialExpertOpinion"
      style="margin-bottom: 10px"
      :title="`财务专家意见：${financialExpertOpinion}`"
      type="warning"
      show-icon
      :closable="false" />
    <div class="section-title">
      <span> 项目经费预算 </span>
    </div>
    <el-descriptions size="small" :column="4" border label-width="14%">
      <el-descriptions-item label="申请省教育厅经费">{{ projectBudget.departmentfunding }}</el-descriptions-item>
      <el-descriptions-item label="依托单位支持经费">{{ projectBudget.relyingunitsfunding }}</el-descriptions-item>
      <el-descriptions-item label="承担人自筹经费">{{ projectBudget.selffunding }}</el-descriptions-item>
      <el-descriptions-item label="总经费">{{ projectBudget.totalfunding.toFixed(2) }}</el-descriptions-item>
    </el-descriptions>
    <div class="section-title">经费预算表（单位：万元）</div>
    <BudgetTable :tableData="tableData" :tableConfig="projectBudgetTable" :showIndex="true" :showSummary="true" :isReadOnly="true" :ps="true">
    </BudgetTable>
    <!-- <div class="section-title">项目预算基本测算说明（只测算直接费用，单价50万以上的设备须详细说明）</div>
    <p>{{ basicdescription }}</p>
    <div class="section-title">单价50万以上的设备详细说明（无相关情况本栏填无）</div>
    <p>{{ detaileddescription }}</p> -->
    <!-- 申报单位、合作单位经费预算明细表 -->
    <div class="section-title">
      <span> 申报单位、合作单位经费预算明细表（单位：万元）（无此类情况可不填） </span>
    </div>
    <Table :showIndex="true" :stripe="true" :tableData="tableDataUnit" :tableConfig="tableConfig"> </Table>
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
import { financesuggestApi } from '@/api/platform/summary'
import useUserStore from '@/store/modules/user'
import Table from '@/components/CustomTable/index.vue'
import BudgetTable from '@/components/BudgetTable/index.vue'
const userStore = useUserStore()
const props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
  },
  appid: {
    type: Number,
    default: null
  }
})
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
const tableData = ref([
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
const tableDataUnit = ref([])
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
  }
]
const projectBudget = ref({})
// 子课题经费预算相关数据
const subtopicBudgetData = ref([])
const subtopicBudgetTableConfig = [
  {
    type: 'input',
    label: '子课题名称',
    prop: 'subtopicname',
    minWidth: 150
  },
  {
    type: 'input',
    label: '子课题承担单位',
    prop: 'subtopicunit',
    minWidth: 80
  },
  {
    type: 'input',
    label: '子课题负责人',
    prop: 'subtopicleader',
    minWidth: 70
  },
  {
    type: 'display',
    label: '直接经费',
    prop: 'directfunds',
    minWidth: 50
  },
  {
    type: 'display',
    label: '间接经费',
    prop: 'indirectfunds',
    minWidth: 50
  },
  {
    type: 'display',
    label: '合计',
    prop: 'totalfunds',
    minWidth: 50
  }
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
const basicdescription = ref()
const detaileddescription = ref()
const convertCellDataToTableData = (cellData) => {
  if (!cellData || typeof cellData !== 'object') {
    return tableData.value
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
          其他: 'laowufeioth  er'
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
const setData = (res) => {
  const { taskbookBudget, taskbookUnitbudgetdetails, appSubtopics, taskbookSubtopicsbudgetdetails } = res
  if (taskbookBudget) {
    projectBudget.value = {
      departmentfunding: taskbookBudget.departmentfunding || null,
      relyingunitsfunding: taskbookBudget.relyingunitsfunding,
      selffunding: taskbookBudget.selffunding,
      totalfunding: taskbookBudget.totalfunding || null
    }
    tableData.value = convertCellDataToTableData(taskbookBudget)
    basicdescription.value = taskbookBudget.basicdescription || ''
    detaileddescription.value = taskbookBudget.detaileddescription || ''
    tableDataUnit.value = taskbookUnitbudgetdetails || []
  }
  const appLen = appSubtopics?.length
  const budgetLen = taskbookSubtopicsbudgetdetails?.length
  if (appLen === 0) {
    subtopicBudgetData.value = []
  } else if (appLen === budgetLen) {
    subtopicBudgetData.value = taskbookSubtopicsbudgetdetails
  } else if (appLen > budgetLen) {
    initializeSubtopicBudgetSections(appSubtopics, taskbookSubtopicsbudgetdetails)
  } else {
    subtopicBudgetData.value = []
  }
}
const isFinancialExpertOpinion = ref(false)
const financialExpertOpinion = ref('')
function setFinancialExpertOpinion() {
  financesuggestApi({ appid: props.appid }).then((res) => {
    if (res.code === 200 && res.data.length > 0) {
      isFinancialExpertOpinion.value = true
      financialExpertOpinion.value = res.data
    }
  })
}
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

onMounted(() => {
  if (userStore.userInfo.userType != 32) return
  setFinancialExpertOpinion()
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
