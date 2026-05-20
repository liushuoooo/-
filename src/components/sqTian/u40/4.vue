<template>
  <div class="page-container">
    <h3 class="pagetitle">学校意见</h3>
    <div class="word-container">
      <h4>单位意见需包括以下两个方面的内容：</h4>
      <p>1.推荐资格审核。已对推荐人选者的思想政治、资格条件和科研诚信、师德师风等进行审查，符合申报条件，且所推荐团队的研究内容不涉密。</p>
      <p>2.配套支持方案。学校将给予项目入选者的配套支持方案（详见附表，可另附页）。</p>
      <div style="display: flex; justify-content: center">
        <p>
          学校名称（公章）：<br />
          法人代表（签字）：<br />
          年 月 日
        </p>
      </div>
    </div>
    <el-button type="success" size="small" style="margin-bottom: 10px" @click="download"> 下载单位意见表 </el-button>
    <AppAttrsUploader v-model="singleImg" :max-count="1" file-format="pdf" button-text="上传PDF" :filetype="14"
      :disabled="isReadOnly" />
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="success" size="small" @click="submit"> 提交本页 </el-button>
    </div>
  </div>
  <div class="watermark"></div>
</template>

<script setup>
import { api3, api20, api35 } from '@/api/sqs_tian'
import AppAttrsUploader from '@/components/AppAttrsUploader.vue'
const { proxy } = getCurrentInstance()
const props = defineProps({
  projectData: {
    type: Object,
    default: () => { }
  },
  appid: {
    type: Number,
    default: null
  },
  batchid: {
    type: Number,
    default: null
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['setData', 'goToPage', 'dataChanged', 'dataSaved', 'setReadOnly'])
const singleImg = ref([])
const submit = async () => {
  if (singleImg.value.length === 0) {
    proxy.$modal.msgError('请上传项目承诺书PDF文件')
    return
  }
  const obj = {
    appid: props.appid,
    batchid: props.batchid,
    appAttrs: singleImg.value
  }
  try {
    const res = await api20(obj)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('保存成功')
      getData()
    }
  } catch (error) {
    proxy.$modal.msgError('保存失败')
  }
}
const getData = async () => {
  try {
    const res = await api3({ appid: props.appid })
    if (res.code === 200) {
      emit('setData', res.data)
    }
  } catch (error) {
    proxy.$modal.msgError('获取申请书数据失败')
  }
}
const setData = (res) => {
  const { appAttrs } = res
  // 处理附件数据，确保数据格式正确
  if (appAttrs && appAttrs[13] && Array.isArray(appAttrs[13])) {
    singleImg.value = appAttrs[13]
  } else {
    singleImg.value = []
  }
}
const clearValidate = () => {
  nextTick(() => {
    const errorFields = document.querySelectorAll('.el-form-item.is-error')
    errorFields.forEach((field) => {
      field.classList.remove('is-error')
    })
    const errorMessages = document.querySelectorAll('.el-form-item__error')
    errorMessages.forEach((message) => {
      message.remove()
    })
  })
}
defineExpose({
  clearValidate,
  submit
})

const download = async () => {

  try {
    const res = await api35();
    if (res.code == 200) {
      const base64Data = res.data;
      const link = document.createElement("a");
      link.href = `data:application/pdf;base64,${base64Data}`;
      link.download = "学校意见.docx";
      link.click();
      document.body.removeChild(link);
      proxy.$modal.msgSuccess("下载成功");
    }
  } catch (error) {
    return
  }
}
onMounted(() => {
  setData(props.projectData)
})
</script>
<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}

.word-container {
  min-width: 500px;
  margin: 10px 0;
  padding: 10px;
  border-radius: 5px;
  border: 3px solid #ecf5ff;
}

.watermark {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  pointer-events: none;
  opacity: 0.5;
  transform: rotateZ(-45deg);
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="30" fill="rgba(0,0,0,0.1)">单位意见</text></svg>') repeat;
}

.preview-image {
  :deep(.el-image-viewer__wrapper) {
    .el-image-viewer__img {
      background: none;
      border: none;
    }
  }
}

p {
  font-size: 12px;
}
</style>
