<template>
  <div>
    <div class="page-container">
      <div style="text-align: center">
        <p v-if="isHumanitiesNature === '自然'" style="font-weight: bold; font-size: 25px">河北省高等学校科学技术研究项目验收证书</p>
        <p v-else style="font-weight: bold; font-size: 25px">河北省高等学校<br>人文社会科学研究项目验收证书</p>
        <span>{{ projectData.acceptancesummary?.projectno }}</span>
        <el-descriptions v-if="isHumanitiesNature === '自然'" size="small" :column="1" border label-width="14%"
          style="width: 60%; margin: 20px auto 80px">
          <el-descriptions-item label="项目编号" label-align="center">{{ formData.approvalno }}</el-descriptions-item>
          <el-descriptions-item label="项目名称" label-align="center">{{ formData.projectname }}</el-descriptions-item>
          <el-descriptions-item label="项目类别" label-align="center">{{ formData.businesstype }}</el-descriptions-item>
          <el-descriptions-item label="完成单位" label-align="center">{{ formData.executingunit }}</el-descriptions-item>
          <el-descriptions-item label="合作单位" label-align="center">{{ formData.collaboratingunit
          }}</el-descriptions-item>
          <el-descriptions-item label="验收组织部门" label-align="center">{{ formData.acceptanceorganizingdepartment
          }}</el-descriptions-item>
          <el-descriptions-item label="验收方式" label-align="center">{{ formData.acceptancemethod }}</el-descriptions-item>
          <el-descriptions-item label="验收日期" label-align="center">
            <el-date-picker v-if="!isReadOnly" v-model="formData.acceptancedate" type="date" value-format="YYYY-MM-DD"
              format="YYYY-MM-DD" placeholder="选择日期" size="small" :disabled-date="pickerOptions" />
            <span v-else>{{ formData.acceptancedate ? formatDateForPicker(formData.acceptancedate) : '' }}</span>
          </el-descriptions-item>
        </el-descriptions>
        <el-descriptions v-else size="small" :column="1" border label-width="14%"
          style="width: 60%; margin: 20px auto 80px">
          <el-descriptions-item label="项目类别" label-align="center">{{ formData.businesstype }}</el-descriptions-item>
          <el-descriptions-item label="学科门类" label-align="center">
            <el-input v-if="!isReadOnly" v-model="formData.subjects" />
            <span v-else>{{ formData.subjects }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="项目名称" label-align="center">{{ formData.projectname }}</el-descriptions-item>
          <el-descriptions-item label="主持人" label-align="center">{{ formData.host }}</el-descriptions-item>
          <el-descriptions-item label="承担学校" label-align="center">{{ formData.undertakinginstitution
          }}</el-descriptions-item>
          <el-descriptions-item label="批准日期" label-align="center">
            <el-date-picker v-if="!isReadOnly" v-model="formData.approvaldate" type="date" value-format="YYYY-MM-DD"
              format="YYYY-MM-DD" placeholder="选择日期" size="small" :disabled-date="pickerOptions" />
            <span v-else>{{ formData.approvaldate ? formatDateForPicker(formData.approvaldate) : '' }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="申请鉴定方式" label-align="center">{{ formData.assessmentmethod
          }}</el-descriptions-item>
        </el-descriptions>
        <p style="font-size: 16px;">河北省教育厅</p>
      </div>
      <div v-if="!isReadOnly" class="pagefooter">
        <el-button type="primary" size="small" @click="submit('暂存')">暂存</el-button>
        <el-button type="success" size="small" @click="submit()">保存</el-button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { saveBasicInfoApi } from '@/api/platform/checkcert'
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
  },
  isHumanitiesNature: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['getData'])
const formData = ref({})
function pickerOptions(time) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return time.getTime() > today.getTime()
}
async function submit(flag = '保存') {
  try {
    if (flag === '保存') {
      const { subjects, approvaldate, acceptancedate } = formData.value
      if (props.isHumanitiesNature === '人文') {
        if (!subjects) {
          proxy.$modal.msgError('请输入学科门类')
          return
        } else if (!approvaldate) {
          proxy.$modal.msgError('请选择批准日期')
          return
        }
      } else {
        if (!acceptancedate) {
          proxy.$modal.msgError('请选择验收日期')
          return
        }
      }
    }
    const data = {
      acceptancedate: props.isHumanitiesNature === '人文' ? undefined : formData.value.acceptancedate,
      approvaldate: props.isHumanitiesNature === '人文' ? formData.value.approvaldate : undefined,
      subject: props.isHumanitiesNature === '人文' ? formData.value.subjects : undefined,
      appid: history.state.appid
    }
    const res = await saveBasicInfoApi(data)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('保存成功')
      emit('getData')
    }
  } catch (error) { }
}
function setData(res) {
  const { acceptancesummary } = res
  if (acceptancesummary) {
    formData.value = {
      ...acceptancesummary,
      acceptancedate: acceptancesummary.acceptancedate ? formatDateForPicker(acceptancesummary.acceptancedate) : '',
      approvaldate: acceptancesummary.approvaldate ? formatDateForPicker(acceptancesummary.approvaldate) : ''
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
