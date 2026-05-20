<template>
  <div>
    <p>申请项目类别: {{ formData.businesstype }}</p>
    <div class="page-container">
      <div style="text-align: center">
        <p style="font-weight: bold; font-size: 25px">河北省高等学校人文社会科学研究项目<br />验收申请表</p>
        <el-descriptions size="small" :column="1" border label-width="14%" style="width: 60%; margin: 0 auto">
          <el-descriptions-item label="项目编号" label-align="center">{{ formData.approvalno }}</el-descriptions-item>
          <el-descriptions-item label="项目名称" label-align="center">{{ formData.name }}</el-descriptions-item>
          <el-descriptions-item label="项目类别" label-align="center">{{ formData.businesstype }}</el-descriptions-item>
          <el-descriptions-item label="项目起止年月" label-align="center">{{ parseTime(formData.startdate, 'YYYY-MM') }} - {{
            parseTime(formData.enddate,
              'YYYY-MM') }}</el-descriptions-item>
          <el-descriptions-item label="承担单位" label-align="center">{{ formData.undertakingunit }}</el-descriptions-item>
          <el-descriptions-item label="协作单位" label-align="center">{{ formData.collaborativeunit
            }}</el-descriptions-item>
          <el-descriptions-item label="联系人" label-align="center">{{ formData.leader }}</el-descriptions-item>
          <el-descriptions-item label="联系电话" label-align="center">{{ formData.telephone }}</el-descriptions-item>
          <el-descriptions-item label="填报日期" label-align="center">
            <el-date-picker v-if="!isReadOnly" v-model="formData.applicationdate" type="date" value-format="YYYY-MM-DD"
              format="YYYY-MM-DD" placeholder="选择日期" size="small" :disabled-date="pickerOptions" />
            <span v-else>{{ formData.applicationdate ? formatDateForPicker(formData.applicationdate) : '' }}</span>
          </el-descriptions-item>
        </el-descriptions>
        <p style="font-size: 16px;">河北省教育厅</p>
      </div>
      <div v-if="!isReadOnly" class="pagefooter">
        <el-button type="success" size="small" @click="submit">保存</el-button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { submitAcceptanceApi2 } from '@/api/platform/check'
import { formatDateForPicker } from '@/utils'
const { proxy } = getCurrentInstance()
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
const emit = defineEmits(['getData'])
const formData = ref({
  applicationdate: formatDateForPicker(new Date())
})
function pickerOptions(time) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return time.getTime() > today.getTime()
}
const submit = async () => {
  try {
    const data = {
      applicationdate: formData.value.applicationdate,
      appid: history.state.appid
    }
    const res = await submitAcceptanceApi2(data)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('保存成功')
      emit('getData')
    }
  } catch (error) { }
}
const setData = (res) => {
  const { acceptancesummary } = res
  if (acceptancesummary) {
    formData.value = {
      ...acceptancesummary,
      applicationdate: acceptancesummary.applicationdate ? formatDateForPicker(acceptancesummary.applicationdate) : null
    }
  }
}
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
  padding-bottom: 60px;
}
</style>
