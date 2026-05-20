<template>
  <div class="page-container">
    <el-form :model="form">
      <h3 class="pagetitle">子课题结构和主要内容</h3>
      <el-form-item prop="subtopics">
        <el-input
          v-model="form.subtopics"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          :disabled="true" />
      </el-form-item>
      <h3 class="pagetitle">预期研究成果及考核指标</h3>
      <h4>成果形式、技术指标、经济指标、创新能力及社会效益等</h4>
      <el-form-item prop="expectedresults">
        <el-input
          v-model="form.expectedresults"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          :disabled="true" />
      </el-form-item>
      <h3 class="pagetitle">项目承担单位、合作单位任务分工及知识产权归属</h3>
      <h4>（1）项目承担单位、合作单位任务分工</h4>
      <el-form-item prop="undertakingunits">
        <el-input
          v-model="form.undertakingunits"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          :disabled="true" />
      </el-form-item>
      <h4>（2）知识产权归属</h4>
      <el-form-item prop="intellectual">
        <el-input
          v-model="form.intellectual"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          :disabled="true" />
      </el-form-item>
      <div class="pagefooter">
        <el-button plain size="small" @click="close"> 关闭 </el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup>
const emit = defineEmits(['close'])
const props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
  }
})
const form = ref({})
async function setData(res) {
  const { appReasoning } = res
  if (appReasoning) {
    form.value.subtopics = appReasoning.subtopics || ''
    form.value.expectedresults = appReasoning.expectedresults || ''
    form.value.undertakingunits = appReasoning.undertakingunits || ''
    form.value.intellectual = appReasoning.intellectual || ''
  }
}
function close() {
  emit('close')
}
watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      setData(newVal)
    }
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}
.link-text {
  display: inline-block;
  color: #409eff;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  text-decoration: underline;
  transition: all 0.3s ease;

  &:hover {
    color: #66b1ff;
  }

  &:active {
    color: #3a8ee6;
  }
}
.year-row {
  display: flex;
  align-items: flex-start;
  margin-bottom: 15px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  overflow: hidden;
}

.year-label {
  width: 10%;
  height: 100%;
  min-width: 80px;
  padding: 10px;
  border-right: 1px solid #dcdfe6;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  color: #606266;
}

.year-input {
  flex: 1;
  padding: 20px;

  .el-form-item {
    margin-bottom: 0;
  }
}
</style>
