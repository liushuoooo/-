<template>
  <div class="page-container">
    <el-form :model="form" :rules="rules" ref="formRef" validate-on-rule-change>
      <h3 class="pagetitle">项目论证</h3>
      <h3>1、项目概述</h3>
      <p>{{ form.projectoverview }}</p>
      <h3>2.选题依据</h3>
      <h4>（1）选题研究意义</h4>
      <p>{{ form.researchmeaning }}</p>
      <h4>（2）国内外研究现状概述</h4>
      <p>{{ form.homeabroadoverview }}</p>
      <h4>（3）主要参考文献目录</h4>
      <p>{{ form.mainreferences }}</p>
      <div v-if="!isReadOnly" class="pagefooter">
        <el-button type="primary" size="small" @click="submit"> 暂存本页 </el-button>
        <el-button type="success" size="small" @click="submit2"> 提交本页 </el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup>
import { api3, api8 } from '@/api/sqs_tian'
const { proxy } = getCurrentInstance()
let props = defineProps({
  projectData: {
    type: Object,
    default: () => { }
  },
  appid: {
    type: Number,
    default: null
  },
  batchid: {
    type: Number,
    default: null
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})
let emit = defineEmits(['setData'])
let form = ref({})
let formRef = ref(null)
let rules = ref({
  projectoverview: [{ required: true, message: '请输入项目论证_项目概述', trigger: 'blur' }],
  researchmeaning: [{ required: true, message: '请输入选题依据_选题研究意义', trigger: 'blur' }],
  homeabroadoverview: [
    {
      required: true,
      message: '请输入选题依据_国内外研究现状概述',
      trigger: 'blur'
    }
  ],
  mainreferences: [
    {
      required: true,
      message: '请输入选题依据_主要参考文献目录',
      trigger: 'blur'
    }
  ]
})
const submit = async () => {
  try {
    const obj = {
      appid: props.appid,
      batchid: props.batchid,
      reasoningDtos: {
        projectoverview: form.value.projectoverview,
        researchmeaning: form.value.researchmeaning,
        homeabroadoverview: form.value.homeabroadoverview,
        mainreferences: form.value.mainreferences
      }
    }
    const res = await api8(obj)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('暂存成功')
      getData()
    } else {
      proxy.$modal.msgError(res.Message)
    }
  } catch (error) {
    const firstErrorField = document.querySelector('.el-form-item.is-error')
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }
}
const submit2 = async () => {
  try {
    await formRef.value.validate()
    const obj = {
      appid: props.appid,
      batchid: props.batchid,
      reasoningDtos: {
        projectoverview: form.value.projectoverview,
        researchmeaning: form.value.researchmeaning,
        homeabroadoverview: form.value.homeabroadoverview,
        mainreferences: form.value.mainreferences
      }
    }
    const res = await api8(obj)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('保存成功')
      getData()
    } else {
      proxy.$modal.msgError(res.Message)
    }
  } catch (error) {
    const firstErrorField = document.querySelector('.el-form-item.is-error')
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }
}
const getData = async () => {
  try {
    const res = await api3({ appid: props.appid })
    if (res.code === 200) {
      emit('setData', res.data)
    } else {
      proxy.$modal.msgError(res.Message)
    }
  } catch (error) {
    proxy.$modal.msgError('获取申请书数据失败')
  }
}
const setData = (res) => {
  const { appReasoning } = res
  if (appReasoning) {
    form.value.projectoverview = appReasoning.projectoverview
    form.value.researchmeaning = appReasoning.researchmeaning
    form.value.homeabroadoverview = appReasoning.homeabroadoverview
    form.value.mainreferences = appReasoning.mainreferences

  }
}

const clearValidate = () => {
  if (formRef.value) {
    formRef.value.clearValidate()
  }
}
defineExpose({
  clearValidate,
  submit
})

onMounted(() => {
  setData(props.projectData)
})
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}
</style>
