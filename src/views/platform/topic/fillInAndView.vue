<template>
  <div class="page-container">
    <div class="topic-fill-tabs-wrap">
      <el-button class="topic-fill-tabs__close" plain size="small" @click="close">关闭</el-button>
      <el-tabs tab-position="top" class="demo-tabs">
        <el-tab-pane label="详情页">
          <div class="section-content">
            <h3 class="pagetitle">基本信息</h3>
            <el-descriptions border>
              <el-descriptions-item label="选题" label-width="300">{{ topicName }}</el-descriptions-item>
            </el-descriptions>
            <template v-if="showTopicContactSection">
              <el-descriptions border class="contact-descriptions">
                <el-descriptions-item label="联系人" label-width="300">
                  <el-input v-if="!isView" v-model="userInfo.contact" placeholder="联系人" />
                  <span v-else>{{ userInfo.contact }}</span>
                </el-descriptions-item>
                <el-descriptions-item label="联系电话" label-width="300">
                  <el-input v-if="!isView" v-model="userInfo.telephone" placeholder="联系电话" />
                  <span v-else>{{ userInfo.telephone }}</span>
                </el-descriptions-item>
              </el-descriptions>
            </template>

            <div class="section-title">
              <span class="section-title-text">选题列表(更新记录后，请点击底部按钮保存)</span>
              <div class="section-title-actions" v-if="!isView">
                <el-button v-if="canShowAddButton" type="primary" size="small" @click="handleAdd">新增</el-button>
                <el-button v-if="canShowTopicImport" type="info" size="small" plain @click="openTopicExcelImport">
                  导入
                </el-button>
              </div>
            </div>
            <el-table :data="tableData" :stripe="true" max-height="44vh">
              <el-table-column type="index" width="60" label="序号" align="center" />
              <el-table-column v-for="column in currentColumns" :key="column.prop" :prop="column.prop"
                :label="column.label" :min-width="column.minWidth" align="center"
                :show-overflow-tooltip="column.showOverflowTooltip ?? false" />
              <el-table-column v-if="!isView" label="操作" min-width="160" align="center" fixed="right">
                <template #default="scope">
                  <el-button type="primary" text size="small"
                    @click="handleEdit(scope.row, scope.$index)">编辑</el-button>
                  <el-button type="danger" text size="small" @click="handleDelete(scope.$index)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
    <el-dialog class="topic-excel-import-dialog" v-model="isExcelImportDialog" title="选题导入" width="50%"
      :close-on-click-modal="false" @close="closeExcelImportDialog">
      <el-upload :auto-upload="false" :limit="1" accept=".xlsx,.xls" :on-change="handleExcelImportFileChange"
        :on-exceed="handleExcelImportFileExceed" :file-list="excelImportFileList">
        <el-button type="primary">选择文件</el-button>
      </el-upload>
      <p class="import-tips">请上传导出的模板文件（.xlsx / .xls）</p>
      <div class="import-template-row">
        <el-button type="primary" plain size="small" @click="downloadSummaryTemplate">模板下载</el-button>
      </div>
      <template #footer>
        <el-button plain @click="closeExcelImportDialog">关闭</el-button>
        <el-button type="success" plain @click="submitExcelImport">提交导入</el-button>
      </template>
    </el-dialog>
    <el-dialog v-model="isDialog" :title="dialogTitle" width="50%" :close-on-click-modal="false" :show-close="false">
      <el-form :model="topicListForm" :rules="rules" ref="formRef" label-position="left" label-width="auto">
        <el-form-item v-for="field in currentFormFields" :key="field.prop" :prop="field.prop" :label="field.label">
          <el-input v-if="field.type === 'textarea'" type="textarea" v-model="topicListForm[field.prop]"
            :rows="field.rows || 5" :maxlength="field.maxlength || 500"
            :show-word-limit="field.showWordLimit ?? true" />
          <el-input v-else v-model="topicListForm[field.prop]" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="cancelDialog">取消</el-button>
        <el-button type="primary" @click="submitDialog">确定</el-button>
      </template>
    </el-dialog>
    <div v-if="!isView" class="pagefooter">
      <el-button type="primary" size="small" @click="submit"> 暂存本页 </el-button>
      <el-button type="success" size="small" @click="submit2"> 提交本页 </el-button>
    </div>
  </div>
</template>

<script setup>
import {
  topicListApi,
  submitTopicApi,
  importTopicListApi,
  topicSummaryTemplateApi
} from '@/api/platform/topic'
import { base64ToBlob, binaryViewDownload } from '@/utils/ruoyi'
import useUserStore from '@/store/modules/user'

const { proxy } = getCurrentInstance()
const router = useRouter()
const userStore = useUserStore()
const tableData = ref([])
const topicListForm = ref({})
const formRef = ref()
const NORMAL_COLUMNS = [
  { prop: 'universityname', label: '单位名称', minWidth: 100 },
  { prop: 'topicname', label: '选题名称', minWidth: 200 },
  { prop: 'topicexplanation', label: '简介', minWidth: 200, showOverflowTooltip: true },
  { prop: 'contact', label: '联系人', minWidth: 100 },
  { prop: 'telephone', label: '联系电话', minWidth: 200 }
]
const MAJOR_COLUMNS = [
  { prop: 'universityname', label: '学校名称', minWidth: 120 },
  { prop: 'topicname', label: '选题名称', minWidth: 220 },
  { prop: 'proposer', label: '建议人', minWidth: 120 },
  { prop: 'field', label: '所属领域', minWidth: 120 },
  { prop: 'contact', label: '联系人', minWidth: 100 },
  { prop: 'telephone', label: '联系电话', minWidth: 200 }
]
const YOUTH_COLUMNS = [
  { prop: 'universityname', label: '高校名称', minWidth: 140 },
  { prop: 'topiccategory', label: '选题类别', minWidth: 140 },
  { prop: 'researchcategory', label: '研究类别', minWidth: 140 },
  { prop: 'serviceindustry', label: '服务产业', minWidth: 140 },
  { prop: 'topicname', label: '选题名称', minWidth: 220 },
  { prop: 'topicexplanation', label: '选题说明', minWidth: 260, showOverflowTooltip: true }
]
const DIGITAL_INDUSTRY_COLUMNS = [
  { prop: 'topiccategory', label: '指南名称', minWidth: 160 },
  { prop: 'field', label: '学科领域', minWidth: 120 },
  { prop: 'topicexplanation', label: '指南简介', minWidth: 200, showOverflowTooltip: true },
  {
    prop: 'technologyindicators',
    label: '拟解决的产业核心技术问题及预期绩效指标',
    minWidth: 280,
    showOverflowTooltip: true
  },
  { prop: 'beijinguniversities', label: '联合北京高校', minWidth: 160, showOverflowTooltip: true },
  { prop: 'hebeienterprises', label: '联合河北企业', minWidth: 160, showOverflowTooltip: true },
  { prop: 'proposer', label: '建议人姓名', minWidth: 120 }
]
const NORMAL_FORM_FIELDS = [
  { prop: 'universityname', label: '单位名称' },
  { prop: 'topicname', label: '选题名称' },
  { prop: 'topicexplanation', label: '简介', type: 'textarea', rows: 5, maxlength: 500, showWordLimit: true },
  { prop: 'contact', label: '联系人' },
  { prop: 'telephone', label: '联系电话' }
]
const MAJOR_FORM_FIELDS = [
  { prop: 'universityname', label: '学校名称' },
  { prop: 'topicname', label: '选题名称' },
  { prop: 'proposer', label: '建议人' },
  { prop: 'field', label: '所属领域' },
  { prop: 'contact', label: '联系人' },
  { prop: 'telephone', label: '联系电话' }
]
const YOUTH_FORM_FIELDS = [
  { prop: 'universityname', label: '高校名称' },
  { prop: 'topiccategory', label: '选题类别' },
  { prop: 'researchcategory', label: '研究类别' },
  { prop: 'serviceindustry', label: '服务产业' },
  { prop: 'topicname', label: '选题名称' },
  { prop: 'topicexplanation', label: '选题说明', type: 'textarea', rows: 5, maxlength: 500, showWordLimit: true }
]
const DIGITAL_INDUSTRY_FORM_FIELDS = [
  { prop: 'topiccategory', label: '指南名称' },
  { prop: 'field', label: '学科领域' },
  { prop: 'topicexplanation', label: '指南简介', type: 'textarea', rows: 5, maxlength: 500, showWordLimit: true },
  {
    prop: 'technologyindicators',
    label: '拟解决的产业核心技术问题及预期绩效指标', type: 'textarea', rows: 5, maxlength: 500, showWordLimit: true
  },
  { prop: 'beijinguniversities', label: '联合北京高校' },
  { prop: 'hebeienterprises', label: '联合河北企业' },
  { prop: 'proposer', label: '建议人姓名' }
]
const isYouthTopic = computed(() => topicName.value?.includes('青年拔尖'))
const isDigitalIndustryTopic = computed(() => topicName.value?.includes('数字产业专项'))
/** 选题名含「青年拔尖」或「数字产业专项」时展示联系人/联系电话维护 */
const showTopicContactSection = computed(
  () =>
    topicName.value?.includes('青年拔尖') ||
    topicName.value?.includes('数字产业专项')
)
function getCurrentSchema() {
  if (isDigitalIndustryTopic.value) {
    return {
      columns: DIGITAL_INDUSTRY_COLUMNS,
      formFields: DIGITAL_INDUSTRY_FORM_FIELDS
    }
  }
  if (isYouthTopic.value) {
    return {
      columns: YOUTH_COLUMNS,
      formFields: YOUTH_FORM_FIELDS
    }
  }
  if (isMajorTopic.value) {
    return {
      columns: MAJOR_COLUMNS,
      formFields: MAJOR_FORM_FIELDS
    }
  }
  return {
    columns: NORMAL_COLUMNS,
    formFields: NORMAL_FORM_FIELDS
  }
}
const rules = computed(() => {
  const schema = getCurrentSchema().formFields
  return schema.reduce((acc, item) => {
    acc[item.prop] = [{ required: true, message: `请输入${item.label}`, trigger: 'blur' }]
    return acc
  }, {})
})
const currentTopid = ref(null)
const batchId = ref(null)

const canShowTopicImport = computed(() => isYouthTopic.value && !isView.value && tableData.value.length < history.state?.isTotal)

const canShowAddButton = computed(() => {
  return tableData.value.length < history.state?.isTotal
})

const isExcelImportDialog = ref(false)
const excelImportFileList = ref([])
let excelImportRawFile = null

function handleExcelImportFileExceed() {
  proxy.$modal.msgWarning('仅可选择一个文件')
}

function handleExcelImportFileChange(uploadFile) {
  const raw = uploadFile.raw
  const fileName = raw?.name || ''
  const lowerName = fileName.toLowerCase()
  const ok = lowerName.endsWith('.xlsx') || lowerName.endsWith('.xls')
  if (!ok) {
    proxy.$modal.msgWarning('请选择 Excel 文件（.xlsx 或 .xls）')
    excelImportRawFile = null
    excelImportFileList.value = []
    return
  }
  excelImportRawFile = raw
  excelImportFileList.value = [uploadFile]
}

function openTopicExcelImport() {
  excelImportRawFile = null
  excelImportFileList.value = []
  isExcelImportDialog.value = true
}

function closeExcelImportDialog() {
  isExcelImportDialog.value = false
  excelImportRawFile = null
  excelImportFileList.value = []
}
// 下载青年拔尖导入模板
async function downloadSummaryTemplate() {
  try {
    const res = await topicSummaryTemplateApi({ fileName: '青年拔尖人才项目导入模板' })
    if (res.code === 200) {
      const excelMime = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      const blob = base64ToBlob(res.data, excelMime)
      binaryViewDownload(blob, excelMime, false, `${topicName.value}.xlsx`)
    }
  } catch (error) { }
}

async function submitExcelImport() {
  try {
    if (!excelImportRawFile) {
      proxy.$modal.msgWarning('请先选择 Excel 文件')
      return
    }
    await importTopicListApi({
      file: excelImportRawFile,
      batchName: topicName.value,
      batchId: batchId.value,
      topicId: currentTopid.value
    })
    proxy.$modal.msgSuccess('导入成功')
    closeExcelImportDialog()
    await getData()
  } catch (error) { }
}

const isDialog = ref(false)
const dialogTitle = ref('')
const currentIndex = ref(0)
const isMajorTopic = computed(() => topicName.value?.includes('科技重大专项'))
const currentColumns = computed(() => getCurrentSchema().columns)
const currentFormFields = computed(() => getCurrentSchema().formFields)
const submitFields = computed(() => currentFormFields.value.map((item) => item.prop))

function createEmptyTopicForm() {
  const schema = getCurrentSchema().formFields
  return schema.reduce((acc, item) => {
    acc[item.prop] = ''
    return acc
  }, {})
}

function normalizeTopicDetailForSubmit() {
  const fields = submitFields.value
  return (tableData.value || []).map((row) =>
    fields.reduce((acc, key) => {
      acc[key] = row?.[key] ?? ''
      return acc
    }, {})
  )
}

function handleAdd() {
  dialogTitle.value = '新增选题'
  topicListForm.value = createEmptyTopicForm()
  if (getCurrentSchema().formFields.some((f) => f.prop === 'universityname')) {
    topicListForm.value.universityname = userStore.userName || ''
  }
  isDialog.value = true
}
function handleEdit(row, index) {
  dialogTitle.value = '编辑选题'
  currentIndex.value = index
  isDialog.value = true
  topicListForm.value = {
    ...row
  }
}
function cancelDialog() {
  isDialog.value = false
  topicListForm.value = createEmptyTopicForm()
  formRef.value.resetFields()
}
async function submitDialog() {
  try {
    await formRef.value.validate()
    if (dialogTitle.value === '新增选题') {
      tableData.value.push({ ...topicListForm.value })
    } else {
      tableData.value[currentIndex.value] = { ...topicListForm.value }
    }
    isDialog.value = false
    topicListForm.value = createEmptyTopicForm()
  } catch (error) { }
}
async function handleDelete(index) {
  try {
    await proxy.$modal.confirm({ content: '确定删除该选题吗？' })
    tableData.value.splice(index, 1)
  } catch (error) {

  }
}
function validateContactInfo() {
  if (!showTopicContactSection.value) return true
  if (!userInfo.contact?.trim()) {
    proxy.$modal.msgWarning('请填写联系人')
    return false
  }
  if (!userInfo.telephone?.trim()) {
    proxy.$modal.msgWarning('请填写联系电话')
    return false
  }
  return true
}
// 暂存本页
async function submit() {
  try {
    const obj = {
      topicid: currentTopid.value,
      topicDetail: normalizeTopicDetailForSubmit(),
      contact: userInfo.contact ?? '',
      telephone: userInfo.telephone ?? ''
    }
    const res = await submitTopicApi(obj)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('暂存成功')
      await getData()
    }
  } catch (error) { }
}
// 提交本页
async function submit2() {
  try {
    if (!validateContactInfo()) return
    const obj = {
      topicid: currentTopid.value,
      topicDetail: normalizeTopicDetailForSubmit(),
      contact: userInfo.contact ?? '',
      telephone: userInfo.telephone ?? ''
    }
    const res = await submitTopicApi(obj)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('提交成功')
      await getData()
    }
  } catch (error) {
  }
}
function close() {
  router.back()
}
const userInfo = reactive({
  contact: '',
  telephone: ''
})
async function getData() {
  try {
    const res = await topicListApi({ topicid: currentTopid.value })
    if (res.code === 200) {
      tableData.value = res.data.details
      userInfo.contact = res.data.contact
      userInfo.telephone = res.data.telephone
    }
  } catch (error) {

  }
}
const isView = ref(false)
const topicName = ref('')
onMounted(() => {
  isView.value = history.state.isView
  topicName.value = history.state.topicName
  currentTopid.value = history.state.topid
  batchId.value = history.state.batchId
  getData()
})
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
  overflow: hidden;
}

.section-content {
  padding: 10px;
}

.contact-descriptions {
  margin-top: 12px;
}


.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin: 12px 0 8px;
}

.section-title-text {
  font-weight: 600;
}

.section-title-actions {
  display: flex;
  gap: 8px;
}

.import-tips {
  margin-top: 12px;
  font-size: 14px;
  color: #606266;
}

.import-template-row {
  margin-top: 12px;
}

:deep(.topic-excel-import-dialog) {
  .el-dialog__body {
    min-height: auto;
    padding-top: 8px;
  }
}

.topic-fill-tabs-wrap {
  position: relative;
  box-sizing: border-box;
}

.topic-fill-tabs__close {
  position: absolute;
  top: 14px;
  right: 6px;
  z-index: 10;
  margin-right: 0;
}

.topic-fill-tabs-wrap :deep(.el-tabs__header) {
  margin: 0;
}

.topic-fill-tabs-wrap :deep(.el-tabs__content) {
  padding-top: 0;
}

.topic-fill-tabs-wrap :deep(.demo-tabs .el-tabs__content) {
  overflow: visible;
}

.topic-fill-tabs-wrap :deep(.el-tabs__nav-wrap) {
  background-color: #ecf0f1;
  padding: 6px;
  box-sizing: border-box;
}

.topic-fill-tabs-wrap :deep(.el-tabs__nav-scroll) {
  background-color: #f8f8f8;
}

.topic-fill-tabs-wrap :deep(.el-tabs__nav) {
  .el-tabs__item:nth-child(2) {
    padding-left: 20px;
  }

  .el-tabs__item:last-child {
    padding-right: 20px;
  }

  .el-tabs__item.is-active {
    color: #fff;
    background-color: #3ca2e0;
  }
}
</style>
