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
      <el-button plain size="small" @click="close"> 关闭 </el-button>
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
          { label: '仪器设备数量(台/套)', prop: 'conditionalGuarantee_quantityOfInstrumentsAndEquipment' },
          { label: '仪器设备价值(万元)', prop: 'conditionalGuarantee_valueOfInstrumentsAndEquipment' }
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
          { label: '其中：省财政专项经费', prop: 'fundingInputAndExpenditure_provincialSpecialFundsForFinance' },
          { label: '其中：国家教育和科技经费', prop: 'fundingInputAndExpenditure_nationalEducationAndTechnologyFunds' }
        ],
        [
          { label: '其中：行业部门和地方政府支持经费', prop: 'fundingInputAndExpenditure_industryDepartmentsAndLocalGovernmentSupportFunds' },
          {
            label: '其中：企业投入、高校自筹和国际合作经费',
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
    title: '体制机制改革',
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
          { label: '突破重大理论问题(个)', prop: 'breakthroughMajorTheories_scientificProblems_andKeyTechnologies' },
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
          { label: '国际一流期刊论文', prop: 'researchInnovationAndOutput_2_0' },
          { label: '其中SSCI期刊论文', prop: 'researchInnovationAndOutput_2_1' }
        ],
        [
          { label: '国内一流期刊论文', prop: 'researchInnovationAndOutput_2_2' },
          { label: '其中CSSCI期刊论文', prop: 'researchInnovationAndOutput_2_3' }
        ]
      ]
    },
    researchInnovationAndOutput_3: {
      title: '知识产权(件)',
      items: [
        [
          { label: '授权发明专利', prop: 'researchInnovationAndOutput_3_0' },
          { label: '其中：授权国际专利', prop: 'researchInnovationAndOutput_3_1' }
        ],
        [
          { label: '其他类型知识产权', prop: 'researchInnovationAndOutput_3_2' },
          { label: '负责制定或提交标准', prop: 'researchInnovationAndOutput_3_3' }
        ]
      ]
    },
    researchInnovationAndOutput_4: {
      title: '科研项目',
      items: [
        [
          { label: '新增国家级项目(项)', prop: 'researchInnovationAndOutput_4_2' },
          { label: '新增国家级项目总经费(万元)', prop: 'researchInnovationAndOutput_4_3' }
        ],
        [
          { label: '新增省部级项目(项)', prop: 'researchInnovationAndOutput_4_0' },
          { label: '新增省部级项目总经费(万元)', prop: 'researchInnovationAndOutput_4_1' }
        ]
      ]
    }
  },
  socialServicesAndContributions: {
    title: '社会服务与贡献',
    socialServicesAndContributions_0: {
      title: '成果转化',
      items: [
        [
          { label: '新增技术合同(项)', prop: 'socialServicesAndContributions_0_0' },
          { label: '合同总金额(万元)', prop: 'socialServicesAndContributions_0_1' },
          { label: '经济效益(万元)', prop: 'socialServicesAndContributions_0_2' }
        ]
      ]
    },
    socialServicesAndContributions_1: {
      title: '应用对策(项)',
      items: [
        [
          { label: '提供智库报告、起草政府文件等', prop: 'socialServicesAndContributions_1_0' },
          { label: '获中央及省部级领导批示', prop: 'socialServicesAndContributions_1_1' }
        ]
      ]
    },
    socialServicesAndContributions_2: {
      title: '培养与引进人才(人)',
      items: [
        [
          { label: '获国家人才计划', prop: 'socialServicesAndContributions_2_0' },
          { label: '获省级以上人才计划', prop: 'socialServicesAndContributions_2_1' }
        ],
        [
          { label: '国外引进人才', prop: 'socialServicesAndContributions_2_2' },
          { label: '其他', prop: 'socialServicesAndContributions_2_3' }
        ]
      ]
    },
    socialServicesAndContributions_3: {
      title: '聘任人员(人)',
      items: [
        [
          { label: '总数', prop: 'socialServicesAndContributions_3_0' },
          { label: '全职固定', prop: 'socialServicesAndContributions_3_1' }
        ],
        [
          { label: '兼职与双聘', prop: 'socialServicesAndContributions_3_2' },
          { label: '访问与流动', prop: 'socialServicesAndContributions_3_3' }
        ],
        [
          { label: '专职管理队伍', prop: 'socialServicesAndContributions_3_4' },
          { label: '其他', prop: 'socialServicesAndContributions_3_5' }
        ],
        [
          { label: '高级职称', prop: 'socialServicesAndContributions_3_6' },
          { label: '中级职称', prop: 'socialServicesAndContributions_3_7' }
        ]
      ]
    },
    socialServicesAndContributions_4: {
      title: '培养学生(人)',
      items: [
        [
          { label: '博士', prop: 'socialServicesAndContributions_4_0' },
          { label: '硕士', prop: 'socialServicesAndContributions_4_1' }
        ],
        [
          { label: '本科', prop: 'socialServicesAndContributions_4_2' },
          { label: '其他', prop: 'socialServicesAndContributions_4_3' }
        ]
      ]
    },
    socialServicesAndContributions_5: {
      title: '团队建设(个)',
      items: [
        [
          { label: '团队建设', prop: 'socialServicesAndContributions_5_0' },
          { label: '其中省级以上', prop: 'socialServicesAndContributions_5_1' }
        ]
      ]
    }
  },
  disciplineConstruction: {
    title: '学科建设',
    disciplineConstruction_0: {
      title: '',
      items: [
        [
          { label: '双一流建设学科(个)', prop: 'disciplineConstruction_0_0' },
          { label: '培育交叉和新兴学科(个)', prop: 'disciplineConstruction_0_1' }
        ]
      ]
    }
  },
  cooperationAndExchange: {
    title: '合作交流',
    cooperationAndExchange_0: {
      title: '',
      items: [
        [
          { label: '国际性学术会议(次)', prop: 'cooperationAndExchange_0_0' },
          { label: '其中主办(次)', prop: 'cooperationAndExchange_0_1' }
        ]
      ]
    },
    cooperationAndExchange_1: {
      title: '',
      items: [
        [
          { label: '地区、双边会议(次)', prop: 'cooperationAndExchange_1_0' },
          { label: '其中主办(次)', prop: 'cooperationAndExchange_1_1' }
        ]
      ]
    },
    cooperationAndExchange_2: {
      title: '',
      items: [
        [
          { label: '全国性学术会议(次)', prop: 'cooperationAndExchange_2_0' },
          { label: '其中主办(次)', prop: 'cooperationAndExchange_2_1' }
        ]
      ]
    },
    cooperationAndExchange_3: {
      title: '',
      items: [
        [
          { label: '国际、国内学术机构任职(人)', prop: 'cooperationAndExchange_3_0' },
          { label: '其中担任主要职位(人)', prop: 'cooperationAndExchange_3_1' }
        ]
      ]
    },
    cooperationAndExchange_4: {
      title: '',
      items: [
        [
          { label: '派出学习交流(人)', prop: 'cooperationAndExchange_4_0' },
          { label: '其中半年以上人数(人)', prop: 'cooperationAndExchange_4_1' }
        ]
      ]
    },
    cooperationAndExchange_5: {
      title: '',
      items: [
        [
          { label: '国外学者到访(人)', prop: 'cooperationAndExchange_5_0' },
          { label: '其中3个月以上人数(人)', prop: 'cooperationAndExchange_5_1' }
        ]
      ]
    },
    cooperationAndExchange_6: {
      title: '',
      items: [[{ label: '重大国际合作(项)', prop: 'cooperationAndExchange_6_0' }]]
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
  researchInnovationAndOutput_2_1: [{ required: true, message: '请输入其中SSCI期刊论文', trigger: 'blur' }],
  researchInnovationAndOutput_2_2: [{ required: true, message: '请输入国际权威期刊论文', trigger: 'blur' }],
  researchInnovationAndOutput_2_3: [{ required: true, message: '请输入其中CSSCI期刊论文', trigger: 'blur' }],
  researchInnovationAndOutput_3_0: [{ required: true, message: '请输入授权发明专利(件)', trigger: 'blur' }],
  researchInnovationAndOutput_3_1: [{ required: true, message: '请输入其中：授权国际专利(件)', trigger: 'blur' }],
  researchInnovationAndOutput_3_2: [{ required: true, message: '请输入授权实用新型专利(件)', trigger: 'blur' }],
  researchInnovationAndOutput_3_3: [{ required: true, message: '请输入其他类型知识产权(件)', trigger: 'blur' }],
  researchInnovationAndOutput_4_0: [{ required: true, message: '请输入新增省部级项目(项)', trigger: 'blur' }],
  researchInnovationAndOutput_4_1: [{ required: true, message: '请输入新增省部级项目总经费(万元)', trigger: 'blur' }],
  researchInnovationAndOutput_4_2: [{ required: true, message: '请输入新增国家级项目(项)', trigger: 'blur' }],
  researchInnovationAndOutput_4_3: [{ required: true, message: '请输入新增国家级项目总经费(万元)', trigger: 'blur' }],
  socialServicesAndContributions_0_0: [{ required: true, message: '请输入新增技术合同(项)', trigger: 'blur' }],
  socialServicesAndContributions_0_1: [{ required: true, message: '请输入合同总金额(万元)', trigger: 'blur' }],
  socialServicesAndContributions_0_2: [{ required: true, message: '请输入经济效益(万元)', trigger: 'blur' }],
  socialServicesAndContributions_1_0: [{ required: true, message: '请输入提供智库报告、起草政府文件等', trigger: 'blur' }],
  socialServicesAndContributions_1_1: [{ required: true, message: '请获中央及省部级领导批示', trigger: 'blur' }],
  socialServicesAndContributions_2_0: [{ required: true, message: '请输入获国家人才计划', trigger: 'blur' }],
  socialServicesAndContributions_2_1: [{ required: true, message: '请输入获省级以上人才计划', trigger: 'blur' }],
  socialServicesAndContributions_2_2: [{ required: true, message: '请输入国外引进人才', trigger: 'blur' }],
  socialServicesAndContributions_2_3: [{ required: true, message: '请输入其他', trigger: 'blur' }],
  socialServicesAndContributions_3_0: [{ required: true, message: '请输入总数', trigger: 'blur' }],
  socialServicesAndContributions_3_1: [{ required: true, message: '请输入全职固定', trigger: 'blur' }],
  socialServicesAndContributions_3_2: [{ required: true, message: '请输入兼职与双聘', trigger: 'blur' }],
  socialServicesAndContributions_3_3: [{ required: true, message: '请输入访问与流动', trigger: 'blur' }],
  socialServicesAndContributions_3_4: [{ required: true, message: '请输入专职管理队伍', trigger: 'blur' }],
  socialServicesAndContributions_3_5: [{ required: true, message: '请输入其他', trigger: 'blur' }],
  socialServicesAndContributions_3_6: [{ required: true, message: '请输入高级职称', trigger: 'blur' }],
  socialServicesAndContributions_3_7: [{ required: true, message: '请输入中级职称', trigger: 'blur' }],
  socialServicesAndContributions_4_0: [{ required: true, message: '请输入博士', trigger: 'blur' }],
  socialServicesAndContributions_4_1: [{ required: true, message: '请输入硕士', trigger: 'blur' }],
  socialServicesAndContributions_4_2: [{ required: true, message: '请输入本科', trigger: 'blur' }],
  socialServicesAndContributions_4_3: [{ required: true, message: '请输入其他', trigger: 'blur' }],
  socialServicesAndContributions_5_0: [{ required: true, message: '请输入团队建设', trigger: 'blur' }],
  socialServicesAndContributions_5_1: [{ required: true, message: '请输入其中省级以上', trigger: 'blur' }],
  disciplineConstruction_0_0: [{ required: true, message: '请输入双一流建设学科(个)', trigger: 'blur' }],
  disciplineConstruction_0_1: [{ required: true, message: '请输入培育交叉和新兴学科(个)', trigger: 'blur' }],
  cooperationAndExchange_0_0: [{ required: true, message: '请输入国际性学术会议(次)', trigger: 'blur' }],
  cooperationAndExchange_0_1: [{ required: true, message: '请输入其中主办(次)', trigger: 'blur' }],
  cooperationAndExchange_1_0: [{ required: true, message: '请输入地区、双边会议(次)', trigger: 'blur' }],
  cooperationAndExchange_1_1: [{ required: true, message: '请输入其中主办(次)', trigger: 'blur' }],
  cooperationAndExchange_2_0: [{ required: true, message: '请输入全国性学术会议(次)', trigger: 'blur' }],
  cooperationAndExchange_2_1: [{ required: true, message: '请输入其中主办(次)', trigger: 'blur' }],
  cooperationAndExchange_3_0: [{ required: true, message: '请输入国际、国内学术机构任职(人)', trigger: 'blur' }],
  cooperationAndExchange_3_1: [{ required: true, message: '请输入其中担任主要职位(人)', trigger: 'blur' }],
  cooperationAndExchange_4_0: [{ required: true, message: '请输入派出学习交流(人)', trigger: 'blur' }],
  cooperationAndExchange_4_1: [{ required: true, message: '请输入其中半年以上人数(人)', trigger: 'blur' }],
  cooperationAndExchange_5_0: [{ required: true, message: '请输入国外学者到访(人)', trigger: 'blur' }],
  cooperationAndExchange_5_1: [{ required: true, message: '请输入其中3个月以上人数(人)', trigger: 'blur' }],
  cooperationAndExchange_6_0: [{ required: true, message: '请输入重大国际合作(项)', trigger: 'blur' }]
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
const submit = async () => {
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
const submit2 = async () => {
  try {
    await formRef.value.validate()
    const fundingTotalInvest = toMoney(formData.value.fundingInputAndExpenditure_totalInvestmentOfFunds)
    const fundingPartsSum = toMoney(
      (Number(formData.value.fundingInputAndExpenditure_provincialSpecialFundsForFinance) || 0) +
      (Number(formData.value.fundingInputAndExpenditure_nationalEducationAndTechnologyFunds) || 0) +
      (Number(formData.value.fundingInputAndExpenditure_industryDepartmentsAndLocalGovernmentSupportFunds) || 0) +
      (Number(formData.value.fundingInputAndExpenditure_enterpriseInvestment_SelfRaisedByUniversities_AndInternationalCooperationFunds) || 0)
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
      formData.value.fundingInputAndExpenditure__total_provincialSpecialFundsForFinance >
      formData.value.fundingInputAndExpenditure_totalExpenditureOfFunds
    ) {
      return ElMessage({
        message: '省财政专项经费支出数不能超过经费支出总数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    if (formData.value.researchInnovationAndOutput_2_1 > formData.value.researchInnovationAndOutput_2_0) {
      return ElMessage({
        message: '其中SSCI期刊论文数不能超过国际一流期刊论文数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    if (formData.value.researchInnovationAndOutput_2_3 > formData.value.researchInnovationAndOutput_2_2) {
      return ElMessage({
        message: '其中CSSCI期刊论文数不能超过国内一流期刊论文数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    if (formData.value.researchInnovationAndOutput_3_1 > formData.value.researchInnovationAndOutput_3_0) {
      return ElMessage({
        message: '授权国际专利数不能超过授权发明专利总数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    if (formData.value.socialServicesAndContributions_5_1 > formData.value.socialServicesAndContributions_5_0) {
      return ElMessage({
        message: '其中省级以上团队建设数不能超过团队建设总数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    if (formData.value.disciplineConstruction_0_1 > formData.value.disciplineConstruction_0_0) {
      return ElMessage({
        message: '培育交叉和新兴学科数不能超过双一流建设学科数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    if (formData.value.cooperationAndExchange_0_1 > formData.value.cooperationAndExchange_0_0) {
      return ElMessage({
        message: '其中主办数不能超过国际性学术会议数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    if (formData.value.cooperationAndExchange_1_1 > formData.value.cooperationAndExchange_1_0) {
      return ElMessage({
        message: '其中主办数不能超过地区、双边会议数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    if (formData.value.cooperationAndExchange_2_1 > formData.value.cooperationAndExchange_2_0) {
      return ElMessage({
        message: '其中主办数不能超过全国性学术会议数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    if (formData.value.cooperationAndExchange_3_1 > formData.value.cooperationAndExchange_3_0) {
      return ElMessage({
        message: '其中担任主要职位数不能超过国际、国内学术机构任职数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    if (formData.value.cooperationAndExchange_4_1 > formData.value.cooperationAndExchange_4_0) {
      return ElMessage({
        message: '其中半年以上人数不能超过派出学习交流数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    if (formData.value.cooperationAndExchange_5_1 > formData.value.cooperationAndExchange_5_0) {
      return ElMessage({
        message: '其中3个月以上人数不能超过国外学者到访数',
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
// 关闭
const close = () => {
  emit('close')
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
