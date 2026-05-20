<template>
  <div class="page-container">
    <h3 class="pagetitle">主要研究人员</h3>
    <el-button type="primary" size="small" @click="handleAdd" style="float: right" :disabled="isReadOnly"
      v-show="!isReadOnly">新增</el-button>
    <el-table :data="tableData">
      <el-table-column type="index" width="60" label="序号" align="center" />
      <el-table-column v-for="(item, index) in tableConfig.filter(item => !item.isReadOnly)" :key="index"
        :label="item.label" :prop="item.prop" :width="item.width" :min-width="item.minWidth" align="center"
        :fixed="item.fixed">
        <template #default="scope">
          <div v-if="item.slot == 'cz'">
            <el-button type="primary" link size="small" icon="edit"
              @click="handleEdit(scope.row, scope.$index)">修改</el-button>
            <el-button type="danger" link size="small" icon="delete" @click="handleDelete(scope.$index)">删除</el-button>
          </div>
          <template v-else-if="item.type == 'img'">
            <el-image class="preview-image" style="width: 50px; height: 50px; cursor: pointer" fit="cover"
              :src="scope.row[item.prop]" :preview-src-list="[scope.row[item.prop]]" :preview-teleported="true"
              :hide-on-click-modal="true" />
          </template>
          <div v-else>{{ scope.row[item.prop] }}</div>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog v-model="isDialog" center :title="dialogTitle" width="90%" :close-on-click-modal="false"
      @close="cancelForm">
      <el-form v-if="isDialog" ref="ruleFormRef" label-width="auto" label-position="left" :model="formData"
        :rules="currentFormRules">
        <el-form-item v-for="item in currentFormConfig" :key="item.key" :prop="item.key" :label="item.label">
          <el-input v-if="item.type == 'input'" v-model="formData[item.key]"></el-input>
          <el-input-number v-else-if="item.type == 'inputNum'" v-model="formData[item.key]" style="width: 100%"
            :min="0"></el-input-number>
          <el-select v-else-if="item.type == 'select'" :multiple="item.multiple" v-model="formData[item.key]"
            :placeholder="item.placeholder || ''" :style="{ minWidth: item.minWidth, width: item.width }">
            <el-option v-for="v in item.options" :key="v.value" :label="v.label" :value="v.value" />
          </el-select>
          <div v-else-if="item.type == 'signature'" class="upload-container">
            <div class="upload-tip">
              <el-text size="small" type="info">
                支持 JPG、PNG 格式，文件大小不超过 300KB
              </el-text>
            </div>
            <el-upload v-model:file-list="signatureFileList" list-type="picture-card"
              accept="image/jpeg,image/png,.jpg,.jpeg,.png" :auto-upload="false"
              :before-upload="onSignatureBeforeUpload" :on-preview="showSignaturePreview"
              :on-change="handleSignatureChange">
              <template #file="{ file }">
                <div>
                  <img class="el-upload-list__item-thumbnail" :src="file.url" alt="" />
                  <span class="el-upload-list__item-actions">
                    <span class="el-upload-list__item-preview" @click="showSignaturePreview(file)">
                      <el-icon>
                        <ZoomIn />
                      </el-icon>
                    </span>
                    <span class="el-upload-list__item-delete" @click="handleSignatureDownload(file)">
                      <el-icon>
                        <Download />
                      </el-icon>
                    </span>
                    <span class="el-upload-list__item-delete" @click="handleSignatureRemove(file)">
                      <el-icon>
                        <Delete />
                      </el-icon>
                    </span>
                  </span>
                </div>
              </template>
              <el-button type="primary" :icon="Plus" plain>
                上传图片
              </el-button>
            </el-upload>
            <el-dialog v-model="signaturePreviewVisible" title="图片预览" append-to-body width="80%" top="5vh">
              <div class="preview-container">
                <img ref="signaturePreviewImg" @load="onSignatureImageLoad" :src="signaturePreviewImage" alt="预览" />
              </div>
            </el-dialog>
          </div>
        </el-form-item>
        <div class="flex-center">
          <el-button @click="cancelForm">取消</el-button>
          <el-button type="primary" @click="submitDialogForm(ruleFormRef)">
            确定
          </el-button>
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
import { saveResearchersApi } from '@/api/platform/checkcert'
import { api13 } from '@/api/sqs_tian'
import { Plus, Download, Delete, ZoomIn } from '@element-plus/icons-vue'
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
const ruleFormRef = ref()
const signatureFileList = ref([])
const signaturePreviewVisible = ref(false)
const signaturePreviewImage = ref('')
const signaturePreviewImg = ref(null)
const tableConfig = [
  { prop: 'name', label: '姓名' },
  { prop: 'gender', label: '性别' },
  { prop: 'age', label: '年龄' },
  { prop: 'protitle', label: '职称' },
  { prop: 'educational', label: '学历' },
  { prop: 'degree', label: '学位' },
  { prop: 'specialty', label: '现从事专业' },
  { prop: 'unit', label: '单位名称' },
  { prop: 'jobs', label: '分工' },
  { prop: 'signature', label: '本人签名', type: 'img', width: '150px' },
  { slot: 'cz', label: '操作', minWidth: '120', isReadOnly: props.isReadOnly }
]
const currentFormConfig = ref([
  { type: 'input', label: '姓名', key: 'name' },
  {
    type: 'select',
    label: '性别',
    key: 'gender',
    width: '100%',
    options: [
      { value: '男', label: '男' },
      { value: '女', label: '女' }
    ]
  },
  { type: 'inputNum', label: '年龄', key: 'age', inputType: 'number', min: 1, max: 150 },
  { type: 'select', label: '职称', key: 'protitle', width: '100%', options: [] },
  { type: 'input', label: '学历', key: 'educational', width: '100%' },
  {
    type: 'select',
    label: '学位',
    key: 'degree',
    width: '100%',
    options: [
      { value: '学士', label: '学士' },
      { value: '硕士', label: '硕士' },
      { value: '博士', label: '博士' },
      { value: '其他', label: '其他' },
      { value: '无', label: '无' },
    ]
  },
  { type: 'input', label: '现从事专业', key: 'specialty' },
  { type: 'input', label: '单位名称', key: 'unit' },
  { type: 'input', label: '分工', key: 'jobs' },
  { type: 'signature', label: '本人签名', key: 'signature' }
])
const currentFormRules = ref({
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  gender: [{ required: true, message: '请选择性别', trigger: 'blur' }],
  age: [{ required: true, message: '请输入年龄', trigger: 'blur' }],
  protitle: [{ required: true, message: '请选择职称', trigger: 'blur' }],
  educational: [{ required: true, message: '请选择学历', trigger: 'blur' }],
  degree: [{ required: true, message: '请选择学位', trigger: 'blur' }],
  specialty: [{ required: true, message: '请输入现从事专业', trigger: 'blur' }],
  unit: [{ required: true, message: '请输入单位名称', trigger: 'blur' }],
  jobs: [{ required: true, message: '请输入分工', trigger: 'blur' }],
  signature: [{ required: true, message: '请上传本人签名', trigger: 'change' }]
})
const formData = ref({})
const dialogTitle = ref('')
const isDialog = ref(false)
const type = ref(0)
const currentIndex = ref(0)
async function submitDialogForm(formEl) {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      submitForm(formData.value)
    }
  })
}
function showSignaturePreview(file) {
  signaturePreviewImage.value = file.url || ''
  signaturePreviewVisible.value = true
}
async function handleSignatureChange(uploadFile) {
  if (uploadFile.status === 'ready') {
    try {
      const result = await onSignatureBeforeUpload(uploadFile.raw)
      if (result === false) {
        const index = signatureFileList.value.findIndex((f) => f.uid === uploadFile.uid)
        if (index !== -1) {
          signatureFileList.value.splice(index, 1)
        }
      }
    } catch (error) {
      const index = signatureFileList.value.findIndex((f) => f.uid === uploadFile.uid)
      if (index !== -1) {
        signatureFileList.value.splice(index, 1)
      }
    }
  }
}
function onSignatureBeforeUpload(file) {
  return new Promise((resolve) => {
    const maxSizeKB = 300
    const isValidType = file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/jpg'
    if (!isValidType) {
      proxy.$modal.msgError('只能上传图片格式')
      resolve(false)
      return
    }
    const isLtSize = file.size / 1024 <= maxSizeKB
    if (!isLtSize) {
      proxy.$modal.msgError(`"${file.name}" 超过 ${maxSizeKB}KB，图片文件大小不能超过 ${maxSizeKB}KB`)
      resolve(false)
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      const base64 = reader.result
      const uploadFile = {
        name: file.name,
        size: file.size,
        status: 'success',
        percentage: 100,
        uid: Date.now(),
        raw: file,
        url: base64
      }
      signatureFileList.value = [uploadFile]
      formData.value.signature = base64
      resolve(true)
    }
    reader.onerror = () => {
      resolve(false)
    }
    reader.readAsDataURL(file)
  })
}
function handleSignatureRemove(file) {
  proxy.$modal
    .confirm({ content: '确定要删除该图片吗？' })
    .then(() => {
      signatureFileList.value = []
      formData.value.signature = ''
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => { })
}
function handleSignatureDownload(file) {
  const link = document.createElement('a')
  link.href = file.url
  link.download = file.name
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
function onSignatureImageLoad() {
  if (signaturePreviewImg.value) {
    // 预览图片自适应容器，Element Plus 默认已处理，这里预留扩展
  }
}
function handleAdd() {
  dialogTitle.value = '新增'
  isDialog.value = true
  type.value = 0
  formData.value = {}
  getJobTitleData()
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
  getJobTitleData()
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
    const obj = {
      appid: history.state.appid,
      researchers: tableData.value
    }
    const res = await saveResearchersApi(obj)
    if (res.code === 200) {
      proxy.$modal.msgSuccess(flag + '成功')
      emit('dataSaved')
      emit('getData')
    }
  } catch (error) { }
}
function cancelForm() {
  isDialog.value = false
  formData.value = {}
  emit('dataChanged')
}
function submitForm(data) {
  if (type.value === 1) {
    // 编辑操作
    tableData.value[currentIndex.value] = data
  } else {
    // 新增操作
    tableData.value.push(data)
  }
  isDialog.value = false
  formData.value = {}
}
function setData(res) {
  tableData.value = res.researcher.map((item) => ({
    ...item,
    signature: item.signature ? `data:image/jpeg;base64,${item.signature}` : ''
  }))
}
async function getJobTitleData() {
  try {
    const res = await api13()
    const protitleConfig = currentFormConfig.value.find((item) => item.key === 'protitle')
    if (protitleConfig && res.data) {
      protitleConfig.options = res.data.map((item) => ({
        value: item.name,
        label: item.name
      }))
    }
  } catch (error) { }
}
watch(
  () => formData.value.signature,
  (newVal) => {
    if (newVal) {
      signatureFileList.value = [
        {
          name: 'image_1.jpg',
          status: 'success',
          percentage: 100,
          uid: Date.now(),
          url: newVal
        }
      ]
    } else {
      signatureFileList.value = []
    }
  }
)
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

.el-dialog {
  max-height: 70%;
  overflow: auto;
}

.upload-container {
  width: 100%;
}

.upload-tip {
  margin-bottom: 12px;
  padding: 8px 12px;
  background-color: #f5f7fa;
  border-radius: 4px;
  border-left: 3px solid #409eff;
}

.el-upload-list__item-thumbnail {
  width: 100%;
  height: 100%;
  object-fit: fill;
}

.el-upload-list__item>div {
  width: 100%;
}

.preview-container img {
  max-width: 100%;
}

.upload-container :deep(.el-upload-list--picture-card) {
  .el-upload-list__item {
    width: 100px;
    height: 50px;
  }
}

.upload-container :deep(.el-upload--picture-card) {
  width: 100px;
  height: 50px;

  .el-button {
    width: 100%;
    height: 100%;
    font-size: 14px;
    margin: 0;
  }
}
</style>
