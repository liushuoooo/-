<template>
  <div class="page-container">
    <template v-if="isReadOnly">
      <el-result icon="success" title="填写确认" sub-title="您已经完成所有必填项的填写确认，请前往列表页进行提交"></el-result>
    </template>
    <template v-else>
      <h3 class="pagetitle">校验并提交申报</h3>
      <el-button type="primary" size="small" class="text-align: center" @click="submit">开始完整性检查</el-button>
      <el-button type="danger" size="small" class="text-align: center" :disabled="isShowSubmit" @click="submit1">确认信息完整</el-button>
      <div class="scroll-container-check">
        <div v-if="pageResult.length > 0">
          <h3 style="color: #e6a23c; text-align: left; margin: 10px 0 5px 0">第三页年度研究计划缺失项：</h3>
          <div v-for="value in pageResult" :key="value">
            <div style="color: #333; text-align: left; margin-left: 20px; margin: 3px 0">
              {{ value.replace(/^第.*?页.*?:/, '') }}
            </div>
          </div>
        </div>
        <div v-if="isShowSuccessful">
          <div style="text-align: center; color: #67c23a; font-size: 18px; font-weight: bold; margin: 20px 0">
            ✅ 所有必填项已填写完成，可以提交申报！
          </div>
        </div>
      </div>
    </template>
    <div class="pagefooter">
      <el-button plain size="small" @click="close">关闭</el-button>
    </div>
  </div>
</template>
<script setup>
import { confirmCompleteApi, taskbookVerifyApi } from '@/api/platform/summary'
import { ElMessage } from 'element-plus'
const props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
  },
  appid: {
    type: Number,
    default: null
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['close', 'setReadOnly'])
function checkPageFields(data) {
  const missingFields = []
  const reasoningData = data.appReasoning || {}
  const taskbookAnnualplan = data.taskbookAnnualplan || []
  if (!reasoningData.expectedresults || reasoningData.expectedresults === '') {
    missingFields.push('预期研究成果及考核指标')
  }
  if (!reasoningData.undertakingunits || reasoningData.undertakingunits === '') {
    missingFields.push('承担单位合作单位任务分工')
  }
  if (!reasoningData.intellectual || reasoningData.intellectual === '') {
    missingFields.push('知识产权归属')
  }
  if (taskbookAnnualplan.length > 0) {
    taskbookAnnualplan.forEach((item, index) => {
      if (!item.firstyearplanobjectives || item.firstyearplanobjectives === '') {
        missingFields.push(`第${index + 1}个子课题:第一年度研究计划及目标`)
      }
      if (!item.secondyearplanobjectives || item.secondyearplanobjectives === '') {
        missingFields.push(`第${index + 1}个子课题:第二年度研究计划及目标`)
      }
      if (!item.thirdyearplanobjectives || item.thirdyearplanobjectives === '') {
        missingFields.push(`第${index + 1}个子课题:第三年度研究计划及目标`)
      }
    })
  }
  return { isValid: missingFields.length === 0, missingFields }
}
// 完整性检查
const pageResult = ref([])
const isShowSuccessful = ref(false)
const isShowSubmit = ref(true)
async function submit() {
  try {
    const pageCheck = checkPageFields(ProjectData.value)
    pageResult.value = pageCheck.missingFields
    if (pageResult.value.length === 0) {
      const res = await taskbookVerifyApi({ appid: props.appid })
      if (res.code === 200 && res.data === 200) {
        isShowSuccessful.value = true
        isShowSubmit.value = false
        // 启用提交按钮
        const submitBtn = document.querySelector('el-button[type="success"]')
        if (submitBtn) {
          submitBtn.disabled = false
        }
      } else if (res.code === 200 && res.data.length > 0) {
        ElMessage({
          message: res.data,
          type: 'error',
          showClose: true
        })
      }
    }
  } catch (error) {}
}
// 确认信息完整
async function submit1() {
  try {
    const res = await confirmCompleteApi({ appid: props.appid })
    if (res.code === 200) {
      emit('setReadOnly', true)
    }
  } catch (error) {

  }
}
function close() {
  emit('close')
}
const ProjectData = ref()
watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      ProjectData.value = newVal
    }
  },
  { immediate: true }
)
</script>
<style lang="scss" scoped>
.page-container {
  padding-bottom: 80px;
}
.scroll-container-check {
  margin: 10px 0;
  padding: 10px;
  font-size: 12px;
  width: 100%;
  min-height: 60vh;
  height: 100%;
  overflow-y: auto;
  display: flex;
  border: 2px solid #ebeef5;
  > div:not(:last-child) {
    margin-right: 20px;
  }
}
</style>
