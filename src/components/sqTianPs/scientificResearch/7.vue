<template>
  <div class="page-container">
    <h3 class="pagetitle">项目论证</h3>
    <el-form :model="form">
      <h3>7.年度研究计划及目标</h3>
      <div style="margin-top: 5px;padding: 10px;">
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
      <h3>8.预期研究成果及考核指标</h3>
      <h4>成果形式、技术指标、经济指标、创新能力及社会效益等</h4>
      <p>{{ form.expectedresults }}</p>
      <h3>9.项目承担单位、合作单位任务分工及知识产权归属</h3>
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
    default: () => { }
  }
})

const form = ref({
  yearplan1: '',
  yearplan2: '',
  yearplan3: '',
  expectedresults: '',
  undertakingunits: '',
  intellectual: ''
})

const setData = (res) => {
  const { appReasoning } = res
  if (appReasoning) {
    form.value.expectedresults = appReasoning.expectedresults || ''
    form.value.undertakingunits = appReasoning.undertakingunits || ''
    form.value.intellectual = appReasoning.intellectual || ''
    form.value.yearplan1 = appReasoning.firstyearplanobjectives || ''
    form.value.yearplan2 = appReasoning.secondyearplanobjectives || ''
    form.value.yearplan3 = appReasoning.thirdyearplanobjectives || ''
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
