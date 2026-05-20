<template>
  <!-- 验收简报填写 -->
  <el-table :data="tableData">
    <el-table-column label="平台选择" align="center" min-width="200">
      <template #default="{ row }">
        <el-select
          v-model="row.selectedProject"
          placeholder="请选择批次对应的项目"
          style="width: 100%"
          @change="handleProjectSelect(row)"
          filterable>
          <el-option v-for="project in row.projectList" :key="project.name" :label="project.name" :value="project.name"> </el-option>
        </el-select>
      </template>
    </el-table-column>
    <el-table-column label="验收开始时间" align="center" min-width="80"> 2025-08-12 </el-table-column>
    <el-table-column label="验收结束时间" align="center" min-width="80"> 2025-12-20 </el-table-column>
    <el-table-column label="状态" align="center" min-width="80">
      <el-tag type="success">正常</el-tag>
    </el-table-column>
    <el-table-column label="操作" align="center" min-width="160">
      <template #default="{ row }">
        <el-button :type="operationType(row.status)" size="small" plain :disabled="isOperationDisabled(row.status)" @click="handleOperation(row)">{{
          operationText(row.status)
        }}</el-button>
      </template>
    </el-table-column>
  </el-table>
  <el-dialog v-model="isShowDialog" title="基本信息页" fullscreen :close-on-click-modal="false" :close-on-press-escape="false">
    <Form
      ref="formRef"
      :formData="formData"
      :formConfig="formConfig"
      :rules="rules"
      style="width: 400px; margin: 0 auto"
      labelPosition="right"></Form>
    <template #footer>
      <div style="text-align: center">
        <el-button type="success" @click="handleSubmit">提交</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { completionStatusOfAcceptanceReportApi, saveTheFirstPageApi } from '@/api/platform/placceptance'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import Form from '@/components/CustomForms/index.vue'
const router = useRouter()
const formData = ref({})
const formConfig = ref([
  {
    type: 'input',
    label: '',
    key: 'platformname'
  },
  {
    type: 'input',
    label: '依托高校',
    key: 'relyuniversity'
  }
])
const rules = {
  platformname: [{ required: true, message: '请输入基地名称', trigger: 'blur' }],
  relyuniversity: [{ required: true, message: '请输入依托高校', trigger: 'blur' }]
}
const formRef = ref()
const isShowDialog = ref(false)
// 第一页弹框表单提交
async function handleSubmit() {
  try {
    await formRef.value.validate()
    const res = await saveTheFirstPageApi({
      ...formData.value,
      platform: rowPlatform.value
    })
    if (res.code === 200) {
      ElMessage({
        message: '保存成功',
        type: 'success',
        showClose: true,
        offset: 110
      })
      isShowDialog.value = false
      router.push({
        path:
          rowPlatform.value === '高校应用技术研发中心'
            ? '/R&DCenter'
            : rowPlatform.value === '高等学校人文社会科学重点研究基地'
            ? '/researchBase'
            : '/InnovationCenter',
        state: {
          initialTab: 'tab2',
          form: '/pl/placceptance/plnew',
          platform: rowPlatform.value
        }
      })
    }
  } catch (error) {}
}
const tableData = ref([{}])
// 操作按钮类型
function operationType(status) {
  const typeMap = {
    '-1': 'success',
    0: 'primary',
    1: 'primary',
    3: 'info',
    5: 'warning',
    7: 'warning'
  }
  return typeMap[status] || 'info'
}
// 操作按钮文本
function operationText(status) {
  const textMap = {
    '-1': '开始填写',
    0: '继续填写',
    1: '继续填写',
    3: '查看',
    5: '重新填写',
    7: '重新填写'
  }
  return textMap[status] || '填写'
}
// 操作按钮是否禁用
function isOperationDisabled(status) {
  return status === undefined ? true : [4, 6, 8, 9].includes(status)
}
// 选择项目
function handleProjectSelect(row) {
  const selectedProject = row.projectList.find((project) => project.name === row.selectedProject)
  row.status = selectedProject.status
}
const rowPlatform = ref('')
// 点击操作按钮
function handleOperation(row) {
  const { status, selectedProject } = row
  if (row.status === -1) {
    selectedProject === '高校应用技术研发中心'
      ? (formConfig.value[0].label = '研发中心名称')
      : selectedProject === '高等学校人文社会科学重点研究基地'
      ? (formConfig.value[0].label = '基地名称')
      : (formConfig.value[0].label = '协同创新中心名称')
    isShowDialog.value = true
    rowPlatform.value = row.selectedProject
    return
  }
  router.push({
    path:
      selectedProject === '高校应用技术研发中心'
        ? '/R&DCenter'
        : selectedProject === '高等学校人文社会科学重点研究基地'
        ? '/researchBase'
        : '/InnovationCenter',
    state: {
      form: '/pl/placceptance/plnew',
      platform: selectedProject,
      isReadOnly: status === 3
    }
  })
}
async function getList() {
  try {
    const res = await completionStatusOfAcceptanceReportApi()
    if (res.code === 200) {
      const projectEnum = ['高校应用技术研发中心', '高等学校人文社会科学重点研究基地', '协同创新中心']
      tableData.value[0].projectList = res.data.map((status, index) => ({
        name: projectEnum[index],
        status
      }))
    }
  } catch (error) {}
}
onMounted(() => {
  getList()
})
</script>
<style lang="scss" scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
}

.project-cards {
  margin-top: 20px;
}

.card-col {
  margin-bottom: 20px;
}

.project-card {
  height: 120px;
  display: flex;
  flex-direction: column;

  :deep(.el-card__header) {
    padding: 15px 20px;
    background-color: #f8f9fa;
    border-bottom: 1px solid #e9ecef;
  }

  :deep(.el-card__body) {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }
}

.project-title {
  font-weight: 600;
  font-size: 14px;
  color: #333;
  line-height: 1.4;
  display: block;
  text-align: center;
  word-break: break-word;
}

.card-content {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.fill-button {
  min-width: 80px;
  height: 32px;
  border-radius: 4px;
  font-weight: 500;

  &:hover {
    background-color: #409eff;
    color: white;
    border-color: #409eff;
  }
}

.section-title {
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #e9ecef;

  span {
    font-size: 18px;
    font-weight: 600;
    color: #333;
  }
}

// 响应式调整
@media (max-width: 768px) {
  .project-card {
    height: 140px;
  }

  .project-title {
    font-size: 13px;
  }

  .fill-button {
    min-width: 70px;
    height: 28px;
    font-size: 12px;
  }
}
</style>
