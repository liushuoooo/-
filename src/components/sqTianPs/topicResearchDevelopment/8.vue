<template>
  <div class="page-container">
    <h3 class="pagetitle">项目论证</h3>
    <el-form :model="form" :rules="rules" ref="formRef">
      <h3>8.年度研究计划及目标</h3>
      <div v-if="tableData.length === 0" style="margin-top: 20px;">
        年度研究计划及目标内容请先在
        <div class="link-text" @click="goToThirdPage">第三页新增子课题情况</div>
      </div>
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
      <div v-if="!props.isReadOnly" class="pagefooter">
        <el-button type="primary" size="small" @click="submit" :disabled="props.isReadOnly"> 暂存本页 </el-button>
        <el-button type="success" size="small" @click="submit2" :disabled="props.isReadOnly"> 提交本页 </el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup>

const props = defineProps({
  projectData: {
    type: Object,
    default: () => { }
  },
  appid: {
    type: Number,
    default: null
  },
  batchid: {
    type: Number,
    default: null
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['setData', 'goToPage'])

const form = ref({})
const formRef = ref(null)
const tableData = computed(() => props.projectData?.appSubtopics || [])

const staticRules = {
  expectedresults: [
    {
      required: true,
      message: '请输入预期研究成果及考核指标',
      trigger: 'blur'
    }
  ],
  undertakingunits: [
    {
      required: true,
      message: '请输入承担单位合作单位任务分工',
      trigger: 'blur'
    }
  ],
  intellectual: [{ required: true, message: '请输入知识产权归属', trigger: 'blur' }]
}

const generateDynamicRules = () => {
  const dynamicRules = {}
  tableData.value.forEach((_, index) => {
    dynamicRules[`yearplanobjectives.${index}.0`] = [{ required: true, message: '请输入第一年度研究计划及目标', trigger: 'blur' }]
    dynamicRules[`yearplanobjectives.${index}.1`] = [{ required: true, message: '请输入第二年度研究计划及目标', trigger: 'blur' }]
    dynamicRules[`yearplanobjectives.${index}.2`] = [{ required: true, message: '请输入第三年度研究计划及目标', trigger: 'blur' }]
  })
  return dynamicRules
}

const rules = computed(() => ({
  ...staticRules,
  ...generateDynamicRules()
}))
const goToThirdPage = () => {
  emit('goToPage', 3)
}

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

const clearValidate = () => {
  if (formRef.value) {
    formRef.value.clearValidate()
  }
}
watch(
  tableData,
  (newTableData, oldTableData) => {
    if (!oldTableData || newTableData.length !== oldTableData.length) {
      const existingData = form.value.yearplanobjectives || []
      form.value.yearplanobjectives = Array(newTableData.length)
        .fill()
        .map((_, index) => existingData[index] || ['', '', ''])
    }
  },
  { immediate: true }
)

onMounted(() => {
  if (!form.value.yearplanobjectives) {
    form.value.yearplanobjectives = Array(tableData.value.length)
      .fill()
      .map(() => ['', '', ''])
  }
  setData(props.projectData)
})

defineExpose({
  clearValidate
})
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
