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
          :autosize="{ minRows: 6, maxRows: 8 }"
          @input="validateField('researchcontents')"
          :disabled="true" />
      </el-form-item>
      <AppAttrsUploader v-model="singleImg" :max-count="1" :filetype="1" file-format="pdf" button-text="上传PDF" :disabled="true" />
      <h4>（2）研究目标</h4>
      <el-form-item prop="researchobjective">
        <el-input
          v-model="form.researchobjective"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 8 }"
          @input="validateField('researchobjective')"
          :disabled="true" />
      </el-form-item>
      <h4>（3）预期价值</h4>
      <el-form-item prop="expectedvalue">
        <el-input
          v-model="form.expectedvalue"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 8 }"
          @input="validateField('expectedvalue')"
          :disabled="true" />
      </el-form-item>
      <h4>（4）拟解决的关键问题及拟突破的重点难点</h4>
      <el-form-item prop="solvedproblems">
        <el-input
          v-model="form.solvedproblems"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 8 }"
          @input="validateField('solvedproblems')"
          :disabled="true" />
      </el-form-item>
      <div class="pagefooter">
        <el-button plain size="small" @click="() => emit('close')"> 关闭 </el-button>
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
function validateField(field) {
  formRef.value.validateField(field)
}
// 设置申请书数据
function setData(res) {
  const { appReasoning, appAttrs } = res
  if (appReasoning) {
    form.value.researchcontents = appReasoning.researchcontents
    form.value.researchobjective = appReasoning.researchobjective
    form.value.expectedvalue = appReasoning.expectedvalue
    form.value.solvedproblems = appReasoning.solvedproblems
  }
  // 处理附件数据，确保数据格式正确
  if (appAttrs && appAttrs[0] && Array.isArray(appAttrs[0])) {
    singleImg.value = appAttrs[0]
  } else {
    singleImg.value = []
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
</style>
