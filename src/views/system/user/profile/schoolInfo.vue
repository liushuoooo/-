<template>
  <el-form :model="forms" inline label-width="auto" label-position="top" :rules="rules" ref="formRef">
    <el-form-item label="姓名" prop="realName">
      <el-input v-model="forms.realName" />
    </el-form-item>
    <el-form-item label="手机号" prop="phonenumber">
      <el-input v-model="forms.phonenumber" />
    </el-form-item>
    <el-form-item label="所在部门" prop="department">
      <el-input v-model="forms.department" />
    </el-form-item>
    <el-form-item label="部门负责人姓名" prop="chargename">
      <el-input v-model="forms.chargename" />
    </el-form-item>
    <el-form-item label="部门负责人手机号" prop="chargemobile">
      <el-input v-model="forms.chargemobile" />
    </el-form-item>
  </el-form>
  <br />
  <el-button type="primary" size="small" icon="Check" @click="submit">{{ $t('btn.save') }}</el-button>
</template>

<script setup>
import { updateUserInfo } from '@/api/system/login'
const { proxy } = getCurrentInstance()
const props = defineProps({
  form: {
    type: Object,
    default: () => ({})
  },
  obj: {
    type: Object,
    default: () => ({})
  }
})
const forms = ref({})
const formRef = ref(null)
const rules = ref({
  realName: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  phonenumber: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    {
      pattern: /^1[3-9]\d{9}$/,
      message: '请输入正确的手机号码',
      trigger: 'blur'
    }
  ],
  department: [{ required: true, message: '请输入所在部门', trigger: 'blur' }],
  chargename: [{ required: true, message: '请输入部门负责人姓名', trigger: 'blur' }],
  chargemobile: [
    { required: true, message: '请输入部门负责人手机', trigger: 'blur' },
    {
      pattern: /^1[3-9]\d{9}$/,
      message: '请输入正确的手机号码',
      trigger: 'blur'
    }
  ]
})
const submit = async () => {
  try {
    await formRef.value.validate()
    console.log(props.form, forms.value)
    const obj = {
      // userId: props.form.reviewExpertsDetail.userid,
      realName: forms.value.realName,
      phonenumber: forms.value.phonenumber,
      department: forms.value.department,
      chargename: forms.value.chargename,
      chargemobile: forms.value.chargemobile
    }
    updateUserInfo(obj).then((response) => {
      if (response.code == 200) {
        proxy.$modal.msgSuccess('保存成功')
      }
    })
  } catch (error) { }
}

onMounted(() => {
  if (props.form) {
    forms.value = props.form
  }
})
</script>
