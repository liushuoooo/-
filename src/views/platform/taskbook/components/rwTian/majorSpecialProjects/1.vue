<template>
  <div>
    <p>申请项目类别: {{ projectType }}</p>
    <p>项目编号: {{ projectNumber }}</p>
    <div class="page-container">
      <div style="text-align: center">
        <p style="font-weight: bold; font-size: 25px">河北省高等学校<br />科学研究项目任务书</p>
        <Form
          ref="formRef"
          :formData="majorIndustrialProjects_formData"
          :formConfig="majorIndustrialProjects_config"
          style="width: 60%; margin: 0 auto"
          labelPosition="right"></Form>
        <p style="font-weight: 600">河北省教育厅制 <br />二〇二四年七月</p>
      </div>
      <div class="pagefooter">
        <el-button plain size="small" @click="() => emit('close')"> 关闭 </el-button>
      </div>
    </div>
  </div>
</template>
<script setup>
import Form from '@/components/CustomForms/index.vue'
const props = defineProps({
  projectData: {
    type: Object,
    default: () => ({})
  }
})
const emit = defineEmits(['close'])
const formRef = ref()
const majorIndustrialProjects_formData = ref({})
const majorIndustrialProjects_config = ref([
  {
    type: 'input',
    label: '项目名称',
    key: 'name',
    disabled: true
  },
  {
    type: 'input',
    label: '首席专家',
    key: 'leader',
    disabled: true

  },
  {
    type: 'input',
    label: '联系电话',
    key: 'telphone',
    disabled: true

  },
  {
    type: 'input',
    label: '通信地址',
    key: 'address',
    disabled: true

  },
  {
    type: 'input',
    label: '邮政编码',
    key: 'zipcode',
    disabled: true
  },
  {
    type: 'input',
    label: '依托学校',
    key: 'relyuniversity',
    disabled: true
  },
  {
    type: 'input',
    label: '合作单位',
    key: 'cooperatepartner',
    disabled: true
  },
  {
    type: 'input',
    label: '项目起止年月',
    key: 'applicationdate',
    width: '100%',
    disabled: true
  }
])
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
const projectType = ref()
const projectNumber = ref()
function setData(res){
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
.page-container {
  padding-bottom: 60px;
}
:deep(.el-form-item__label) {
  font-size: 12px;
}
</style>
