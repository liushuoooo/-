<template>
  <div>
    <p>申请项目类别: {{ projectType }}</p>
    <p>项目编号: {{ projectNumber }}</p>
    <div class="page-container">
      <div style="text-align: center">
        <p style="font-weight: bold; font-size: 25px">河北省高等学校<br />科学研究项目任务书</p>
        <el-descriptions size="small" :column="1" border label-width="10%" style="width: 60%; margin: 0 auto">
          <el-descriptions-item label="项目名称">{{ majorIndustrialProjects_formData.name }}</el-descriptions-item>
          <el-descriptions-item label="首席专家">{{ majorIndustrialProjects_formData.leader }}</el-descriptions-item>
          <el-descriptions-item label="联系电话">{{ majorIndustrialProjects_formData.telphone }}</el-descriptions-item>
          <el-descriptions-item label="通信地址">{{ majorIndustrialProjects_formData.address }}</el-descriptions-item>
          <el-descriptions-item label="邮政编码">{{ majorIndustrialProjects_formData.zipcode }}</el-descriptions-item>
          <el-descriptions-item label="依托学校">{{ majorIndustrialProjects_formData.relyuniversity }}</el-descriptions-item>
          <el-descriptions-item label="合作单位">{{ majorIndustrialProjects_formData.cooperatepartner }}</el-descriptions-item>
          <el-descriptions-item label="项目起止年月">{{ majorIndustrialProjects_formData.applicationdate }}</el-descriptions-item>
        </el-descriptions>
        <p style="font-weight: 600">河北省教育厅制 <br />{{ currentYearText }}</p>
      </div>
    </div>
  </div>
</template>
<script setup>
const props = defineProps({
  projectData: {
    type: Object,
    default: () => ({})
  }
})
const emit = defineEmits(['close', 'goTwoPage'])
const majorIndustrialProjects_formData = ref({})
const currentYearText = computed(() => {
  const currentYear = new Date().getFullYear()
  const yearMap = {
    2020: '二〇二〇',
    2021: '二〇二一',
    2022: '二〇二二',
    2023: '二〇二三',
    2024: '二〇二四',
    2025: '二〇二五',
    2026: '二〇二六',
    2027: '二〇二七',
    2028: '二〇二八',
    2029: '二〇二九',
    2030: '二〇三〇'
  }
  return yearMap[currentYear] || currentYear.toString()
})
function saveMethod() {
  emit('goTwoPage')
}
const projectType = ref()
const projectNumber = ref()
function setData(res) {
  const { taskbookSummary } = res
  if (taskbookSummary) {
    projectType.value = taskbookSummary.businesstype
    projectNumber.value = taskbookSummary.approvalno
    majorIndustrialProjects_formData.value = {
      name: taskbookSummary.name,
      leader: taskbookSummary.leader,
      telphone: taskbookSummary.telphone,
      address: taskbookSummary.address,
      zipcode: taskbookSummary.zipcode,
      relyuniversity: taskbookSummary.relyuniversity,
      cooperatepartner: taskbookSummary.cooperatepartner,
      applicationdate: taskbookSummary.projectstartDate + ' - ' + taskbookSummary.projectendDate
    }
  }
}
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
</style>
