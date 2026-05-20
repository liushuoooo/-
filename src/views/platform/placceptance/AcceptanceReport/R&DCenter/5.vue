<template>
  <div class="page-container" style="padding: 0 10px">
    <template v-if="isReadOnly">
      <el-result icon="success" title="填写确认" sub-title="您已经完成所有必填项的填写确认，请前往列表页进行提交"></el-result>
    </template>
    <template v-else>
      <h3 class="pagetitle" style="margin: 0 0 10px">校验并提交申报</h3>
      <el-button type="primary" size="small" class="text-align: center" @click="submit">开始完整性检查</el-button>
      <el-button type="danger" size="small" class="text-align: center" :disabled="isShowSubmit" @click="submit1">确认信息完整</el-button>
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
    default: () => {}
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['close', 'setReadOnly'])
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
  const object = datas.data1
  const object1 = datas.data
  if (Object.values(object).some((item) => item === '' || item === null || item === undefined)) {
    missingFields.push('第二页表单未填写完整')
  }
  if (
    Number(object.totalInvestmentOfFunds) <
    Number(object.supportingOrganization) + Number(object.governmentDepartment) + Number(object.constructionUnit) + Number(object.other)
  ) {
    return ElMessage({
      message: '第二页依托单位、政府部门、共建单位、和其他经费之和不能大于经费投入总数',
      type: 'warning',
      showClose: true,
      offset: 60
    })
  }
  if (Number(object.totalExpenditureOfFunds) < Number(object.financialSpecialFunds)) {
    return ElMessage({
      message: '第二页财政专项经费不能大于经费支出总数',
      type: 'warning',
      showClose: true,
      offset: 60
    })
  }
  if (Number(object.totalInvestmentOfFunds) < Number(object.totalExpenditureOfFunds)) {
    return ElMessage({
      message: '第二页经费总支出需小于经费总投入',
      type: 'warning',
      showClose: true,
      offset: 60
    })
  }
  // if (Object.values(object1).some((item) => item === '' || item === null || item === undefined)) {
  //   missingFields.push('第三页表单未填写完整')
  // }
  const excludeFields = [
    'mainPromotedAndTransferredTechnologies',
    'mainPromotedAndTransferredTechnologies1',
    'mainPromotedAndTransferredTechnologies2'
  ]
  const hasEmptyValue = Object.entries(object1)
    .filter(([key]) => !excludeFields.includes(key))
    .map(([, value]) => value)
    .some((item) => item === '' || item === null || item === undefined)

  if (hasEmptyValue) {
    missingFields.push('第三页表单未填写完整')
  }
  if (
    Number(object1.totalNumberOfStandards) <
    Number(object1.internationalStandard) +
      Number(object1.domesticStandard) +
      Number(object1.industryStandard) +
      Number(object1.localStandard) +
      Number(object1.enterpriseStandard)
  ) {
    return ElMessage({
      message: '第三页国际标准、国内标准、行业标准、地方标准、和企业标准之和不能大于标准总数',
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
  } catch (error) {}
}
// 确认信息完整
async function submit1() {
  try {
    const res = await confirmCompleteApi({ id: ProjectData.value.id })
    if (res.code === 200) {
      emit('setReadOnly', true)
    }
  } catch (error) {}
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
  > div:not(:last-child) {
    margin-right: 20px;
  }
}
</style>
