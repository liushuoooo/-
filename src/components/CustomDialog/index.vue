<template>
  <el-dialog class="addUser-dialog" v-model="showDialog" center :title="title" :width="width"
    :close-on-click-modal="false" @close="() => emit('close')">
    <el-form ref="ruleFormRef" label-width="auto" label-position="left" :model="formData" :rules="rules">
      <el-form-item v-for="item in formConfig" :key="item.key" :prop="item.key" :label="item.label">
        <el-input v-if="item.type == 'input'" v-model="formData[item.key]"></el-input>
        <el-input-number v-if="item.type == 'inputNumber'" v-model="formData[item.key]"
          :precision="item.precision === undefined ? 2 : item.precision" :step="item.precision === undefined ? 0.1 : 1"
          :min="0" :style="{ width: item.width }" />
        <el-input v-if="item.type == 'textarea'" type="textarea" maxlength="1000" show-word-limit
          v-model="formData[item.key]"></el-input>
        <el-select v-if="item.type == 'select'" :multiple="item.multiple" v-model="formData[item.key]"
          :placeholder="item.placeholder || ''" :style="{ minWidth: item.minWidth, width: item.width }">
          <el-option v-for="v in item.options" :key="v.value" :label="v.label" :value="v.value" />
        </el-select>
        <el-radio-group v-if="item.type == 'radio'" v-model="formData[item.key]">
          <el-radio :value="item.value" :label="item.label">{{ item.value }}</el-radio>
          <el-radio :value="item.values" :label="item.label">{{ item.values }}</el-radio>
        </el-radio-group>
        <el-date-picker v-if="item.type == 'time'" type="date" v-model="formData[item.key]"
          :style="{ width: item.width }" format="YYYY-MM-DD" value-format="YYYY-MM-DD" :disabled-date="pickerOptions" />
        <el-date-picker v-if="item.type == 'time_h'" type="date" v-model="formData[item.key]"
          :style="{ width: item.width }" format="YYYY-MM-DD" value-format="YYYY-MM-DD"
          :disabled-date="pickerOptions_h" />
        <el-date-picker v-if="item.type == 'timeRange'" v-model="formData[item.key]" type="monthrange" unlink-panels
          range-separator="至" />
        <Base64Uploader v-if="item.type == 'upload'" v-model="formData[item.key]" :max-count="1" />
        <AppAttrsUploader v-if="item.type == 'appAttrs'" v-model="formData[item.key]" buttonText="上传图片" :maxCount="1"
          :filetype="item.filetype || 1" :formData="formData" />
      </el-form-item>
      <div class="flex-center" style="text-align: right;">
        <el-button @click="() => emit('close')">取消</el-button>
        <el-button type="primary" @click="submitForm(ruleFormRef)">
          确定
        </el-button>
      </div>
    </el-form>
  </el-dialog>
</template>
<script setup>
import Base64Uploader from '@/components/Base64Uploader.vue'
import AppAttrsUploader from '@/components/AppAttrsUploader.vue'
const props = defineProps({
  title: {
    type: String,
    default: '编辑'
  },
  width: {
    type: String,
    default: '50%'
  },
  rules: {
    type: Object,
    default: () => { }
  },
  formConfig: {
    type: Array,
    default: () => []
  },
  formData: {
    type: Object,
    default: () => { }
  }
})
const emit = defineEmits(['close', 'submit'])
const ruleFormRef = ref()
const showDialog = ref(true)
const submitForm = async (formEl) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      emit('submit', props.formData)
    }
  })
}
const pickerOptions = (time) => {
  return time.getTime() > Date.now()
}
const pickerOptions_h = (time) => {
  return time.getTime() < Date.now()
}
</script>

<style lang="scss">
.addUser-dialog {
  max-height: 70%;
  overflow: auto;
}
</style>
