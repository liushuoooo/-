<template>
  <div>
    <p>申请项目类别: {{ xiangmuMing }}</p>
    <div class="page-container">
      <div style="text-align: center">
        <p style="font-weight: bold; font-size: 25px">教育部 河北省高校青年教师<br />科研创新能力支持项目（部省联动试点）<br />申报书</p>
        <Form ref="formRef" v-bind:formData="majorIndustrialProjects_formData"
          v-bind:formConfig="majorIndustrialProjects_config" v-bind:rules="majorIndustrialProjects_config_rules"
          style="width: 400px; margin: 0 auto" labelPosition="right"></Form>
        <p style="font-weight: 600">河北省教育厅 河北省财政厅制<br />2025年7月</p>
      </div>
      <div v-if="!isReadOnly" class="pagefooter">
        <el-button type="success" size="small" v-on:click="submit2"> 提交本页 </el-button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { api2, api3 } from '@/api/sqs_tian'
import { getUserInfoApi, getUserInfoApi2 } from '@/api/system/user'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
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

const emit = defineEmits(['setData'])
const formRef = ref()
const xiangmuMing = ref()
const majorIndustrialProjects_formData = ref({
  domain: null
})
const majorIndustrialProjects_config = computed(() => [
  {
    type: 'input',
    label: '项目名称',
    key: 'name',
    disabled: props.isReadOnly
  },
  {
    type: 'input',
    label: '申请人姓名',
    key: 'leader',
    disabled: props.isReadOnly
  },
  {
    type: 'input',
    label: '所在学校',
    key: 'relyuniversity',
    disabled: props.isReadOnly
  },
  {
    type: 'select',
    label: '所属领域',
    key: 'domain',
    disabled: props.isReadOnly,
    options: [
      {
        label: '信息',
        value: '信息'
      },
      {
        label: '装备',
        value: '装备'
      },
      {
        label: '能源',
        value: '能源'
      },
      {
        label: '材料',
        value: '材料'
      },
      {
        label: '生物',
        value: '生物'
      },
      {
        label: '健康',
        value: '健康'
      },
      {
        label: '农业',
        value: '农业'
      },
      {
        label: '海洋',
        value: '海洋'
      },
      {
        label: '生态',
        value: '生态'
      }
    ],
    width: '100%'
  },
  {
    type: 'time',
    label: '填表时间',
    key: 'applicationdate',
    disabled: props.isReadOnly,
    width: '100%'
  }
])
const majorIndustrialProjects_config_rules = {
  belongsubjects: [{ required: true, message: '请选择所属学科', trigger: 'change' }],
  name: [{ required: true, message: '请输入项目名称', trigger: 'blur' }],
  leader: [{ required: true, message: '请输入项目负责人', trigger: 'blur' }],
  zipcode: [{ required: true, message: '请输入邮政编码', trigger: 'blur' }],
  relyuniversity: [{ required: true, message: '请输入所在学校', trigger: 'blur' }],
  cooperatepartner: [{ required: true, message: '请输入合作单位', trigger: 'blur' }],
  applicationdate: [{ required: true, message: '请选择申请日期', trigger: 'change' }],
  domain: [{ required: true, message: '请选择所属领域', trigger: 'change' }]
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
const submit2 = async () => {
  try {
    await formRef.value.validate()
    const data = {
      ...majorIndustrialProjects_formData.value,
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
    console.log(error)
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
      ElMessage.error(res.Message)
    }
  } catch (error) {
    ElMessage.error('获取申请书数据失败')
  }
}
const getUserInfo = async () => {
  try {
    if (props.isReadOnly) {
      const res = await getUserInfoApi2({ userid: route.query.userid })
      if (res.code === 200) {
        majorIndustrialProjects_formData.value.relyuniversity = res.data.declarerinfo?.relyingunit
      }
    } else {
      const res = await getUserInfoApi()
      if (res.code === 200) {
        majorIndustrialProjects_formData.value.relyuniversity = res.data.declarerinfo?.relyingunit
      }
    }
  } catch (error) {
    console.log(error)
  }
}
const setData = (res) => {
  const { appSummary } = res
  if (appSummary) {
    majorIndustrialProjects_formData.value = {
      ...majorIndustrialProjects_formData.value,
      name: appSummary.name,
      leader: appSummary.leader,
      relyuniversity: appSummary.relyuniversity,
      applicationdate: appSummary.applicationdate,
      domain: appSummary.domain
    }
  }
  if (!appSummary?.relyuniversity) {
    getUserInfo()
  }
}
const clearValidate = () => {
  if (formRef.value) {
    formRef.value.clearValidate()
  }
}
defineExpose({
  clearValidate
})

watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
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
onMounted(() => { })
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}

:deep(.el-form-item__label) {
  font-size: 12px;
}
</style>
