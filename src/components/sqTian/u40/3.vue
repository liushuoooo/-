<template>
  <div class="page-container">
    <el-form :model="form" :rules="rules" ref="formRef" validate-on-rule-change>
      <h3 class="pagetitle">个人申报材料</h3>
      <h3>1.拟开展研究计划及科学意义</h3>
      <div>1.研究内容、研究方案、技术路线； <br>2.拟解决的关键科学技术问题；<br> 3.研究内容的原创性和在科学研究或技术应用中的重大意义</div>
      <el-form-item prop="researchplan">
        <el-input v-model="form.researchplan" maxlength="5000" show-word-limit type="textarea"
          :autosize="{ minRows: 12, maxRows: 12 }" :disabled="isReadOnly" @input="validateField('researchplan')" />
      </el-form-item>
      <h3>2.未来五年的预期成效和总体目标</h3>
      <div>
        1.五年内的预期成效及总体目标；<br> 2.本人目前研究队伍现状及拟建设的创新团队规划；<br> 3.达到预期成效所需条件保障和经费需求；<br>
        4.正在承担的中央财政科技计划和国家级人才计划项目资助情况。
      </div>
      <el-form-item prop="expectedresults">
        <el-input v-model="form.expectedresults" maxlength="2500" show-word-limit type="textarea"
          :autosize="{ minRows: 8, maxRows: 8 }" :disabled="isReadOnly" @input="validateField('expectedresults')" />
      </el-form-item>
      <h3>3.代表性成果、学术创新点及其科学价值</h3>
      <div>
        列举不超过3项代表性成果，请主要阐述相关成果的学术创新点和科学价值，不要仅用论文发表情况衡量，注意描述应真实、客观的反映申请人在所述成果中的实际贡献。
      </div>
      <el-form-item prop="representativeachievements">
        <el-input v-model="form.representativeachievements" maxlength="2500" show-word-limit type="textarea"
          :autosize="{ minRows: 8, maxRows: 8 }" :disabled="isReadOnly"
          @input="validateField('representativeachievements')" />
      </el-form-item>
      <h3>4.选填</h3>
      <div>
        请推荐您认为可以最权威公允的评价您工作的国内、国际专家（可一并提供其工作单位和联系方式），无相关专家可不填。
      </div>
      <el-form-item prop="expertinfo">
        <el-input v-model="form.expertinfo" maxlength="2500" show-word-limit type="textarea"
          :autosize="{ minRows: 8, maxRows: 8 }" :disabled="isReadOnly" @input="validateField('expertinfo')" />
      </el-form-item>
      <div v-if="!isReadOnly" class="pagefooter">
        <el-button type="primary" size="small" @click="submit"> 暂存本页 </el-button>
        <el-button type="success" size="small" @click="submit2"> 提交本页 </el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup>
import { api30, api31, api8 } from '@/api/sqs_tian'
import { ElMessage } from 'element-plus'
let props = defineProps({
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
let emit = defineEmits(['setData'])
let form = ref({})
let formRef = ref(null)
let rules = ref({
  researchplan: [{ required: true, message: '请输入拟开展研究计划及科学意义', trigger: 'blur' }],
  expectedresults: [{ required: true, message: '请输入未来五年的预期成效和总体目标', trigger: 'blur' }],
  representativeachievements: [
    {
      required: true,
      message: '请输入代表性成果、学术创新点及其科学价值',
      trigger: 'blur'
    }
  ]
})
const submit = async () => {
  try {
    const obj = {
      appid: props.appid,
      batchid: props.batchid,
      appRecobaseinfo: {
        researchplan: form.value.researchplan,
        expectedresults: form.value.expectedresults,
        representativeachievements: form.value.representativeachievements,
        expertinfo: form.value.expertinfo
      }
    }
    const res = await api30(obj)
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
      appid: props.appid,
      batchid: props.batchid,
      appRecobaseinfo: {
        researchplan: form.value.researchplan,
        expectedresults: form.value.expectedresults,
        representativeachievements: form.value.representativeachievements,
        expertinfo: form.value.expertinfo
      }
    }
    const res = await api30(obj)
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
    const res = await api31({ appid: props.appid })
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
  const { appRecobaseinfo } = res
  if (appRecobaseinfo) {
    form.value.researchplan = appRecobaseinfo.researchplan
    form.value.expectedresults = appRecobaseinfo.expectedresults
    form.value.representativeachievements = appRecobaseinfo.representativeachievements
    form.value.expertinfo = appRecobaseinfo.expertinfo
  }
}
const validateField = (field) => {
  formRef.value?.validateField(field)
}

const clearValidate = () => {
  if (formRef.value) {
    formRef.value.clearValidate()
  }
}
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
