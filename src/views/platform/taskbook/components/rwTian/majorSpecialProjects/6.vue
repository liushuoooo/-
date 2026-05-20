<template>
  <div class="page-container">
    <h3 class="pagetitle">项目经费预算</h3>
    <div style="display: flex; border: 1px solid #ebeef5">
      <div style="width: 200px; border-right: 1px solid #ebeef5; text-align: center; line-height: 140px">申请经费（单位：万元）</div>
      <div style="flex: 1; display: flex; align-items: center; justify-content: center; padding: 10px">
        <el-form :model="projectBudget1" label-width="auto" label-position="left" style="display: flex; flex-wrap: wrap; gap: 20px">
          <el-form-item
            v-for="item in projectBudget_config"
            :key="item.key"
            :prop="item.key"
            :label="item.label"
            style="width: calc(50% - 14px); margin-bottom: 20px">
            <el-input-number v-model.number="projectBudget1[item.key]" :step="0.1" :min="0" :precision="2" :disabled="true" style="width: 100%" />
          </el-form-item>
        </el-form>
      </div>
    </div>
    <div class="section-title">经费预算表（单位：万元）</div>
    <BudgetTable
      :tableData="tableData"
      :tableConfig="projectBudgetTable"
      :showIndex="true"
      :showSummary="true"
      :isReadOnly="isReadOnly"
      @dataChanged="() => emit('dataChanged')"
      ref="budgetTableRef">
    </BudgetTable>
    <!-- <h4>项目预算基本测算说明（只测算直接费用，单价50万以上的设备须详细说明）</h4>
    <el-input
      v-model="basicdescription"
      maxlength="1000"
      placeholder=""
      show-word-limit
      type="textarea"
      :autosize="{ minRows: 6, maxRows: 6 }"
      :disabled="isReadOnly"
      @input="emit('dataChanged')" />
    <h4>单价50万以上的设备详细说明（无相关情况本栏填无）</h4>
    <el-input
      v-model="detaileddescription"
      maxlength="1000"
      placeholder=""
      show-word-limit
      type="textarea"
      :autosize="{ minRows: 6, maxRows: 6 }"
      :disabled="isReadOnly"
      @input="emit('dataChanged')" /> -->
    <!-- 申报单位、合作单位经费预算明细表 -->
    <div>
      <div class="section-title">
        <span> 申报单位、合作单位经费预算明细表（单位：万元）（无此类情况可不填） </span>
        <el-button type="primary" size="small" @click="handleAdd(projectBudget_table_config_2)" style="float: right" v-if="!isReadOnly"
          >新增</el-button
        >
      </div>
      <Table
        :showIndex="true"
        :stripe="true"
        :tableData="tableDataUnit"
        :tableConfig="tableConfig"
        :isReadOnly="isReadOnly"
        @modify="(data, index) => modify(data, index, projectBudget_table_config_2)"
        @sc="handleDelete(_, index)">
      </Table>
    </div>
    <!-- 各子课题经费预算 -->
    <template v-if="subtopicBudgetData.length > 0">
      <div class="section-title" style="margin-top: 30px">各子课题经费预算（单位：万元）</div>
      <el-table :data="subtopicBudgetData" :header-cell-style="{ color: 'rgba(0, 0, 0, 0.7)' }" border>
        <el-table-column
          v-for="(item, index) in subtopicBudgetTableConfig"
          :key="index"
          :label="item.label"
          :prop="item.prop"
          :width="item.width"
          :min-width="item.minWidth"
          align="center">
          <template #default="scope">
            <template v-if="item.type === 'input'">
              <span>{{ scope.row[item.prop] }}</span>
            </template>
            <template v-else-if="item.type === 'display'">
              <span>{{ scope.row[item.prop] && scope.row[item.prop] > 0 ? scope.row[item.prop].toFixed(2) : '' }}</span>
            </template>
            <template v-else-if="item.type === 'action'">
              <el-button type="primary" link size="small" icon="edit" @click="handleSubtopicBudgetEdit(scope.$index)" :disabled="isReadOnly"
                >修改</el-button
              >
            </template>
            <template v-else>
              <span>{{ scope.row[item.prop] }}</span>
            </template>
          </template>
        </el-table-column>
      </el-table>
    </template>
    <Dialog
      v-if="isDialog"
      :formConfig="projectBudget_table_config_2"
      :formData="projectBudget"
      :rules="projectBudget_table_config_2_rules"
      @close="cancelForm"
      @submit="submitForm">
    </Dialog>
    <!-- 子课题经费编辑弹窗 -->
    <el-dialog v-model="isSubtopicBudgetDialog" title="编辑" width="600px" :close-on-click-modal="false">
      <el-form :model="subtopicBudgetForm" label-width="auto" label-position="left">
        <el-form-item label="子课题承担单位">
          <el-input v-model="subtopicBudgetForm.subtopicunit" placeholder="请输入子课题承担单位" />
        </el-form-item>
        <el-form-item label="子课题负责人">
          <el-input v-model="subtopicBudgetForm.subtopicleader" placeholder="请输入子课题负责人" />
        </el-form-item>
        <el-form-item label="直接经费">
          <el-input-number
            v-model="subtopicBudgetForm.directfunds"
            :min="0"
            :precision="2"
            :step="0.1"
            style="width: 100%"
            @change="
              () => {
                const directFunds = Number(subtopicBudgetForm.directfunds || 0)
                const indirectFunds = Number(subtopicBudgetForm.indirectfunds || 0)
                subtopicBudgetForm.totalfunds = directFunds > 0 || indirectFunds > 0 ? Number((directFunds + indirectFunds).toFixed(2)) : null
              }
            " />
        </el-form-item>
        <el-form-item label="间接经费">
          <el-input-number
            v-model="subtopicBudgetForm.indirectfunds"
            :min="0"
            :precision="2"
            :step="0.1"
            style="width: 100%"
            @change="
              () => {
                const directFunds = Number(subtopicBudgetForm.directfunds || 0)
                const indirectFunds = Number(subtopicBudgetForm.indirectfunds || 0)
                subtopicBudgetForm.totalfunds = directFunds > 0 || indirectFunds > 0 ? Number((directFunds + indirectFunds).toFixed(2)) : null
              }
            " />
        </el-form-item>
        <el-form-item label="合计">
          <el-input-number v-model="subtopicBudgetForm.totalfunds" :disabled="true" :precision="2" style="width: 100%" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="cancelSubtopicBudgetEdit">取消</el-button>
          <el-button type="primary" @click="confirmSubtopicBudgetEdit">确定</el-button>
        </span>
      </template>
    </el-dialog>

    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit"> 暂存本页 </el-button>
      <el-button type="success" size="small" @click="submit2"> 提交本页 </el-button>
      <el-button plain size="small" @click="() => emit('close')"> 关闭 </el-button>
    </div>
    <div v-if="isReadOnly" class="pagefooter">
      <el-button plain size="small" @click="() => emit('close')"> 关闭 </el-button>
    </div>
  </div>
</template>
<script setup>
import { getTaskAssignmentDatacyMajorIndustry, fundSubmissionApi } from '@/api/platform/summary'
import { validateBudget } from '@/utils/budgetValidation'
import { ElMessage, ElMessageBox } from 'element-plus'
import Table from '@/components/CustomTable/index.vue'
import BudgetTable from '@/components/BudgetTable/index.vue'
import Dialog from '@/components/CustomDialog/index.vue'
const props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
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
const emit = defineEmits(['setData', 'close', 'dataChanged', 'dataSaved'])
const projectBudget = ref({})
const budgetTableRef = ref()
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
  },
  {
    slot: 'cz',
    label: '操作'
  }
]
const projectBudget1 = ref({})
const isDialog = ref(false)
// 子课题经费预算相关数据
const subtopicBudgetData = ref([])
const subtopicBudgetTableConfig = [
  {
    type: 'input',
    label: '子课题名称',
    prop: 'subtopicname',
    minWidth: 100,
  },
  {
    type: 'input',
    label: '子课题承担单位',
    prop: 'subtopicunit',
    minWidth: 50,
  },
  {
    type: 'input',
    label: '子课题负责人',
    prop: 'subtopicleader',
    minWidth: 25,
  },
  {
    type: 'display',
    label: '直接经费',
    prop: 'directfunds',
    minWidth: 25,
  },
  {
    type: 'display',
    label: '间接经费',
    prop: 'indirectfunds',
    minWidth: 25,
  },
  {
    type: 'display',
    label: '合计',
    prop: 'totalfunds',
    minWidth: 25,
  },
  {
    type: 'action',
    label: '操作',
    prop: 'action',
    minWidth: 30,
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
const dialogTableConfig = ref()
const basicdescription = ref()
const detaileddescription = ref()
const tableIndex = ref()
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
function convertCellDataToTableData(cellData) {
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
      row[columnProp] = value ? Number(value) : 0
    })
    return row
  })
  return result
}
function convertTableDataToCellData(tableData) {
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
const type = ref()
function handleAdd(formConfig) {
  isDialog.value = true
  dialogTableConfig.value = formConfig
  type.value = 0
  emit('dataChanged')
}
function modify(row, index, config) {
  isDialog.value = true
  projectBudget.value = Object.assign({}, row)
  dialogTableConfig.value = config
  tableIndex.value = index
  type.value = 1
  emit('dataChanged')
}
function handleDelete(_, index) {
  ElMessageBox.confirm('确定删除该行吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      tableDataUnit.value.splice(index, 1)
      emit('dataChanged')
    })
    .catch(() => {
      return
    })
}
function cancelForm() {
  isDialog.value = false
  projectBudget.value = {}
}
function submitForm(data) {
  isDialog.value = false
  if (type.value == 1) {
    tableDataUnit.value[tableIndex.value] = data
  } else {
    tableDataUnit.value.push(data)
  }
  projectBudget.value = {}
  // 数据已变更
  emit('dataChanged')
}
// 处理子课题经费编辑
function handleSubtopicBudgetEdit(index) {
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
function cancelSubtopicBudgetEdit() {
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
function confirmSubtopicBudgetEdit() {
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
async function submit() {
  try {
    emit('dataSaved')
    const convertedBudgetData = convertTableDataToCellData(tableData.value)
    // 处理子课题经费预算数据
    const subtopicBudgets = subtopicBudgetData.value.map((subtopic) => ({
      subtopicname: subtopic.subtopicname,
      subtopicunit: subtopic.subtopicunit,
      subtopicleader: subtopic.subtopicleader,
      directFunds: subtopic.directfunds || 0,
      indirectFunds: subtopic.indirectfunds || 0,
      totalFunds: subtopic.totalfunds || 0
    }))
    let obj = {
      appid: props.appid,
      batchid: props.batchid,
      tbid: props.projectData.taskbookSummary.tbid,
      budgetDto: {
        ...projectBudget1.value,
        ...convertedBudgetData,
        basicdescription: basicdescription.value,
        detaileddescription: detaileddescription.value
      },
      appUnitbudgetdetails: tableDataUnit.value,
      appSubtopicBudgets: subtopicBudgets
    }
    const res = await fundSubmissionApi(obj)
    if (res.code === 200) {
      ElMessage({
        message: '暂存成功',
        type: 'success',
        showClose: true
      })
      await getData()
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
    emit('dataSaved')
    const { isValid, errors } = validateBudget(tableData.value)
    if (!isValid) {
      ElMessage({
        message: '经费预算表存在以下问题：\n' + errors.join('\n'),
        type: 'error',
        showClose: true,
        grouping: true
      })
      return
    }
    const { departmentfunding, relyingunitsfunding, selffunding } = projectBudget1.value
    const summary = budgetTableRef.value.getSummary('其中拟申请省教育厅资助')
    const summary2 = budgetTableRef.value.getSummary('其他')
    if (summary != (departmentfunding || 0)) {
      ElMessage({
        message: `经费预算表存在以下问题：其中申请省教育厅资助合计应等于申请省教育厅经费(${departmentfunding || 0}万元)`,
        type: 'error',
        showClose: true
      })
      return
    }
    if (summary2 != relyingunitsfunding + selffunding) {
      ElMessage({
        message:
          `经费预算表存在以下问题：其他经费合计应等于依托单位支持经费和承担人自筹经费的和(${relyingunitsfunding + selffunding || 0}万元)`,
        type: 'error',
        showClose: true
      })
      return
    }
    const convertedBudgetData = convertTableDataToCellData(tableData.value)
    // 处理子课题经费预算数据
    const subtopicBudgets = subtopicBudgetData.value.map((subtopic) => ({
      subtopicName: subtopic.subtopicname,
      subtopicUnit: subtopic.subtopicunit,
      subtopicLeader: subtopic.subtopicleader,
      directFunds: subtopic.directfunds || 0,
      indirectFunds: subtopic.indirectfunds || 0,
      totalFunds: subtopic.totalfunds || 0
    }))
    let obj = {
      appid: props.appid,
      batchid: props.batchid,
      tbid: props.projectData.taskbookSummary.tbid,
      budgetDto: {
        ...projectBudget1.value,
        ...convertedBudgetData,
        basicdescription: basicdescription.value,
        detaileddescription: detaileddescription.value
      },
      appUnitbudgetdetails: tableDataUnit.value,
      appSubtopicBudgets: subtopicBudgets
    }
    const res = await fundSubmissionApi(obj)
    if (res.code === 200) {
      ElMessage({
        message: '保存成功',
        type: 'success',
        showClose: true
      })
      await getData()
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
    const res = await getTaskAssignmentDatacyMajorIndustry({ appid: props.appid, tbStatus: history.state.tbStatus })
    if (res.code === 200) {
      emit('setData', res.data)
    } else {
      ElMessage({
        message: res.Message,
        type: 'error',
        showClose: true
      })
    }
  } catch (error) {}
}
function setData(res) {
  const { taskbookBudget, taskbookUnitbudgetdetails, taskbookSubtopicsbudgetdetails, appSubtopics } = res
  if (taskbookBudget) {
    projectBudget1.value = {
      departmentfunding: taskbookBudget.departmentfunding || 0,
      relyingunitsfunding: taskbookBudget.relyingunitsfunding || 0,
      selffunding: taskbookBudget.selffunding || 0,
      totalfunding: taskbookBudget.totalfunding || 0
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
defineExpose({
  submit
})
watch(
  () => props.projectData,
  (newProjectData) => {
    if (newProjectData && Object.keys(newProjectData).length > 0) {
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
.budget-validation-tip {
  margin: 10px 0;
  .el-alert {
    border-radius: 4px;
  }
}
</style>
