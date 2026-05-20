<template>
  <div class="page-container">
    <h3 class="pagetitle">验收专家名单</h3>
    <el-form v-if="!isReadOnly" :model="formData" label-width="auto">
      <el-table :data="tableData" style="margin-bottom: 20px;">
        <el-table-column label="序号" type="index" width="50" align="center" />
        <el-table-column label="姓名" prop="realname" align="center">
        </el-table-column>
        <el-table-column label="工作单位" prop="unit" align="center">
        </el-table-column>
        <el-table-column label="所学专业" prop="major" align="center">
          <template #default="scope">
            <el-input v-model="scope.row.major" :disabled="isReadOnly" />
          </template>
        </el-table-column>
        <el-table-column label="现从事学科" prop="subjects" align="center">
        </el-table-column>
        <el-table-column label="职务/职称" prop="position" align="center">
        </el-table-column>
        <el-table-column label="专家类型" prop="classification" align="center">
        </el-table-column>
        <el-table-column label="本人签名" prop="signature" align="center">
          <template #default="scope">
            <div class="base64-uploader"
              :class="{ 'has-file': (signatureFileListMap[scope.$index] || []).length >= 1 }">
              <el-upload v-model:file-list="signatureFileListMap[scope.$index]" list-type="picture-card"
                :before-upload="(file) => onSignatureBeforeUpload(file, scope.$index)" accept=".jpg,.jpeg,.png"
                :limit="1" :auto-upload="false" :on-change="(file) => handleSignatureChange(file, scope.$index)">
                <template #file="{ file }">
                  <div class="signature-card">
                    <div class="signature-card__img-wrap">
                      <el-image class="signature-card__img" :src="file.url"
                        :preview-src-list="file.url ? [file.url] : []" :preview-teleported="true"
                        :hide-on-click-modal="true" />
                    </div>
                    <span class="signature-card__actions">
                      <span class="signature-card__action" title="下载" @click.stop="handleSignatureDownload(file)">
                        <el-icon>
                          <Download />
                        </el-icon>
                      </span>
                      <span class="signature-card__action" title="删除"
                        @click.stop="handleSignatureRemove(file, scope.$index)">
                        <el-icon>
                          <Delete />
                        </el-icon>
                      </span>
                    </span>
                  </div>
                </template>
                <template #default>
                  <el-button v-if="!(signatureFileListMap[scope.$index] && signatureFileListMap[scope.$index].length)"
                    type="primary" plain>
                    上传签名
                  </el-button>
                </template>
              </el-upload>
            </div>
          </template>
        </el-table-column>
      </el-table>
      <h3 class="pagetitle">验收意见</h3>
      <el-form-item prop="expertscomments">
        <el-input v-model="formData.expertscomments" type="textarea" :disabled="isReadOnly" maxlength="1000"
          show-word-limit :rows="8" />
      </el-form-item>
    </el-form>
    <div v-else>
      <el-table :data="tableData" style="margin-bottom: 20px;">
        <el-table-column label="姓名" prop="realname" align="center" />
        <el-table-column label="工作单位" prop="unit" align="center" />
        <el-table-column label="所学专业" prop="major" align="center" />
        <el-table-column label="现从事学科" prop="subjects" align="center" />
        <el-table-column label="职务/职称" prop="position" align="center" />
        <el-table-column label="专家类型" prop="classification" align="center" />
        <el-table-column label="本人签名" prop="signature" align="center">
          <template #default="scope">
            <div v-if="scope.row.signature" class="readonly-signature">
              <el-image class="signature-card__img" style="width: 112px; height: 64px" :src="scope.row.signature"
                :preview-src-list="[scope.row.signature]" :preview-teleported="true" :hide-on-click-modal="true" />
            </div>
          </template>
        </el-table-column>
      </el-table>
      <h3 class="pagetitle">验收意见</h3>
      {{ formData.expertscomments }}
    </div>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit('暂存')">暂存</el-button>
      <el-button type="success" size="small" @click="submit()">保存</el-button>
    </div>
  </div>
</template>

<script setup>
import { saveExpertsApi } from '@/api/platform/checkcert'
import { Download, Delete } from '@element-plus/icons-vue'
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
const tableData = ref(Array.from({ length: 5 }, () => ({})))
const signatureFileListMap = ref({})

const MAX_SIGNATURE_SIZE_KB = 500

async function submit(flag = '保存') {
  try {
    // 保存时校验：所学专业、本人签名需填写完整
    if (flag === '保存') {
      const rows = tableData.value
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i]
        const hasEducation = row.major != null
        const hasSignature = row.signature != null && row.signature.length > 0
        if (!hasEducation || !hasSignature) {
          proxy.$modal.msgWarning('请完善验收专家名单：每位专家的"所学专业"和"本人签名"均需填写完整。')
          return
        }
      }
      if (formData.value.expertscomments == null || formData.value.expertscomments == undefined) {
        proxy.$modal.msgWarning('请填写验收意见')
        return
      }
    }
    // 提交时 signature 只传字符串（Base64Uploader 可能绑定的为数组）
    const experts = tableData.value.map((row) => ({
      ...row,
      signature: Array.isArray(row.signature) ? (row.signature[0] ?? '') : (row.signature ?? ''),
    }))
    const obj = {
      appid: history.state.appid,
      experts,
      expertscomments: formData.value.expertscomments,
    }
    const res = await saveExpertsApi(obj)
    if (res.code === 200) {
      proxy.$modal.msgSuccess(flag + '成功')
      emit('getData')
    }
  } catch (error) { }
}
function handleSignatureDownload(file) {
  const link = document.createElement('a')
  link.href = file.url
  link.download = file.name
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
async function handleSignatureChange(uploadFile, rowIndex) {
  if (uploadFile.status === 'ready') {
    try {
      const result = await onSignatureBeforeUpload(uploadFile.raw, rowIndex)
      if (result === false) {
        const list = signatureFileListMap.value[rowIndex] || []
        const index = list.findIndex((f) => f.uid === uploadFile.uid)
        if (index !== -1) {
          list.splice(index, 1)
        }
      }
    } catch (error) {
      const list = signatureFileListMap.value[rowIndex] || []
      const index = list.findIndex((f) => f.uid === uploadFile.uid)
      if (index !== -1) {
        list.splice(index, 1)
      }
    }
  }
}
function onSignatureBeforeUpload(file, rowIndex) {
  return new Promise((resolve) => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png']
    const isAllowedType = allowedTypes.includes(file.type)
    const isLtSize = file.size / 1024 <= MAX_SIGNATURE_SIZE_KB
    if (!isAllowedType) {
      proxy.$modal.msgError('只能上传 JPG、JPEG、PNG 格式图片')
      resolve(false)
      return
    }
    if (!isLtSize) {
      proxy.$modal.msgError(`"${file.name}" 超过 ${MAX_SIGNATURE_SIZE_KB}KB`)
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
      signatureFileListMap.value[rowIndex] = [uploadFile]
      if (tableData.value[rowIndex]) {
        tableData.value[rowIndex].signature = base64
      }
      resolve(true)
    }
    reader.onerror = () => {
      resolve(false)
    }
    reader.readAsDataURL(file)
  })
}
function handleSignatureRemove(file, rowIndex) {
  proxy.$modal
    .confirm({ content: '确定要删除该图片吗？' })
    .then(() => {
      signatureFileListMap.value[rowIndex] = []
      if (tableData.value[rowIndex]) {
        tableData.value[rowIndex].signature = ''
      }
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => { })
}
// 设置申请书数据
function setData(res) {
  const { acceptancesummary } = res
  if (res.experts?.length > 0) {
    if (props.isReadOnly) {
      // 只读模式：过滤掉所有字段都为空的行
      tableData.value = res.experts.filter(
        (row) =>
          row.realname ||
          row.unit ||
          row.subjects ||
          row.position ||
          row.classification ||
          row.signature
      ).map(item => {
        return {
          ...item,
          signature: item.signature ? `data:image/png;base64,${item.signature}` : ''
        }
      });
    } else {
      // 非只读模式：直接赋值
      tableData.value = res.experts.map(item => ({
        ...item,
        signature: item.signature ? `data:image/png;base64,${item.signature}` : ''
      }));
    }
  } else {
    // 如果没有专家数据，清空表格
    tableData.value = [];
  }
  formData.value.expertscomments = acceptancesummary.expertscomments
}
watch(
  tableData,
  (rows) => {
    rows.forEach((row, index) => {
      const val = row.signature
      if (val) {
        signatureFileListMap.value[index] = [
          {
            name: `image_${index + 1}.jpg`,
            status: 'success',
            percentage: 100,
            uid: Date.now() + index,
            url: val
          }
        ]
      } else {
        signatureFileListMap.value[index] = []
      }
    })
  },
  { immediate: true }
)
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

/* 签名上传样式，来自 Base64Uploader */
.base64-uploader {
  display: inline-block;
}

.signature-card {
  width: 100%;
  height: 100%;
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  background: #fafbfc;
  display: flex;
  align-items: center;
  justify-content: center;
}

.signature-card__img-wrap {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  box-sizing: border-box;
}

.signature-card__img-wrap :deep(.el-image) {
  width: 100%;
  height: 100%;
  cursor: pointer;
  display: block;
}

.signature-card__img-wrap :deep(.el-image__inner) {
  width: 100%;
  height: 100%;
  object-fit: fill;
}

.signature-card__actions {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 28px;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  opacity: 0;
  transition: opacity 0.2s;
}

.signature-card:hover .signature-card__actions {
  opacity: 1;
}

.signature-card__action {
  color: #fff;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
  border-radius: 4px;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
}

.base64-uploader :deep(.el-upload-list) {
  .el-upload-list__item {
    width: 112px;
    height: 64px;
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid #e4e7ed;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
  }

  .el-upload-list__item>div {
    width: 100%;
    height: 100%;
  }

  .el-upload--picture-card {
    width: 112px;
    height: 64px;
    border-radius: 8px;

    .el-button {
      width: 100%;
      height: 100%;
      font-size: 13px;
      margin: 0;
    }
  }
}

.base64-uploader.has-file :deep(.el-upload--picture-card) {
  display: none;
}
</style>
