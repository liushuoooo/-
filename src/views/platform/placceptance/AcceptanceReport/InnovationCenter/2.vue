<template>
  <div class="page-container">
    <el-form v-if="!isReadOnly" :model="formData" :rules="rules" ref="formRef" label-width="auto" label-position="left">
      <template v-for="(mainSection, mainKey) in basicDataSections" :key="mainKey">
        <h3 class="pagetitle" :style="{ margin: mainSection.title === '体制机制改革' ? '20px 0 20px' : '0 0 10px' }">
          {{ mainSection.title }}
        </h3>
        <template v-for="(subSection, subKey) in mainSection" :key="subKey">
          <div v-if="subSection.title" class="section-title">{{ subSection.title }}</div>
          <el-row :gutter="20" v-for="(row, rowIndex) in subSection.items" :key="`${mainKey}-${subKey}-${rowIndex}`"
            style="margin: 0 auto">
            <el-col :span="12" v-for="(field, colIndex) in row" :key="`${mainKey}-${subKey}-${rowIndex}-${colIndex}`">
              <el-form-item :label="field.label" :prop="field.prop">
                <el-input-number style="width: 100%" v-model="formData[field.prop]" :min="0" @input="handleInput()"
                  @change="handleChange(field.prop)" :disabled="isReadOnly" />
              </el-form-item>
            </el-col>
          </el-row>
        </template>
      </template>
    </el-form>
    <div v-else>
      <template v-for="(mainSection, mainKey) in basicDataSections" :key="mainKey">
        <h3 class="pagetitle" :style="{ margin: mainSection.title === '体制机制改革' ? '20px 0 20px' : '0 0 10px' }">
          {{ mainSection.title }}
        </h3>
        <template v-for="(subSection, subKey) in mainSection" :key="subKey">
          <div v-if="subSection.title" class="section-title">{{ subSection.title }}</div>
          <el-descriptions :column="2" border size="small" label-width="20%" v-for="(row, rowIndex) in subSection.items"
            :key="`${mainKey}-${subKey}-${rowIndex}`">
            <el-descriptions-item v-for="(field, colIndex) in row" :key="`${mainKey}-${subKey}-${rowIndex}-${colIndex}`"
              :label="field.label">
              <span class="descriptions-value">{{ formData[field.prop] ?? '' }}</span>
            </el-descriptions-item>
          </el-descriptions>
        </template>
      </template>
    </div>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit"> 暂存本页 </el-button>
      <el-button type="success" size="small" @click="submit2"> 提交本页 </el-button>
      <el-button plain size="small" @click="() => emit('close')"> 关闭 </el-button>
    </div>
  </div>
</template>

<script setup>
import { saveTheSecondPageApi } from '@/api/platform/placceptance'
import { ElMessage } from 'element-plus'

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
const emit = defineEmits(['close', 'dataChanged', 'dataSaved', 'setFatherData'])
// 优化后的数据结构：整合标题和字段，便于统一循环
const basicDataSections = {
  operationalSupport: {
    title: '运行保障',
    organizationalStructureConstruction: {
      title: '组织机构建设',
      items: [
        [
          { label: '专职管理人员(人)', prop: 'organizationalStructureConstruction_fullTimeManagementPersonnel' },
          { label: '召开专题会议(次)', prop: 'organizationalStructureConstruction_conveneASpecialMeeting' }
        ]
      ]
    },
    conditionalGuarantee: {
      title: '条件保障',
      items: [
        [
          { label: '建筑面积(平方米)', prop: 'conditionalGuarantee_floorArea' },
          { label: '省部级以上社科平台(个)', prop: 'conditionalGuarantee_socialSciencePlatformsAtOrAboveTheProvincialAndMinisterialLevel' }
        ],
        [
          { label: '大型仪器设备数量(台/套)', prop: 'conditionalGuarantee_quantityOfInstrumentsAndEquipment' },
          { label: '大型仪器设备价值(万元)', prop: 'conditionalGuarantee_valueOfInstrumentsAndEquipment' }
        ],
        [
          { label: '宣传报道(篇/次)', prop: 'conditionalGuarantee_publicityReport' },
          { label: '工作简报(篇)', prop: 'conditionalGuarantee_workReport' }
        ],
        [{ label: '省级以上宣传报道(篇/次)', prop: 'conditionalGuarantee_provincialLevelAndAbovePublicityAndReporting' }]
      ]
    },
    fundingInputAndExpenditure: {
      title: '经费投入与支出',
      items: [
        [{ label: '经费总投入', prop: 'fundingInputAndExpenditure_totalInvestmentOfFunds' }],
        [
          { label: '其中:省财政专项经费', prop: 'fundingInputAndExpenditure_provincialSpecialFundsForFinance' },
          { label: '其中:国家教育和科技经费', prop: 'fundingInputAndExpenditure_nationalEducationAndTechnologyFunds' }
        ],
        [
          { label: '其中:行业部门和地方政府支持经费', prop: 'fundingInputAndExpenditure_industryDepartmentsAndLocalGovernmentSupportFunds' },
          {
            label: '其中:企业投入、高校自筹和国际合作经费',
            prop: 'fundingInputAndExpenditure_enterpriseInvestment_SelfRaisedByUniversities_AndInternationalCooperationFunds'
          }
        ],
        [
          { label: '经费总支出', prop: 'fundingInputAndExpenditure_totalExpenditureOfFunds' },
          { label: '其中:省财政专项经费', prop: 'fundingInputAndExpenditure__total_provincialSpecialFundsForFinance' }
        ]
      ]
    }
  },
  institutionalAndMechanismReform: {
    title: '体制机制改革与创新',
    institutionalConstructionAndReformMeasures: {
      title: '制度建设与改革举措(项)',
      items: [
        [
          { label: '建立制度', prop: 'institutionalConstructionAndReformMeasures_establishASystem' },
          { label: '出台措施', prop: 'institutionalConstructionAndReformMeasures_introduceMeasures' }
        ]
      ]
    }
  },
  researchInnovationAndOutput: {
    title: '科研创新与产出',
    researchInnovationAndOutput_0: {
      title: '',
      items: [
        [
          { label: '突破重大理论、科学问题和关键技术(个)', prop: 'breakthroughMajorTheories_scientificProblems_andKeyTechnologies' },
          { label: '开辟新领域和新方向(个)', prop: 'openUpNewFieldsAndDirections' }
        ]
      ]
    },
    researchInnovationAndOutput_1: {
      title: '科研奖励(项)',
      items: [
        [
          { label: '国家级科研奖励', prop: 'researchInnovationAndOutput_1_0' },
          { label: '省部级科研奖励', prop: 'researchInnovationAndOutput_1_1' }
        ]
      ]
    },
    researchInnovationAndOutput_2: {
      title: '学术论文(篇)',
      items: [
        [
          { label: '国际顶尖期刊论文', prop: 'researchInnovationAndOutput_2_0' },
          { label: '国内一流期刊论文', prop: 'researchInnovationAndOutput_2_1' }
        ],
        [
          { label: '国际权威期刊论文', prop: 'researchInnovationAndOutput_2_2' },
          { label: '其中协同发表论文', prop: 'researchInnovationAndOutput_2_3' }
        ]
      ]
    },
    researchInnovationAndOutput_3: {
      title: '知识产权',
      items: [
        [
          { label: '授权发明专利(件)', prop: 'researchInnovationAndOutput_3_0' },
          { label: '其中：授权国际专利(件)', prop: 'researchInnovationAndOutput_3_1' }
        ],
        [
          { label: '授权实用新型专利(件)', prop: 'researchInnovationAndOutput_3_2' },
          { label: '其他类型知识产权(件)', prop: 'researchInnovationAndOutput_3_3' }
        ],
        [
          { label: '负责制定或提交标准(项)', prop: 'researchInnovationAndOutput_3_4' },
          { label: '其中协同授权知识产权(项)', prop: 'researchInnovationAndOutput_3_5' }
        ]
      ]
    },
    researchInnovationAndOutput_4: {
      title: '科研项目',
      items: [
        [
          { label: '新增省部级项目(项)', prop: 'researchInnovationAndOutput_4_0' },
          { label: '新增省部级项目总经费(万元)', prop: 'researchInnovationAndOutput_4_1' }
        ],
        [
          { label: '新增国家级项目(项)', prop: 'researchInnovationAndOutput_4_2' },
          { label: '新增国家级项目总经费(万元)', prop: 'researchInnovationAndOutput_4_3' }
        ],
        [
          { label: '其中协同立项项目(项)', prop: 'researchInnovationAndOutput_4_4' },
          { label: '其中协同立项项目总经费(万元)', prop: 'researchInnovationAndOutput_4_5' }
        ]
      ]
    },
    researchInnovationAndOutput_5: {
      title: '基地平台',
      items: [
        [
          { label: '新增基地平台', prop: 'researchInnovationAndOutput_5_0' },
          { label: '其中：新增省部级以上基地平台', prop: 'researchInnovationAndOutput_5_1' }
        ]
      ]
    }
  }
}
// 表单校验规则
const rules = {
  organizationalStructureConstruction_fullTimeManagementPersonnel: [{ required: true, message: '请输入专职管理人员(人)', trigger: 'blur' }],
  organizationalStructureConstruction_conveneASpecialMeeting: [{ required: true, message: '请输入召开专题会议(次)', trigger: 'blur' }],
  conditionalGuarantee_floorArea: [{ required: true, message: '请输入建筑面积(平方米)', trigger: 'blur' }],
  conditionalGuarantee_socialSciencePlatformsAtOrAboveTheProvincialAndMinisterialLevel: [
    { required: true, message: '请输入省部级以上社科平台(个)', trigger: 'blur' }
  ],
  conditionalGuarantee_quantityOfInstrumentsAndEquipment: [{ required: true, message: '请输入仪器设备数量(台/套)', trigger: 'blur' }],
  conditionalGuarantee_valueOfInstrumentsAndEquipment: [{ required: true, message: '请输入仪器设备价值(万元)', trigger: 'blur' }],
  conditionalGuarantee_publicityReport: [{ required: true, message: '请输入宣传报道(篇/次)', trigger: 'blur' }],
  conditionalGuarantee_workReport: [{ required: true, message: '请输入工作简报(篇)', trigger: 'blur' }],
  conditionalGuarantee_provincialLevelAndAbovePublicityAndReporting: [
    { required: true, message: '请输入省级以上宣传报道(篇/次)', trigger: 'blur' }
  ],
  fundingInputAndExpenditure_totalInvestmentOfFunds: [{ required: true, message: '请输入经费总投入', trigger: 'blur' }],
  fundingInputAndExpenditure_provincialSpecialFundsForFinance: [{ required: true, message: '请输入省财政专项经费', trigger: 'blur' }],
  fundingInputAndExpenditure_nationalEducationAndTechnologyFunds: [{ required: true, message: '请输入国家教育和科技经费', trigger: 'blur' }],
  fundingInputAndExpenditure_industryDepartmentsAndLocalGovernmentSupportFunds: [
    { required: true, message: '请输入行业部门和地方政府支持经费', trigger: 'blur' }
  ],
  fundingInputAndExpenditure_enterpriseInvestment_SelfRaisedByUniversities_AndInternationalCooperationFunds: [
    { required: true, message: '请输入企业投入、高校自筹和国际合作经费', trigger: 'blur' }
  ],
  fundingInputAndExpenditure_totalExpenditureOfFunds: [{ required: true, message: '请输入经费总支出', trigger: 'blur' }],
  fundingInputAndExpenditure__total_provincialSpecialFundsForFinance: [{ required: true, message: '请输入其中:省财政专项经费', trigger: 'blur' }],
  institutionalConstructionAndReformMeasures_establishASystem: [{ required: true, message: '请输入建立制度', trigger: 'blur' }],
  institutionalConstructionAndReformMeasures_introduceMeasures: [{ required: true, message: '请输入出台措施', trigger: 'blur' }],
  breakthroughMajorTheories_scientificProblems_andKeyTechnologies: [
    { required: true, message: '请输入突破重大理论、科学问题和关键技术(个)', trigger: 'blur' }
  ],
  openUpNewFieldsAndDirections: [{ required: true, message: '请输入开辟新领域和新方向(个)', trigger: 'blur' }],
  researchInnovationAndOutput_1_0: [{ required: true, message: '请输入国家级科研奖励', trigger: 'blur' }],
  researchInnovationAndOutput_1_1: [{ required: true, message: '请输入省部级科研奖励', trigger: 'blur' }],
  researchInnovationAndOutput_2_0: [{ required: true, message: '请输入国际顶尖期刊论文', trigger: 'blur' }],
  researchInnovationAndOutput_2_1: [{ required: true, message: '请输入国内一流期刊论文', trigger: 'blur' }],
  researchInnovationAndOutput_2_2: [{ required: true, message: '请输入国际权威期刊论文', trigger: 'blur' }],
  researchInnovationAndOutput_2_3: [{ required: true, message: '请输入其中协同发表论文', trigger: 'blur' }],
  researchInnovationAndOutput_3_0: [{ required: true, message: '请输入授权发明专利(件)', trigger: 'blur' }],
  researchInnovationAndOutput_3_1: [{ required: true, message: '请输入其中：授权国际专利(件)', trigger: 'blur' }],
  researchInnovationAndOutput_3_2: [{ required: true, message: '请输入授权实用新型专利(件)', trigger: 'blur' }],
  researchInnovationAndOutput_3_3: [{ required: true, message: '请输入其他类型知识产权(件)', trigger: 'blur' }],
  researchInnovationAndOutput_3_4: [{ required: true, message: '请输入负责制定或提交标准(项)', trigger: 'blur' }],
  researchInnovationAndOutput_3_5: [{ required: true, message: '请输入其中协同授权知识产权(项)', trigger: 'blur' }],
  researchInnovationAndOutput_4_0: [{ required: true, message: '请输入新增省部级项目(项)', trigger: 'blur' }],
  researchInnovationAndOutput_4_1: [{ required: true, message: '请输入新增省部级项目总经费(万元)', trigger: 'blur' }],
  researchInnovationAndOutput_4_2: [{ required: true, message: '请输入新增国家级项目(项)', trigger: 'blur' }],
  researchInnovationAndOutput_4_3: [{ required: true, message: '请输入新增国家级项目总经费(万元)', trigger: 'blur' }],
  researchInnovationAndOutput_4_4: [{ required: true, message: '请输入其中协同立项项目(项)', trigger: 'blur' }],
  researchInnovationAndOutput_4_5: [{ required: true, message: '请输入其中协同立项项目总经费(万元)', trigger: 'blur' }],
  researchInnovationAndOutput_5_0: [{ required: true, message: '请输入新增基地平台', trigger: 'blur' }],
  researchInnovationAndOutput_5_1: [{ required: true, message: '请输入其中：新增省部级以上基地平台', trigger: 'blur' }]
}
function handleInput() {
  emit('dataChanged')
}
function handleChange(prop) {
  formRef.value.clearValidate(prop)
}
// 表单数据
const formData = ref({})
const formRef = ref()
// 暂存
async function submit() {
  try {
    const data = {
      formdata1: {
        ...formData.value
      },
      platform: history.state.platform,
      id: projectDataId
    }
    const res = await saveTheSecondPageApi(data)
    if (res.code === 200) {
      ElMessage({
        message: '暂存成功',
        type: 'success',
        showClose: true,
        offset: 60
      })
      clearValidate()
      getData()
      emit('dataSaved')
    }
  } catch (error) { }
}

// 金额按 2 位小数比较，避免浮点精度导致“分项之和等于总额仍报错”
const toMoney = (v) => Number(Number(v ?? 0).toFixed(2))

// 提交(带校验)
async function submit2() {
  try {
    await formRef.value.validate()
    const {
      fundingInputAndExpenditure_totalInvestmentOfFunds,
      fundingInputAndExpenditure_provincialSpecialFundsForFinance,
      fundingInputAndExpenditure_nationalEducationAndTechnologyFunds,
      fundingInputAndExpenditure_industryDepartmentsAndLocalGovernmentSupportFunds,
      fundingInputAndExpenditure_enterpriseInvestment_SelfRaisedByUniversities_AndInternationalCooperationFunds,
      fundingInputAndExpenditure_totalExpenditureOfFunds,
      fundingInputAndExpenditure__total_provincialSpecialFundsForFinance,
      researchInnovationAndOutput_3_1,
      researchInnovationAndOutput_3_0,
      researchInnovationAndOutput_4_4,
      researchInnovationAndOutput_4_0,
      researchInnovationAndOutput_4_2,
      researchInnovationAndOutput_4_3,
      researchInnovationAndOutput_4_5,
      researchInnovationAndOutput_4_1,
      researchInnovationAndOutput_5_1,
      researchInnovationAndOutput_5_0
    } = formData.value
    const fundingTotalInvest = toMoney(fundingInputAndExpenditure_totalInvestmentOfFunds)
    const fundingPartsSum = toMoney(
      (Number(fundingInputAndExpenditure_provincialSpecialFundsForFinance) || 0) +
      (Number(fundingInputAndExpenditure_nationalEducationAndTechnologyFunds) || 0) +
      (Number(fundingInputAndExpenditure_industryDepartmentsAndLocalGovernmentSupportFunds) || 0) +
      (Number(fundingInputAndExpenditure_enterpriseInvestment_SelfRaisedByUniversities_AndInternationalCooperationFunds) || 0)
    )
    if (fundingPartsSum > fundingTotalInvest) {
      return ElMessage({
        message: '省财政专项经费、国家教育和科技经费、行业部门和地方政府支持经费、企业投入、高校自筹和国际合作经费之和不能大于经费投入总数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    if (
      toMoney(fundingInputAndExpenditure__total_provincialSpecialFundsForFinance) >
      toMoney(fundingInputAndExpenditure_totalExpenditureOfFunds)
    ) {
      return ElMessage({
        message: '省财政专项经费支出数不能超过经费支出总数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    if (researchInnovationAndOutput_3_1 > researchInnovationAndOutput_3_0) {
      return ElMessage({
        message: '授权国际专利数不能超过授权发明专利总数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    if (researchInnovationAndOutput_4_4 > researchInnovationAndOutput_4_0 + researchInnovationAndOutput_4_2) {
      return ElMessage({
        message: '其中协同立项项目数不能超过新增省部级项目和新增国家级项目数之和',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    if (researchInnovationAndOutput_4_5 > researchInnovationAndOutput_4_1 + researchInnovationAndOutput_4_3) {
      return ElMessage({
        message: '其中协同立项项目总经费不能超过新增省部级项目总经费和新增国家级项目总经费之和',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    if (researchInnovationAndOutput_5_1 > researchInnovationAndOutput_5_0) {
      return ElMessage({
        message: '新增省部级以上基地平台数不能超过新增基地平台总数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    const data = {
      formdata1: {
        ...formData.value
      },
      platform: history.state.platform,
      id: projectDataId
    }
    const res = await saveTheSecondPageApi(data)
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
  } catch (error) {
    const firstErrorField = document.querySelector('.el-form-item.is-error')
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }
}
const getData = async () => {
  emit('setFatherData')
}
// 设置表单数据
let projectDataId = null
function convertToNumber(obj) {
  // 如果是对象(非null），递归处理每个属性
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
function setData(res) {
  formData.value = res.data1 ? convertToNumber(res.data1) : {}
  projectDataId = res.id
}
// 清除校验
const clearValidate = () => {
  formRef.value.clearValidate()
}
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
// 暴露方法
defineExpose({
  clearValidate,
  submit
})
onMounted(() => { })
</script>

<style lang="scss" scoped>
.page-container {
  padding: 0 10px 60px;
}

:deep(.el-form-item__label) {
  font-size: 12px;
}

.section-title {
  margin: 15px 0 10px;
  font-weight: bold;
  font-size: 14px;
}

:deep(.el-descriptions__table) {
  table-layout: fixed;
  width: 100%;
}
</style>
