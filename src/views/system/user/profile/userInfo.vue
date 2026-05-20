<template>
  <p style="font-size: 13px; font-weight: 600">所有项目需要全部填写，若相关栏目无内容，请填写“无”。</p>
  <Form
    ref="formRef"
    :formConfig="personalCenter_config"
    :formData="personalCenter"
    :inline="true"
    label-width="auto"
    label-position="top"
    :rules="personalCenter_config_rules"></Form>
  <el-button type="primary" size="small" icon="Check" @click="submit">{{ $t('btn.save') }}</el-button>
</template>

<script setup>
import { updateUserInfoApi, getSpecialtyApi } from '@/api/system/user'
import Form from '@/components/CustomForms/index.vue'
const { proxy } = getCurrentInstance()
const props = defineProps({
  user: {
    type: Object,
    default: () => ({})
  },
  protitleOptions: {
    type: Array,
    default: () => []
  }
})
const formRef = ref(null)
const personalCenter = ref({
  gender: '',
  specialty: '',
  degree: '',
  educational: '',
  protitle: ''
})
const personalCenter_config = ref([
  {
    type: 'select',
    label: '性别',
    key: 'gender',
    options: [
      { label: '男', value: '男' },
      { label: '女', value: '女' }
    ],
    width: '168px'
  },
  {
    type: 'input',
    label: '民族',
    key: 'ethnicity'
  },
  {
    type: 'time',
    label: '出生日期',
    key: 'birthdate',
    width: '168px'
  },
  {
    type: 'select',
    label: '专业领域',
    key: 'specialty',
    options: [],
    width: '168px'
  },
  {
    type: 'select',
    label: '最终学位',
    key: 'degree',
    options: [
      { label: '博士', value: '博士' },
      { label: '硕士', value: '硕士' },
      { label: '学士', value: '学士' },
      { label: '其他', value: '其他' }
    ],
    width: '168px'
  },
  {
    type: 'time',
    label: '学位授予时间',
    key: 'degreedate',
    width: '168px'
  },
  {
    type: 'time',
    label: '学历授予时间',
    key: 'educationaldate',
    width: '168px'
  },
  {
    type: 'input',
    label: '学位授予国家',
    key: 'degreecountry'
  },
  {
    type: 'input',
    label: '学位授予学校',
    key: 'degreeuniversity'
  },
  {
    type: 'select',
    label: '最终学历',
    key: 'educational',
    options: [
      { label: '博士', value: '博士' },
      { label: '硕士', value: '硕士' },
      { label: '专科', value: '专科' },
      { label: '本科', value: '本科' }
    ],
    width: '168px'
  },
  {
    type: 'select',
    label: '职称',
    key: 'protitle',
    options: [],
    width: '168px'
  },
  {
    type: 'input',
    label: '现任专业技术职务',
    key: 'currtechposition'
  },
  {
    type: 'input',
    label: '现任行政职务',
    key: 'curradminposition'
  },
  {
    type: 'input',
    label: '所在工作单位部门',
    key: 'workunit'
  },
  {
    type: 'input',
    label: '所依托的科研平台、重点学科名称',
    key: 'relyplatform',
    width: '168px'
  }
])
const personalCenter_config_rules = {
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  ethnicity: [{ required: true, message: '请输入民族', trigger: 'blur' }],
  birthdate: [{ required: true, message: '请选择出生日期', trigger: 'change' }],
  specialty: [{ required: true, message: '请选择专业领域', trigger: 'change' }],
  degree: [{ required: true, message: '请选择最终学位', trigger: 'change' }],
  degreedate: [{ required: true, message: '请选择学位授予时间', trigger: 'change' }],
  educationaldate: [{ required: true, message: '请选择学历授予时间', trigger: 'change' }],
  degreecountry: [{ required: true, message: '请输入学位授予国家', trigger: 'blur' }],
  degreeuniversity: [{ required: true, message: '请输入学位授予学校', trigger: 'blur' }],
  educational: [{ required: true, message: '请选择最终学历', trigger: 'change' }],
  protitle: [{ required: true, message: '请选择职称', trigger: 'change' }],
  currtechposition: [{ required: true, message: '请输入现任专业技术职务', trigger: 'blur' }],
  curradminposition: [{ required: true, message: '请输入现任行政职务', trigger: 'blur' }],
  workunit: [{ required: true, message: '请输入所在工作单位部门', trigger: 'blur' }],
  relyplatform: [{ required: true, message: '请输入所依托的科研平台、重点学科名称', trigger: 'blur' }]
}
const submit = async () => {
  try {
    await formRef.value.validate()
    const res = await updateUserInfoApi({
      declarerinfo: {
        ...personalCenter.value
      },
      nickName: personalCenter.value.nickName
    })
    if (res.code === 200) {
      proxy.$modal.msgSuccess('保存成功')
      getUserInfo()
    }
  } catch (error) {
    return
  }
}

const setData = (user) => {
  personalCenter.value = user.declarerinfo || {}
  personalCenter.value.gender = user.declarerinfo?.gender || ''
  personalCenter.value.specialty = user.declarerinfo?.specialty || ''
  personalCenter.value.degree = user.declarerinfo?.degree || ''
  personalCenter.value.educational = user.declarerinfo?.educational || ''
  personalCenter.value.protitle = user.declarerinfo?.protitle || ''
}
const getSpecialty = async () => {
  try {
    const res = await getSpecialtyApi()
    if (res.code === 200) {
      const obj = personalCenter_config.value.find((item) => item.key === 'specialty')
      obj.options = res.data.map((item) => {
        return {
          label: item.name,
          value: item.name
        }
      })
    }
  } catch (error) {
    return
  }
}
watch(
  [() => props.user, () => props.protitleOptions],
  (newVal) => {
    const [user, protitleOptions] = newVal
    if (Object.keys(user).length > 0) {
      setData(user)
    }
    if (protitleOptions.length > 0) {
      const obj = personalCenter_config.value.find((item) => item.key == 'protitle')
      obj.options = protitleOptions.map((item) => ({
        value: item.value,
        label: item.label
      }))
    }
  },
  { immediate: true }
)
onMounted(() => {
  getSpecialty()
})
</script>
