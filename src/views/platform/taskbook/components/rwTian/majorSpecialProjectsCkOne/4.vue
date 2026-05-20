<template>
  <div class="page-container">
    <el-form :model="form">
      <h3>预期研究成果及考核指标</h3>
      <div class="section-title">成果形式、技术指标、经济指标、创新能力及社会效益等</div>
      <p>{{ form.expectedresults }}</p>
      <h3>项目承担单位、合作单位任务分工及知识产权归属</h3>
      <div class="section-title">（1）项目承担单位、合作单位任务分工</div>
      <p>{{ form.undertakingunits }}</p>
      <div class="section-title">（2）知识产权归属</div>
      <p>{{ form.intellectual }}</p>
    </el-form>
  </div>
</template>

<script setup>
const emit = defineEmits(['close'])
const props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
  }
})
const form = ref({})
async function setData(res) {
  const { appReasoning } = res
  if (appReasoning) {
    form.value.expectedresults = appReasoning.expectedresults || ''
    form.value.undertakingunits = appReasoning.undertakingunits || ''
    form.value.intellectual = appReasoning.intellectual || ''
  }
}
function close() {
  emit('close')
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

</style>
