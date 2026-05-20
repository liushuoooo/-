<template>
  <div class="page-container">
    <h3 class="pagetitle">附件目录</h3>
    <h4>备注：有合作协议必须上传合作双方单位盖章后的合作协议扫描件。</h4>
    <div class="pdf-upload">
      <UploadPdf v-model="fileLists" :disabled="isReadOnly" />
    </div>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="success" size="small" @click="submit"> 提交本页 </el-button>
      <el-button plain size="small" @click="close"> 关闭 </el-button>
    </div>
    <div v-if="isReadOnly" class="pagefooter">
      <el-button plain size="small" @click="close"> 关闭 </el-button>
    </div>
    <!-- PDF预览弹窗 -->
    <el-dialog v-model="previewVisible" title="PDF预览" width="80%">
      <iframe :src="previewUrl" style="width: 100%; height: 600px; border: none"></iframe>
    </el-dialog>
  </div>
</template>

<script setup>
import { ElMessage } from 'element-plus'
import { getTaskAssignmentDataScience, uploadTaskBookAttrsApi } from '@/api/platform/summary'
import UploadPdf from '@/components/UploadPdf.vue'
const props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
  },
  appid: {
    type: Number,
    default: null
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['setData', 'close'])
const previewVisible = ref(false)
const previewUrl = ref('')
const fileLists = ref([])
// 提交
async function submit() {
  try {
    const res = await uploadTaskBookAttrsApi({
      appid: props.appid,
      fileLists: fileLists.value
    })
    if (res.code === 200) {
      ElMessage.success('提交成功')
      await getData()
    }
  } catch (error) {
    ElMessage.error('提交失败')
  }
}
async function getData() {
  try {
    const res = await getTaskAssignmentDataScience({ appid: props.appid, tbStatus: history.state.tbStatus })
    if (res.code === 200) {
      emit('setData', res.data)
    }
  } catch (error) {}
}
function setData(res) {
  const { taskbookAttrs } = res
  if (taskbookAttrs?.length > 0) {
    fileLists.value = taskbookAttrs
  }
}
function close() {
  emit('close')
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
.dialog-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 10px;
  box-sizing: border-box;
  z-index: 1000;
}
</style>
