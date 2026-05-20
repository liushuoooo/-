<template>
  <div class="page-container">
    <div class="fill-tabs-wrap">
      <el-button class="fill-tabs__close" plain size="small" @click="closePage">关闭</el-button>
      <el-tabs v-model="activeTab" tab-position="top" class="demo-tabs">
        <el-tab-pane label="信息填报" name="base">
          <el-descriptions v-if="isView" border :column="1" label-width="10%">
            <el-descriptions-item label="基本科研业务费投入机制和规章制度建立完善情况">{{ fillForm.establishmentsituation || '-'
              }}</el-descriptions-item>
            <el-descriptions-item label="基本科研业务费详细使用情况">{{ fillForm.usage || '-' }}</el-descriptions-item>
            <el-descriptions-item label="总体绩效目标完成情况">{{ fillForm.performancecompletion || '-' }}</el-descriptions-item>
            <el-descriptions-item label="存在主要问题及整改措施">{{ fillForm.problemimprovement || '-' }}</el-descriptions-item>
            <el-descriptions-item label="填报人">{{ fillForm.reporter || '-' }}</el-descriptions-item>
            <el-descriptions-item label="联系方式">{{ fillForm.contactinformation || '-' }}</el-descriptions-item>
          </el-descriptions>
          <el-form v-else ref="fillFormRef" :model="fillForm" :rules="fillRules" label-width="14%"
            label-position="left">
            <el-form-item label="基本科研业务费投入机制和规章制度建立完善情况" prop="establishmentsituation">
              <el-input v-model="fillForm.establishmentsituation" type="textarea"
                placeholder="请填写基本科研业务费投入机制和规章制度建立完善情况" :autosize="{ minRows: 6, maxRows: 6 }" maxlength="1000"
                show-word-limit />
            </el-form-item>
            <el-form-item label="基本科研业务费详细使用情况" prop="usage">
              <el-input v-model="fillForm.usage" type="textarea" placeholder="请填写基本科研业务费详细使用情况"
                :autosize="{ minRows: 6, maxRows: 6 }" maxlength="1000" show-word-limit />
            </el-form-item>
            <el-form-item label="总体绩效目标完成情况" prop="performancecompletion">
              <el-input v-model="fillForm.performancecompletion" type="textarea" placeholder="请填写总体绩效目标完成情况"
                :autosize="{ minRows: 6, maxRows: 6 }" maxlength="1000" show-word-limit />
            </el-form-item>
            <el-form-item label="存在主要问题及整改措施" prop="problemimprovement">
              <el-input v-model="fillForm.problemimprovement" type="textarea" placeholder="请填写存在主要问题及整改措施"
                :autosize="{ minRows: 6, maxRows: 6 }" maxlength="1000" show-word-limit />
            </el-form-item>
            <el-form-item label="填报人" prop="reporter">
              <el-input v-model="fillForm.reporter" type="text" placeholder="请填写填报人" />
            </el-form-item>
            <el-form-item label="联系方式" prop="contactinformation">
              <el-input v-model="fillForm.contactinformation" type="text" placeholder="请填写联系方式" />
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
    </div>

    <div v-if="!isView" class="pagefooter">
      <el-button type="primary" size="small" @click="stageFill">暂存本页</el-button>
      <el-button type="success" size="small" @click="submitFill">提交本页</el-button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { getBasicResearchBusinessFeeUnishow, saveBasicResearchBusinessFeeForm, stageBasicResearchBusinessFeeForm } from '@/api/platform/summary'
const { proxy } = getCurrentInstance()
const router = useRouter()
const activeTab = ref('base')
const fillFormRef = ref()
const isView = ref(false)

const formContext = reactive({
  appid: null,
  batchid: null
})

const fillForm = reactive({
  reporter: '',
  contactinformation: '',
  establishmentsituation: '',
  usage: '',
  performancecompletion: '',
  problemimprovement: ''
})

const fillRules = {
  establishmentsituation: [{ required: true, message: '请填写本项', trigger: 'blur' }],
  usage: [{ required: true, message: '请填写本项', trigger: 'blur' }],
  performancecompletion: [{ required: true, message: '请填写本项', trigger: 'blur' }],
  problemimprovement: [{ required: true, message: '请填写本项', trigger: 'blur' }],
  reporter: [{ required: true, message: '请填写本项', trigger: 'blur' }],
  contactinformation: [{ required: true, message: '请填写本项', trigger: 'blur' }]
}

function closePage() {
  router.back()
}

async function loadDetail() {
  try {
    const res = await getBasicResearchBusinessFeeUnishow({
      appid: formContext.appid,
      batchid: formContext.batchid
    })
    if (res.code == 200) {
      Object.assign(fillForm, {
        appid: res.data.appid,
        establishmentsituation: res.data.establishmentsituation,
        usage: res.data.usage,
        performancecompletion: res.data.performancecompletion,
        problemimprovement: res.data.problemimprovement,
        reporter: res.data.reporter,
        contactinformation: res.data.contactinformation
      })
    }
  } catch (error) { }
}

async function stageFill() {
  try {
    const res = await stageBasicResearchBusinessFeeForm({ ...fillForm })
    if (res.code == 200) {
      proxy.$modal.msgSuccess('暂存成功')
    }
  } catch (error) { }
}

async function submitFill() {
  try {
    await fillFormRef.value.validate()
    const res = await saveBasicResearchBusinessFeeForm({ ...fillForm })
    if (res.code == 200) {
      proxy.$modal.msgSuccess('保存成功')
    }
  } catch (error) { }
}

onMounted(() => {
  isView.value = history.state.isView
  formContext.appid = history.state.appid
  formContext.batchid = history.state.batchid
  loadDetail()
})
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
  overflow: hidden;
}

.fill-tabs-wrap {
  position: relative;
  box-sizing: border-box;
}

.fill-tabs__close {
  position: absolute;
  top: 14px;
  right: 6px;
  z-index: 10;
}

.fill-tabs-wrap :deep(.el-tabs__header) {
  margin: 0;
}

.fill-tabs-wrap :deep(.el-tabs__content) {
  padding: 10px 10px 0;
}

.fill-tabs-wrap :deep(.demo-tabs .el-tabs__content) {
  max-height: 84vh;
  overflow-y: auto;
}

.fill-tabs-wrap :deep(.el-tabs__nav-wrap) {
  background-color: #ecf0f1;
  padding: 6px;
  box-sizing: border-box;
}

.fill-tabs-wrap :deep(.el-tabs__nav-scroll) {
  background-color: #f8f8f8;
}

.fill-tabs-wrap :deep(.el-tabs__nav .el-tabs__item.is-active) {
  color: #fff;
  background-color: #3ca2e0;
}
</style>
