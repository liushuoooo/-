<template>
  <div class="page-container">
    <el-form :model="form" >
      <h3 class="pagetitle">个人申报材料</h3>
      <h3>1.拟开展研究计划及科学意义</h3>
      <h4>
        1.研究内容、研究方案、技术路线； <br />2.拟解决的关键科学技术问题；<br />
        3.研究内容的原创性和在科学研究或技术应用中的重大意义
      </h4>
      <p>{{ form.researchplan }}</p>
      <h3>2.未来五年的预期成效和总体目标</h3>
      <h4>
        1.五年内的预期成效及总体目标；<br />
        2.本人目前研究队伍现状及拟建设的创新团队规划；<br />
        3.达到预期成效所需条件保障和经费需求；<br />
        4.正在承担的中央财政科技计划和国家级人才计划项目资助情况。
      </h4>
      <p>{{ form.expectedresults }}</p>
      <h3>3.代表性成果、学术创新点及其科学价值</h3>
      <h4>
        列举不超过3项代表性成果，请主要阐述相关成果的学术创新点和科学价值，不要仅用论文发表情况衡量，注意描述应真实、客观的反映申请人在所述成果中的实际贡献。
      </h4>
      <p>{{ form.representativeachievements }}</p>
      <h3>4.选填</h3>
      <h4>请推荐您认为可以最权威公允的评价您工作的国内、国际专家（可一并提供其工作单位和联系方式），无相关专家可不填。</h4>
      <p>{{ form.expertinfo }}</p>
    </el-form>
  </div>
</template>

<script setup>
let props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
  }
})
let form = ref({})
const setData = (res) => {
  const { appRecobaseinfo } = res
  if (appRecobaseinfo) {
    form.value.researchplan = appRecobaseinfo.researchplan
    form.value.expectedresults = appRecobaseinfo.expectedresults
    form.value.representativeachievements = appRecobaseinfo.representativeachievements
    form.value.expertinfo = appRecobaseinfo.expertinfo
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
