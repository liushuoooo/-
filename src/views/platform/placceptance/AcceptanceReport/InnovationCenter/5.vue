<template>
  <div class="page-container" style="padding: 0 10px">
    <template v-if="isReadOnly">
      <el-result icon="success" title="填写确认" sub-title="您已经完成所有必填项的填写确认，请前往列表页进行提交"></el-result>
    </template>
    <template v-else>
      <h3 class="pagetitle" style="margin: 0 0 10px">校验并提交申报</h3>
      <el-button type="primary" size="small" class="text-align: center" @click="submit">开始完整性检查</el-button>
      <el-button type="danger" size="small" class="text-align: center" :disabled="isShowSubmit"
        @click="submit1">确认信息完整</el-button>
      <div class="scroll-container-check">
        <div v-if="pageResult.length > 0">
          <h3 v-for="value in pageResult" :key="value" style="color: #e6a23c; text-align: left; margin: 10px 0 5px 0">
            {{ value }}
          </h3>
        </div>
        <div v-if="isShowSuccessful">
          <div style="text-align: center; color: #67c23a; font-size: 18px; font-weight: bold; margin: 20px 0">
            ✅ 所有必填项已填写完成，可以提交申报！
          </div>
        </div>
      </div>
    </template>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button plain size="small" @click="close">关闭</el-button>
    </div>
  </div>
</template>
<script setup>
import { confirmCompleteApi } from '@/api/platform/placceptance'
import { ElMessage } from 'element-plus'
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
const emit = defineEmits(['close', 'setReadOnly'])
const toMoney = (v) => Number(Number(v ?? 0).toFixed(2))
function checkPageFields(datas) {
  const { filedata, fileData10 } = datas
  const tableData = [
    {
      id: 1,
      附件类型: '河北省教育厅高校科研平台验收大纲',
      附件: ''
    },
    {
      id: 2,
      附件类型: '平台发展规划/任务书(申请书）',
      附件: ''
    },
    { id: 3, 附件类型: '平台建设运行绩效总结报告', 附件: '' },
    {
      id: 4,
      附件类型: '平台经费支出明细和经费审计报告',
      附件: ''
    },
    {
      id: 5,
      附件类型: '参会人员名单',
      附件: ''
    }
  ]
  const customTableData = []
  const object = datas.data1
  const object1 = datas.data
  if (filedata) {
    tableData.forEach((item, index) => {
      const fieldName = `filedata${index + 1}`
      const fileData = filedata[fieldName]
      if (fileData && fileData !== '' && fileData !== null) {
        item.附件 = fileData
      } else {
        item.附件 = ''
      }
    })
  }
  if (fileData10) {
    for (let i = 1; i <= 7; i++) {
      if (fileData10[`附件类型${i}`]) {
        customTableData.push({
          附件类型: fileData10[`附件类型${i}`],
          附件: fileData10[`附件${i}`]
        })
      }
    }
  }
  const isTableDataFile = tableData.some((item) => !item.附件 || item.附件 === '')
  const isCustomTableDataFile = customTableData.length > 0 && customTableData.some((item) => !item.附件类型 || !item.附件)
  const missingFields = []
  if (Object.values(object).some((item) => item === '' || item === null || item === undefined)) {
    missingFields.push('第二页表单未填写完整')
  }
  const fundingTotalInvest = toMoney(object.fundingInputAndExpenditure_totalInvestmentOfFunds)
  const fundingPartsSum = toMoney(
    (Number(object.fundingInputAndExpenditure_provincialSpecialFundsForFinance) || 0) +
    (Number(object.fundingInputAndExpenditure_nationalEducationAndTechnologyFunds) || 0) +
    (Number(object.fundingInputAndExpenditure_industryDepartmentsAndLocalGovernmentSupportFunds) || 0) +
    (Number(object.fundingInputAndExpenditure_enterpriseInvestment_SelfRaisedByUniversities_AndInternationalCooperationFunds) || 0)
  )
  if (fundingPartsSum > fundingTotalInvest) {
    return ElMessage({
      message: '第二页省财政专项经费、国家教育和科技经费、行业部门和地方政府支持经费、企业投入高校自筹和国际合作经费之和不能大于经费投入总数',
      type: 'warning',
      showClose: true,
      offset: 60
    })
  }
  if (
    Number(object.fundingInputAndExpenditure__total_provincialSpecialFundsForFinance) >
    Number(object.fundingInputAndExpenditure_totalExpenditureOfFunds)
  ) {
    return ElMessage({
      message: '第二页省财政专项经费支出数不能超过经费支出总数',
      type: 'warning',
      showClose: true,
      offset: 60
    })
  }
  if (Number(object.researchInnovationAndOutput_3_1) > Number(object.researchInnovationAndOutput_3_0)) {
    return ElMessage({
      message: '第二页授权国际专利数不能超过授权发明专利总数',
      type: 'warning',
      showClose: true,
      offset: 60
    })
  }
  if (
    Number(object.researchInnovationAndOutput_4_4) >
    Number(object.researchInnovationAndOutput_4_0) + Number(object.researchInnovationAndOutput_4_2)
  ) {
    return ElMessage({
      message: '第二页其中协同立项项目数不能超过新增省部级项目和新增国家级项目数之和',
      type: 'warning',
      showClose: true,
      offset: 60
    })
  }
  if (
    Number(object.researchInnovationAndOutput_4_5) >
    Number(object.researchInnovationAndOutput_4_1) + Number(object.researchInnovationAndOutput_4_3)
  ) {
    return ElMessage({
      message: '第二页其中协同立项项目总经费不能超过新增省部级项目总经费和新增国家级项目总经费之和',
      type: 'warning',
      showClose: true,
      offset: 60
    })
  }

  if (Number(object.researchInnovationAndOutput_5_1) > Number(object.researchInnovationAndOutput_5_0)) {
    return ElMessage({
      message: '第二页新增省部级以上基地平台数不能超过新增基地平台总数',
      type: 'warning',
      showClose: true,
      offset: 60
    })
  }
  if (Object.values(object1).some((item) => item === '' || item === null || item === undefined)) {
    missingFields.push('第三页表单未填写完整')
  }
  const validateRules = [
    {
      compare: () => Number(object1.cultivateStudents_jointTraining_phd) > Number(object1.cultivateStudents_phd),
      message: '第三页其中博士联合培养数不能超过博士总数'
    },
    {
      compare: () => Number(object1.cultivateStudents_jointTraining_masterSDegree) > Number(object1.cultivateStudents_masterSDegree),
      message: '第三页其中硕士联合培养数不能超过硕士总数'
    },
    {
      compare: () => Number(object1.cultivateStudents_jointTraining_undergraduate) > Number(object1.cultivateStudents_undergraduate),
      message: '第三页其中本科联合培养数不能超过本科总数'
    },
    {
      compare: () => Number(object1.teamBuilding_amongThemThoseAtOrAboveTheProvincialLevel) > Number(object1.teamBuilding),
      message: '第三页其中省级以上团队建设数不能超过团队建设总数'
    },
    {
      compare: () =>
        Number(object1.internationalCooperationAndExchange_amongThemTheOrganizer_0) >
        Number(object1.internationalCooperationAndExchange_internationalAcademicConferences),
      message: '第三页其中主办国际性学术会议数不能超过国际性学术会议总数'
    },
    {
      compare: () =>
        Number(object1.internationalCooperationAndExchange_amongThemTheOrganizer_1) >
        Number(object1.internationalCooperationAndExchange_regionalBilateralConference),
      message: '第三页其中主办地区、双边、会议数不能超过地区、双边、会议总数'
    },
    {
      compare: () =>
        Number(object1.internationalCooperationAndExchange_amongThemTheOrganizer_2) >
        Number(object1.internationalCooperationAndExchange_nationalAcademicConference),
      message: '第三页其中主办全国性学术会议数不能超过全国性学术会议总数'
    },
    {
      compare: () =>
        Number(object1.internationalCooperationAndExchange_servingAsAKeyPosition) >
        Number(object1.internationalCooperationAndExchange_employmentInInternationalAcademicInstitutions),
      message: '第三页其中国际学术机构担任主要职位人数不能超过国际学术机构任职总数'
    },
    {
      compare: () =>
        Number(object1.internationalCooperationAndExchange_numberOfPeopleOverSixMonthsOld) >
        Number(object1.internationalCooperationAndExchange_dispatchForLearningAndExchange),
      message: '第三页其中派出学习交流半年以上人数不能超过派出学习交流总数'
    },
    {
      compare: () =>
        Number(object1.internationalCooperationAndExchange_numberOfPeopleOver3MonthsOld) >
        Number(object1.internationalCooperationAndExchange_foreignScholarsVisit),
      message: '第三页其中国外学者到访3个月以上人数不能超过国外学者到访总数'
    },
    {
      compare: () =>
        Number(object1.howToTranslateAcademicPapers_collaborativePublicationOfPapersAmongThem) >
        Number(object1.howToTranslateAcademicPapers_internationalAuthoritativeJournalArticles),
      message: '第三页其中协同发表论文数不能超过国际权威期刊论文总数'
    },
    {
      compare: () =>
        Number(object1.intellectualPropertyRight_authorizeInternationalPatents) > Number(object1.intellectualPropertyRight_authorizedInventionPatent),
      message: '第三页其中授权国际专利数不能超过授权发明专利总数'
    },
    {
      compare: () =>
        Number(object1.intellectualPropertyRight_otherTypesOfIntellectualProperty) >
        Number(object1.intellectualPropertyRight_authorizeUtilityModelPatents),
      message: '第三页其中其他类型知识产权数不能超过授权实用新型专利总数'
    },
    {
      compare: () =>
        Number(object1.intellectualPropertyRight_collaborativeAuthorizationOfIntellectualPropertyRights) >
        Number(object1.intellectualPropertyRight_responsibleForDevelopingOrSubmittingStandards),
      message: '第三页其中协同授权知识产权数不能超过负责制定或提交标准总数'
    },
    {
      compare: () =>
        Number(object1.basePlatform_addProvincialAndMinisterialLevelOrAboveBasePlatforms) > Number(object1.basePlatform_addANewBasePlatform),
      message: '第三页其中新增省部级以上基地平台数不能超过新增基地平台总数'
    },
    {
      compare: () =>
        Number(object1.researchProject_amongThemCollaborativeProjectApproval) >
        Number(object1.researchProject_addProvincialAndMinisterialLevelProjects) + Number(object1.researchProject_addNationalLevelProjects),
      message: '第三页其中协同立项项目数不能超过新增省部级项目数和新增国家级项目数之和'
    },
    {
      compare: () =>
        Number(object1.researchProject_theTotalBudgetForCollaborativeProjectApproval) >
        Number(object1.researchProject_addTotalFundingForProvincialAndMinisterialLevelProjects) +
        Number(object1.researchProject_addTotalFundingForNationalLevelProjects),
      message: '第三页其中协同立项项目总经费不能超过新增省部级项目总经费和新增国家级项目总经费之和'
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
  if (isTableDataFile) {
    missingFields.push('第四页: 前五项附件为必填项，请上传所有附件')
  } else if (customTableData.length === 0) {
    missingFields.push('第四页: 请至少上传一条自定义附件')
  } else if (isCustomTableDataFile) {
    missingFields.push('第四页: 附件类型和附件填写完整后再提交')
  }
  return missingFields
}
// 完整性检查
const pageResult = ref([])
const isShowSuccessful = ref(false)
const isShowSubmit = ref(true)
async function submit() {
  try {
    pageResult.value = checkPageFields(ProjectData.value)
    if (pageResult.value.length === 0) {
      isShowSuccessful.value = true
      isShowSubmit.value = false
    }
  } catch (error) { }
}
// 确认信息完整
async function submit1() {
  try {
    const res = await confirmCompleteApi({ id: ProjectData.value.id })
    if (res.code === 200) {
      emit('setReadOnly', true)
    }
  } catch (error) { }
}
function close() {
  emit('close')
}
const ProjectData = ref()
watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0 && Object.keys(newVal.data).length > 0) {
      ProjectData.value = newVal
    }
  },
  { immediate: true }
)
</script>
<style lang="scss" scoped>
.page-container {
  padding-bottom: 80px;
}

.scroll-container-check {
  margin: 10px 0;
  padding: 10px;
  font-size: 12px;
  width: 100%;
  min-height: 60vh;
  height: 100%;
  overflow-y: auto;
  display: flex;
  border: 2px solid #ebeef5;

  >div:not(:last-child) {
    margin-right: 20px;
  }
}
</style>
