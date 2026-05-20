<template>
  <div style="padding: 0 10px">
    <h3 class="pagetitle" style="margin: 0 0 10px">基本信息</h3>
    <div class="page-container">
      <div v-if="!isReadOnly" style="text-align: center">
        <Form
          ref="formRef"
          :formData="formData"
          :formConfig="formConfig"
          :rules="rules"
          style="width: 400px; margin: 0 auto"
          labelPosition="right"
          :disabled="isReadOnly"></Form>
      </div>
      <div v-else>
        <el-descriptions border size="small" label-width="250px">
          <el-descriptions-item label="基地名称">{{ formData.platformname }} </el-descriptions-item>
          <el-descriptions-item label="依托单位名称"> {{ formData.relyuniversity }}</el-descriptions-item>
        </el-descriptions>
      </div>
      <div v-if="!isReadOnly" class="pagefooter">
        <el-button type="success" size="small" @click="submit2"> 提交本页 </el-button>
        <el-button plain size="small" @click="close"> 关闭 </el-button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { saveTheFirstPageApi } from '@/api/platform/placceptance'
import { ElMessage } from 'element-plus'
import Form from '@/components/CustomForms/index.vue'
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
const formConfig = ref([
  {
    type: 'input',
    label: '基地名称',
    key: 'platformname'
  },
  {
    type: 'input',
    label: '依托单位名称',
    key: 'relyuniversity'
  }
])
const rules = {
  platformname: [{ required: true, message: '请输入基地名称', trigger: 'blur' }],
  relyuniversity: [{ required: true, message: '请输入依托高校', trigger: 'blur' }]
}
const formData = ref({})
const formRef = ref()
const submit2 = async () => {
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
const close = () => {
  emit('close')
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
