<template>
  <div class="page-container">
    <h3 class="pagetitle">年度研究计划及目标</h3>
    <template v-for="(_, index) in tableData" :key="index">
      <div class="section-title">子课题名称: {{ _.name }}</div>

      <el-row style="margin-top: 5px; padding: 10px" :gutter="10">
        <el-col :xs="24" class="year-row">
          <div class="year-label">第一年度</div>
          <div class="year-input">
            <p>{{ form.taskbookAnnualplan[index].firstyearplanobjectives }}</p>
          </div>
        </el-col>
        <el-col :xs="24" class="year-row">
          <div class="year-label">第二年度</div>
          <div class="year-input">
            <p>{{ form.taskbookAnnualplan[index].secondyearplanobjectives }}</p>
          </div>
        </el-col>
        <el-col :xs="24" class="year-row">
          <div class="year-label">第三年度</div>
          <div class="year-input">
            <p>{{ form.taskbookAnnualplan[index].thirdyearplanobjectives }}</p>
          </div>
        </el-col>
      </el-row>
    </template>
  </div>
</template>

<script setup>
const props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
  }
})
const form = ref({})
const tableData = computed(() => props.projectData?.appSubtopics || [])
async function setData(res) {
  const { taskbookAnnualplan } = res
  form.value.taskbookAnnualplan = Array(tableData.value.length)
    .fill()
    .map(() => ({
      firstyearplanobjectives: '',
      secondyearplanobjectives: '',
      thirdyearplanobjectives: ''
    }))
  if (taskbookAnnualplan && Array.isArray(taskbookAnnualplan)) {
    taskbookAnnualplan.forEach((plan, index) => {
      if (index < form.value.taskbookAnnualplan.length) {
        form.value.taskbookAnnualplan[index] = {
          firstyearplanobjectives: plan.firstyearplanobjectives || '',
          secondyearplanobjectives: plan.secondyearplanobjectives || '',
          thirdyearplanobjectives: plan.thirdyearplanobjectives || '',
          id: plan.id
        }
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
  },
  { immediate: true }
)
onMounted(() => {})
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
