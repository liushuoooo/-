<template>
  <div class="page-container">
    <h3 class="pagetitle">项目论证</h3>
    <el-form :model="form" :rules="rules" ref="formRef" validate-on-rule-change>
      <h3>3.研究内容</h3>
      <h4>（1）研究主要内容</h4>
      <el-form-item prop="researchcontents">
        <el-input
          v-model="form.researchcontents"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          @input="validateField('researchcontents')"
          :disabled="props.isReadOnly" />
      </el-form-item>
      <AppAttrsUploader v-model="singleImg" :max-count="1" :filetype="1" file-format="pdf" button-text="上传PDF" :disabled="props.isReadOnly" />

      <h4>（2）总体框架</h4>
      <el-form-item prop="overallframework">
        <el-input
          v-model="form.overallframework"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          @input="validateField('overallframework')"
          :disabled="props.isReadOnly" />
      </el-form-item>
      <AppAttrsUploader v-model="singleImg2" :max-count="1" :filetype="7" file-format="pdf" button-text="上传PDF" :disabled="props.isReadOnly" />

      <h4>（3）研究目标</h4>
      <el-form-item prop="researchobjective">
        <el-input
          v-model="form.researchobjective"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          @input="validateField('researchobjective')"
          :disabled="props.isReadOnly" />
      </el-form-item>
      <h4>（4）预期价值</h4>
      <el-form-item prop="expectedvalue">
        <el-input
          v-model="form.expectedvalue"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          @input="validateField('expectedvalue')"
          :disabled="props.isReadOnly" />
      </el-form-item>
      <h4>（5）拟解决的关键问题及拟突破的重点难点</h4>
      <el-form-item prop="solvedproblems">
        <el-input
          v-model="form.solvedproblems"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          @input="validateField('solvedproblems')"
          :disabled="props.isReadOnly" />
      </el-form-item>
      <div v-if="!props.isReadOnly" class="pagefooter">
        <el-button type="primary" size="small" @click="submit" :disabled="props.isReadOnly"> 暂存本页 </el-button>
        <el-button type="success" size="small" @click="submit2" :disabled="props.isReadOnly"> 提交本页 </el-button>
        <el-button plain size="small" @click="close"> 关闭 </el-button>
      </div>
      <div v-if="props.isReadOnly" class="pagefooter">
        <el-button plain size="small" @click="close"> 关闭 </el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup>
import { api3, api36 } from '@/api/sqs_tian'
import { ElMessage } from 'element-plus'
import AppAttrsUploader from '@/components/AppAttrsUploader.vue'
let props = defineProps({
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
let emit = defineEmits(['setData', 'close'])
let form = ref({})
let formRef = ref()
let rules = ref({
  researchcontents: [
    {
      required: true,
      message: '请输入研究内容_研究主要内容',
      trigger: 'blur'
    }
  ],
  overallframework: [
    {
      required: true,
      message: '请输入研究内容_总体框架',
      trigger: 'blur'
    }
  ],
  researchobjective: [{ required: true, message: '请输入研究内容_研究目标', trigger: 'blur' }],
  expectedvalue: [
    {
      required: true,
      message: '请输入研究内容_研究预期价值',
      trigger: 'blur'
    }
  ],
  solvedproblems: [
    {
      required: true,
      message: '请输入研究拟解决的关键问题及拟突破的重点难点',
      trigger: 'blur'
    }
  ]
})
let singleImg = ref([])
let singleImg2 = ref([])
const submit = async () => {
  try {
    const obj = {
      type: 6,
      appid: props.appid,
      batchid: props.batchid,
      reasoningDtos: {
        researchcontents: form.value.researchcontents,
        overallframework: form.value.overallframework,
        researchobjective: form.value.researchobjective,
        expectedvalue: form.value.expectedvalue,
        solvedproblems: form.value.solvedproblems
      },
      appAttrs: [...singleImg.value, ...singleImg2.value]
    }
    const res = await api36(obj)
    if (res.code === 200) {
      ElMessage.success('暂存成功')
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
const submit2 = async () => {
  try {
    await formRef.value.validate()
    const obj = {
      type: 6,
      appid: props.appid,
      batchid: props.batchid,
      reasoningDtos: {
        researchcontents: form.value.researchcontents,
        overallframework: form.value.overallframework,
        researchobjective: form.value.researchobjective,
        expectedvalue: form.value.expectedvalue,
        solvedproblems: form.value.solvedproblems
      },
      appAttrs: [...singleImg.value, ...singleImg2.value]
    }
    const res = await api36(obj)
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
const validateField = (field) => {
  formRef.value?.validateField(field)
}
const getData = async () => {
  try {
    const res = await api3({ appid: props.appid })
    if (res.code === 200) {
      emit('setData', res.data)
    } else {
      ElMessage.error(res.Message)
    }
  } catch (error) {
    ElMessage.error('获取申请书数据失败')
  }
}
// 设置申请书数据
const setData = (res) => {
  const { appReasoning, appAttrs } = res
  if (appReasoning) {
    form.value.researchcontents = appReasoning.researchcontents
    form.value.overallframework = appReasoning.overallframework
    form.value.researchobjective = appReasoning.researchobjective
    form.value.expectedvalue = appReasoning.expectedvalue
    form.value.solvedproblems = appReasoning.solvedproblems
  }
  // 处理附件数据，确保数据格式正确

  if (appAttrs) {
    singleImg.value = appAttrs[0] && Array.isArray(appAttrs[0]) ? appAttrs[0] : []
    singleImg2.value = appAttrs[6] && Array.isArray(appAttrs[6]) ? appAttrs[6] : []
  } else {
    singleImg.value = []
    singleImg2.value = []
  }
}
// 清除表单验证错误
const clearValidate = () => {
  if (formRef.value) {
    formRef.value.clearValidate()
  }
}
const close = () => {
  emit('close')
}
// 暴露方法给父组件调用
defineExpose({
  clearValidate,
  submit
})

onMounted(() => {
  setData(props.projectData)
})
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}
</style>
