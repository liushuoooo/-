<template>
  <A1 :project-data="projectData" />
  <A2 :project-data="projectData" />
  <A3 :project-data="projectData" />
  <A4 :project-data="projectData" />
  <A5 :project-data="projectData" />
  <A6 :project-data="projectData" />
  <A7 :project-data="projectData" />
  <A8 :project-data="projectData" />
  <A9 :project-data="projectData" />
  <A10 :project-data="projectData" />
</template>

<script setup>
import { getTaskAssignmentDatacyMajorIndustry } from '@/api/platform/summary'
import A1 from './1.vue'
import A2 from './2.vue'
import A3 from './3.vue'
import A4 from './4.vue'
import A5 from './5.vue'
import A6 from './6.vue'
import A7 from './7.vue'
import A8 from './8.vue'
import A9 from './9.vue'
import A10 from './10.vue'

const props = defineProps({
  appid: {
    type: Number,
    default: null
  },
  tbStatus: {
    type: String,
    default: ''
  }
})
const projectData = ref({})
async function getData() {
  try {
    const res = await getTaskAssignmentDatacyMajorIndustry({ appid: props.appid, tbStatus: history.state.tbStatus })
    if (res.code === 200) {
      projectData.value = res.data
    }
  } catch (error) {}
}
onMounted(() => {
  getData()
})
</script>

<style lang="scss" scoped>

</style>
