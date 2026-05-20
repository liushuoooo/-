<template>
  <div class="page-container">
    <h3 class="pagetitle">验收专家名单</h3>
    <el-form v-if="!isReadOnly" ref="formRef" :model="formData" label-width="auto">
      <el-table :data="tableData" style="margin-bottom: 20px;">
        <el-table-column label="序号" type="index" width="50" align="center" />
        <el-table-column label="姓名" prop="realname" align="center" min-width="90">
          <template #header><span class="required-label">姓名</span></template>
          <template #default="scope">
            <el-input v-model="scope.row.realname" :disabled="isReadOnly" placeholder="必填" />
          </template>
        </el-table-column>
        <el-table-column label="工作单位" prop="unit" align="center" min-width="120">
          <template #header><span class="required-label">工作单位</span></template>
          <template #default="scope">
            <el-input v-model="scope.row.unit" :disabled="isReadOnly" placeholder="必填" />
          </template>
        </el-table-column>
        <el-table-column label="从事学科" prop="subjects" align="center" min-width="100">
          <template #header><span class="required-label">从事学科</span></template>
          <template #default="scope">
            <el-input v-model="scope.row.subjects" :disabled="isReadOnly" placeholder="必填" />
          </template>
        </el-table-column>
        <el-table-column label="职务/职称" prop="position" align="center" min-width="100">
          <template #header><span class="required-label">职务/职称</span></template>
          <template #default="scope">
            <el-input v-model="scope.row.position" :disabled="isReadOnly" placeholder="必填" />
          </template>
        </el-table-column>
        <el-table-column label="专家类型（技术、管理、财务）" prop="classification" align="center" min-width="160">
          <template #header><span class="required-label">专家类型（技术、管理、财务）</span></template>
          <template #default="scope">
            <el-select v-model="scope.row.classification" style="width: 100%" placeholder="必填" :disabled="isReadOnly">
              <el-option label="技术" value="技术" />
              <el-option label="管理" value="管理" />
              <el-option label="财务" value="财务" />
            </el-select>
          </template>
        </el-table-column>
      </el-table>
      <div class="expert-ops">
        <el-button type="primary" @click="addExpert">
          +
        </el-button>
        <el-button v-if="hasCustomExpert" type="danger" @click="removeLastExpert">
          -
        </el-button>
      </div>
      <h3 class="pagetitle">项目验收安排</h3>
      <el-form-item label="项目名称: ">
        <span style="font-size: 12px;">{{ formData.name }}</span>
      </el-form-item>
      <el-form-item label="承担单位: ">
        <span style="font-size: 12px;">{{ formData.undertakingunit }}</span>
      </el-form-item>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item prop="plannedcompdate" label="拟验收时间"
            :rules="[{ required: true, message: '请选择拟验收时间', trigger: 'change' }]">
            <el-date-picker v-model="formData.plannedcompdate" type="date" value-format="YYYY-MM-DD" format="YYYY-MM-DD"
              style="width: 100%" :disabled="isReadOnly" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item prop="acceptancemethod" label="验收方式"
            :rules="[{ required: true, message: '请选择验收方式', trigger: 'change' }]">
            <el-select v-model="formData.acceptancemethod" style="width: 100%" placeholder="请选择验收方式"
              :disabled="isReadOnly">
              <el-option label="函审验收" value="函审验收" />
              <el-option label="会议验收" value="会议验收" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item prop="acceptanceunit" label="验收主持单位"
        :rules="[{ required: true, message: '请选择验收主持单位', trigger: 'change' }]">
        <el-select v-model="formData.acceptanceunit" style="width: 100%" placeholder="请选择验收主持单位" :disabled="isReadOnly"
          clearable>
          <el-option label="省教育厅" value="省教育厅" />
          <el-option label="省教育厅委托承担单位" value="省教育厅委托承担单位" />
        </el-select>
      </el-form-item>
      <el-form-item v-if="formData.acceptanceunit === '省教育厅委托承担单位'" prop="delegateunitname" label="委托单位名称"
        :rules="[{ required: true, message: '请输入委托单位名称', trigger: 'blur' }]">
        <el-input v-model="formData.delegateunitname" :disabled="isReadOnly" />
      </el-form-item>
      <el-form-item prop="documentation" label="验收文件和资料目录"
        :rules="[{ required: true, message: '请输入验收文件和资料目录', trigger: 'blur' }]">
        <el-input v-model="formData.documentation" maxlength="1000" show-word-limit type="textarea" :rows="5"
          :disabled="isReadOnly" placeholder="请输入验收文件和资料目录" />
      </el-form-item>
    </el-form>
    <div v-else>
      <el-table :data="tableData" style="margin-bottom: 20px;">
        <el-table-column label="姓名" prop="realname" align="center" />
        <el-table-column label="工作单位" prop="unit" align="center" />
        <el-table-column label="从事学科" prop="subjects" align="center" />
        <el-table-column label="职务/职称" prop="position" align="center" />
        <el-table-column label="专家类型（技术、管理、财务）" prop="classification" align="center" />
      </el-table>
      <h3 class="pagetitle">项目验收安排</h3>
      <el-descriptions size="small" :column="2" border>
        <el-descriptions-item label="项目名称" label-align="center">
          {{ formData.name }}
        </el-descriptions-item>
        <el-descriptions-item label="承担单位" label-align="center">
          {{ formData.undertakingunit }}
        </el-descriptions-item>
        <el-descriptions-item label="拟验收时间" label-align="center">
          {{ formData.plannedcompdate }}
        </el-descriptions-item>
        <el-descriptions-item label="验收方式" label-align="center">
          {{ formData.acceptancemethod }}
        </el-descriptions-item>
        <el-descriptions-item label="验收主持单位" label-align="center">
          {{ formData.acceptanceunit }}
        </el-descriptions-item>
        <el-descriptions-item label="委托单位名称" label-align="center">
          {{ formData.delegateunitname }}
        </el-descriptions-item>
        <el-descriptions-item label="验收文件和资料目录" label-align="center">
          {{ formData.documentation }}
        </el-descriptions-item>
      </el-descriptions>
    </div>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit('暂存')">暂存</el-button>
      <el-button type="success" size="small" @click="submit()">保存</el-button>
    </div>
  </div>
</template>

<script setup>
import { submitAcceptanceApi6 } from '@/api/platform/check'
import { formatDateForPicker } from '@/utils'
const { proxy } = getCurrentInstance()
const props = defineProps({
  projectData: {
    type: Object,
    default: () => { }
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['getData'])
const formData = ref({})
// 前五条为默认行（不可删除），新增的行可删除
const tableData = ref(Array.from({ length: 5 }, () => ({ _isDefault: true })))
const formRef = ref(null)
const hasCustomExpert = computed(() => tableData.value.some(row => !row._isDefault))

// 验收专家名单表格全部为必填
const EXPERT_FIELDS = [
  { key: 'realname', label: '姓名' },
  { key: 'unit', label: '工作单位' },
  { key: 'subjects', label: '从事学科' },
  { key: 'position', label: '职务/职称' },
  { key: 'classification', label: '专家类型（技术、管理、财务）' }
]
const validateExpertTable = () => {
  for (let i = 0; i < tableData.value.length; i++) {
    const row = tableData.value[i]
    for (const { key } of EXPERT_FIELDS) {
      const val = row[key]
      if (val === null || val === undefined || (typeof val === 'string' && val.trim() === '')) {
        return { valid: false, message: '验收专家名单未填写完整' }
      }
    }
  }
  return { valid: true }
}
function addExpert() {
  tableData.value.push({ _isDefault: false })
}
function removeLastExpert() {
  if (!hasCustomExpert.value) return
  proxy.$modal
    .confirm({ content: '确认删除吗？' })
    .then(() => {
      for (let i = tableData.value.length - 1; i >= 0; i--) {
        if (!tableData.value[i]._isDefault) {
          tableData.value.splice(i, 1)
          break
        }
      }
    })
    .catch(() => { })
}
const submit = async (flag = '保存') => {
  try {
    if (flag === '保存') {
      const expertCheck = validateExpertTable()
      if (!expertCheck.valid) {
        proxy.$modal.msgError2({
          message: expertCheck.message,
          type: 'error',
          showClose: true
        })
        return
      }
      await formRef.value.validate()
    }
    const obj = {
      appid: history.state.appid,
      experts: tableData.value.map(({ _isDefault, ...rest }) => rest),
      plannedcompdate: formData.value.plannedcompdate,
      acceptancemethod: formData.value.acceptancemethod,
      acceptanceunit: formData.value.acceptanceunit,
      delegateunitname: formData.value.delegateunitname,
      documentation: formData.value.documentation
    }
    const res = await submitAcceptanceApi6(obj)
    if (res.code === 200) {
      proxy.$modal.msgSuccess(flag + '成功')
      formRef.value.resetFields()
      emit('getData')
    }
  } catch (error) {
  }
}
// 设置申请书数据
const setData = (res) => {
  const { acceptancesummary } = res
  if (!props.isReadOnly) {
    if (res.experts?.length > 0) {
      // 前五条为默认（不可删除），其余为新增（可删除）
      tableData.value = res.experts.map((row, index) => ({
        ...row,
        _isDefault: index < 5
      }))
    }
  } else {
    if (res.experts?.length > 0) {
      // 只读时只显示至少有一个字段有数据的行
      tableData.value = res.experts.filter(
        (row) =>
          row.realname ||
          row.unit ||
          row.subjects ||
          row.position ||
          row.classification
      )
    } else {
      tableData.value = []
    }
  }
  formData.value = {
    name: acceptancesummary.name,
    undertakingunit: acceptancesummary.undertakingunit,
    plannedcompdate: acceptancesummary.plannedcompdate ? formatDateForPicker(acceptancesummary.plannedcompdate) : '',
    acceptancemethod: acceptancesummary.acceptancemethod,
    acceptanceunit: acceptancesummary.acceptanceunit,
    delegateunitname: acceptancesummary.delegateunitname,
    documentation: acceptancesummary.documentation
  }
}
watch(
  () => props.projectData,
  (newProjectData) => {
    if (Object.keys(newProjectData).length > 0) {
      setData(newProjectData)
    }
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}

.required-label::before {
  content: '*';
  color: var(--el-color-danger);
  margin-right: 2px;
}

.expert-ops {
  text-align: center;
}
</style>
