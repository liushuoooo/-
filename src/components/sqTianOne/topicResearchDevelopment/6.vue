<template>
  <div class="page-container">
    <el-form :model="form" >
      <h3>3.研究内容</h3>
      <h4>（1）研究主要内容</h4>
      <p>{{ form.researchcontents }}</p>
      <SimplePdfViewer v-if="singleImg[0]?.filedata" :filedata="singleImg[0]?.filedata" />
      <h4>（2）总体框架</h4>
      <p>{{ form.overallframework }}</p>
      <SimplePdfViewer v-if="singleImg2[0]?.filedata" :filedata="singleImg2[0]?.filedata" />
      <h4>（3）研究目标</h4>
      <p>{{ form.researchobjective }}</p>
      <h4>（4）预期价值</h4>
      <p>{{ form.expectedvalue }}</p>
      <h4>（5）拟解决的关键问题及拟突破的重点难点</h4>
      <p>{{ form.solvedproblems }}</p>

    </el-form>
  </div>
</template>

<script setup>
import SimplePdfViewer from '@/components/SimplePdfViewer.vue'

let props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
  }
})
let form = ref({})
let singleImg = ref([])
let singleImg2 = ref([])
// 设置申请书数据
const setData = (res) => {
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

</style>
