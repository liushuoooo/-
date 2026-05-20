<template>
  <div class="page-container page-container6">
    <!-- 预览模式 -->
    <template v-if="isReadOnly">
      <h3 class="pagetitle">附件目录</h3>
      <template v-for="(item, index) in previewTableAll" :key="item.id">
        <h3 @click="handlePreviewFile(item)" style="cursor: pointer;width: fit-content; ">{{ index + 1 }}.{{ item.附件类型
        }}</h3>
      </template>
    </template>
    <!-- 编辑模式 -->
    <template v-else>
      <el-table :data="allTableData" border>
        <el-table-column type="index" width="60" label="序号" align="center" />
        <el-table-column prop="附件类型" label="附件类型" min-width="200">
          <template #default="scope">
            <span v-if="scope.$index < 8 || !scope.row.isEditing">{{ scope.row.附件类型 }}</span>
            <el-input v-else v-model="scope.row.附件类型" placeholder="请输入附件类型" size="small"
              @blur="handleTypeBlur(scope.row)" />
          </template>
        </el-table-column>
        <el-table-column prop="附件" label="附件" min-width="200">
          <template #default="scope">
            <div v-if="scope.row.fileUrl">
              <el-button type="primary" link size="small" @click="handleView(scope.row)">查看</el-button>
              <el-button type="success" link size="small" @click="handleDownload(scope.row)">下载</el-button>
              <el-button type="danger" link size="small" @click="handleDelete(scope.row, scope.$index)"
                :disabled="isReadOnly">删除</el-button>
            </div>
            <div v-else class="upload-actions">
              <el-upload :on-change="(file) => handleChange(file, scope.$index)" :show-file-list="false"
                :auto-upload="false" accept=".pdf">
                <el-button type="primary" size="small" @click="shangchuan(scope.$index)"
                  :disabled="isReadOnly">点击上传</el-button>
              </el-upload>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="custom-section">
        <div class="custom-header">
          <span>自定义附件 ({{ customTableData.length }}/5)</span>
          <el-button type="primary" size="small" @click="addCustomRow"
            :disabled="customTableData.length >= 5 || isReadOnly">
            新增自定义附件
          </el-button>
        </div>
      </div>

      <div class="notice">
        <span style="font-size: 16px">注：佐证材料需与科研平台绩效简况表内容相对应</span>
      </div>

      <div v-if="!isReadOnly" class="pagefooter">
        <el-button type="primary" size="small" @click="submit"> 暂存本页 </el-button>
        <el-button type="success" size="small" @click="submit2"> 提交本页 </el-button>
        <el-button plain size="small" @click="router.back()"> 关闭 </el-button>
      </div>
    </template>
  </div>
</template>

<script setup>
import { getAnnualPerformanceAttrs } from '@/api/platform/annualperformance'
import { api18 } from '@/api/sqs_tian'
import { base64ToBlob, binaryViewDownload, base64ToBlobUrl, fileToDataURL } from '@/utils/ruoyi'
const { proxy } = getCurrentInstance()
const router = useRouter()
const props = defineProps({
  projectData: {
    type: Object,
    default: () => { }
  },
  isReadOnly: {
    type: Boolean,
    default: false
  },
  appid: {
    type: Number,
    default: null
  }
})

// 生成唯一ID
const generateId = () => {
  return Date.now() + Math.random()
}

// 固定的8个附件类型数据
const fixedTableData = ref([
  { id: 1, 附件类型: '科研奖励证书复印件', fileUrl: '' },
  { id: 2, 附件类型: '学术论文首页/著作首页、版权页复印件', fileUrl: '' },
  { id: 3, 附件类型: '知识产权受理书首页或授权证书复印件', fileUrl: '' },
  { id: 4, 附件类型: '制定标准/工法列表的首页复印件', fileUrl: '' },
  { id: 5, 附件类型: '新增纵向科研项目任务书首页复印件', fileUrl: '' },
  { id: 6, 附件类型: '科研成果转化合同首页、盖章页复印件', fileUrl: '' },
  { id: 7, 附件类型: '学术会议新闻网页复印件', fileUrl: '' },
  { id: 8, 附件类型: '采纳智库决策领导签字页复印件', fileUrl: '' }
])

// 自定义附件数据
const customTableData = ref([])

// 合并所有表格数据用于显示
const allTableData = computed(() => {
  return [...fixedTableData.value, ...customTableData.value]
})

// 预览模式数据
const previewTableAll = ref([])
const previewTableData = ref([
  { id: 1, 附件类型: '科研奖励证书复印件', 附件: '' },
  { id: 2, 附件类型: '学术论文首页/著作首页、版权页复印件', 附件: '' },
  { id: 3, 附件类型: '知识产权受理书首页或授权证书复印件', 附件: '' },
  { id: 4, 附件类型: '制定标准/工法列表的首页复印件', 附件: '' },
  { id: 5, 附件类型: '新增纵向科研项目任务书首页复印件', 附件: '' },
  { id: 6, 附件类型: '科研成果转化合同首页、盖章页复印件', 附件: '' },
  { id: 7, 附件类型: '学术会议新闻网页复印件', 附件: '' },
  { id: 8, 附件类型: '采纳智库决策领导签字页复印件', 附件: '' }
])
const previewCustomTableData = ref([])

const tableIndex = ref()

// 新增自定义行
const addCustomRow = () => {
  if (customTableData.value.length >= 5) {
    proxy.$modal.msgWarning('最多只能添加5条自定义附件')
    return
  }
  const newRow = {
    id: generateId(),
    附件类型: '',
    fileUrl: '',
    isEditing: true
  }
  customTableData.value.push(newRow)
}

// 处理附件名称输入框失去焦点
const handleTypeBlur = (row) => {
  row.isEditing = false
}

// 记录上传的行索引
const shangchuan = (index) => {
  tableIndex.value = index
}

// 预览模式：点击文件链接打开PDF
function handlePreviewFile(item) {
  const base64 = item.附件[0].fileData.replace('data:application/pdf;base64,', '')
  const binary = atob(base64)
  const len = binary.length
  const buffer = new Uint8Array(len)
  for (let i = 0; i < len; i++) {
    buffer[i] = binary.charCodeAt(i)
  }
  const blob = new Blob([buffer], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  window.open(url)
}

// 获取附件数据
async function getPreviewData() {
  try {
    const res = await getAnnualPerformanceAttrs({ appid: props.appid })
    if (res.code === 200) {
      setData(res.data)
    }
  } catch (error) {
    return
  }
}

// 设置附件数据
const setData = (data) => {
  if (!data) return

  if (props.isReadOnly) {
    // 预览模式
    previewTableData.value = [
      { id: 1, 附件类型: '科研奖励证书复印件', 附件: '' },
      { id: 2, 附件类型: '学术论文首页/著作首页、版权页复印件', 附件: '' },
      { id: 3, 附件类型: '知识产权受理书首页或授权证书复印件', 附件: '' },
      { id: 4, 附件类型: '制定标准/工法列表的首页复印件', 附件: '' },
      { id: 5, 附件类型: '新增纵向科研项目任务书首页复印件', 附件: '' },
      { id: 6, 附件类型: '科研成果转化合同首页、盖章页复印件', 附件: '' },
      { id: 7, 附件类型: '学术会议新闻网页复印件', 附件: '' },
      { id: 8, 附件类型: '采纳智库决策领导签字页复印件', 附件: '' }
    ]
    previewCustomTableData.value = []

    // 处理固定8条附件数据
    previewTableData.value = previewTableData.value.filter((item, index) => {
      const fieldName = `filedata${index + 1}`
      const fileData = data[fieldName]
      if (fileData && fileData !== '' && fileData !== null) {
        item.附件 = [{ fileData }]
        return true
      }
      return false
    })

    // 处理自定义附件数据
    if (data.filedata10 && typeof data.filedata10 === 'object') {
      const filedata10 = data.filedata10
      for (let i = 1; i <= 5; i++) {
        const typeKey = `附件类型${i}`
        const fileKey = `附件${i}`
        const typeValue = filedata10[typeKey]
        const fileData = filedata10[fileKey]
        if (fileData) {
          previewCustomTableData.value.push({
            id: generateId(),
            附件类型: typeValue,
            附件: [{ fileData }],
            isEditing: false
          })
        }
      }
    }

    previewTableAll.value = [...previewTableData.value, ...previewCustomTableData.value]
  } else {
    // 编辑模式
    fixedTableData.value.forEach((item, index) => {
      const fieldName = `filedata${index + 1}`
      const fileData = data[fieldName]
      item.fileUrl = (fileData && fileData !== '' && fileData !== null) ? fileData : ''
    })

    customTableData.value = []
    if (data.filedata10 && typeof data.filedata10 === 'object') {
      const filedata10 = data.filedata10
      for (let i = 1; i <= 5; i++) {
        const nameKey = `附件类型${i}`
        const fileKey = `附件${i}`
        const nameValue = filedata10[nameKey]
        const fileValue = filedata10[fileKey]

        if (nameValue || fileValue) {
          customTableData.value.push({
            id: generateId(),
            附件类型: nameValue || '',
            fileUrl: fileValue || '',
            isEditing: false
          })
        }
      }
    }
  }
}

// 上传附件
const handleChange = async (file, index) => {
  const isPDF = file.raw.type === 'application/pdf'
  if (file.raw.size > 500 * 1024) {
    proxy.$modal.msgError('文件大小不能超过500KB')
    return
  }
  if (isPDF) {
    try {
      const dataURL = await fileToDataURL(file.raw)
      if (index < 8) {
        fixedTableData.value[index].fileUrl = dataURL
      } else {
        customTableData.value[index - 8].fileUrl = dataURL
      }
    } catch (error) {
      proxy.$modal.msgError('文件转换失败')
    }
  } else {
    proxy.$modal.msgError('只能上传PDF文件！')
  }
}

const handleView = (row) => {
  const base64 = row.fileUrl.replace('data:application/pdf;base64,', '')
  const blob = base64ToBlobUrl(base64)
  window.open(blob)
}

const handleDownload = (row) => {
  const base64 = row.fileUrl.replace('data:application/pdf;base64,', '')
  const blob = base64ToBlob(base64)
  binaryViewDownload(blob, 'application/pdf', false, `${row.附件名称}.pdf`)
}

// 删除附件
const handleDelete = async (row, index) => {
  try {
    await proxy.$modal.confirm({ content: '您确定要删除吗？' })
    if (index < 8) {
      row.fileUrl = ''
    } else {
      customTableData.value.splice(index - 8, 1)
    }
  } catch (error) {
    return
  }
}

// 暂存
const submit = async () => {
  try {
    const appFiles = {}

    // 处理固定8条数据 (filedata1-filedata8)
    fixedTableData.value.forEach((item, index) => {
      const fieldName = `filedata${index + 1}`
      appFiles[fieldName] = item.fileUrl || ''
    })

    // 处理自定义附件数据
    const filedata9 = {}
    customTableData.value.forEach((item, index) => {
      const nameKey = `附件类型${index + 1}`
      const fileKey = `附件${index + 1}`
      filedata9[nameKey] = item.附件类型 || ''
      filedata9[fileKey] = item.fileUrl || ''
    })

    // 确保至少有5对字段
    for (let i = customTableData.value.length + 1; i <= 5; i++) {
      filedata9[`附件类型${i}`] = ''
      filedata9[`附件${i}`] = ''
    }

    appFiles.filedata10 = filedata9

    const res = await api18({
      appid: props.appid,
      batchid: history.state.batchid,
      appFiles
    })
    if (res.code === 200) {
      proxy.$modal.msgSuccess('暂存成功')
      getPreviewData()
    }
  } catch (error) {

  }
}

// 提交
const submit2 = async () => {
  try {
    const appFiles = {}

    fixedTableData.value.forEach((item, index) => {
      const fieldName = `filedata${index + 1}`
      appFiles[fieldName] = item.fileUrl || ''
    })

    const filedata9 = {}
    customTableData.value.forEach((item, index) => {
      const nameKey = `附件类型${index + 1}`
      const fileKey = `附件${index + 1}`
      filedata9[nameKey] = item.附件类型 || ''
      filedata9[fileKey] = item.fileUrl || ''
    })

    for (let i = customTableData.value.length + 1; i <= 5; i++) {
      filedata9[`附件类型${i}`] = ''
      filedata9[`附件${i}`] = ''
    }

    appFiles.filedata10 = filedata9

    const res = await api18({
      appid: props.appid,
      batchid: history.state.batchid,
      appFiles
    })
    if (res.code === 200) {
      proxy.$modal.msgSuccess('提交成功')
      getPreviewData()
    }
  } catch (error) {

  }
}


onMounted(() => {
  getPreviewData()
})


</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}


.custom-section {
  margin-top: 16px;
  margin-bottom: 16px;
}

.custom-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  font-weight: bold;
  color: #666;
}

.upload-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.notice {
  margin-top: 16px;
  color: #666;
}

.pagefooter {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 10px;
  box-sizing: border-box;
  z-index: 1000;
}
</style>
