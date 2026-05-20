<template>
  <div class="page-container">
    <h3 class="pagetitle">项目基本信息</h3>
    <div v-if="!isReadOnly">
      <p>填写说明</p>
      <ol>
        <li>研究类型：请选择研究类型</li>
        <li>预期成果应用行业及领域：请输入预期成果应用行业及领域</li>
        <li>关键词：请输入关键词</li>
        <li>相关学科：请选择相关学科</li>
        <li>预期成果形式：请选择预期成果形式</li>
        <li>计划完成时间：请选择计划完成时间</li>
      </ol>
    </div>
    <div :style="!isReadOnly ? 'display: flex; border: 1px solid #ebeef5; margin-bottom: 20px' : ''">
      <div v-if="!isReadOnly"
        style="writing-mode: vertical-lr; text-align: center; border-right: 1px solid #ebeef5; padding: 20px">
        项目承担单位情况
      </div>
      <div style="flex: 1; padding: 10px">
        <div v-if="isReadOnly" class="section-title">
          项目承担单位情况
        </div>
        <el-descriptions size="small" :column="1" border label-width="14%" style="margin-bottom: 20px;">
          <el-descriptions-item label="承担单位名称" label-align="center">{{ formData.undertakingunit
            }}</el-descriptions-item>
          <el-descriptions-item label="通信地址" label-align="center">{{ formData.address
            }}</el-descriptions-item>
          <el-descriptions-item label="项目负责人" label-align="center">{{ formData.leader }}</el-descriptions-item>
          <el-descriptions-item label="联系电话" label-align="center">{{ formData.telephone }}</el-descriptions-item>
          <el-descriptions-item label="电子邮件" label-align="center">{{ formData.email
            }}</el-descriptions-item>
          <el-descriptions-item label="邮政编码" label-align="center">
            {{ formData.zipcode
            }}
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </div>
    <el-form :model="formData" ref="formRef" label-width="auto" label-position="left">
      <div :style="!isReadOnly ? 'display: flex; border: 1px solid #ebeef5' : ''">
        <div v-if="!isReadOnly"
          style="writing-mode: vertical-lr; text-align: center; border-right: 1px solid #ebeef5; padding: 20px">
          项目实施情况概述
        </div>
        <div style="flex: 1; padding: 10px">
          <div v-if="!isReadOnly">
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="项目计划完成时间" prop="plannedfinishdate"
                  :rules="[{ required: true, message: '请选择项目计划完成时间', trigger: 'blur' }]">
                  <el-date-picker v-model="formData.plannedfinishdate" type="date" value-format="YYYY-MM-DD"
                    format="YYYY-MM-DD" style="width: 100%" :disabled="isReadOnly" :disabled-date="pickerOptions" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="项目实际完成时间" prop="actualfinishdate"
                  :rules="[{ required: true, message: '请选择项目实际完成时间', trigger: 'blur' }]">
                  <el-date-picker v-model="formData.actualfinishdate" type="date" value-format="YYYY-MM-DD"
                    format="YYYY-MM-DD" style="width: 100%" :disabled="isReadOnly" :disabled-date="pickerOptions" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-form-item prop="overview" :rules="[{ required: true, message: '请输入项目实施情况概述', trigger: 'blur' }]">
              <el-input v-model="formData.overview" type="textarea" placeholder="概述以下内容:1.主要研究内容;2.主要指标完成情况;3.创新点和取得的成果"
                :disabled="isReadOnly" :show-word-limit="true" :maxlength="1000" :rows="5" />
            </el-form-item>
          </div>
          <div v-else>
            <div class="section-title">
              项目实施情况概述
            </div>
            <el-descriptions size="small" :column="1" border label-width="14%" style="margin-bottom: 20px;">
              <el-descriptions-item label="项目计划完成时间" label-align="center">{{ formData.plannedfinishdate
                }}</el-descriptions-item>
              <el-descriptions-item label="项目实际完成时间" label-align="center">{{ formData.actualfinishdate
                }}</el-descriptions-item>
              <el-descriptions-item label="项目实施情况概述" label-align="center">{{ formData.overview
                }}</el-descriptions-item>
            </el-descriptions>
          </div>
        </div>
      </div>
    </el-form>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit">暂存</el-button>
      <el-button type="success" size="small" @click="submit2">保存</el-button>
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
const formRef = ref()
const formData = ref({})
// 仅允许选择今日及今日以前（验收时计划/实际完成时间不能为未来）
function pickerOptions(time) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return time.getTime() > today.getTime()
}
const submit = async () => {
  try {
    const data = {
      plannedfinishdate: formData.value.plannedfinishdate,
      actualfinishdate: formData.value.actualfinishdate,
      overview: formData.value.overview,
      appid: history.state.appid
    }
    const res = await submitAcceptanceApi2(data)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('保存成功')
      emit('getData')
    }
  } catch (error) {

  }
}
const submit2 = async () => {
  try {
    await formRef.value.validate()
    const data = {
      plannedfinishdate: formData.value.plannedfinishdate,
      actualfinishdate: formData.value.actualfinishdate,
      overview: formData.value.overview,
      appid: history.state.appid
    }
    const res = await submitAcceptanceApi2(data)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('保存成功')
      emit('getData')
    }
  } catch (error) {

  }
}
const setData = (res) => {
  const { acceptancesummary } = res
  if (acceptancesummary) {
    formData.value = {
      ...acceptancesummary,
      plannedfinishdate: formatDateForPicker(acceptancesummary.plannedfinishdate),
      actualfinishdate: formatDateForPicker(acceptancesummary.actualfinishdate)
    }
  }
}
// 监听 projectData 的变化
watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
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

.youbianma .el-form-item__label-wrap {
  width: 14% !important;
}
</style>
