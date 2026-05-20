<template>
  <div class="page-container">
    <h3 class="pagetitle">主要成果（限10项）</h3>
    <el-button type="primary" size="small" @click="handleAdd" style="float: right" :disabled="tableData.length >= 10"
      v-show="!isReadOnly">新增</el-button>
    <el-table :data="tableData">
      <el-table-column type="index" width="60" label="序号" align="center" />
      <el-table-column v-for="(item, index) in tableConfig.filter(item => !item.isReadOnly)" :key="index"
        :label="item.label" :prop="item.prop" :width="item.width" :min-width="item.minWidth" align="center">
        <template #default="scope">
          <div v-if="item.slot === 'cz'">
            <el-button type="primary" link size="small" icon="edit"
              @click="handleEdit(scope.row, scope.$index)">修改</el-button>
            <el-button type="danger" link size="small" icon="delete" @click="handleDelete(scope.$index)">删除</el-button>
          </div>
          <div v-else>{{ scope.row[item.prop] }}</div>
        </template>
      </el-table-column>
    </el-table>
    <p v-if="!isReadOnly">
      注：本表填写的项目成果须在显著位置标注“河北省教育厅科学研究项目立项编号”，未标注的，不能作为验收依据；成果形式为研究咨询报告的填写“使用单位”，并附盖有采纳单位公章的采纳证明，应注明采纳内容及价值。
    </p>
    <el-dialog v-model="isDialog" class="addUser-dialog" center :title="dialogTitle" width="90%"
      :close-on-click-modal="false" @close="cancelForm">
      <el-form ref="ruleFormRef" label-width="auto" label-position="left" :model="formData" :rules="currentFormRules">
        <el-form-item v-for="item in currentFormConfig" :key="item.key" :prop="item.key" :label="item.label">
          <el-input v-model="formData[item.key]" />
        </el-form-item>
        <div class="flex-center">
          <el-button @click="cancelForm">取消</el-button>
          <el-button type="primary" @click="onDialogConfirm(ruleFormRef)">确定</el-button>
        </div>
      </el-form>
    </el-dialog>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit('暂存')"> 暂存 </el-button>
      <el-button type="success" size="small" @click="submit()"> 保存 </el-button>
    </div>
  </div>
</template>
<script setup>
import { saveAchievementApi } from '@/api/platform/checkcert'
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
const emit = defineEmits(['dataChanged', 'dataSaved', 'getData'])
const tableData = ref([])
const tableConfig = [
  { prop: 'name', label: '成果名称' },
  { prop: 'achievementform', label: '成果形式' },
  { prop: 'signer', label: '署名人' },
  { prop: 'publicationyear', label: '刊物年期' },
  { slot: 'cz', label: '操作', minWidth: '120', isReadOnly: props.isReadOnly }
]
const currentFormConfig = ref([
  { type: 'input', label: '成果名称', key: 'name' },
  { type: 'input', label: '成果形式', key: 'achievementform' },
  { type: 'input', label: '署名人', key: 'signer' },
  { type: 'input', label: '刊物年期', key: 'publicationyear' },
])
const currentFormRules = ref({
  name: [{ required: true, message: '请输入成果名称', trigger: 'blur' }],
  achievementform: [{ required: true, message: '请输入成果形式', trigger: 'blur' }],
  signer: [{ required: true, message: '请输入署名人', trigger: 'blur' }],
  publicationyear: [{ required: true, message: '请输入刊物年期', trigger: 'blur' }],
})
const formData = ref({})
const dialogTitle = ref('')
const isDialog = ref(false)
const type = ref(0)
const currentIndex = ref(0)
function handleAdd() {
  dialogTitle.value = '新增'
  isDialog.value = true
  type.value = 0
  formData.value = {}
  // 操作状态变更
  emit('dataChanged')
}
function handleEdit(data, index) {
  dialogTitle.value = '编辑'
  isDialog.value = true
  formData.value = {
    ...data,
    appAttrs: data.appAttrs === null ? [] : data.appAttrs
  }
  currentIndex.value = index
  type.value = 1
  // 操作状态变更
  emit('dataChanged')
}
function handleDelete(index) {
  // 数据已变更
  emit('dataChanged')
  proxy.$modal
    .confirm({ content: '确定删除该行吗？' })
    .then(() => {
      tableData.value.splice(index, 1)
    })
    .catch(() => { })
}

async function submit(flag = '保存') {
  try {
    const res = await saveAchievementApi({ achievement: tableData.value, appid: history.state.appid })
    if (res.code === 200) {
      proxy.$modal.msgSuccess(flag + '成功')
      emit('dataSaved')
      emit('getData')
    }
  } catch (error) { }
}

const ruleFormRef = ref()
function cancelForm() {
  isDialog.value = false
  formData.value = {}
  emit('dataChanged')
}
function onDialogConfirm(formEl) {
  if (!formEl) return
  formEl.validate((valid) => {
    if (valid) {
      if (type.value === 1) {
        tableData.value[currentIndex.value] = { ...formData.value }
      } else {
        tableData.value.push({ ...formData.value })
      }
      isDialog.value = false
      formData.value = {}
    }
  })
}

function setData(res) {
  tableData.value = res.achievement
}
defineExpose({
  submit
})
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

:deep(.addUser-dialog) {
  max-height: 70%;
  overflow: auto;
}
</style>
