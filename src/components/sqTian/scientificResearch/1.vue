<template>
  <div>
    <p>申请项目类别: {{ xiangmuMing }}</p>
    <div class="page-container">
      <!-- <h2>一、项目基本信息</h2> -->
      <div style="text-align: center">
        <p style="font-weight: bold; font-size: 25px">河北省高等学校<br />科学研究项目申请书</p>
        <Form
          ref="formRef"
          v-bind:formData="majorIndustrialProjects_formData"
          v-bind:formConfig="majorIndustrialProjects_config"
          v-bind:rules="majorIndustrialProjects_config_rules"
          style="width: 400px; margin: 0 auto"
          labelPosition="right"
          :disabled="isReadOnly"></Form>
        <p style="font-weight: 600">河北省教育厅制 <br />{{ currentYearText }}</p>
      </div>
      <div v-if="!isReadOnly" class="pagefooter">
        <el-button type="success" size="small" v-on:click="submit2"> 提交本页 </el-button>
        <el-button plain size="small" v-on:click="close"> 关闭 </el-button>
      </div>
      <div v-if="isReadOnly" class="pagefooter">
        <el-button plain size="small" v-on:click="close"> 关闭 </el-button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { api1, api2, api28 } from '@/api/sqs_tian'
import { getUserInfoApi,getUserInfoApi2 } from '@/api/system/user'
import { ElMessage } from 'element-plus'
import { useRoute } from 'vue-router'
import Form from '@/components/CustomForms/index.vue'
const route = useRoute()
const props = defineProps({
  projectData: {
    type: Object,
    default: () => ({})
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

const emit = defineEmits(['setData', 'close'])
const formRef = ref()
const suoshuxueke = ref([])
const xiangmuMing = ref()
const majorIndustrialProjects_formData = ref({})
const majorIndustrialProjects_config = ref([
  {
    type: 'cascader',
    label: '所属学科',
    key: 'belongsubjects',
    options: [],
    width: '100%',
    disabled: computed(() => props.isReadOnly)
  },
  {
    type: 'input',
    label: '项目名称',
    key: 'name',
    disabled: computed(() => props.isReadOnly)
  },
  {
    type: 'input',
    label: '项目负责人',
    key: 'leader',
    disabled: true
  },
  {
    type: 'input',
    label: '联系电话',
    key: 'telphone'
  },
  {
    type: 'input',
    label: '通信地址',
    key: 'address'
  },
  {
    type: 'input',
    label: '邮政编码',
    key: 'zipcode',
    disabled: computed(() => props.isReadOnly)
  },
  {
    type: 'input',
    label: '依托学校',
    key: 'relyuniversity',
    disabled: computed(() => props.isReadOnly)
  },
  {
    type: 'input',
    label: '合作单位',
    key: 'cooperatepartner',
    disabled: computed(() => props.isReadOnly)
  },
  {
    type: 'time',
    label: '申请日期',
    key: 'applicationdate',
    width: '100%',
    disabled: computed(() => props.isReadOnly)
  }
])
const majorIndustrialProjects_config_rules = {
  belongsubjects: [{ required: true, message: '请选择所属学科', trigger: 'change' }],
  name: [{ required: true, message: '请输入项目名称', trigger: 'blur' }],
  leader: [{ required: true, message: '请输入项目负责人', trigger: 'blur' }],
  telphone: [{ required: true, message: '请输入联系电话', trigger: 'blur' }],
  address: [{ required: true, message: '请输入通信地址', trigger: 'blur' }],
  zipcode: [{ required: true, message: '请输入邮政编码', trigger: 'blur' }],
  relyuniversity: [{ required: true, message: '请输入依托学校', trigger: 'blur' }],
  // cooperatepartner: [{ required: true, message: '请输入合作单位', trigger: 'blur' }],
  applicationdate: [{ required: true, message: '请选择申请日期', trigger: 'change' }]
}
const currentYearText = computed(() => {
  const currentYear = new Date().getFullYear()
  const yearMap = {
    2020: '二〇二〇',
    2021: '二〇二一',
    2022: '二〇二二',
    2023: '二〇二三',
    2024: '二〇二四',
    2025: '二〇二五',
    2026: '二〇二六',
    2027: '二〇二七',
    2028: '二〇二八',
    2029: '二〇二九',
    2030: '二〇三〇'
  }
  return yearMap[currentYear] || currentYear.toString()
})
const submit = async () => {
  try {
    const data = {
      ...majorIndustrialProjects_formData.value,
      belongsubjects: majorIndustrialProjects_formData.value.belongsubjects?.[1],
      universitycode: 1,
      batchid: props.batchid,
      appid: props.appid
    }
    const res = await api2(data)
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
    const data = {
      ...majorIndustrialProjects_formData.value,
      belongsubjects: majorIndustrialProjects_formData.value.belongsubjects[1],
      universitycode: 1,
      batchid: props.batchid,
      appid: props.appid
    }
    const res = await api2(data)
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
const getSubjectData = async () => {
  const res = await api1()
  const obj = majorIndustrialProjects_config.value.find((item) => item.key === 'belongsubjects')
  obj.options = res.data.map((item) => ({
    label: item.name,
    value: item.codeNum,
    children: item.children.map((item2) => {
      return {
        label: item2.name,
        value: item2.codeNum
      }
    })
  }))
  suoshuxueke.value = obj.options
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
  const { appSummary, belongsubjects } = res
  if (appSummary && belongsubjects) {
    majorIndustrialProjects_formData.value = {
      belongsubjects: belongsubjects.map((item) => Number(item)),
      name: appSummary.name,
      leader: appSummary.leader,
      telphone: appSummary.telphone,
      address: appSummary.address,
      zipcode: appSummary.zipcode,
      relyuniversity: appSummary.relyuniversity,
      cooperatepartner: appSummary.cooperatepartner,
      applicationdate: appSummary.applicationdate
    }
  }
}
const getUserInfo = async () => {
  try {
    if (props.isReadOnly) {
      const res = await getUserInfoApi2({ userid: route.query.userid })
      if (res.code === 200) {
        majorIndustrialProjects_formData.value.leader = res.data.nickName
      }
    } else {
      const res = await getUserInfoApi()
      if (res.code === 200) {
        majorIndustrialProjects_formData.value.leader = res.data.nickName
      }
    }
  } catch (error) {
    console.log(error)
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
defineExpose({
  clearValidate,
  submit
})

watch(
  () => props.projectData,
  (newVal) => {
    // console.log(newVal);
    if (newVal && Object.keys(newVal).length > 0) {
      setData(newVal)
    }
  },
  { immediate: true }
)
watch(
  () => route.query,
  (newQuery) => {
    xiangmuMing.value = newQuery.xiangmuMing
  },
  { immediate: true }
)
onMounted(() => {
  getSubjectData()
  getUserInfo()
})
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}
:deep(.el-form-item__label) {
  font-size: 12px;
}
</style>
