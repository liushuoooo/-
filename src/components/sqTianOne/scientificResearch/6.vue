<template>
  <div class="page-container">
    <el-form :model="form" validate-on-rule-change>
      <h3>4.研究基础</h3>
      <h4>（1）相关研究工作积累</h4>
      <p>{{ form.workaccumulation }}</p>
      <SimplePdfViewer v-if="singleImg1[0]?.filedata" :filedata="singleImg1[0]?.filedata" />
      <h4>（2）已具备的实验条件</h4>
      <p>{{ form.qualified }}</p>
      <SimplePdfViewer v-if="singleImg2[0]?.filedata" :filedata="singleImg2[0]?.filedata" />
      <h3>5.研究方案及可行性分析</h3>
      <h4>（1）研究思路和研究方法</h4>
      <p>{{ form.ideasmethods }}</p>
      <SimplePdfViewer v-if="singleImg3[0]?.filedata" :filedata="singleImg3[0]?.filedata" />
      <h4>（2）技术路线、实验手段、关键技术等说明（仅科学技术类填写）</h4>
      <p>{{ form.technology }}</p>
      <SimplePdfViewer v-if="singleImg4[0]?.filedata" :filedata="singleImg4[0]?.filedata" />
      <h3>6.项目创新点</h3>
      <p>{{ form.innovationpoints }}</p>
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
let singleImg1 = ref([])
let singleImg2 = ref([])
let singleImg3 = ref([])
let singleImg4 = ref([])
let form = ref({})
const setData = (res) => {
  const { appReasoning, appAttrs } = res
  if (appReasoning) {
    form.value.workaccumulation = appReasoning.workaccumulation
    form.value.qualified = appReasoning.qualified
    form.value.ideasmethods = appReasoning.ideasmethods
    form.value.technology = appReasoning.technology
    form.value.innovationpoints = appReasoning.innovationpoints
  }
  // 处理附件数据，确保数据格式正确
  if (appAttrs) {
    singleImg1.value = appAttrs[1] && Array.isArray(appAttrs[1]) ? appAttrs[1] : []
    singleImg2.value = appAttrs[2] && Array.isArray(appAttrs[2]) ? appAttrs[2] : []
    singleImg3.value = appAttrs[3] && Array.isArray(appAttrs[3]) ? appAttrs[3] : []
    singleImg4.value = appAttrs[4] && Array.isArray(appAttrs[4]) ? appAttrs[4] : []
  } else {
    singleImg1.value = []
    singleImg2.value = []
    singleImg3.value = []
    singleImg4.value = []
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
