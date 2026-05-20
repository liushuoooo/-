<template>
  <div class="page-container">
    <h3 class="pagetitle" style="margin: 0 0 10px">基本验收材料</h3>
    <div v-if="!isReadOnly">
      <el-table :data="basicAcceptanceMaterials" border style="margin-bottom: 10px">
        <el-table-column type="index" width="60" label="序号" align="center" />
        <el-table-column prop="附件类型" label="附件类型" min-width="100">
          <template #default="{ row, $index }">
            <span>{{ row.附件类型 }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="附件" label="附件" min-width="200">
          <template #default="{ row, $index }">
            <div v-if="row.附件">
              <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
              <el-button type="success" link size="small" @click="handleDownload(row)">下载</el-button>
              <el-button type="danger" link size="small" @click="handleDelete(row, $index)"
                :disabled="isReadOnly">删除</el-button>
            </div>
            <el-upload v-else :on-change="handleChange" :show-file-list="false" :auto-upload="false" accept=".pdf"
              style="display: inline-block">
              <el-button type="primary" size="small" @click="handleUpload($index)"
                :disabled="isReadOnly">点击上传</el-button>
            </el-upload>
          </template>
        </el-table-column>
      </el-table>
      <!-- 其他文件 -->
      <h3 class="pagetitle" style="margin: 0 0 10px">与平台成果有关的其他文件</h3>
      <p>说明：重要数据、技术资料、专利、专著、知识产权协议、论文、照片资料等 <span
          style="color: red">(双击附件类型可以修改，自定义部分点击删除时，默认删除该类型的文件，删除序号最大的文件类型时，可以彻底删掉该文件类型)</span></p>
      <el-button type="primary" size="small" @click="addCustomRow"
        :disabled="otherDocuments.length >= 25 || isReadOnly"> 新增
      </el-button>
      <el-table :data="otherDocuments" border style="margin-bottom: 10px">
        <el-table-column type="index" width="60" label="序号" align="center" />
        <el-table-column prop="附件类型" label="附件类型" min-width="100">
          <template #default="{ row, $index }">
            <el-input v-if="editingTypeIndex === $index && !isReadOnly" v-model="row.附件类型" placeholder="请输入附件类型"
              style="width: 100%" maxlength="50" show-word-limit @blur="handleTypeBlur($index, e)"
              @keyup.enter="handleTypeBlur($index, e)" ref="typeInputRef" />
            <span v-else @dblclick="handleTypeDblClick($index)" style="cursor: pointer">
              {{ row.附件类型 || '请输入附件类型' }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="附件" label="附件" min-width="200">
          <template #default="{ row, $index }">
            <div v-if="row.附件">
              <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
              <el-button type="success" link size="small" @click="handleDownload(row)">下载</el-button>
              <el-button type="danger" link size="small" @click="otherDocumentsDelete(row, $index)"
                :disabled="isReadOnly">删除</el-button>
            </div>
            <el-upload v-else :on-change="otherDocumentsChange" :show-file-list="false" :auto-upload="false"
              accept=".pdf" style="display: inline-block">
              <el-button type="primary" size="small" data-upload-trigger @click="handleUpload($index)"
                :disabled="isReadOnly">点击上传</el-button>
            </el-upload>
            <el-button v-if="!isReadOnly && !row.附件" type="danger" link size="small"
              @click="otherDocumentsDelete(row, $index)" :disabled="isReadOnly">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div v-else>
      <el-button type="danger" size="small" @click="handleDownloadZip">下载附件zip</el-button>
      <template v-for="(item, index) in tableAll" :key="item.id">
        <h3 @click="handleView(item)" style="cursor: pointer">{{ index + 1 }}.{{ item.附件类型 }}</h3>
      </template>
    </div>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button plain size="small" @click="() => emit('close')"> 关闭 </el-button>
    </div>
  </div>
</template>

<script setup>
import { saveTheFourthPageApi, getFileNameApi, downloadZipApi } from '@/api/platform/placceptance'
import { ElMessage, ElMessageBox } from 'element-plus'
import { binaryViewDownload, fileToDataURL } from '@/utils/ruoyi'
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
const emit = defineEmits(['setData', 'close', 'setFatherData'])
// 固定的附件类型数据(不可修改)
const basicAcceptanceMaterials = ref([
  {
    id: 1,
    附件类型: '河北省教育厅高校科研平台验收大纲',
    附件: ''
  },
  {
    id: 2,
    附件类型: '平台发展规划/任务书(申请书）',
    附件: ''
  },
  { id: 3, 附件类型: '平台建设运行绩效总结报告', 附件: '' },
  {
    id: 4,
    附件类型: '平台经费支出明细和经费审计报告',
    附件: ''
  },
  {
    id: 5,
    附件类型: '参会人员名单',
    附件: ''
  },
  {
    id: 6,
    附件类型: '验收申请文件',
    附件: ''
  }
])
// 自定义附件数据(可增删改)
const otherDocuments = ref([])
// 编辑中的附件类型索引
const editingTypeIndex = ref(-1)
const typeInputRef = ref(null)
// 双击编辑附件类型
function handleTypeDblClick(index) {
  editingTypeIndex.value = index
  nextTick(() => {
    typeInputRef.value?.focus()
  })
}
// 下载附件zip
async function handleDownloadZip() {
  try {
    const res = await downloadZipApi({ id: projectDataId })
    binaryViewDownload(res.data, 'application/zip', false, zipName + '.zip')
  } catch (error) { }
}
// 附件类型输入框失焦或回车
async function handleTypeBlur(index, event) {
  if (event?.relatedTarget?.getAttribute('data-upload-trigger') !== null) {
    return
  }
  editingTypeIndex.value = -1
  const currentRow = otherDocuments.value[index]
  try {
    const data = {
      id: projectDataId,
      filename: currentRow.附件类型,
      filecontext: currentRow.附件,
      filetype: index + 7
    }
    const res = await saveTheFourthPageApi(data)
    if (res.code === 200) {
      ElMessage.success('保存成功')
      getData()
    }
  } catch (error) { }
}
// 新增自定义行函数
function addCustomRow() {
  if (otherDocuments.value.length >= 25) {
    ElMessage.warning('最多只能添加25条自定义附件')
    return
  }
  otherDocuments.value.push({
    附件类型: '',
    附件: ''
  })
  // 新增后自动进入编辑状态
  nextTick(() => {
    editingTypeIndex.value = otherDocuments.value.length - 1
    nextTick(() => {
      typeInputRef.value?.focus()
    })
  })
}
// 点击上传
const tableIndex = ref(null)
function handleUpload(index) {
  tableIndex.value = index
}
// 文件改变
async function handleChange(file) {
  const isPDF = file.raw.type === 'application/pdf'
  const isFileSize = file.raw.size > 20000 * 1024
  if (!isPDF) {
    ElMessage.warning('只能上传PDF文件！')
    return
  }
  if (isFileSize) {
    ElMessage.warning('文件大小不能超过20MB')
    return
  }
  try {
    const dataURL = await fileToDataURL(file.raw)
    basicAcceptanceMaterials.value[tableIndex.value].附件 = dataURL
    const currentRow = basicAcceptanceMaterials.value[tableIndex.value]
    const data = {
      id: projectDataId,
      filecontext: currentRow.附件,
      filetype: tableIndex.value + 1
    }
    const res = await saveTheFourthPageApi(data)
    if (res.code === 200) {
      ElMessage.success('保存成功')
      getData()
    }
  } catch (error) { }
}
// 其他文件
async function otherDocumentsChange(file) {
  const isPDF = file.raw.type === 'application/pdf'
  const isFileSize = file.raw.size > 20000 * 1024
  if (!isPDF) {
    ElMessage.warning('只能上传PDF文件！')
    return
  }
  if (isFileSize) {
    ElMessage.warning('文件大小不能超过20MB')
    return
  }
  try {
    const dataURL = await fileToDataURL(file.raw)
    otherDocuments.value[tableIndex.value].附件 = dataURL
    const currentRow = otherDocuments.value[tableIndex.value]
    const data = {
      id: projectDataId,
      filecontext: currentRow.附件,
      filename: currentRow.附件类型,
      filetype: tableIndex.value + 7
    }
    const res = await saveTheFourthPageApi(data)
    if (res.code === 200) {
      ElMessage.success('保存成功')
      getData()
    }
  } catch (error) { }
}
// 查看文件
async function handleView(item) {
  try {
    const res = await getFileNameApi({ id: projectDataId, filetype: item.附件 })
    binaryViewDownload(res.data, 'application/pdf')
  } catch (error) { }
}
// 下载文件
async function handleDownload(item) {
  getFileNameApi({ id: projectDataId, filetype: item.附件 }).then((res) => {
    binaryViewDownload(res.data, 'application/pdf', false, `${item.附件类型}.pdf`)
  }).catch(() => { })
}
// 删除文件
function handleDelete(row, index) {
  ElMessageBox.confirm('您确定要删除吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(async () => {
      row.附件 = ''
      const res = await saveTheFourthPageApi({ id: projectDataId, filetype: index + 1, filecontext: 'delete' })
      if (res.code === 200) {
        ElMessage.success('保存成功')
        getData()
      }
    })
    .catch(() => {
      return
    })
}
async function otherDocumentsDelete(row, index) {
  if (row.附件类型 && row.附件) {
    ElMessageBox.confirm('您确定要删除吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
      .then(async () => {
        const data = {
          id: projectDataId,
          filetype: index + 7,
          filecontext: 'delete',
          filename: otherDocuments.value.length === index + 1 ? null : row.附件类型
        }
        const res = await saveTheFourthPageApi(data)
        if (res.code === 200) {
          ElMessage.success('保存成功')
          getData()
        }
      })
      .catch(() => {
        return
      })
  } else {
    const data = {
      id: projectDataId,
      filetype: index + 7,
      filecontext: 'delete',
      filename: otherDocuments.value.length === index + 1 ? null : row.附件类型
    }
    const res = await saveTheFourthPageApi(data)
    if (res.code === 200) {
      ElMessage.success('保存成功')
      getData()
    }
  }
}
function getData() {
  emit('setFatherData')
}
// 设置数据
let projectDataId = null
let zipName = null
const tableAll = ref([])
function setData(res) {
  const { filedata, fileData10 } = res
  if (filedata) {
    basicAcceptanceMaterials.value.forEach((item, index) => {
      const fieldName = `filedata${index + 1}`
      const fileData = filedata[fieldName]
      item.附件 = fileData ? fileData : ''
    })
  }
  if (fileData10) {
    otherDocuments.value = []
    for (let i = 1; i <= 25; i++) {
      if (fileData10[`附件类型${i}`]) {
        otherDocuments.value.push({
          附件类型: fileData10[`附件类型${i}`],
          附件: fileData10[`附件${i}`]
        })
      }
    }
  }
  tableAll.value = [
    ...basicAcceptanceMaterials.value.filter((item) => item.附件),
    ...otherDocuments.value.filter((item) => item.附件)
  ]
  projectDataId = res.id
  zipName = res.name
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

.dialog-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 10px;
  box-sizing: border-box;
  z-index: 1000;
}

.pdf-viewer-wrapper {
  max-width: 1000px;
  margin: 20px auto;
  padding: 0 20px;
}

.pdf-container {
  width: 100%;
  min-height: 600px;
}

.pdf-pagination {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 20px;
  margin-bottom: 40px;
}

.pdf-btn {
  padding: 8px 20px;
  border: 1px solid #409eff;
  background: #409eff;
  color: #fff;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.pdf-btn:disabled {
  background: #ccc;
  border-color: #ccc;
  cursor: not-allowed;
}
</style>
