<template>
  <div class="page-container">
    <h3 class="pagetitle">项目论证</h3>
    <el-form :model="form" :rules="rules" ref="formRef" validate-on-rule-change>
      <h3>4.子课题结构和主要内容</h3>
      <el-form-item prop="subtopics">
        <el-input
          v-model="form.subtopics"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          @input="validateField('subtopics')"
          :disabled="isReadOnly" />
      </el-form-item>
      <h3>5.研究基础</h3>
      <h4>（1）相关研究工作积累</h4>
      <el-form-item prop="workaccumulation">
        <el-input
          v-model="form.workaccumulation"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          @input="validateField('workaccumulation')"
          :disabled="isReadOnly" />
      </el-form-item>
      <AppAttrsUploader v-model="singleImg1" :max-count="1" :filetype="2" file-format="pdf" button-text="上传PDF" :disabled="isReadOnly" />
      <h4>（2）已具备的实验条件</h4>
      <el-form-item prop="qualified">
        <el-input
          v-model="form.qualified"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          @input="validateField('qualified')"
          :disabled="isReadOnly" />
      </el-form-item>
      <AppAttrsUploader v-model="singleImg2" :max-count="1" :filetype="3" file-format="pdf" button-text="上传PDF" :disabled="isReadOnly" />
      <h3>6.研究方案及可行性分析</h3>
      <h4>（1）研究思路和研究方法</h4>
      <el-form-item prop="ideasmethods">
        <el-input
          v-model="form.ideasmethods"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          @input="validateField('ideasmethods')"
          :disabled="isReadOnly" />
      </el-form-item>
      <AppAttrsUploader v-model="singleImg3" :max-count="1" :filetype="4" file-format="pdf" button-text="上传PDF" :disabled="isReadOnly" />
      <h4>（2）技术路线、实验手段、关键技术等说明</h4>
      <el-form-item prop="technology">
        <el-input
          v-model="form.technology"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          @input="validateField('technology')"
          :disabled="isReadOnly" />
      </el-form-item>
      <AppAttrsUploader v-model="singleImg4" :max-count="1" :filetype="5" file-format="pdf" button-text="上传PDF" :disabled="isReadOnly" />
      <h4>（3）产业化方案</h4>
      <el-form-item prop="industrializationplan">
        <el-input
          v-model="form.industrializationplan"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          @input="validateField('industrializationplan')"
          :disabled="isReadOnly" />
      </el-form-item>
      <AppAttrsUploader v-model="singleImg5" :max-count="1" :filetype="6" file-format="pdf" button-text="上传PDF" :disabled="isReadOnly" />
      <h3>7.项目创新点</h3>
      <el-form-item prop="innovationpoints">
        <el-input
          v-model="form.innovationpoints"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          @input="validateField('innovationpoints')"
          :disabled="isReadOnly" />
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
import { api3, api8 } from '@/api/sqs_tian'
import AppAttrsUploader from '@/components/AppAttrsUploader.vue'
const { proxy } = getCurrentInstance()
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
let singleImg1 = ref([])
let singleImg2 = ref([])
let singleImg3 = ref([])
let singleImg4 = ref([])
let singleImg5 = ref([])
let form = ref({})
let formRef = ref()
let rules = ref({
  subtopics: [
    {
      required: true,
      message: '请输入子课题结构和主要内容',
      trigger: 'blur'
    }
  ],
  workaccumulation: [
    {
      required: true,
      message: '请输入相关研究工作积累',
      trigger: 'blur'
    }
  ],
  qualified: [
    {
      required: true,
      message: '请输入研究基础_已具备的实验条件',
      trigger: 'blur'
    }
  ],
  ideasmethods: [
    {
      required: true,
      message: '请输入研究思路和研究方法',
      trigger: 'blur'
    }
  ],
  technology: [
    {
      required: true,
      message: '请输入研究方案及可行性分析_技术路线_实验手段_关键技术等说明',
      trigger: 'blur'
    }
  ],
  industrializationplan: [
    {
      required: true,
      message: '请输入产业化方案',
      trigger: 'blur'
    }
  ],
  innovationpoints: [{ required: true, message: '请输入项目创新点', trigger: 'blur' }]
})
const validateField = (field) => {
  formRef.value?.validateField(field)
}
const submit = async () => {
  try {
    let obj = {
      type: 7,
      appid: props.appid,
      batchid: props.batchid,
      reasoningDtos: {
        subtopics: form.value.subtopics,
        workaccumulation: form.value.workaccumulation,
        qualified: form.value.qualified,
        ideasmethods: form.value.ideasmethods,
        technology: form.value.technology,
        industrializationplan: form.value.industrializationplan,
        innovationpoints: form.value.innovationpoints
      },
      appAttrs: [...singleImg1.value, ...singleImg2.value, ...singleImg3.value, ...singleImg4.value, ...singleImg5.value]
    }
    const res = await api8(obj)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('暂存成功')
      getData()
    } else {
      proxy.$modal.msgError('暂存失败')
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
    let obj = {
      type: 7,
      appid: props.appid,
      batchid: props.batchid,
      reasoningDtos: {
        subtopics: form.value.subtopics,
        workaccumulation: form.value.workaccumulation,
        qualified: form.value.qualified,
        ideasmethods: form.value.ideasmethods,
        technology: form.value.technology,
        industrializationplan: form.value.industrializationplan,
        innovationpoints: form.value.innovationpoints
      },
      appAttrs: [...singleImg1.value, ...singleImg2.value, ...singleImg3.value, ...singleImg4.value, ...singleImg5.value]
    }
    const res = await api8(obj)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('保存成功')
      getData()
    } else {
      proxy.$modal.msgError('保存失败')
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
    const res = await api3({ appid: props.appid })
    if (res.code === 200) {
      emit('setData', res.data)
    } else {
      proxy.$modal.msgError(res.Message)
    }
  } catch (error) {
    console.log(error)
  }
}
const setData = (res) => {
  const { appReasoning, appAttrs } = res
  if (appReasoning) {
    form.value.subtopics = appReasoning.subtopics
    form.value.workaccumulation = appReasoning.workaccumulation
    form.value.qualified = appReasoning.qualified
    form.value.ideasmethods = appReasoning.ideasmethods
    form.value.technology = appReasoning.technology
    form.value.industrializationplan = appReasoning.industrializationplan
    form.value.innovationpoints = appReasoning.innovationpoints
  }
  // 处理附件数据，确保数据格式正确
  if (appAttrs) {
    singleImg1.value = appAttrs[1] && Array.isArray(appAttrs[1]) ? appAttrs[1] : []
    singleImg2.value = appAttrs[2] && Array.isArray(appAttrs[2]) ? appAttrs[2] : []
    singleImg3.value = appAttrs[3] && Array.isArray(appAttrs[3]) ? appAttrs[3] : []
    singleImg4.value = appAttrs[4] && Array.isArray(appAttrs[4]) ? appAttrs[4] : []
    singleImg5.value = appAttrs[5] && Array.isArray(appAttrs[5]) ? appAttrs[5] : []
  } else {
    singleImg1.value = []
    singleImg2.value = []
    singleImg3.value = []
    singleImg4.value = []
    singleImg5.value = []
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
