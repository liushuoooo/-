<template>
  <div class="page-container">
    <h3 class="pagetitle">项目论证</h3>
    <el-form :model="form" :rules="rules" ref="formRef">
      <h3>7.年度研究计划及目标</h3>
      <div style="margin-top: 5px;padding: 10px;">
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
                  :autosize="{ minRows: 6, maxRows: 6 }"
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
                  :autosize="{ minRows: 6, maxRows: 6 }"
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
                  :autosize="{ minRows: 6, maxRows: 6 }"
                  :disabled="isReadOnly" />
              </el-form-item>
            </div>
          </el-col>
        </el-row>
      </div>
      <h3>8.预期研究成果及考核指标</h3>
      <h3>成果形式、技术指标、经济指标、创新能力及社会效益等</h3>
      <el-form-item :prop="enableThreeFieldsValidation ? 'expectedresults' : ''">
        <el-input v-model="form.expectedresults" maxlength="1000" show-word-limit type="textarea" :autosize="{ minRows: 6, maxRows: 6 }" :disabled="isReadOnly" />
      </el-form-item>
      <h3>9.项目承担单位、合作单位任务分工及知识产权归属</h3>
      <h4>（1）项目承担单位、合作单位任务分工</h4>
      <el-form-item :prop="enableThreeFieldsValidation ? 'undertakingunits' : ''">
        <el-input v-model="form.undertakingunits" maxlength="1000" show-word-limit type="textarea" :autosize="{ minRows: 6, maxRows: 6 }" :disabled="isReadOnly" />
      </el-form-item>
      <h4>（2）知识产权归属</h4>
      <el-form-item :prop="enableThreeFieldsValidation ? 'intellectual' : ''">
        <el-input v-model="form.intellectual" maxlength="1000" show-word-limit type="textarea" :autosize="{ minRows: 6, maxRows: 6 }" :disabled="isReadOnly" />
      </el-form-item>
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
import { api28, api15 } from '@/api/sqs_tian'
import { ElMessage } from 'element-plus'

const emit = defineEmits(['setData', 'close', 'goToPage'])
const props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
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

const form = ref({
  yearplan1: '',
  yearplan2: '',
  yearplan3: '',
  expectedresults: '',
  undertakingunits: '',
  intellectual: ''
})
const formRef = ref(null)

const enableThreeFieldsValidation = ref(true)

const rules = computed(() => ({
  yearplan1: [{ required: true, message: '请输入第一年度研究计划及目标', trigger: 'blur' }],
  yearplan2: [{ required: true, message: '请输入第二年度研究计划及目标', trigger: 'blur' }],
  yearplan3: [{ required: true, message: '请输入第三年度研究计划及目标', trigger: 'blur' }],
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
}))

const submit = async () => {
  try {
    enableThreeFieldsValidation.value = false
    const obj = {
      appid: props.appid,
      batchid: props.batchid,
      reasoningDtos: {
        expectedresults: form.value.expectedresults,
        undertakingunits: form.value.undertakingunits,
        intellectual: form.value.intellectual,
        firstyearplanobjectives: form.value.yearplan1,
        secondyearplanobjectives: form.value.yearplan2,
        thirdyearplanobjectives: form.value.yearplan3
      },
    }

    const res = await api15(obj)
    if (res.code === 200) {
      ElMessage.success('暂存成功')
      await getData()
      setTimeout(() => {
        enableThreeFieldsValidation.value = true
      }, 100)
    } else {
      ElMessage.error(res.Message)
      enableThreeFieldsValidation.value = true
    }
  } catch (error) {
    console.error('暂存失败:', error)
    ElMessage.error('暂存失败')
    enableThreeFieldsValidation.value = true
  }
}

const submit2 = async () => {
  try {
    await formRef.value.validate()

    const obj = {
      appid: props.appid,
      batchid: props.batchid,
      reasoningDtos: {
        expectedresults: form.value.expectedresults,
        undertakingunits: form.value.undertakingunits,
        intellectual: form.value.intellectual,
        firstyearplanobjectives: form.value.yearplan1,
        secondyearplanobjectives: form.value.yearplan2,
        thirdyearplanobjectives: form.value.yearplan3
      },
    }

    const res = await api15(obj)
    if (res.code === 200) {
      ElMessage.success('保存成功')
      getData()
    } else {
      ElMessage.error(res.Message)
    }
  } catch (error) {
    const firstErrorField = document.querySelector('.el-form-item.is-error')
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }
}

const getData = async () => {
  try {
    const res = await api28({ appid: props.appid })
    if (res.code === 200) {
      emit('setData', res.data)
    } else {
      ElMessage.error(res.Message)
    }
  } catch (error) {
    ElMessage.error('获取申请书数据失败')
  }
}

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

const clearValidate = () => {
  if (formRef.value) {
    formRef.value.clearValidate()
  }
}

const close = () => {
  emit('close')
}

onMounted(() => {
  setData(props.projectData)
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
