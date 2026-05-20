<template>
  <el-dialog class="addUser-dialog" v-model="showDialog" center :title="title" :width="width"
    :close-on-click-modal="false" @close="close">
    <el-form ref="ruleFormRef" :inline="inline" :label-width="labelWidth" :label-position="labelPosition"
      :model="formData" :rules="rules">
      <el-form-item v-for="item in formConfig" :key="item.key" :prop="item.key" :label="item.label">
        <el-input v-if="item.type == 'input'" v-model="formData[item.key]"></el-input>
        <el-select v-if="item.type == 'select'" :multiple="item.multiple" v-model="formData[item.key]"
          :placeholder="item.placeholder || ''" :style="{ minWidth: item.minWidth, width: item.width }">
          <el-option v-for="v in item.options" :key="v.value" :label="v.label" :value="v.value" />
        </el-select>
        <AppAttrsUploader v-if="item.type == 'appAttrs'" v-model="formData[item.key]" :formData="formData"/>
      </el-form-item>
      <div class="flex-center">
        <el-button @click="cancelForm">{{ cancelBtn }}</el-button>
        <el-button type="primary" @click="submitForm(ruleFormRef)">
          {{ submitBtn }}
        </el-button>
      </div>
    </el-form>
  </el-dialog>
</template>
<script setup>
import AppAttrsUploader from './ChangeAppAttrs.vue'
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
  },
  labelPosition: {
    type: String,
    default: 'left'
  },
  labelWidth: {
    type: String,
    default: 'auto'
  },
  submitBtn: {
    type: String,
    default: '确定'
  },
  cancelBtn: {
    type: String,
    default: '取消'
  },
  inline: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['close', 'submit'])
const ruleFormRef = ref()
const showDialog = ref(true)
const close = () => {
  emit('close')
}
const submitForm = async (formEl) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      emit('submit', props.formData)
    }
  })
}
// 取消
const cancelForm = () => {
  emit('close')
}
onMounted(() => { })
</script>

<style lang="scss">
.addUser-dialog {
  max-height: 70%;
  overflow: auto;
}
</style>
