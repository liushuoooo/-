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
    </el-form>
  </div>
</template>

<script setup>
let props = defineProps({
  projectData: {
    type: Object,
    default: () => { }
  }
})
let form = ref({})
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
const setData = (res) => {
  const { appReasoning } = res
  if (appReasoning) {
    form.value.projectoverview = appReasoning.projectoverview
    form.value.researchmeaning = appReasoning.researchmeaning
    form.value.homeabroadoverview = appReasoning.homeabroadoverview
    form.value.mainreferences = appReasoning.mainreferences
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
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}
</style>
