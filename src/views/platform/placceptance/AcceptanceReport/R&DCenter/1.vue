<template>
  <div class="page-container">
    <h3 class="pagetitle" style="margin: 0 0 10px">基础信息</h3>
    <el-form v-if="!isReadOnly" ref="formRef" :model="formData" :rules="rules" label-position="left" label-width="auto" style="width: 400px; margin: 0 auto">
      <el-form-item label="研发中心名称" prop="platformname">
        <el-input v-model="formData.platformname" />
      </el-form-item>
      <el-form-item label="依托单位名称" prop="relyuniversity">
        <el-input v-model="formData.relyuniversity" />
      </el-form-item>
    </el-form>
    <div v-else>
      <el-descriptions border size="small" label-width="250px">
        <el-descriptions-item label="研发中心名称">{{ formData.platformname }} </el-descriptions-item>
        <el-descriptions-item label="依托单位名称"> {{ formData.relyuniversity }}</el-descriptions-item>
      </el-descriptions>
    </div>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="success" size="small" @click="submit"> 提交本页 </el-button>
      <el-button plain size="small" @click="() => emit('close')"> 关闭 </el-button>
    </div>
  </div>
</template>
<script setup>
import { saveTheFirstPageApi } from '@/api/platform/placceptance'
import { ElMessage } from 'element-plus'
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
const emit = defineEmits(['close', 'setFatherData'])
const formRef = ref(null)
const formData = ref({})
const rules = {
  platformname: [{ required: true, message: '请输入研发中心名称', trigger: 'blur' }],
  relyuniversity: [{ required: true, message: '请输入依托单位名称', trigger: 'blur' }],
  mailingAddress: [{ required: true, message: '请输入通讯地址', trigger: 'blur' }],
  postalCode: [{ required: true, message: '请输入邮政编码', trigger: 'blur' }],
  nameOfCoConstructionUnit: [{ required: true, message: '请输入共建单位名称', trigger: 'blur' }],
  enterpriseType: [{ required: true, message: '请输入企业类型', trigger: 'blur' }],
  technicalField: [{ required: true, message: '请输入技术领域', trigger: 'blur' }],
  mainResearchAndDevelopmentDirection: [{ required: true, message: '请输入主要研发方向', trigger: 'blur' }],
  applicationIndustry: [{ required: true, message: '请输入应用产业', trigger: 'blur' }],
  directorOfTheCenter_name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  directorOfTheCenter_birthDate: [{ required: true, message: '请输入出生年月', trigger: 'blur' }],
  directorOfTheCenter_positionAndTitle: [{ required: true, message: '请输入职务/职称', trigger: 'blur' }],
  directorOfTheCenter_educationAndDegree: [{ required: true, message: '请输入学历/学位', trigger: 'blur' }],
  directorOfTheCenter_professionalDirection: [{ required: true, message: '请输入专业方向', trigger: 'blur' }],
  technicalCommitteeDirector_name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  technicalCommitteeDirector_birthDate: [{ required: true, message: '请输入出生年月', trigger: 'blur' }],
  technicalCommitteeDirector_positionAndTitle: [{ required: true, message: '请输入职务/职称', trigger: 'blur' }],
  technicalCommitteeDirector_major: [{ required: true, message: '请输入所学专业', trigger: 'blur' }],
  technicalCommitteeDirector_lastDegree: [{ required: true, message: '请输入最后学位', trigger: 'blur' }],
  technicalCommitteeDirector_professional: [{ required: true, message: '请输入从事专业', trigger: 'blur' }],
  technicalCommitteeDirector_workUnit: [{ required: true, message: '请输入工作单位', trigger: 'blur' }],
  technicalCommitteeDirector_postalCode: [{ required: true, message: '请输入邮政编码', trigger: 'blur' }],
  overallPositioning_TargetTasks_AndAssessmentObjectives: [{ required: true, message: '请输入总体定位、目标任务及考核目标', trigger: 'blur' }]
}
async function submit() {
  try {
    await formRef.value.validate()
    const data = {
      ...formData.value,
      platform: history.state.platform
    }
    const res = await saveTheFirstPageApi(data)
    if (res.code === 200) {
      ElMessage({
        message: '保存成功',
        type: 'success',
        showClose: true,
        offset: 60
      })
      getData()
    }
  } catch (error) {}
}
const getData = async () => {
  emit('setFatherData')
}
const setData = (res) => {
  const { name, relyuniversity } = res
  formData.value = {
    platformname: name,
    relyuniversity
  }
}
const clearValidate = () => {
  if (formRef.value) {
    formRef.value.clearValidate()
  }
}
defineExpose({
  clearValidate
})
watch(
  () => props.projectData,
  (newVal) => {
    if (newVal && Object.keys(newVal).length > 0) {
      setData(newVal)
    }
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>
.page-container {
  padding: 0 10px 60px;
}
</style>
