<template>
  <div class="page-container">
    <el-form :model="form" >
      <h3>4.子课题结构和主要内容</h3>
      <p>{{ form.subtopics }}</p>
      <h3>5.研究基础</h3>
      <h4>（1）相关研究工作积累</h4>
      <p>{{ form.workaccumulation }}</p>
      <SimplePdfViewer v-if="singleImg1[0]?.filedata" :filedata="singleImg1[0]?.filedata" />
      <h4>（2）研究文献资料、数据准备情况及已具备的实验条件</h4>
      <p>{{ form.qualified }}</p>
      <SimplePdfViewer v-if="singleImg2[0]?.filedata" :filedata="singleImg2[0]?.filedata" />
      <h3>6.研究思路和研究方法</h3>
      <p>{{ form.ideasmethods }}</p>
      <SimplePdfViewer v-if="singleImg3[0]?.filedata" :filedata="singleImg3[0]?.filedata" />
      <h3>7.项目创新点</h3>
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
  },
})
let singleImg1 = ref([])
let singleImg2 = ref([])
let singleImg3 = ref([])
let form = ref({})

const setData = (res) => {
  const { appReasoning, appAttrs } = res
  if (appReasoning) {
    form.value.subtopics = appReasoning.subtopics
    form.value.workaccumulation = appReasoning.workaccumulation
    form.value.qualified = appReasoning.qualified
    form.value.ideasmethods = appReasoning.ideasmethods
    form.value.innovationpoints = appReasoning.innovationpoints
  }
  // 处理附件数据，确保数据格式正确
  if (appAttrs) {
    singleImg1.value = appAttrs[1] && Array.isArray(appAttrs[1]) ? appAttrs[1] : []
    singleImg2.value = appAttrs[2] && Array.isArray(appAttrs[2]) ? appAttrs[2] : []
    singleImg3.value = appAttrs[3] && Array.isArray(appAttrs[3]) ? appAttrs[3] : []
  } else {
    singleImg1.value = []
    singleImg2.value = []
    singleImg3.value = []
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
