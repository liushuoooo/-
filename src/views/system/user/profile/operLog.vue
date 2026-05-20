<template>
  <el-form ref="formRef" :model="forms" :rules="rules" inline label-width="auto" label-position="top">
    <el-form-item label="姓名" prop="expertsName">
      <el-input v-model="forms.expertsName" />
    </el-form-item>
    <el-form-item label="性别" prop="gender">
      <el-select v-model="forms.gender" style="width: 168px">
        <el-option label="男" value="男" />
        <el-option label="女" value="女" />
      </el-select>
    </el-form-item>
    <el-form-item label="手机号" prop="tel">
      <el-input v-model="forms.tel" />
    </el-form-item>
    <el-form-item label="所在单位" prop="unit">
      <el-input v-model="forms.unit" />
    </el-form-item>
    <el-form-item label="职务" prop="position">
      <el-input v-model="forms.position" />
    </el-form-item>
    <el-form-item label="职称" prop="protitle">
      <el-select v-model="forms.protitle" style="width: 168px">
        <el-option v-for="item in options" :key="item.name" :label="item.name" :value="item.value" />
      </el-select>
    </el-form-item>
    <el-form-item label="最高学历">
      <el-select v-model="forms.educational" style="width: 168px">
        <el-option v-for="item in educationalOptions" :key="item.name" :label="item.name" :value="item.value" />
      </el-select>
    </el-form-item>
    <el-form-item label="最高学位">
      <el-select v-model="forms.degree" style="width: 168px">
        <el-option v-for="item in degreeOptions" :key="item.name" :label="item.name" :value="item.value" />
      </el-select>
    </el-form-item>
    <el-form-item label="毕业学校">
      <el-input v-model="forms.university" />
    </el-form-item>
    <el-form-item label="毕业专业">
      <el-input v-model="forms.major" />
    </el-form-item>
    <el-form-item label="证件号码" prop="idnumber">
      <el-input v-model="forms.idnumber" :maxlength="18" />
    </el-form-item>
    <el-form-item label="固定电话">
      <el-input v-model="forms.officenumber" />
    </el-form-item>
    <el-form-item label="银行卡号" prop="bankcard">
      <el-input v-model="forms.bankcard" />
    </el-form-item>
    <el-form-item label="开户行(仅限工行)" prop="openingbank">
      <el-input v-model="forms.openingbank" />
    </el-form-item>
    <el-form-item label="持卡人姓名" prop="cardholder">
      <el-input v-model="forms.cardholder" />
    </el-form-item>
    <el-form-item label="持卡人身份证号">
      <el-input v-model="forms.cardholderidcard" :maxlength="18" />
    </el-form-item>
  </el-form>
  <br />
  <el-button type="primary" size="small" icon="Check" @click="submit">{{ $t('btn.save') }}</el-button>
</template>

<script setup>
import { api17 } from '@/api/platform/summary'
const { proxy } = getCurrentInstance()
const props = defineProps({
  form: {
    type: Object,
    default: () => ({})
  },
  obj: {
    type: Object,
    default: () => ({})
  },
  protitleOptions: {
    type: Array,
    default: () => []
  }
})
const forms = ref({
  protitle: '',
  degree: null,
  gender: null
})
const rules = ref({
  expertsName: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  unit: [{ required: true, message: '请输入所在单位', trigger: 'blur' }],
  position: [{ required: true, message: '请输入职务', trigger: 'blur' }],
  protitle: [{ required: true, message: '请选择职称', trigger: 'change' }],
  degree: [{ required: true, message: '请选择最高学位', trigger: 'change' }],
  major: [{ required: true, message: '请输入毕业专业', trigger: 'blur' }],
  idnumber: [
    { required: true, message: '请输入证件号码', trigger: 'blur' },
    {
      pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)|(^[A-Z]\d{6,10}(\(\w{1}\))?$)/,
      message: '请输入正确的证件号码',
      trigger: 'blur'
    }
  ],
  tel: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    {
      pattern: /^1[3-9]\d{9}$/,
      message: '请输入正确的手机号',
      trigger: 'blur'
    }
  ],
  officenumber: [{ required: true, message: '请输入固定电话', trigger: 'blur' }],
  bankcard: [{ required: true, message: '请输入银行卡号', trigger: 'blur' }],
  openingbank: [{ required: true, message: '请输入开户行', trigger: 'blur' }],
  cardholder: [{ required: true, message: '请输入持卡人姓名', trigger: 'blur' }],
  cardholderidcard: [
    { required: true, message: '请输入持卡人身份证号', trigger: 'blur' },
    {
      pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)|(^[A-Z]\d{6,10}(\(\w{1}\))?$)/,
      message: '请输入正确的持卡人身份证号',
      trigger: 'blur'
    }
  ]
})
const options = ref([])
const formRef = ref()
const educationalOptions = ref([
  { label: '专科', value: '专科' },
  { label: '本科', value: '本科' },
  { label: '硕士', value: '硕士' },
  { label: '博士', value: '博士' },
])
const degreeOptions = ref([
  { label: '博士', value: '博士' },
  { label: '硕士', value: '硕士' },
  { label: '学士', value: '学士' },
  { label: '其他', value: '其他' }
])
const submit = async () => {
  try {
    await formRef.value.validate()
    api17({...forms.value}).then((response) => {
      if (response.code == 200) {
        proxy.$modal.msgSuccess('修改成功')
      }
    })
  } catch (error) {
    return
  }
}
watch(
  () => props.protitleOptions,
  (newVal) => {
    if (newVal.length > 0) {
      options.value = newVal
    }
  },
  { immediate: true }
)
onMounted(() => {
  if (props.form) {
    forms.value = props.form
  }
})
</script>
