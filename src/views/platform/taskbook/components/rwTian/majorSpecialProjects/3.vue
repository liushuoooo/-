<template>
  <div class="page-container">
    <h3 class="pagetitle">年度研究计划及目标</h3>
    <el-form :model="form" :rules="rules" ref="formRef">
      <div v-for="(_, index) in tableData" :key="index">
        <div class="section-title">子课题名称: {{ _.name }}</div>
        <div style="margin-top: 5px; padding: 10px">
          <el-row :gutter="10">
            <el-col :xs="24" class="year-row">
              <div class="year-label">第一年度</div>
              <div class="year-input">
                <el-form-item :prop="`taskbookAnnualplan.${index}.firstyearplanobjectives`">
                  <el-input
                    v-model="form.taskbookAnnualplan[index].firstyearplanobjectives"
                    maxlength="1000"
                    show-word-limit
                    type="textarea"
                    :autosize="{ minRows: 6, maxRows: 6 }"
                    :disabled="isReadOnly" />
                </el-form-item>
              </div>
            </el-col>
            <el-col :xs="24" class="year-row">
              <div class="year-label">第二年度</div>
              <div class="year-input">
                <el-form-item :prop="`taskbookAnnualplan.${index}.secondyearplanobjectives`">
                  <el-input
                    v-model="form.taskbookAnnualplan[index].secondyearplanobjectives"
                    maxlength="1000"
                    show-word-limit
                    type="textarea"
                    :autosize="{ minRows: 6, maxRows: 6 }"
                    :disabled="isReadOnly" />
                </el-form-item>
              </div>
            </el-col>
            <el-col :xs="24" class="year-row">
              <div class="year-label">第三年度</div>
              <div class="year-input">
                <el-form-item :prop="`taskbookAnnualplan.${index}.thirdyearplanobjectives`">
                  <el-input
                    v-model="form.taskbookAnnualplan[index].thirdyearplanobjectives"
                    maxlength="1000"
                    show-word-limit
                    type="textarea"
                    :autosize="{ minRows: 6, maxRows: 6 }"
                    :disabled="isReadOnly" />
                </el-form-item>
              </div>
            </el-col>
          </el-row>
        </div>
      </div>
      <div v-if="!isReadOnly" class="pagefooter">
        <el-button type="primary" size="small" @click="submit"> 暂存本页 </el-button>
        <el-button type="success" size="small" @click="submit2"> 提交本页 </el-button>
        <el-button plain size="small" @click="close"> 关闭 </el-button>
      </div>
      <div v-else class="pagefooter">
        <el-button plain size="small" @click="close"> 关闭 </el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup>
import { getTaskAssignmentDatacyMajorIndustry, annualResearchSubmissMajorIndustryApi } from '@/api/platform/summary'
import { ElMessage } from 'element-plus'
const emit = defineEmits(['setData', 'close'])
const props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
  },
  appid: {
    type: Number,
    default: null
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})
const form = ref({})
const formRef = ref()
const tableData = computed(() => props.projectData?.appSubtopics || [])
const rules = computed(() => ({
  ...generateDynamicRules()
}))
function generateDynamicRules() {
  const dynamicRules = {}
  tableData.value.forEach((_, index) => {
    dynamicRules[`taskbookAnnualplan.${index}.firstyearplanobjectives`] = [
      { required: true, message: '请输入第一年度研究计划及目标', trigger: 'blur' }
    ]
    dynamicRules[`taskbookAnnualplan.${index}.secondyearplanobjectives`] = [
      { required: true, message: '请输入第二年度研究计划及目标', trigger: 'blur' }
    ]
    dynamicRules[`taskbookAnnualplan.${index}.thirdyearplanobjectives`] = [
      { required: true, message: '请输入第三年度研究计划及目标', trigger: 'blur' }
    ]
  })
  return dynamicRules
}
async function submit() {
  try {
    const year1 = []
    const year2 = []
    const year3 = []
    const idList = []
    form.value.taskbookAnnualplan.forEach((subtopic) => {
      year1.push(subtopic.firstyearplanobjectives || '')
      year2.push(subtopic.secondyearplanobjectives || '')
      year3.push(subtopic.thirdyearplanobjectives || '')
      idList.push(subtopic.id || 0)
    })
    const obj = {
      appid: props.appid,
      year1,
      year2,
      year3,
      idList
    }
    const res = await annualResearchSubmissMajorIndustryApi(obj)
    if (res.code === 200) {
      ElMessage({
        message: '暂存成功',
        type: 'success',
        showClose: true,
      })
      formRef.value.clearValidate()
      await getData()
      setTimeout(() => {
        formRef.value.clearValidate()
      }, 100)
    }
  } catch (error) {}
}

async function submit2() {
  try {
    await formRef.value.validate()
    const year1 = []
    const year2 = []
    const year3 = []
    const idList = []
    form.value.taskbookAnnualplan.forEach((subtopic) => {
      year1.push(subtopic.firstyearplanobjectives || '')
      year2.push(subtopic.secondyearplanobjectives || '')
      year3.push(subtopic.thirdyearplanobjectives || '')
      idList.push(subtopic.id || 0)
    })
    const obj = {
      appid: props.appid,
      year1,
      year2,
      year3,
      idList
    }
    const res = await annualResearchSubmissMajorIndustryApi(obj)
    if (res.code === 200) {
      ElMessage({
        message: '保存成功',
        type: 'success',
        showClose: true
      })
      getData()
    }
  } catch (error) {
    const firstErrorField = document.querySelector('.el-form-item.is-error')
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }
}
async function getData() {
  try {
    const res = await getTaskAssignmentDatacyMajorIndustry({ appid: props.appid, tbStatus: history.state.tbStatus })
    if (res.code === 200) {
      emit('setData', res.data)
    }
  } catch (error) {
    ElMessage({
      message: '获取申请书数据失败',
      type: 'error',
      showClose: true
    })
  }
}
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
function clearValidate() {
  if (formRef.value) {
    formRef.value.clearValidate()
  }
}
function close() {
  emit('close')
}
watch(
  tableData,
  (newTableData, oldTableData) => {
    if (!oldTableData || newTableData.length !== oldTableData.length) {
      const existingData = form.value.taskbookAnnualplan || []
      form.value.taskbookAnnualplan = Array(newTableData.length)
        .fill()
        .map(
          (_, index) =>
            existingData[index] || {
              firstyearplanobjectives: '',
              secondyearplanobjectives: '',
              thirdyearplanobjectives: ''
            }
        )
    }
  },
  { immediate: true }
)
watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      setData(newVal)
    }
  },
  { immediate: true }
)
onMounted(() => {
  if (!form.value.taskbookAnnualplan) {
    form.value.taskbookAnnualplan = Array(tableData.value.length)
      .fill()
      .map(() => ({
        firstyearplanobjectives: '',
        secondyearplanobjectives: '',
        thirdyearplanobjectives: ''
      }))
  }
})

defineExpose({
  clearValidate,
  submit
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
