<template>
  <div class="page-container">
    <el-form v-if="!isReadOnly" :model="formData" :rules="rules" ref="formRef" label-width="auto" label-position="left">
      <template v-for="(mainSection, mainKey) in basicDataSections" :key="mainKey">
        <h3
          class="pagetitle"
          :style="{ margin: mainSection.title === '国际合作交流' ? '20px 0 20px' : '0 0 10px' }">
          {{ mainSection.title }}
        </h3>
        <template v-for="(subSection, subKey) in mainSection" :key="subKey">
          <div v-if="subSection.title" class="section-title">{{ subSection.title }}</div>
          <el-row
            :gutter="20"
            v-for="(row, rowIndex) in subSection.items"
            :key="`${mainKey}-${subKey}-${rowIndex}`"
            style="margin: 0 auto">
            <el-col :span="12" v-for="(field, colIndex) in row" :key="`${mainKey}-${subKey}-${rowIndex}-${colIndex}`">
              <el-form-item :label="field.label" :prop="field.prop">
                <el-input-number
                  style="width: 100%"
                  v-model="formData[field.prop]"
                  :min="0"
                  @input="handleInput()"
                  @change="handleChange(field.prop)"
                  :disabled="isReadOnly" />
              </el-form-item>
            </el-col>
          </el-row>
        </template>
      </template>
    </el-form>
    <div v-else>
      <template v-for="(mainSection, mainKey) in basicDataSections" :key="mainKey">
        <h3
          class="pagetitle"
          :style="{ margin: mainSection.title === '国际合作交流' ? '20px 0 20px' : '0 0 10px' }">
          {{ mainSection.title }}
        </h3>
        <template v-for="(subSection, subKey) in mainSection" :key="subKey">
          <div v-if="subSection.title" class="section-title">{{ subSection.title }}</div>
          <el-descriptions
            :column="2"
            border
            size="small"
            label-width="20%"
            v-for="(row, rowIndex) in subSection.items"
            :key="`${mainKey}-${subKey}-${rowIndex}`">
            <el-descriptions-item v-for="(field, colIndex) in row" :key="`${mainKey}-${subKey}-${rowIndex}-${colIndex}`" :label="field.label">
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
import { saveTheThirdPageApi } from '@/api/platform/placceptance'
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
  socialServiceAndContribution: {
    title: '社会服务与贡献',
    socialServiceAndContribution_0: {
      title: '成果转化',
      items: [
        [
          { label: '技术转让、许可、作价投资(项)', prop: 'socialServiceAndContribution_0_0' },
          { label: '合同总金额(万元)', prop: 'socialServiceAndContribution_0_1' },
          { label: '经济效益(万元)', prop: 'socialServiceAndContribution_0_2' }
        ],
        [
          { label: '技术开发、咨询、服务(项)', prop: 'socialServiceAndContribution_1_0' },
          { label: '合同总金额(万元)', prop: 'socialServiceAndContribution_1_1' },
          { label: '经济效益(万元)', prop: 'socialServiceAndContribution_1_2' }
        ]
      ]
    },
    socialServiceAndContribution_2: {
      title: '社会服务',
      items: [
        [
          { label: '行业产业技术培训(人/次)', prop: 'socialServiceAndContribution_2_0' },
          { label: '提供智库决策、制定规划、起草政府文件等(万元)', prop: 'socialServiceAndContribution_2_1' },
        ]
      ]
    },
  },
  talentCultivationAndTeamBuilding: {
    title: '人才培养与团队建设',
    cultivateAndIntroduceTalents: {
      title: '培养与引进人才(人)',
      items: [
        [
          { label: '院士', prop: 'cultivateAndIntroduceTalents_academician' },
          { label: '国家杰青', prop: 'cultivateAndIntroduceTalents_nationalOutstandingYouth' }
        ],
        [
          { label: '获国家人才计划', prop: 'cultivateAndIntroduceTalents_obtainedTheNationalTalentProgram' },
          { label: '获省级以上人才计划', prop: 'cultivateAndIntroduceTalents_obtainedProvincialLevelOrAboveTalentPlan' }
        ],
        [
          { label: '国外引进人才', prop: 'cultivateAndIntroduceTalents_introducingTalentsFromAbroad' },
          { label: '其他', prop: 'cultivateAndIntroduceTalents_other' }
        ]
      ]
    },
    appointmentOfPersonnel: {
      title: '聘任人员(人)',
      items: [
        [
          { label: '总数', prop: 'appointmentOfPersonnel_total' },
          { label: '全职固定', prop: 'appointmentOfPersonnel_fullTimeFixed' }
        ],
        [
          { label: '兼职与双聘', prop: 'appointmentOfPersonnel_partTimeAndDualEmployment' },
          { label: '访问与流动', prop: 'appointmentOfPersonnel_accessAndMobility' }
        ],
        [
          { label: '院士', prop: 'appointmentOfPersonnel_academician' },
          { label: '国家杰青', prop: 'appointmentOfPersonnel_nationalOutstandingYouth' }
        ],
        [
          { label: '高级职称', prop: 'appointmentOfPersonnel_seniorProfessionalTitle' },
          { label: '中级职称', prop: 'appointmentOfPersonnel_intermediateProfessionalTitle' }
        ],
        [
          { label: '专职管理队伍', prop: 'appointmentOfPersonnel_dedicatedManagementTeam' },
          { label: '其他', prop: 'appointmentOfPersonnel_other' }
        ]
      ]
    },
    cultivateStudents: {
      title: '培养学生(人)',
      items: [
        [
          { label: '博士', prop: 'cultivateStudents_phd' },
          { label: '其中: 联合培养', prop: 'cultivateStudents_jointTraining_phd' }
        ],
        [
          { label: '硕士', prop: 'cultivateStudents_masterSDegree' },
          { label: '其中: 联合培养', prop: 'cultivateStudents_jointTraining_masterSDegree' }
        ],
        [
          { label: '本科', prop: 'cultivateStudents_undergraduate' },
          { label: '其中: 联合培养', prop: 'cultivateStudents_jointTraining_undergraduate' }
        ]
      ]
    },
    teamBuilding: {
      title: '团队建设(个)',
      items: [
        [
          { label: '团队建设', prop: 'teamBuilding' },
          { label: '其中: 省级以上', prop: 'teamBuilding_amongThemThoseAtOrAboveTheProvincialLevel' }
        ]
      ]
    },
    disciplineConstruction: {
      title: '学科建设(个)',
      items: [
        [
          { label: '进入ESI前1%主体学科', prop: 'disciplineConstruction_top1%OfSubjectsEnteringEsi' },
          { label: '培育交叉和新兴学科', prop: 'disciplineConstruction_cultivateInterdisciplinaryAndEmergingDisciplines' }
        ]
      ]
    }
  },
  internationalCooperationAndExchange: {
    title: '国际合作交流',
    row1: {
      items: [
        [
          { label: '国际性学术会议(次)', prop: 'internationalCooperationAndExchange_internationalAcademicConferences' },
          { label: '其中: 主办(次)', prop: 'internationalCooperationAndExchange_amongThemTheOrganizer_0' }
        ],
        [
          { label: '地区、双边、会议(次)', prop: 'internationalCooperationAndExchange_regionalBilateralConference' },
          { label: '其中: 主办(次)', prop: 'internationalCooperationAndExchange_amongThemTheOrganizer_1' }
        ],
        [
          { label: '全国性学术会议(次)', prop: 'internationalCooperationAndExchange_nationalAcademicConference' },
          { label: '其中: 主办(次)', prop: 'internationalCooperationAndExchange_amongThemTheOrganizer_2' }
        ],
        [
          {
            label: '国际学术机构任职(人)',
            prop: 'internationalCooperationAndExchange_employmentInInternationalAcademicInstitutions'
          },
          { label: '其中: 担任主要职位(人)', prop: 'internationalCooperationAndExchange_servingAsAKeyPosition' }
        ],
        [
          { label: '派出学习交流(人)', prop: 'internationalCooperationAndExchange_dispatchForLearningAndExchange' },
          { label: '其中: 半年以上人数(人)', prop: 'internationalCooperationAndExchange_numberOfPeopleOverSixMonthsOld' }
        ],
        [
          { label: '国外学者到访(人)', prop: 'internationalCooperationAndExchange_foreignScholarsVisit' },
          { label: '其中: 3个月以上人数(人)', prop: 'internationalCooperationAndExchange_numberOfPeopleOver3MonthsOld' }
        ],
        [{ label: '重大国际和作(项)', prop: 'internationalCooperationAndExchange_majorInternationalCooperation' }]
      ]
    }
  }
}
// 表单校验规则
const rules = {
  socialServiceAndContribution_2_0: [{ required: true, message: '请输入行业产业技术培训', trigger: 'blur' }],
  socialServiceAndContribution_2_1: [{ required: true, message: '请输入提供智库决策、制定规划、起草政府文件等', trigger: 'blur' }],
  socialServiceAndContribution_0_0: [{ required: true, message: '请输入技术转让、许可、作价投资', trigger: 'blur' }],
  socialServiceAndContribution_0_1: [{ required: true, message: '请输入合同总金额', trigger: 'blur' }],
  socialServiceAndContribution_0_2: [{ required: true, message: '请输入经济效益', trigger: 'blur' }],
  socialServiceAndContribution_1_0: [{ required: true, message: '请输入技术开发、咨询、服务', trigger: 'blur' }],
  socialServiceAndContribution_1_1: [{ required: true, message: '请输入合同总金额', trigger: 'blur' }],
  socialServiceAndContribution_1_2: [{ required: true, message: '请输入经济效益', trigger: 'blur' }],
  cultivateAndIntroduceTalents_academician: [{ required: true, message: '请输入院士', trigger: 'blur' }],
  cultivateAndIntroduceTalents_nationalOutstandingYouth: [{ required: true, message: '请输入国家杰青', trigger: 'blur' }],
  cultivateAndIntroduceTalents_obtainedTheNationalTalentProgram: [{ required: true, message: '请输入获国家人才计划', trigger: 'blur' }],
  cultivateAndIntroduceTalents_obtainedProvincialLevelOrAboveTalentPlan: [{ required: true, message: '请输入获省级以上人才计划', trigger: 'blur' }],
  cultivateAndIntroduceTalents_introducingTalentsFromAbroad: [{ required: true, message: '请输入国外引进人才', trigger: 'blur' }],
  cultivateAndIntroduceTalents_other: [{ required: true, message: '请输入其他', trigger: 'blur' }],
  appointmentOfPersonnel_total: [{ required: true, message: '请输入总数', trigger: 'blur' }],
  appointmentOfPersonnel_fullTimeFixed: [{ required: true, message: '请输入全职固定', trigger: 'blur' }],
  appointmentOfPersonnel_partTimeAndDualEmployment: [{ required: true, message: '请输入兼职与双聘', trigger: 'blur' }],
  appointmentOfPersonnel_accessAndMobility: [{ required: true, message: '请输入访问与流动', trigger: 'blur' }],
  appointmentOfPersonnel_academician: [{ required: true, message: '请输入院士', trigger: 'blur' }],
  appointmentOfPersonnel_nationalOutstandingYouth: [{ required: true, message: '请输入国家杰青', trigger: 'blur' }],
  appointmentOfPersonnel_dedicatedManagementTeam: [{ required: true, message: '请输入专职管理队伍', trigger: 'blur' }],
  appointmentOfPersonnel_other: [{ required: true, message: '请输入其他', trigger: 'blur' }],
  appointmentOfPersonnel_seniorProfessionalTitle: [{ required: true, message: '请输入高级职称', trigger: 'blur' }],
  appointmentOfPersonnel_intermediateProfessionalTitle: [{ required: true, message: '请输入中级职称', trigger: 'blur' }],
  cultivateStudents_phd: [{ required: true, message: '请输入博士', trigger: 'blur' }],
  cultivateStudents_jointTraining_phd: [{ required: true, message: '请输入其中: 联合培养', trigger: 'blur' }],
  cultivateStudents_masterSDegree: [{ required: true, message: '请输入硕士', trigger: 'blur' }],
  cultivateStudents_jointTraining_masterSDegree: [{ required: true, message: '请输入其中: 联合培养', trigger: 'blur' }],
  cultivateStudents_undergraduate: [{ required: true, message: '请输入本科', trigger: 'blur' }],
  cultivateStudents_jointTraining_undergraduate: [{ required: true, message: '请输入其中: 联合培养', trigger: 'blur' }],
  teamBuilding: [{ required: true, message: '请输入团队建设', trigger: 'blur' }],
  teamBuilding_amongThemThoseAtOrAboveTheProvincialLevel: [{ required: true, message: '请输入其中省级以上', trigger: 'blur' }],
  'disciplineConstruction_top1%OfSubjectsEnteringEsi': [{ required: true, message: '请输入进入ESI前1%主体学科', trigger: 'blur' }],
  disciplineConstruction_cultivateInterdisciplinaryAndEmergingDisciplines: [
    { required: true, message: '请输入培育交叉和新兴学科', trigger: 'blur' }
  ],
  internationalCooperationAndExchange_internationalAcademicConferences: [{ required: true, message: '请输入国际性学术会议', trigger: 'blur' }],
  internationalCooperationAndExchange_amongThemTheOrganizer_0: [{ required: true, message: '请输入其中主办', trigger: 'blur' }],
  internationalCooperationAndExchange_regionalBilateralConference: [{ required: true, message: '请输入地区、双边、会议', trigger: 'blur' }],
  internationalCooperationAndExchange_amongThemTheOrganizer_1: [{ required: true, message: '请输入其中主办', trigger: 'blur' }],
  internationalCooperationAndExchange_nationalAcademicConference: [{ required: true, message: '请输入全国性学术会议', trigger: 'blur' }],
  internationalCooperationAndExchange_amongThemTheOrganizer_2: [{ required: true, message: '请输入其中主办', trigger: 'blur' }],
  internationalCooperationAndExchange_employmentInInternationalAcademicInstitutions: [
    { required: true, message: '请输入国际学术机构任职', trigger: 'blur' }
  ],
  internationalCooperationAndExchange_servingAsAKeyPosition: [{ required: true, message: '请输入其中: 担任主要职位', trigger: 'blur' }],
  internationalCooperationAndExchange_dispatchForLearningAndExchange: [{ required: true, message: '请输入派出学习交流', trigger: 'blur' }],
  internationalCooperationAndExchange_numberOfPeopleOverSixMonthsOld: [{ required: true, message: '请输入其中: 半年以上人数', trigger: 'blur' }],
  internationalCooperationAndExchange_foreignScholarsVisit: [{ required: true, message: '请输入国外学者到访', trigger: 'blur' }],
  internationalCooperationAndExchange_numberOfPeopleOver3MonthsOld: [{ required: true, message: '请输入其中: 3个月以上人数', trigger: 'blur' }],
  internationalCooperationAndExchange_majorInternationalCooperation: [{ required: true, message: '请输入重大国际和作', trigger: 'blur' }],
  researchInnovationAndOutput_0_breakthroughMajorTheoriesScientificProblemsAndKeyTechnologies: [
    { required: true, message: '请输入突破重大理论、科学问题和关键技术', trigger: 'blur' }
  ],
  researchInnovationAndOutput_0_openUpNewFieldsAndDirections: [{ required: true, message: '请输入开辟新领域和新方向', trigger: 'blur' }],
  researchAwards_academician: [{ required: true, message: '请输入国家级科研奖励', trigger: 'blur' }],
  researchAwards_nationalOutstandingYouth: [{ required: true, message: '请输入省部级科研奖励', trigger: 'blur' }],
  howToTranslateAcademicPapers_topInternationalJournalArticles: [{ required: true, message: '请输入国际顶尖期刊论文', trigger: 'blur' }],
  howToTranslateAcademicPapers_topDomesticJournalArticles: [{ required: true, message: '请输入国内一流期刊论文', trigger: 'blur' }],
  howToTranslateAcademicPapers_internationalAuthoritativeJournalArticles: [{ required: true, message: '请输入国际权威期刊论文', trigger: 'blur' }],
  howToTranslateAcademicPapers_collaborativePublicationOfPapersAmongThem: [{ required: true, message: '请输入其中协同发表论文', trigger: 'blur' }],
  intellectualPropertyRight_authorizedInventionPatent: [{ required: true, message: '请输入授权发明专利', trigger: 'blur' }],
  intellectualPropertyRight_authorizeInternationalPatents: [{ required: true, message: '请输入其中: 授权国际专利', trigger: 'blur' }],
  intellectualPropertyRight_authorizeUtilityModelPatents: [{ required: true, message: '请输入授权实用新型专利', trigger: 'blur' }],
  intellectualPropertyRight_otherTypesOfIntellectualProperty: [{ required: true, message: '请输入其他类型知识产权', trigger: 'blur' }],
  intellectualPropertyRight_responsibleForDevelopingOrSubmittingStandards: [
    { required: true, message: '请输入负责制定或提交标准', trigger: 'blur' }
  ],
  intellectualPropertyRight_collaborativeAuthorizationOfIntellectualPropertyRights: [
    { required: true, message: '请输入其中协同授权知识产权', trigger: 'blur' }
  ],
  researchProject_addProvincialAndMinisterialLevelProjects: [{ required: true, message: '请输入新增省部级项目', trigger: 'blur' }],
  researchProject_addTotalFundingForProvincialAndMinisterialLevelProjects: [
    { required: true, message: '请输入新增省部级项目总经费', trigger: 'blur' }
  ],
  researchProject_addNationalLevelProjects: [{ required: true, message: '请输入新增国家级项目', trigger: 'blur' }],
  researchProject_addTotalFundingForNationalLevelProjects: [{ required: true, message: '请输入新增国家级项目总经费', trigger: 'blur' }],
  researchProject_amongThemCollaborativeProjectApproval: [{ required: true, message: '请输入其中协同立项项目', trigger: 'blur' }],
  researchProject_theTotalBudgetForCollaborativeProjectApproval: [{ required: true, message: '请输入其中协同立项项目总经费', trigger: 'blur' }],
  basePlatform_addANewBasePlatform: [{ required: true, message: '请输入新增基地平台', trigger: 'blur' }],
  basePlatform_addProvincialAndMinisterialLevelOrAboveBasePlatforms: [
    { required: true, message: '请输入其中: 新增省部级以上基地平台', trigger: 'blur' }
  ]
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
      formdata: {
        ...formData.value
      },
      platform: history.state.platform,
      id: projectDataId
    }
    const res = await saveTheThirdPageApi(data)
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
  } catch (error) {}
}

// 提交(带校验)
const submit2 = async () => {
  try {
    await formRef.value.validate()
    // 定义所有校验规则的配置数组
    const validateRules = [
      {
        compare: () => formData.value.cultivateStudents_jointTraining_phd > formData.value.cultivateStudents_phd,
        message: '其中博士联合培养数不能超过博士总数'
      },
      {
        compare: () => formData.value.cultivateStudents_jointTraining_masterSDegree > formData.value.cultivateStudents_masterSDegree,
        message: '其中硕士联合培养数不能超过硕士总数'
      },
      {
        compare: () => formData.value.cultivateStudents_jointTraining_undergraduate > formData.value.cultivateStudents_undergraduate,
        message: '其中本科联合培养数不能超过本科总数'
      },
      {
        compare: () => formData.value.teamBuilding_amongThemThoseAtOrAboveTheProvincialLevel > formData.value.teamBuilding,
        message: '其中省级以上团队建设数不能超过团队建设总数'
      },
      {
        compare: () =>
          formData.value.internationalCooperationAndExchange_amongThemTheOrganizer_0 >
          formData.value.internationalCooperationAndExchange_internationalAcademicConferences,
        message: '其中主办国际性学术会议数不能超过国际性学术会议总数'
      },
      {
        compare: () =>
          formData.value.internationalCooperationAndExchange_amongThemTheOrganizer_1 >
          formData.value.internationalCooperationAndExchange_regionalBilateralConference,
        message: '其中主办地区、双边、会议数不能超过地区、双边、会议总数'
      },
      {
        compare: () =>
          formData.value.internationalCooperationAndExchange_amongThemTheOrganizer_2 >
          formData.value.internationalCooperationAndExchange_nationalAcademicConference,
        message: '其中主办全国性学术会议数不能超过全国性学术会议总数'
      },
      {
        compare: () =>
          formData.value.internationalCooperationAndExchange_servingAsAKeyPosition >
          formData.value.internationalCooperationAndExchange_employmentInInternationalAcademicInstitutions,
        message: '其中国际学术机构担任主要职位人数不能超过国际学术机构任职总数'
      },
      {
        compare: () =>
          formData.value.internationalCooperationAndExchange_numberOfPeopleOverSixMonthsOld >
          formData.value.internationalCooperationAndExchange_dispatchForLearningAndExchange,
        message: '其中派出学习交流半年以上人数不能超过派出学习交流总数'
      },
      {
        compare: () =>
          formData.value.internationalCooperationAndExchange_numberOfPeopleOver3MonthsOld >
          formData.value.internationalCooperationAndExchange_foreignScholarsVisit,
        message: '其中国外学者到访3个月以上人数不能超过国外学者到访总数'
      },
      {
        compare: () =>
          formData.value.howToTranslateAcademicPapers_collaborativePublicationOfPapersAmongThem >
          formData.value.howToTranslateAcademicPapers_internationalAuthoritativeJournalArticles,
        message: '其中协同发表论文数不能超过国际权威期刊论文总数'
      },
      {
        compare: () =>
          formData.value.intellectualPropertyRight_authorizeInternationalPatents >
          formData.value.intellectualPropertyRight_authorizedInventionPatent,
        message: '其中授权国际专利数不能超过授权发明专利总数'
      },
      {
        compare: () =>
          formData.value.intellectualPropertyRight_otherTypesOfIntellectualProperty >
          formData.value.intellectualPropertyRight_authorizeUtilityModelPatents,
        message: '其中其他类型知识产权数不能超过授权实用新型专利总数'
      },
      {
        compare: () =>
          formData.value.intellectualPropertyRight_collaborativeAuthorizationOfIntellectualPropertyRights >
          formData.value.intellectualPropertyRight_responsibleForDevelopingOrSubmittingStandards,
        message: '其中协同授权知识产权数不能超过负责制定或提交标准总数'
      },
      {
        compare: () =>
          formData.value.basePlatform_addProvincialAndMinisterialLevelOrAboveBasePlatforms > formData.value.basePlatform_addANewBasePlatform,
        message: '其中新增省部级以上基地平台数不能超过新增基地平台总数'
      },
      {
        compare: () =>
          formData.value.researchProject_amongThemCollaborativeProjectApproval >
          formData.value.researchProject_addProvincialAndMinisterialLevelProjects + formData.value.researchProject_addNationalLevelProjects,
        message: '其中协同立项项目数不能超过新增省部级项目数和新增国家级项目数之和'
      },
      {
        compare: () =>
          formData.value.researchProject_theTotalBudgetForCollaborativeProjectApproval >
          formData.value.researchProject_addTotalFundingForProvincialAndMinisterialLevelProjects +
            formData.value.researchProject_addTotalFundingForNationalLevelProjects,
        message: '其中协同立项项目总经费不能超过新增省部级项目总经费和新增国家级项目总经费之和'
      }
    ]
    // 遍历校验规则，收集错误信息
    const errorMessage = validateRules.find((rule) => rule.compare())?.message
    // 有错误则提示
    if (errorMessage) {
      return ElMessage({
        message: errorMessage,
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    const data = {
      formdata: {
        ...formData.value
      },
      platform: history.state.platform,
      id: projectDataId
    }
    const res = await saveTheThirdPageApi(data)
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
function setData(res) {
  formData.value = convertToNumber(res.data)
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
onMounted(() => {})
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
