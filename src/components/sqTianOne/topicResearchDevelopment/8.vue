<template>
  <div class="page-container">
    <el-form :model="form" >
      <h3>8.年度研究计划及目标</h3>
      <div v-for="(_, index) in tableData" :key="index">
        <div class="section-title">子课题名称: {{ _.name }}</div>
        <div style="margin-top: 5px;padding: 10px;">
          <el-row :gutter="10">
            <el-col :xs="24" class="year-row">
              <div class="year-label">第一年度</div>
              <div class="year-input">
                <p>{{ form.yearplanobjectives[index][0] }}</p>
              </div>
            </el-col>
            <el-col :xs="24" class="year-row">
              <div class="year-label">第二年度</div>
              <div class="year-input">
                <p>{{ form.yearplanobjectives[index][1] }}</p>
              </div>
            </el-col>
            <el-col :xs="24" class="year-row">
              <div class="year-label">第三年度</div>
              <div class="year-input">
                <p>{{ form.yearplanobjectives[index][2] }}</p>
              </div>
            </el-col>
          </el-row>
        </div>
      </div>
      <h3>9.预期研究成果及考核指标</h3>
      <h3>成果形式、技术指标、经济指标、创新能力及社会效益等</h3>
      <p>{{ form.expectedresults }}</p>
      <h3>10.项目承担单位、合作单位任务分工及知识产权归属</h3>
      <h4>（1）项目承担单位、合作单位任务分工</h4>
      <p>{{ form.undertakingunits }}</p>
      <h4>（2）知识产权归属</h4>
      <p>{{ form.intellectual }}</p>

    </el-form>
  </div>
</template>

<script setup>

const props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
  },
})
const form = ref({})
const tableData = computed(() => props.projectData?.appSubtopics || [])

const setData = (res) => {
  const { appReasoning, applicationArrayDto } = res
  if (appReasoning) {
    form.value.expectedresults = appReasoning.expectedresults || ''
    form.value.undertakingunits = appReasoning.undertakingunits || ''
    form.value.intellectual = appReasoning.intellectual || ''
  }

  form.value.yearplanobjectives = Array(tableData.value.length)
    .fill()
    .map(() => ['', '', ''])

  if (applicationArrayDto?.yearplanobjectives && Array.isArray(applicationArrayDto.yearplanobjectives)) {
    applicationArrayDto.yearplanobjectives.forEach((plan, index) => {
      if (index < form.value.yearplanobjectives.length && Array.isArray(plan)) {
        form.value.yearplanobjectives[index] = [plan[0] || '', plan[1] || '', plan[2] || '']
      }
    })
  }
}
watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      setData(newVal)
    }
  }, { immediate: true }
)

</script>

<style lang="scss" scoped>

.link-text {
  display: inline-block;
  color: #409eff;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  text-decoration: underline;
  transition: all 0.3s ease;

  &:hover {
    color: #66b1ff;
  }

  &:active {
    color: #3a8ee6;
  }
}
.year-row {
  display: flex;
  align-items: flex-start;
  margin-bottom: 15px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  overflow: hidden;
}

.year-label {
  width: 10%;
  height: 100%;
  min-width: 80px;
  padding: 10px;
  border-right: 1px solid #dcdfe6;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  color: #606266;
}

.year-input {
  flex: 1;
  padding: 20px;

  .el-form-item {
    margin-bottom: 0;
  }
}
</style>
