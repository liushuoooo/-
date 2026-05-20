<template>
  <div style="padding: 0 10px">
    <div class="page-container">
      <el-form v-if="!isReadOnly" :model="formData" :rules="rules" ref="formRef" label-position="left">
        <h3 class="pagetitle" style="margin: 0 0 10px">运行与保障</h3>
        <div class="section-title" style="margin-bottom: 10px">组织机构建设</div>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="专职管理人员(人)" prop="fullTimeManagementPersonnel" label-width="130">
              <el-input-number
                v-model="formData.fullTimeManagementPersonnel"
                :min="0"
                @input="handleInput()"
                @change="handleChange('fullTimeManagementPersonnel')" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="召开技术咨询、指导会议(次)" prop="conveneTechnicalConsultationAndGuidanceMeetings">
              <el-input-number
                v-model="formData.conveneTechnicalConsultationAndGuidanceMeetings"
                :min="0"
                @input="handleInput()"
                @change="handleChange('conveneTechnicalConsultationAndGuidanceMeetings')" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="管理制度(项)" prop="managementSystem" label-width="100">
              <el-input-number v-model="formData.managementSystem" :min="0" @input="handleInput()" @change="handleChange('managementSystem')" />
            </el-form-item>
          </el-col>
        </el-row>
        <div class="section-title" style="margin-bottom: 10px">条件保障</div>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="工程试验用房(平方米)" prop="engineeringTestRoom">
              <el-input-number
                v-model="formData.engineeringTestRoom"
                :min="0"
                @input="handleInput()"
                @change="handleChange('engineeringTestRoom')" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="办公用房(平方米)" prop="officeSpace">
              <el-input-number v-model="formData.officeSpace" :min="0" @input="handleInput()" @change="handleChange('officeSpace')" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="仪器设备装备总数(台)" prop="totalNumberOfInstrumentsAndEquipment">
              <el-input-number
                v-model="formData.totalNumberOfInstrumentsAndEquipment"
                :min="0"
                @input="handleInput()"
                @change="handleChange('totalNumberOfInstrumentsAndEquipment')" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20" style="margin-top: 10px">
          <el-col :span="6">
            <el-form-item label="仪器设备装备总值(万元)" prop="totalValueOfInstrumentsAndEquipment">
              <el-input-number
                v-model="formData.totalValueOfInstrumentsAndEquipment"
                :min="0"
                @input="handleInput()"
                @change="handleChange('totalValueOfInstrumentsAndEquipment')" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="固定资产总额(万元)" prop="totalFixedAssets">
              <el-input-number v-model="formData.totalFixedAssets" :min="0" @input="handleInput()" @change="handleChange('totalFixedAssets')" />
            </el-form-item>
          </el-col>
        </el-row>
        <div class="section-title" style="margin-bottom: 10px">经费投入与支出</div>
        <el-row :gutter="20">
          <el-col :span="5">
            <el-form-item label="经费总投入(万元)" prop="totalInvestmentOfFunds">
              <el-input-number
                v-model="formData.totalInvestmentOfFunds"
                :min="0"
                @input="handleInput()"
                @change="handleChange('totalInvestmentOfFunds')" />
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="其中：依托单位(万元)" prop="supportingOrganization">
              <el-input-number
                v-model="formData.supportingOrganization"
                :min="0"
                @input="handleInput()"
                @change="handleChange('supportingOrganization')" />
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="其中：政府部门(万元)" prop="governmentDepartment">
              <el-input-number
                v-model="formData.governmentDepartment"
                :min="0"
                @input="handleInput()"
                @change="handleChange('governmentDepartment')" />
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="其中：共建单位(万元)" prop="constructionUnit">
              <el-input-number v-model="formData.constructionUnit" :min="0" @input="handleInput()" @change="handleChange('constructionUnit')" />
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item label="其中：其他(万元)" prop="other">
              <el-input-number v-model="formData.other" :min="0" @input="handleInput()" @change="handleChange('other')" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-divider />
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="经费总支出(万元)" prop="totalExpenditureOfFunds">
              <el-input-number
                v-model="formData.totalExpenditureOfFunds"
                :min="0"
                @input="handleInput()"
                @change="handleChange('totalExpenditureOfFunds')" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="其中：财政专项经费(万元)" prop="financialSpecialFunds">
              <el-input-number
                v-model="formData.financialSpecialFunds"
                :min="0"
                @input="handleInput()"
                @change="handleChange('financialSpecialFunds')" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <!-- 查看 -->
      <div v-else>
        <div class="section-title" style="margin-bottom: 10px">组织机构建设</div>
        <el-descriptions border size="small" label-width="250px">
          <el-descriptions-item label="专职管理人员(人)">{{ formData.fullTimeManagementPersonnel }} </el-descriptions-item>
          <el-descriptions-item label="召开技术咨询、指导会议(次)">
            {{ formData.conveneTechnicalConsultationAndGuidanceMeetings }}</el-descriptions-item
          >
          <el-descriptions-item label="管理制度(项)"> {{ formData.managementSystem }}</el-descriptions-item>
        </el-descriptions>
        <div class="section-title" style="margin-bottom: 10px">条件保障</div>
        <el-descriptions border size="small" label-width="250px" :column="5">
          <el-descriptions-item label="工程试验用房(平方米)">{{ formData.engineeringTestRoom }} </el-descriptions-item>
          <el-descriptions-item label="办公用房(平方米)"> {{ formData.officeSpace }}</el-descriptions-item>
          <el-descriptions-item label="仪器设备装备总数(台)"> {{ formData.totalNumberOfInstrumentsAndEquipment }}</el-descriptions-item>
          <el-descriptions-item label="仪器设备装备总值(万元)"> {{ formData.totalValueOfInstrumentsAndEquipment }}</el-descriptions-item>
          <el-descriptions-item label="固定资产总额(万元)"> {{ formData.totalFixedAssets }}</el-descriptions-item>
        </el-descriptions>
        <div class="section-title" style="margin-bottom: 10px">经费投入与支出</div>
        <el-descriptions border size="small" label-width="250px" :column="5">
          <el-descriptions-item label="经费总投入(万元)">{{ formData.totalInvestmentOfFunds }} </el-descriptions-item>
          <el-descriptions-item label="其中：依托单位(万元)"> {{ formData.supportingOrganization }}</el-descriptions-item>
          <el-descriptions-item label="其中：政府部门(万元)"> {{ formData.governmentDepartment }}</el-descriptions-item>
          <el-descriptions-item label="其中：共建单位(万元)"> {{ formData.constructionUnit }}</el-descriptions-item>
          <el-descriptions-item label="其中：其他(万元)"> {{ formData.other }}</el-descriptions-item>
        </el-descriptions>
        <el-divider />
        <el-descriptions border size="small" label-width="250px" :column="2">
          <el-descriptions-item label="经费总支出(万元)">{{ formData.totalExpenditureOfFunds }} </el-descriptions-item>
          <el-descriptions-item label="其中：财政专项经费(万元)"> {{ formData.financialSpecialFunds }}</el-descriptions-item>
        </el-descriptions>
      </div>
      <Dialog
        v-if="isDialog"
        :title="dialogTitle"
        :formConfig="currentFormConfig"
        :formData="currentFormData"
        width="60%"
        :rules="currentFormRules"
        @close="cancelForm"
        @submit="submitForm">
      </Dialog>
      <template v-for="(section, indexs) in sections" :key="section">
        <div class="section-title">
          <span>
            {{ section.title }}
          </span>
          <el-button type="primary" size="small" @click="handleAdd(indexs)" style="float: right" :disabled="isReadOnly" v-show="!isReadOnly"
            >新增</el-button
          >
        </div>
        <el-table v-if="indexs === 0" :data="section.tableData" border size="small">
          <el-table-column prop="name" label="名称" />
          <el-table-column prop="model" label="型号" />
          <el-table-column prop="countryOfOrigin" label="产地" />
          <el-table-column prop="originalValue" label="原值（万元）" />
          <el-table-column prop="purchaseDate" label="购置日期" />
          <el-table-column prop="runningStatus" label="运行状况" />
          <el-table-column v-if="!isReadOnly" label="操作">
            <template #default="scope">
              <el-button type="primary" link size="small" @click="handleEdit(scope.row, indexs, scope.$index)">编辑</el-button>
              <el-button type="danger" link size="small" @click="handleDelete(scope.row, indexs, scope.$index)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-table v-if="indexs === 1" :data="section.tableData" border size="small" show-summary :summary-method="getTableSummary">
          <el-table-column prop="name" label="名称" />
          <el-table-column prop="amount" label="金额（万元）" />
          <el-table-column prop="quantity" label="数量（条）" />
          <el-table-column prop="productionCapacity" label="生产能力" />
          <el-table-column prop="productionDate" label="投产日期" />
          <el-table-column v-if="!isReadOnly" label="操作">
            <template #default="scope">
              <el-button type="primary" link size="small" @click="handleEdit(scope.row, indexs, scope.$index)">编辑</el-button>
              <el-button type="danger" link size="small" @click="handleDelete(scope.row, indexs, scope.$index)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <div v-if="!isReadOnly" class="pagefooter">
        <el-button type="primary" size="small" @click="submit"> 暂存本页 </el-button>
        <el-button type="success" size="small" @click="submit2"> 提交本页 </el-button>
        <el-button plain size="small" @click="close"> 关闭 </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { saveTheSecondPageApi, briefingDataQueryApi } from '@/api/platform/placceptance'
import { ElMessage, ElMessageBox } from 'element-plus'
import Dialog from '@/components/CustomDialog/index.vue'
// 定义Props
const props = defineProps({
  projectData: {
    type: Object,
    default: () => ({})
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})
// 定义Emits
const emit = defineEmits(['setData', 'close', 'dataChanged', 'dataSaved'])
// 表单校验规则
const rules = {
  fullTimeManagementPersonnel: [{ required: true, message: '请输入专职管理人员(人)', trigger: 'blur' }],
  conveneTechnicalConsultationAndGuidanceMeetings: [{ required: true, message: '请输入召开技术咨询、指导会议(次)', trigger: 'blur' }],
  managementSystem: [{ required: true, message: '请输入管理制度(项)', trigger: 'blur' }],
  engineeringTestRoom: [{ required: true, message: '请输入工程试验用房(平方米)', trigger: 'blur' }],
  officeSpace: [{ required: true, message: '请输入办公用房(平方米)', trigger: 'blur' }],
  totalNumberOfInstrumentsAndEquipment: [{ required: true, message: '请输入仪器设备装备总数(台)', trigger: 'blur' }],
  totalValueOfInstrumentsAndEquipment: [{ required: true, message: '请输入仪器设备装备总值(万元)', trigger: 'blur' }],
  totalFixedAssets: [{ required: true, message: '请输入固定资产总额(万元)', trigger: 'blur' }],
  totalInvestmentOfFunds: [{ required: true, message: '请输入经费总投入(万元)', trigger: 'blur' }],
  supportingOrganization: [{ required: true, message: '请输入依托单位(万元)', trigger: 'blur' }],
  governmentDepartment: [{ required: true, message: '请输入政府部门(万元)', trigger: 'blur' }],
  constructionUnit: [{ required: true, message: '请输入共建单位(万元)', trigger: 'blur' }],
  other: [{ required: true, message: '请输入其他(万元)', trigger: 'blur' }],
  totalExpenditureOfFunds: [{ required: true, message: '请输入经费总支出(万元)', trigger: 'blur' }],
  financialSpecialFunds: [{ required: true, message: '请输入财政专项经费(万元)', trigger: 'blur' }]
}
// 仪器设备装备表格配置
const INSTRUMENT_EQUIPMENT_CONFIG = [
  { prop: 'name', label: '名称' },
  { prop: 'model', label: '型号' },
  { prop: 'countryOfOrigin', label: '产地' },
  { prop: 'originalValue', label: '原值(万元)' },
  { prop: 'purchaseDate', label: '购置日期' },
  { prop: 'runningStatus', label: '运行状况' },
  { slot: 'cz', label: '操作' }
]
// 仪器设备装备表格表单配置
const INSTRUMENT_EQUIPMENT_FORM_CONFIG = [
  { type: 'input', label: '名称', key: 'name' },
  { type: 'input', label: '型号', key: 'model' },
  { type: 'input', label: '产地', key: 'countryOfOrigin' },
  { type: 'inputNumber', label: '原值(万元)', key: 'originalValue', width: '100%' },
  { type: 'time', label: '购置日期', key: 'purchaseDate', width: '100%' },
  { type: 'input', label: '运行状况', key: 'runningStatus' }
]
// 仪器设备装备表格验证规则
const INSTRUMENT_EQUIPMENT_RULES = {
  name: [{ required: true, message: '请输入名称', trigger: 'blur' }],
  model: [{ required: true, message: '请输入型号', trigger: 'blur' }],
  countryOfOrigin: [{ required: true, message: '请输入产地', trigger: 'blur' }],
  originalValue: [{ required: true, message: '请输入原值(万元)', trigger: 'blur' }],
  purchaseDate: [{ required: true, message: '请选择购置日期', trigger: 'change' }],
  runningStatus: [{ required: true, message: '请输入运行状况', trigger: 'blur' }]
}
// 中试生产线建设表格配置
const MIDDLE_TEST_LINE_CONFIG = [
  { prop: 'name', label: '名称' },
  { prop: 'amount', label: '金额(万元)' },
  { prop: 'quantity', label: '数量(条)' },
  { prop: 'productionCapacity', label: '生产能力' },
  { prop: 'productionDate', label: '投产日期' },
  { slot: 'cz', label: '操作' }
]
const MIDDLE_TEST_LINE_FORM_CONFIG = [
  { type: 'input', label: '名称', key: 'name' },
  { type: 'inputNumber', label: '金额(万元)', key: 'amount', width: '100%' },
  { type: 'inputNumber', label: '数量(条)', key: 'quantity', width: '100%', precision: 0 },
  { type: 'input', label: '生产能力', key: 'productionCapacity' },
  { type: 'time', label: '投产日期', key: 'productionDate', width: '100%' }
]
// 中试生产线建设验证规则
const MIDDLE_TEST_LINE_RULES = {
  name: [{ required: true, message: '请输入名称', trigger: 'blur' }],
  amount: [{ required: true, message: '请输入金额(万元)', trigger: 'blur' }],
  quantity: [{ required: true, message: '请输入数量(条)', trigger: 'blur' }],
  productionCapacity: [{ required: true, message: '请输入生产能力', trigger: 'blur' }],
  productionDate: [{ required: true, message: '请选择投产日期', trigger: 'change' }]
}
// 表格配置
const sections = ref([
  {
    title: '仪器设备装备情况(20万元以上)',
    tableData: [],
    tableConfig: props.isReadOnly ? INSTRUMENT_EQUIPMENT_CONFIG.slice(0, 6) : INSTRUMENT_EQUIPMENT_CONFIG,
    formConfig: INSTRUMENT_EQUIPMENT_FORM_CONFIG,
    rules: INSTRUMENT_EQUIPMENT_RULES
  },
  {
    title: '中试生产线建设情况',
    tableData: [],
    tableConfig: props.isReadOnly ? MIDDLE_TEST_LINE_CONFIG.slice(0, 5) : MIDDLE_TEST_LINE_CONFIG,
    formConfig: MIDDLE_TEST_LINE_FORM_CONFIG,
    rules: MIDDLE_TEST_LINE_RULES
  }
])
function handleInput() {
  emit('dataChanged')
}
const isDialog = ref(false)
const dialogTitle = ref('')
const type = ref(0)
const currentSectionIndex = ref(0)
const currentIndex = ref(0)
const currentFormData = ref({})
const currentFormRules = computed(() => {
  return sections.value[currentSectionIndex.value].rules
})
const currentFormConfig = computed(() => {
  return sections.value[currentSectionIndex.value].formConfig
})
function getTableSummary({ columns, data }) {
  const sums = []
  const amountSum = data.reduce((prev, curr) => prev + (Number(curr.amount) || 0), 0)
  const quantitySum = data.reduce((prev, curr) => prev + (Number(curr.quantity) || 0), 0)
  columns.forEach((column, index) => {
    if (index === 0) {
      sums[index] = '合计' // 第1列（名称列）显示“合计”
    } else if (index === 1) {
      sums[index] = amountSum // 第2列（金额列）赋值合计值
    } else if (index === 2) {
      sums[index] = quantitySum // 第3列（数量列）赋值合计值
    } else {
      sums[index] = '' // 其他列空值
    }
  })
  return sums
}
function handleEdit(data, indexs, index) {
  dialogTitle.value = '编辑'
  isDialog.value = true
  if (indexs === 0) {
    currentFormData.value = { ...data, originalValue: Number(data.originalValue) }
  } else {
    currentFormData.value = { ...data, amount: Number(data.amount), quantity: Number(data.quantity) }
  }
  currentSectionIndex.value = indexs
  currentIndex.value = index
  type.value = 1
}
function handleDelete(_, indexs, index) {
  ElMessageBox.confirm('确定删除该行吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      emit('dataChanged')
      if (indexs === 0) {
        sections.value[0].tableData.splice(index, 1)
      } else {
        sections.value[1].tableData.splice(index, 1)
      }
    })
    .catch(() => {})
}
function handleAdd(indexs) {
  dialogTitle.value = '新增'
  isDialog.value = true
  currentSectionIndex.value = indexs
  type.value = 0
}
function handleChange(prop) {
  formRef.value.clearValidate(prop)
}
const submitForm = (data) => {
  const currentSection = sections.value[currentSectionIndex.value]
  if (type.value === 1) {
    // 编辑操作
    currentSection.tableData[currentIndex.value] = data
  } else {
    // 新增操作
    currentSection.tableData.push(data)
  }
  isDialog.value = false
  currentFormData.value = {}
  emit('dataChanged')
}
const cancelForm = () => {
  isDialog.value = false
  currentFormData.value = {}
}
// 表单数据
const formData = ref({})
const formRef = ref()
// 暂存
const submit = async () => {
  try {
    const res = await saveTheSecondPageApi({
      formdata1: {
        ...formData.value,
        instrumentEquipments: sections.value[0].tableData,
        pilotProductionLines: sections.value[1].tableData
      },
      platform: history.state.platform,
      id: projectDataId
    })
    if (res.code === 200) {
      ElMessage({
        message: '暂存成功',
        type: 'success',
        showClose: true,
        offset: 60
      })
      getData()
      emit('dataSaved')
      formRef.value.resetFields()
    }
  } catch (error) {}
}

// 金额按 2 位小数比较，避免浮点精度导致“相等仍报错”
const toMoney = (v) => Number(v.toFixed(2))
// 提交(带校验)
const submit2 = async () => {
  try {
    await formRef.value.validate()
    const totalInvest = toMoney(formData.value.totalInvestmentOfFunds)
    const partSum = toMoney(
      (formData.value.supportingOrganization || 0) +
        (formData.value.governmentDepartment || 0) +
        (formData.value.constructionUnit || 0) +
        (formData.value.other || 0)
    )
    if (partSum > totalInvest) {
      return ElMessage({
        message: '依托单位、政府部门、共建单位、和其他经费之和不能大于经费投入总数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    const totalExpend = toMoney(formData.value.totalExpenditureOfFunds)
    const specialFunds = toMoney(formData.value.financialSpecialFunds)
    if (specialFunds > totalExpend) {
      return ElMessage({
        message: '财政专项经费不能大于经费支出总数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    if (totalExpend > totalInvest) {
      return ElMessage({
        message: '经费总支出需小于经费总投入',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    const res = await saveTheSecondPageApi({
      formdata1: {
        ...formData.value,
        instrumentEquipments: sections.value[0].tableData,
        pilotProductionLines: sections.value[1].tableData
      },
      platform: history.state.platform,
      id: projectDataId
    })
    if (res.code === 200) {
      ElMessage({
        message: '保存成功',
        type: 'success',
        showClose: true,
        offset: 60
      })
      getData()
      emit('dataSaved')
    }
  } catch (error) {}
}

// 获取数据
const getData = async (id) => {
  try {
    const res = await briefingDataQueryApi({ platform: history.state.platform })
    if (res.code === 200) {
      emit('setData', res.data)
    }
  } catch (error) {}
}
function convertToNumber(obj) {
  // 如果是对象(非null)，递归处理每个属性
  if (Object.prototype.toString.call(obj) === '[object Object]') {
    const newObj = {}
    for (const key in obj) {
      newObj[key] = convertToNumber(obj[key])
    }
    return newObj
  }
  // 只处理字符串类型：非空字符串尝试转number，空字符串保持不变
  if (typeof obj === 'string') {
    return Number(obj)
  }
  // 非字符串类型(如数字、布尔等)直接返回
  return obj
}
// 设置表单数据
let projectDataId = null
const setData = (res) => {
  formData.value = res.data1 ? convertToNumber(res.data1) : {}
  sections.value[0].tableData = res.data1.instrumentEquipments || []
  sections.value[1].tableData = res.data1.pilotProductionLines || []
  projectDataId = res.id
}
// 清除校验
const clearValidate = () => {
  formRef.value?.clearValidate()
}
// 关闭
const close = () => {
  emit('close')
}

// 暴露方法
defineExpose({
  clearValidate,
  submit
})

// 监听projectData变化
watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      setData(newVal)
    }
  },
  { immediate: true }
)

onMounted(() => {})
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}
:deep(.el-form-item__label) {
  font-size: 12px;
}
.el-input-number {
  width: 100%;
}
.el-form-item {
  margin-bottom: 0;
}
.section-title {
  margin: 15px 0 10px;
  font-weight: bold;
  font-size: 14px;
}
</style>
