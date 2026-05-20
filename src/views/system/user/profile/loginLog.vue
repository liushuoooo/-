<template>
  <el-row :gutter="10">
    <el-col :span="4">
      <div style="font-size: 12px;font-weight: 700;margin-bottom: 8px;">学科代码1</div>
      <el-cascader v-model="forms.subjectCode[0]" :options="xiangGuanXueKe" :props="subjectCascaderProps" clearable
        filterable style="width: 100%;" />
    </el-col>
    <el-col :span="4">
      <div style="font-size: 12px;font-weight: 700;margin-bottom: 8px;">学科代码2</div>
      <el-cascader v-model="forms.subjectCode[1]" :options="xiangGuanXueKe" :props="subjectCascaderProps" clearable
        style="width: 100%;" />
    </el-col>
    <el-col :span="4">
      <div style="font-size: 12px;font-weight: 700;margin-bottom: 8px;">学科代码3</div>
      <el-cascader v-model="forms.subjectCode[2]" :options="xiangGuanXueKe" :props="subjectCascaderProps" clearable
        style="width: 100%;" />
    </el-col>
    <el-col :span="4">
      <div style="font-size: 12px;font-weight: 700;margin-bottom: 8px;">学科代码4</div>
      <el-cascader v-model="forms.subjectCode[3]" :options="xiangGuanXueKe" :props="subjectCascaderProps" clearable
        style="width: 100%;" />
    </el-col>
    <el-col :span="4">
      <div style="font-size: 12px;font-weight: 700;margin-bottom: 8px;">学科代码5</div>
      <el-cascader v-model="forms.subjectCode[4]" :options="xiangGuanXueKe" :props="subjectCascaderProps" clearable
        style="width: 100%;" />
    </el-col>
  </el-row>



  <el-row style="padding: 20px 0">
    <el-col :span="20">
      <div style="font-size: 12px;font-weight: 700;margin-bottom: 8px;">研究领域</div>
      <el-input v-model="forms.researchfield" />
    </el-col>
  </el-row>
  <el-row :gutter="10">
    <el-col :span="4">
      <div style="font-size: 12px;font-weight: 700;margin-bottom: 8px;">关键词1</div>
      <el-input v-model="forms.keys[0]" />
    </el-col><el-col :span="4">
      <div style="font-size: 12px;font-weight: 700;margin-bottom: 8px;">关键词2</div>
      <el-input v-model="forms.keys[1]" />
    </el-col><el-col :span="4">
      <div style="font-size: 12px;font-weight: 700;margin-bottom: 8px;">关键词3</div>
      <el-input v-model="forms.keys[2]" />
    </el-col><el-col :span="4">
      <div style="font-size: 12px;font-weight: 700;margin-bottom: 8px;">关键词4</div>
      <el-input v-model="forms.keys[3]" />
    </el-col><el-col :span="4">
      <div style="font-size: 12px;font-weight: 700;margin-bottom: 8px;">关键词5</div>
      <el-input v-model="forms.keys[4]" />
    </el-col>
  </el-row>
  <br />
  <el-button type="primary" size="small" icon="Check" @click="submit">{{ $t('btn.save') }}</el-button>
</template>

<script setup>
import { api18 } from '@/api/platform/summary'
import { api1 } from '@/api/sqs_tian'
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
const xiangGuanXueKe = ref([])
const subjectCascaderProps = {
  checkStrictly: true
}

const normalizeSubjectCodePath = (item) => {
  if (!Array.isArray(item) || item.length === 0) return null
  const first = item[0]
  const second = item[1]
  if (first === null || first === undefined || first === '') return null
  const firstValue = String(first)
  const secondValue = second === null || second === undefined || second === '' ? '' : String(second)
  // 接口偶发返回 ["520","520"]，视为仅选中一级编码
  if (!secondValue || secondValue === firstValue) return [firstValue]
  return [firstValue, secondValue]
}

// 初始化 forms 对象，确保所有属性都有默认值
const forms = ref({
  subjectCode: ['', '', '', '', ''], // 初始化学科代码数组
  researchfield: '', // 初始化研究领域
  keys: ['', '', '', '', ''] // 初始化关键词数组
})

const getSubject = async () => {
  const res = await api1()
  xiangGuanXueKe.value = res.data.map((item) => ({
    label: item.name,
    value: String(item.codeNum),
    children: item.children.map((item2) => {
      return {
        label: item2.name,
        value: String(item2.codeNum)
      }
    })
  }))
}
const submit = async () => {
  // 处理 subjectCode：过滤掉无效项，无效项包括 null、undefined、不是数组、数组长度为0、或数组内含有 null/undefined
  const validSubjectCode = forms.value.subjectCode
    .map((item) => {
      // 如果 item 不是数组，直接返回 null
      if (!Array.isArray(item)) return null
      // 过滤掉数组中的 null 或 undefined 值
      const filtered = item.filter((v) => v !== null && v !== undefined && v !== '')
      // 如果过滤后数组长度为 0，返回 null
      if (filtered.length === 0) return null
      // 二级未选时，使用一级编码
      return filtered[filtered.length - 1]
    })
    .filter((item) => item !== null) // 移除所有无效项
  const obj = {
    id: props.obj.id,
    userid: props.obj.userid,
    subjectCode: validSubjectCode,
    researchfield: forms.value.researchfield,
    keys: forms.value.keys,
    loginaccount: props.form.loginaccount
  }
  api18(obj).then((response) => {
    if (response.code == 200) {
      proxy.$modal.msgSuccess('修改成功')
    }
  })
}

onMounted(() => {
  if (Object.keys(props.form).length > 0) {
    const normalizedSubjectCode =
      props.form.subjectCodeList?.map((item) => normalizeSubjectCodePath(item)).filter((item) => item !== null) || []
    forms.value.subjectCode = [...normalizedSubjectCode, '', '', '', ''].slice(0, 5)
    forms.value.researchfield = props.form.researchfield || ''
    forms.value.keys = props.form.keys || []
  }
  getSubject()
})
</script>
