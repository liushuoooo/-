<template>
  <div class="page-container">
    <h3 class="pagetitle">附件</h3>
    <!-- 编辑态 -->
    <div v-if="!isReadOnly">
      <el-table :data="mergedRows" border>
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column label="附件名称" align="center" prop="label" />
        <el-table-column label="附件说明" align="left">
          <template #default="{ row }">
            {{ row.desc }}
          </template>
        </el-table-column>
        <el-table-column label="附件" align="center" width="420">
          <template #default="{ row }">
            <!-- 自定义附件行：使用自定义附件逻辑 -->
            <template v-if="row.key === 'custom'">
              <template v-if="customFiles[row.attachmentIndex] && customFiles[row.attachmentIndex].isStamp">
                <div class="upload-info">
                  <span class="uploaded-tag">已上传</span>
                  <el-link type="primary" @click="handleView(customFiles[row.attachmentIndex])">查看附件</el-link>
                  <el-link type="danger" @click="handleCustomDelete(customFiles[row.attachmentIndex])">删除</el-link>
                </div>
              </template>
              <template v-else>
                <el-button type="primary" size="small" plain
                  @click="handleCustomEdit(customFiles[row.attachmentIndex] || { filename: row.label })">
                  选择文件
                </el-button>
              </template>
            </template>
            <!-- 固定附件行：沿用原有上传逻辑 -->
            <template v-else>
              <template v-if="attachments[row.key][row.attachmentIndex].hasFile">
                <div class="upload-info">
                  <span class="uploaded-tag">已上传</span>
                  <el-link type="primary" @click="handleView(attachments[row.key][row.attachmentIndex])">查看附件</el-link>
                  <el-link type="danger" @click="handleDelete(row.key, row.attachmentIndex)">删除</el-link>
                </div>
              </template>
              <template v-else>
                <el-upload :auto-upload="false" :show-file-list="false" :limit="1" accept=".pdf"
                  :on-change="(file) => handleUploadChange(file, row.key, row.attachmentIndex)">
                  <el-button type="primary" size="small" plain>选择文件</el-button>
                </el-upload>
              </template>
            </template>
          </template>
        </el-table-column>
      </el-table>
      <el-button type="primary" size="small" style="margin-top: 10px" @click="handleCustomAdd">
        新增附件 / 佐证材料
      </el-button>
    </div>
    <!-- 只读态 -->
    <div v-else>
      <template v-for="(item, index) in allFileView" :key="item.filetype || index">
        <h3 @click="handleView(item)" style="cursor: pointer;width: fit-content; color: #666;">{{ index +
          1 }}.&nbsp;&nbsp;{{ item.label }}</h3>
      </template>
    </div>
    <!-- 自定义附件上传/编辑弹窗 -->
    <el-dialog v-model="showUploadDialog" title="上传文件" class="acceptance-upload-dialog" width="50%"
      @close="handleCustomCancel">
      <el-form ref="fileFormRef" :label-width="'120px'" label-position="left" :model="fileFormData" :rules="fileRules">
        <el-form-item prop="filename" label="附件名称">
          <el-input v-model="fileFormData.filename" />
        </el-form-item>
        <el-form-item label="附件文件">
          <el-upload v-model:file-list="fileFormData.fileList" :auto-upload="false" :limit="1"
            :on-change="handleCustomChange" accept=".pdf">
            <el-button type="primary">选择文件</el-button>
          </el-upload>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="handleCustomCancel">取消</el-button>
        <el-button type="primary" plain @click="handleCustomSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { getApprovalFormApi, saveApprovalFormApi, deleteApprovalFormApi } from '@/api/platform/checkcert'
import { binaryViewDownload, fileToDataURL } from '@/utils/ruoyi'

const props = defineProps({
  projectData: {
    type: Object,
    default: () => ({})
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['getData'])
const { proxy } = getCurrentInstance()

const attachmentConfigs = [
  {
    key: 'reviewForms',
    label: '验收函审表',
    desc: '函审的项目需要上传五份函审意见',
    baseType: '验收函审表',
    maxCount: 5
  },
  {
    key: 'expertSign',
    label: '专家签到表',
    desc: '会审项目上传一份',
    baseType: '专家签到表',
    maxCount: 1
  },
  {
    key: 'acceptanceOpinion',
    label: '验收意见',
    desc: '所有项目均需上传组长签字的验收总意见一份',
    baseType: '验收意见',
    maxCount: 1
  }
]
// 每一类附件下的具体文件列表
const attachments = ref({})

// 表格行数据：将“验收函审表”拆成 5 行
const tableRows = computed(() => {
  const rows = []
  attachmentConfigs.forEach((cfg) => {
    if (cfg.key === 'reviewForms') {
      for (let i = 0; i < cfg.maxCount; i++) {
        rows.push({
          ...cfg,
          // 验收函审表1-5
          label: `${cfg.label}${i + 1}`,
          attachmentIndex: i
        })
      }
    } else {
      rows.push({
        ...cfg,
        attachmentIndex: 0
      })
    }
  })
  return rows
})

const fileDataView = computed(() => {
  const list = []
  attachmentConfigs.forEach((cfg) => {
    const arr = attachments.value[cfg.key] || []
    arr.forEach((item) => {
      if (item.hasFile) {
        let label = item.filetype
        if (cfg.key === 'reviewForms') {
          // 第一份 filetype 为「验收函审表」，展示为「验收函审表1」
          label = item.filetype === cfg.baseType ? `${cfg.label}1` : item.filetype
        } else {
          // 专家签到表、验收意见：去掉 filetype 中的（2）（3）等后缀，只显示配置的 label
          label = cfg.label
        }
        list.push({
          filetype: item.filetype,
          label,
          desc: cfg.desc
        })
      }
    })
  })
  return list
})
// 自定义附件（不在固定配置里的附件）
const customFiles = ref([])
const showUploadDialog = ref(false)
const fileFormRef = ref()
const fileFormData = ref({})
const fileRules = {
  filename: [{ required: true, message: '请输入附件名称', trigger: 'blur' }]
}

// 一个表格中合并展示固定附件 + 自定义附件
const mergedRows = computed(() => {
  const rows = [...tableRows.value]
  customFiles.value.forEach((item, index) => {
    rows.push({
      key: 'custom',
      label: item.filename || item.filetype,
      desc: '',
      attachmentIndex: index
    })
  })
  return rows
})

// 只读态下，将固定附件与自定义附件一起展示
const customFilesView = computed(() =>
  customFiles.value
    .filter((item) => item.isStamp)
    .map((item) => ({
      filetype: item.filetype,
      label: item.filename || item.filetype,
      desc: ''
    }))
)
const allFileView = computed(() => [...fileDataView.value, ...customFilesView.value])

// 生成不重复的 filetype
function getNextFiletype(configKey) {
  const cfg = attachmentConfigs.find((c) => c.key === configKey)
  if (!cfg) return ''
  const existing = (attachments.value[configKey] || []).map((item) => item.filetype)
  let index = 1
  while (true) {
    // 验收函审表 2~5 使用“验收函审表2-5”的命名
    const name =
      cfg.key === 'reviewForms'
        ? index === 1
          ? cfg.baseType
          : `${cfg.baseType}${index}`
        : index === 1
          ? cfg.baseType
          : `${cfg.baseType}（${index}）`
    if (!existing.includes(name)) return name
    index++
  }
}

function initEmptyRows() {
  attachmentConfigs.forEach((cfg) => {
    if (!attachments.value[cfg.key] || attachments.value[cfg.key].length === 0) {
      if (cfg.key === 'reviewForms') {
        const list = []
        for (let i = 1; i <= cfg.maxCount; i++) {
          const name = i === 1 ? cfg.baseType : `${cfg.baseType}${i}`
          list.push({
            filetype: name,
            hasFile: false
          })
        }
        attachments.value[cfg.key] = list
      } else {
        attachments.value[cfg.key] = [
          {
            filetype: getNextFiletype(cfg.key),
            hasFile: false
          }
        ]
      }
    }
  })
}

// 上传文件
async function handleUploadChange(file, configKey, idx) {
  try {
    const raw = file.raw
    if (!raw) return
    const isPdf = raw.type === 'application/pdf'
    if (!isPdf) {
      proxy.$modal.msgWarning('只能上传 PDF 文件！')
      return
    }
    const isFileSizeOver = raw.size > 20 * 1024 * 1024
    if (isFileSizeOver) {
      proxy.$modal.msgWarning('文件大小不能超过 20MB')
      return
    }
    const dataURL = await fileToDataURL(raw)
    const current = attachments.value[configKey][idx]
    const payload = {
      acceptancecertid: props.projectData.acceptancesummary?.acceptancecertid,
      filedata: dataURL,
      filetype: current.filetype
    }
    const res = await saveApprovalFormApi(payload)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('上传成功')
      current.hasFile = true
      emit('getData')
    }
  } catch (error) { }
}

// 查看图片
async function handleView(item) {
  try {
    const res = await getApprovalFormApi({
      acceptancecertid: props.projectData.acceptancesummary?.acceptancecertid,
      filetype: item.filetype
    })
    binaryViewDownload(res.data, 'application/pdf')
  } catch (error) { }
}

// 删除单个附件
function handleDelete(configKey, idx) {
  const list = attachments.value[configKey]
  const item = list[idx]
  if (!item || !item.hasFile) {
    return
  }
  proxy.$modal
    .confirm({ content: '确定删除该附件吗？' })
    .then(async () => {
      try {
        const res = await deleteApprovalFormApi({
          acceptancecertid: props.projectData.acceptancesummary?.acceptancecertid,
          filetype: item.filetype
        })
        if (res.code === 200) {
          proxy.$modal.msgSuccess('删除成功')
          item.hasFile = false
          emit('getData')
        }
      } catch (error) { }
    })
    .catch(() => { })
}

// ---------- 自定义附件逻辑 ----------
const isEditWithExistingFile = () =>
  fileFormData.value.isStamp && !fileFormData.value.fileList?.[0]?.raw

function handleCustomAdd() {
  fileFormData.value = {
    id: undefined,
    filename: '',
    fileList: [],
    isStamp: false,
    originalFiletype: ''
  }
  showUploadDialog.value = true
}

function handleCustomEdit(row) {
  fileFormData.value = {
    ...row,
    filename: row.filename || row.filetype,
    fileList: [],
    originalFiletype: row.filetype
  }
  if (row.isStamp) {
    fileFormData.value.fileList = [{ name: '附件' }]
  }
  showUploadDialog.value = true
}

function handleCustomDelete(row) {
  if (!row || !row.filetype) return
  proxy.$modal
    .confirm({ content: '确定删除该附件吗？' })
    .then(async () => {
      try {
        const res = await deleteApprovalFormApi({
          acceptancecertid: props.projectData.acceptancesummary?.acceptancecertid,
          filetype: row.filetype
        })
        if (res.code === 200) {
          proxy.$modal.msgSuccess('删除成功')
          emit('getData')
        }
      } catch (error) { }
    })
    .catch(() => { })
}

async function handleCustomSave() {
  try {
    if (!fileFormRef.value) return
    await fileFormRef.value.validateField('filename')
    let dataURL = ''
    const renameOnly = isEditWithExistingFile()
    if (renameOnly) {
      const res = await getApprovalFormApi({
        acceptancecertid: props.projectData.acceptancesummary?.acceptancecertid,
        filetype: fileFormData.value.originalFiletype
      })
      dataURL = await fileToDataURL(res.data)
      if (fileFormData.value.originalFiletype !== fileFormData.value.filename) {
        await deleteApprovalFormApi({
          acceptancecertid: props.projectData.acceptancesummary?.acceptancecertid,
          filetype: fileFormData.value.originalFiletype
        })
      }
    } else if (fileFormData.value.fileList?.[0]?.raw) {
      dataURL = await fileToDataURL(fileFormData.value.fileList[0].raw)
    }
    const payload = {
      acceptancecertid: props.projectData.acceptancesummary?.acceptancecertid,
      filedata: dataURL,
      filetype: fileFormData.value.filename,
      id: fileFormData.value.id
    }
    const res = await saveApprovalFormApi(payload)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('保存成功')
      emit('getData')
    }
    showUploadDialog.value = false
    fileFormData.value = {}
  } catch (error) { }
}

function handleCustomChange(file) {
  const raw = file.raw
  if (!raw) return
  const isPdf = raw.type === 'application/pdf'
  if (!isPdf) {
    proxy.$modal.msgWarning('只能上传 PDF 文件！')
    return
  }
  const isFileSizeOver = raw.size > 20 * 1024 * 1024
  if (isFileSizeOver) {
    proxy.$modal.msgWarning('文件大小不能超过 20MB')
    return
  }
  fileFormData.value.fileList = [file]
  fileFormRef.value?.clearValidate('fileList')
}

function handleCustomCancel() {
  showUploadDialog.value = false
  if (fileFormRef.value) {
    fileFormRef.value.clearValidate()
  }
  fileFormData.value = {}
}

function setData(res) {
  const { files = [] } = res
  const grouped = {}
  attachmentConfigs.forEach((cfg) => {
    grouped[cfg.key] = []
  })
  const otherFiles = []
  files.forEach((f) => {
    const cfg = attachmentConfigs.find(
      (c) => f.filetype && f.filetype.startsWith(c.baseType)
    )
    if (!cfg) {
      otherFiles.push(f)
    } else {
      grouped[cfg.key].push({
        filetype: f.filetype,
        hasFile: !!f.fileurl
      })
    }
  })
  attachmentConfigs.forEach((cfg) => {
    const rows = grouped[cfg.key] || []
    if (cfg.key === 'reviewForms') {
      // 固定展示 1~5 行“验收函审表”，空位使用“验收函审表2-5”命名
      if (!rows.length) {
        const fixedRows = []
        for (let i = 1; i <= cfg.maxCount; i++) {
          const name = i === 1 ? cfg.baseType : `${cfg.baseType}${i}`
          fixedRows.push({
            filetype: name,
            hasFile: false
          })
        }
        attachments.value[cfg.key] = fixedRows
      } else {
        const existingMap = new Map()
        rows.forEach((r) => {
          existingMap.set(r.filetype, r)
        })
        const usedKeys = new Set()
        const fixedRows = []
        for (let i = 1; i <= cfg.maxCount; i++) {
          // 每一行优先匹配自己对应的 filetype，且同一条后端记录只使用一次
          const candidates = []
          if (i === 1) {
            candidates.push(cfg.baseType)
          }
          candidates.push(`${cfg.baseType}${i}`)
          candidates.push(`${cfg.baseType}（${i}）`)
          let matchedRow = null
          for (const key of candidates) {
            if (existingMap.has(key) && !usedKeys.has(key)) {
              matchedRow = existingMap.get(key)
              usedKeys.add(key)
              break
            }
          }
          if (matchedRow) {
            fixedRows.push(matchedRow)
          } else {
            const name = i === 1 ? cfg.baseType : `${cfg.baseType}${i}`
            fixedRows.push({
              filetype: name,
              hasFile: false
            })
          }
        }
        attachments.value[cfg.key] = fixedRows
      }
    } else {
      attachments.value[cfg.key] =
        rows && rows.length
          ? rows
          : [
            {
              filetype: getNextFiletype(cfg.key),
              hasFile: false
            }
          ]
    }
  })
  // 处理自定义附件
  customFiles.value = otherFiles.map((f) => ({
    filename: f.filetype,
    filetype: f.filetype,
    isStamp: !!f.fileurl,
    fileurl: f.fileurl,
    id: f.id
  }))
}

watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      setData(newVal)
    } else {
      initEmptyRows()
    }
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}

.upload-info {
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.uploaded-tag {
  font-size: 12px;
  color: #67c23a;
}

.row-actions {
  margin-top: 4px;
  display: flex;
  gap: 8px;
}
</style>
