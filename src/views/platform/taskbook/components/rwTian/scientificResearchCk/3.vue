<template>
  <div class="page-container">
    <h3 class="pagetitle">年度研究计划及目标</h3>
    <div style="margin-top: 5px; padding: 10px">
      <el-row :gutter="10">
        <el-col :xs="24" class="year-row">
          <div class="year-label">第一年度</div>
          <div class="year-input">
            <p>{{ form.yearplan1 }}</p>
          </div>
        </el-col>
        <el-col :xs="24" class="year-row">
          <div class="year-label">第二年度</div>
          <div class="year-input">
            <p>{{ form.yearplan2 }}</p>
          </div>
        </el-col>
        <el-col :xs="24" class="year-row">
          <div class="year-label">第三年度</div>
          <div class="year-input">
            <p>{{ form.yearplan3 }}</p>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
  }
})
const form = ref({
  yearplan1: '',
  yearplan2: '',
  yearplan3: ''
})
function setData(res) {
  const { appReasoning, taskbookAnnualplan } = res
  if (appReasoning) {
    form.value.yearplan1 = taskbookAnnualplan.firstyearplanobjectives || ''
    form.value.yearplan2 = taskbookAnnualplan.secondyearplanobjectives || ''
    form.value.yearplan3 = taskbookAnnualplan.thirdyearplanobjectives || ''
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
