<template>
  <el-form ref="ruleFormRef" :inline="inline" :label-width="labelWidth" :label-position="labelPosition" :model="formData" :rules="rules">
    <el-form-item v-for="item in formConfig" :key="item.key" :prop="item.key" :label="item.label" :label-width="item.labelWidth">
      <el-input
        v-if="item.type == 'input'"
        :style="{ width: item.width || inputWidth }"
        v-model="formData[item.key]"
        :disabled="item.disabled"></el-input>
      <el-input-number
        v-if="item.type == 'inputNumber'"
        v-model.number="formData[item.key]"
        :step="1"
        :min="0"
        :precision="2"
        :style="{ width: item.width || inputWidth }"
        :disabled="item.disabled" />
      <el-input v-if="item.type == 'textarea'" type="textarea" v-model="formData[item.key]" :disabled="item.disabled"></el-input>
      <el-select
        v-if="item.type == 'select' && item.key != '科学技术类'"
        :multiple="item.multiple"
        v-model="formData[item.key]"
        :style="{ width: item.width }"
        :disabled="item.disabled">
        <el-option v-for="v in item.options" :key="v.value" :label="v.label" :value="v.value" />
      </el-select>
      <el-select
        v-if="item.type == 'select' && item.key == '科学技术类'"
        v-model="formData[item.key]"
        style="min-width: 150px"
        :disabled="item.disabled">
        <el-option v-for="v in item.options" :key="v.value" :label="v.label" :value="v.value" />
      </el-select>
      <el-cascader
        v-if="item.type == 'cascader'"
        v-model="formData[item.key]"
        :options="item.options"
        :props="item.props"
        :style="{ width: item.width }"
        :disabled="item.disabled"
        @change="changeCascader"
        filterable />
      <el-date-picker
        v-if="item.type == 'time'"
        type="date"
        v-model="formData[item.key]"
        :style="{ width: item.width }"
        value-format="YYYY-MM-DD"
        :disabled-date="pickerOptions"
        :disabled="item.disabled" />
      <el-upload v-if="item.type == 'upload'" v-model:file-list="formData[item.key]" :on-change="handleChange" :auto-upload="false">
        <el-button type="primary">上传PDF</el-button>
      </el-upload>
      <el-radio-group v-if="item.type == 'radio'" v-model="formData[item.key]">
        <el-radio :value="item.value" size="large">{{ item.value }}</el-radio>
        <el-radio :value="item.values" size="large">{{ item.values }}</el-radio>
      </el-radio-group>
    </el-form-item>
    <div v-if="isSubmit" class="flex-center">
      <el-button type="primary" @click="submitForm(ruleFormRef)">
        {{ submitBtn }}
      </el-button>
      <el-button @click="cancelForm">{{ cancelBtn }}</el-button>
    </div>
  </el-form>
</template>
<script setup>
import { ref } from 'vue'
const ruleFormRef = ref()
const prop = defineProps({
  labelPosition: {
    type: String,
    default: 'left'
  },
  labelWidth: {
    type: String,
    default: 'auto'
  },
  inputWidth: {
    type: String,
    default: '100%'
  },
  formData: {
    type: Object,
    default: () => {}
  },
  formConfig: {
    type: Array,
    required: true
  },
  rules: {
    type: Object,
    default: () => ({})
  },
  searchBtn: {
    type: String,
    default: '搜索'
  },
  submitBtn: {
    type: String,
    default: '确定'
  },
  cancelBtn: {
    type: String,
    default: '取消'
  },
  isSubmit: {
    type: Boolean,
    default: false
  },
  inline: {
    type: Boolean,
    default: false
  },
  pageType: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['submit', 'cancel', 'changeCascader'])
const validate = () => {
  return new Promise((resolve, reject) => {
    if (!ruleFormRef.value) {
      resolve(true)
      return
    }
    // 检查是否有验证规则
    if (Object.keys(prop.rules).length === 0) {
      resolve(true)
      return
    }
    ruleFormRef.value.validate((valid, fields) => {
      if (valid) {
        resolve(true)
      } else {
        reject(fields)
      }
    })
  })
}
const clearValidate = (fields) => {
  // const obj = prop.formConfig.find((item) => item.key == fields);
  ruleFormRef.value.clearValidate('研究类型')
}
const resetFields = () => {
  ruleFormRef.value.resetFields()
}
// 暴露验证方法
defineExpose({
  validate,
  clearValidate,
  resetFields
})
const changeCascader = (v) => {
  emit('changeCascader', v)
}
// 确定
const submitForm = async (formEl) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      emit('submit')
    }
  })
}
// 取消
const cancelForm = () => {
  emit('cancel')
}
const handleChange = (file, fileList) => {}
const pickerOptions = (time) => {
  return time.getTime() > Date.now()
}
</script>

<style lang="scss" scoped></style>
