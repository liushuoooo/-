<template>
  <div class="page-container">
    <h3 class="pagetitle">年度研究计划及目标</h3>
    <el-form :model="form" :rules="rules" ref="formRef">
      <div style="margin-top: 5px; padding: 10px">
        <el-row :gutter="10">
          <el-col :xs="24" class="year-row">
            <div class="year-label">第一年度</div>
            <div class="year-input">
              <el-form-item prop="yearplan1">
                <el-input
                  v-model="form.yearplan1"
                  maxlength="1000"
                  show-word-limit
                  type="textarea"
                  :autosize="{ minRows: 6, maxRows: 8 }"
                  :disabled="isReadOnly" />
              </el-form-item>
            </div>
          </el-col>

          <el-col :xs="24" class="year-row">
            <div class="year-label">第二年度</div>
            <div class="year-input">
              <el-form-item prop="yearplan2">
                <el-input
                  v-model="form.yearplan2"
                  maxlength="1000"
                  show-word-limit
                  type="textarea"
                  :autosize="{ minRows: 6, maxRows: 8 }"
                  :disabled="isReadOnly" />
              </el-form-item>
            </div>
          </el-col>
          <el-col :xs="24" class="year-row">
            <div class="year-label">第三年度</div>
            <div class="year-input">
              <el-form-item prop="yearplan3">
                <el-input
                  v-model="form.yearplan3"
                  maxlength="1000"
                  show-word-limit
                  type="textarea"
                  :autosize="{ minRows: 6, maxRows: 8 }"
                  :disabled="isReadOnly" />
              </el-form-item>
            </div>
          </el-col>
        </el-row>
      </div>
      <div v-if="!isReadOnly" class="pagefooter">
        <el-button type="primary" size="small" @click="submit"> 暂存本页 </el-button>
        <el-button type="success" size="small" @click="submit2"> 提交本页 </el-button>
        <el-button plain size="small" @click="close"> 关闭 </el-button>
      </div>
      <div v-if="isReadOnly" class="pagefooter">
        <el-button plain size="small" @click="close"> 关闭 </el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup>
import { getTaskAssignmentDataScience, annualResearchSubmissApi } from '@/api/platform/summary'
import { ElMessage } from 'element-plus'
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
const emit = defineEmits(['setData', 'close'])
const form = ref({
  yearplan1: '',
  yearplan2: '',
  yearplan3: '',
})
const formRef = ref()
const rules = computed(() => ({
  yearplan1: [{ required: true, message: '请输入第一年度研究计划及目标', trigger: 'blur' }],
  yearplan2: [{ required: true, message: '请输入第二年度研究计划及目标', trigger: 'blur' }],
  yearplan3: [{ required: true, message: '请输入第三年度研究计划及目标', trigger: 'blur' }],
}))
async function submit() {
  try {
    const obj = {
      appid: props.appid,
      reasoningDtos: {
        firstyearplanobjectives: form.value.yearplan1,
        secondyearplanobjectives: form.value.yearplan2,
        thirdyearplanobjectives: form.value.yearplan3
      }
    }
    const res = await annualResearchSubmissApi(obj)
    if (res.code === 200) {
      ElMessage({
        message: '暂存成功',
        type: 'success',
        showClose: true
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
    const obj = {
      appid: props.appid,
      reasoningDtos: {
        firstyearplanobjectives: form.value.yearplan1,
        secondyearplanobjectives: form.value.yearplan2,
        thirdyearplanobjectives: form.value.yearplan3
      }
    }
    const res = await annualResearchSubmissApi(obj)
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
    const res = await getTaskAssignmentDataScience({ appid: props.appid, tbStatus: history.state.tbStatus })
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
function setData(res) {
  const { appReasoning,taskbookAnnualplan } = res
  if (appReasoning) {
    form.value.yearplan1 = taskbookAnnualplan.firstyearplanobjectives || ''
    form.value.yearplan2 = taskbookAnnualplan.secondyearplanobjectives || ''
    form.value.yearplan3 = taskbookAnnualplan.thirdyearplanobjectives || ''
  }
}
function close() {
  emit('close')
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
defineExpose({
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
