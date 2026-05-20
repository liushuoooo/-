<template>
  <div class="page-container">
    <h3 class="pagetitle">研究内容</h3>
    <el-form :model="form" :rules="rules" ref="formRef" validate-on-rule-change>
      <h4>（1）研究主要内容</h4>
      <el-form-item prop="researchcontents">
        <el-input
          v-model="form.researchcontents"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          :disabled="true" />
      </el-form-item>
      <AppAttrsUploader v-model="singleImg" file-format="pdf" button-text="上传PDF" :disabled="true" />
      <h4>（2）总体框架</h4>
      <el-form-item prop="overallframework">
        <el-input
          v-model="form.overallframework"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          :disabled="true" />
      </el-form-item>
      <AppAttrsUploader v-model="singleImg2" file-format="pdf" button-text="上传PDF" :disabled="true" />
      <h4>（3）研究目标</h4>
      <el-form-item prop="researchobjective">
        <el-input
          v-model="form.researchobjective"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          :disabled="true" />
      </el-form-item>
      <h4>（4）预期价值</h4>
      <el-form-item prop="expectedvalue">
        <el-input
          v-model="form.expectedvalue"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          :disabled="true" />
      </el-form-item>
      <h4>（5）拟解决的关键问题及拟突破的重点难点</h4>
      <el-form-item prop="solvedproblems">
        <el-input
          v-model="form.solvedproblems"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          :disabled="true" />
      </el-form-item>
      <div class="pagefooter">
        <el-button plain size="small" @click="close"> 关闭 </el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup>
import AppAttrsUploader from '@/components/AppAttrsUploader.vue'
const props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
  },
  appid: {
    type: Number,
    default: null
  }
})
const emit = defineEmits(['close'])
const form = ref({})
const formRef = ref()
const rules = ref({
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
const singleImg = ref([])
const singleImg2 = ref([])
// 设置申请书数据
function setData(res) {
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
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}
</style>
