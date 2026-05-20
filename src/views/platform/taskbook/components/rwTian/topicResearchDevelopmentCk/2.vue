<template>
  <div class="page-container">
    <h3 class="pagetitle">研究内容</h3>
    <h4>（1）研究主要内容</h4>
    <p>{{ form.researchcontents }}</p>
    <AppAttrsUploader
      v-model="singleImg"
      file-format="pdf"
      button-text="上传PDF"
      :isButton="false"
      :ps="true" />
    <h4>（2）总体框架</h4>
    <p>{{ form.overallframework }}</p>
    <AppAttrsUploader
      v-model="singleImg2"
      file-format="pdf"
      button-text="上传PDF"
      :isButton="false"
      :ps="true" />
    <h4>（3）研究目标</h4>
    <p>{{ form.researchobjective }}</p>
    <h4>（4）预期价值</h4>
    <p>{{ form.expectedvalue }}</p>
    <h4>（5）拟解决的关键问题及拟突破的重点难点</h4>
    <p>{{ form.solvedproblems }}</p>
  </div>
</template>

<script setup>
import AppAttrsUploader from '@/components/AppAttrsUploader.vue'
const props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
  }
})
const form = ref({})
const singleImg = ref([])
const singleImg2 = ref([])
// 设置申请书数据
function setData(res) {
  const { appReasoning, appAttrs } = res
  if (appReasoning) {
    form.value.researchcontents = appReasoning.researchcontents
    form.value.overallframework = appReasoning.overallframework
    form.value.researchobjective = appReasoning.researchobjective
    form.value.expectedvalue = appReasoning.expectedvalue
    form.value.solvedproblems = appReasoning.solvedproblems
  }
  // 处理附件数据，确保数据格式正确
  if (appAttrs) {
    singleImg.value = appAttrs[0] && Array.isArray(appAttrs[0]) ? appAttrs[0] : []
    singleImg2.value = appAttrs[6] && Array.isArray(appAttrs[6]) ? appAttrs[6] : []
  } else {
    singleImg.value = []
    singleImg2.value = []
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
