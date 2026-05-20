<!-- 项目验收申请 -->
<template>
  <div>
    <el-row>
      <el-alert v-if="isListEnd" style="margin-bottom: 10px" type="warning" show-icon :closable="false"
        title="暂无更多数据" />
      <el-col v-else :span="16">
        <el-alert style="margin-bottom: 10px" type="warning" show-icon :closable="false" title="
        请在项目规定时间内完成验收!
    " />
        <el-card shadow="always" style="width: 100%;">
          <template #header>
            <div class="card-header">
              <span style="font-size: 14px">
                {{ acceptanceList.businesstype }}
              </span>
            </div>
          </template>
          <el-descriptions :title="acceptanceList.approvalno + ': ' + acceptanceList.name" :column="2" border>
            <el-descriptions-item label="项目起止时间：">{{ parseTime(acceptanceList.startdate, 'YYYY-MM-DD') + ' - ' +
              parseTime(acceptanceList.enddate, 'YYYY-MM-DD') }}</el-descriptions-item>
            <el-descriptions-item label="项目验收时间：">{{ parseTime(acceptanceList.plannedcompdate, 'YYYY-MM-DD')
            }}</el-descriptions-item>
            <el-descriptions-item label="下载专区：">
              <el-link type="primary" underline="always" @click="handleShowAllDialog('downloadTemplate')">模版下载</el-link>
            </el-descriptions-item>
            <el-descriptions-item label="验收状态：">{{ acceptanceList.acceptancestatus }}</el-descriptions-item>
          </el-descriptions>
          <div class="bottom">
            <el-button type="primary" size="small" plain :disabled="isFillInDisabled(acceptanceList.acceptancestatus)"
              @click="handleFillIn">
              填写</el-button>
            <el-button type="success" size="small" plain :disabled="isSubmitDisabled(acceptanceList.acceptancestatus)"
              @click="handleSubmit">提交</el-button>
            <el-button type="danger" size="small" plain :disabled="isViewDisabled(acceptanceList.acceptancestatus)"
              @click="handleView">查看</el-button>
            <el-button size="small" plain :disabled="isDownloadApplicationFormDisabled(acceptanceList.acceptancestatus)"
              @click="handleDownloadApplicationForm">下载验收申请书</el-button>
            <el-button type="warning" size="small" plain
              :disabled="isDownloadOutlineDisabled(acceptanceList.acceptancestatus)"
              @click="handleDownloadOutline">下载验收大纲</el-button>
            <el-button type="info" size="small" plain
              :disabled="isDownloadFundingStatementDisabled(acceptanceList.acceptancestatus)"
              @click="handleDownloadFundingStatement">下载资金决算表</el-button>
            <el-button type="primary" size="small" plain
              :disabled="isAuditRecordDisabled(acceptanceList.acceptancestatus)"
              @click="handleAuditRecord">审核记录</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <!-- 弹框显示所有功能内容 -->
    <el-dialog v-model="isAllDialog" fullscreen>
      <div v-if="isAllDialogType == 'downloadTemplate'">
        <el-card style="width: 96%;height: 90vh;margin: 0 auto;overflow: auto;" shadow="never">
          <template #header>
            <span style="font-size: 16px;font-weight: bold;">模版下载</span>
          </template>
          <template v-for="item in [
            { name: '高校项目验收函审表（人文）', type: 'primary' },
            { name: '高校项目验收函审表(自然科学)', type: 'success' },
            { name: '高校项目装订封面和参考目录（人文）', type: 'info' },
            { name: '高校项目装订封面和参考目录（自然科学）', type: 'warning' },
            { name: '验收意见', type: 'danger' }
          ]" :key="item.name">
            <el-tag :type="item.type" solid effect="dark" size="large" style="margin: 10px; cursor: pointer"
              @click="handleDownloadTemplate(item.name)">
              {{ item.name }}
            </el-tag>
          </template>
        </el-card>
      </div>
      <div v-else-if="isAllDialogType == 'auditRecord'">
        <el-card style="width: 96%;height: 90vh;margin: 0 auto;overflow: auto;" shadow="never">
          <template #header>
            <span style="font-size: 16px;font-weight: bold;">审核记录</span>
          </template>
          <el-timeline style="width: 80%;">
            <el-timeline-item v-for="item in recordsData" :key="item.id" :timestamp="item.createTime" placement="top"
              type="primary">
              <el-card>
                <h4>{{ item.checktype }}</h4>
                <p>提交人/审核人：{{ item.createBy }}</p>
                <p>{{ item.opinion }}</p>
              </el-card>
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </div>
    </el-dialog>
  </div>
</template>
<script setup>
import {
  acceptanceListApi, downloadAcceptanceApi, getRecordsApi, submitApi, outlineDownloadApi, actualBudgetDownloadApi, acceptanceDownloadApi
} from '@/api/platform/check'
import { binaryViewDownload } from '@/utils/ruoyi'
import { useRouter } from 'vue-router'
const { proxy } = getCurrentInstance()
const router = useRouter()
const acceptanceList = ref({})
const isAllDialog = ref(false)
let isAllDialogType = ''
// 是否禁用填写按钮
function isFillInDisabled(acceptancestatus) {
  return acceptancestatus == '已提交' ||
    acceptancestatus == '学校审核通过' ||
    acceptancestatus == '教育厅审核通过' ||
    acceptancestatus == '学校审核不通过' ||
    acceptancestatus == '教育厅审核不通过'
}
// 是否禁用提交按钮
function isSubmitDisabled(acceptancestatus) {
  return acceptancestatus !== '已填写'
}
// 是否禁用下载验收申请书按钮
function isDownloadApplicationFormDisabled(acceptancestatus) {
  return acceptancestatus == '待验收' || acceptancestatus == '填写中'
}
// 是否禁用下载资金决算表按钮
function isDownloadFundingStatementDisabled(acceptancestatus) {
  return acceptancestatus == '待验收' || acceptancestatus == '填写中'
}
// 是否禁用审核记录按钮
function isAuditRecordDisabled(acceptancestatus) {
  return acceptancestatus == '待验收'
}
// 是否禁用查看按钮
function isViewDisabled(acceptancestatus) {
  return acceptancestatus == '待验收'
}
// 是否禁用下载验收大纲按钮
function isDownloadOutlineDisabled(acceptancestatus) {
  return acceptancestatus == '待验收' || acceptancestatus == '填写中'
}
const isListEnd = ref(false)
function getList() {
  acceptanceListApi().then((res) => {
    if (res.msg === "没有更多数据") {
      isListEnd.value = true
      return
    }
    if (res.code == 200) {
      acceptanceList.value = res.data
    }
  }).catch(() => { })
}
// 打开弹框
function handleShowAllDialog(type) {
  if (type === 'downloadTemplate') {
    isAllDialogType = type
  }
  else if (type === 'auditRecord') {
    isAllDialogType = type
  }
  isAllDialog.value = true
}
// 下载模版
function handleDownloadTemplate(name) {
  downloadAcceptanceApi({ filetype: name }).then((res) => {
    binaryViewDownload(res.data, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', false, `${name}.docx`)
  }).catch(() => { })
}
// 填写验收申请
function handleFillIn() {
  router.push({
    path: '/acceptanceApplication',
    state: {
      appid: acceptanceList.value.appid,
      businesstype: acceptanceList.value.businesstype
    }
  })
}
// 提交验收申请
function handleSubmit() {
  proxy.$modal.confirm({ content: '确定要提交吗？' }).then(() => {
    submitApi({ acceptanceid: acceptanceList.value.acceptanceid }).then((res) => {
      if (res.code == 200) {
        proxy.$modal.msgSuccess('提交成功')
        getList()
      }
    }).catch(() => { })
  }).catch(() => { })
}
// 查看验收申请
function handleView() {
  router.push({
    path: '/acceptanceApplication',
    state: {
      appid: acceptanceList.value.appid,
      isReadOnly: true
    }
  })
}
// 下载验收申请书
function handleDownloadApplicationForm() {
  acceptanceDownloadApi({
    appid: acceptanceList.value.appid
  }).then((res) => {
    binaryViewDownload(res.data, 'application/pdf', false, '验收申请书.pdf')
  }).catch(() => { })
}
// 下载验收大纲
async function handleDownloadOutline() {
  try {
    const res = await outlineDownloadApi({
      appid: acceptanceList.value.appid
    })
    binaryViewDownload(res.data, 'application/pdf', false, '验收大纲.pdf')
  } catch (error) { }
}
// 下载资金决算表
function handleDownloadFundingStatement() {
  actualBudgetDownloadApi({
    appid: acceptanceList.value.appid
  }).then((res) => {
    binaryViewDownload(res.data, 'application/pdf', false, '资金决算表.pdf')
  }).catch(() => { })
}
// 审核记录
const recordsData = ref([])
function handleAuditRecord() {
  getRecordsApi({ acceptanceid: acceptanceList.value.acceptanceid }).then((res) => {
    if (res.code == 200) {
      if (res.data.length > 0) {
        recordsData.value = res.data.reverse()
      }
      handleShowAllDialog('auditRecord')
    }
  }).catch(() => { })
}
onMounted(() => {
  getList()
})
</script>
<style lang="scss" scoped>
.bottom {
  margin-top: 10px;
  line-height: 12px;
  display: flex;
}

:deep(.el-dialog) {
  .el-dialog__body {
    height: 10vh;
  }
}

/* 全屏时 body 需填满剩余空间，否则只显示一小块 */
:deep(.el-dialog.is-fullscreen) {
  display: flex;
  flex-direction: column;

  .el-dialog__body {
    flex: 1;
    height: auto;
    min-height: 0;
    overflow: auto;
  }
}
</style>
