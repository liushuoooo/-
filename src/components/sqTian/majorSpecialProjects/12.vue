<template>
  <div class="page-container">
    <h3 class="pagetitle">项目承诺书</h3>
    <div class="word-container">
      <h4>项目负责人科研诚信承诺</h4>
      <p>
        本人保证项目申请书填报内容的真实性和准确性，不存在任何知识产权问题。若获准立项，
        本人将严格按照本表填写内容，认真履行项目负责人职责，积极组织开展研究工作，按时完成研究计划，
        按要求及时报送有关材料并接受检查。本人承诺项目组成员全部知晓并同意作为该项目参与人，
        且所填个人信息真实有效。遵守科学道德和科研诚信要求，严格执行省教育厅关于科研项目管理的各项规定， 如有违反，本人将承担相关责任。
      </p>
      <h4>项目依托单位及合作单位承诺</h4>
      <p>
        已按照省教育厅有关科研项目管理办法与项目申报要求对项目申请人的资格及项目申请书内容进行了审核，
        申请书内容属实，同意上报。项目如获资助，我单位将根据项目申请书内容，落实项目研究所需条件，
        并按照省教育厅有关科研项目管理办法的规定，认真履行项目承担单位的管理职责。
      </p>
      <div style="display: flex; justify-content: space-evenly">
        <p>
          负责人签章：<br />
          学校公章<br />
          20 年 月 日
        </p>
        <p>
          负责人签章：<br />
          合作单位公章<br />
          20 年 月 日
        </p>
      </div>
    </div>
    <el-button type="success" size="small" style="margin-bottom: 10px" @click="download"> 下载承诺信息表 </el-button>
    <AppAttrsUploader v-model="singleImg" :max-count="1" file-format="pdf" button-text="上传PDF" :filetype="14" :disabled="isReadOnly" />
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="success" size="small" @click="submit"> 提交本页 </el-button>
      <el-button plain size="small" @click="close"> 关闭 </el-button>
    </div>
    <div v-if="isReadOnly" class="pagefooter">
      <el-button plain size="small" @click="close"> 关闭 </el-button>
    </div>
  </div>
  <div class="watermark"></div>
</template>

<script setup>
import { api3, api20, api34 } from '@/api/sqs_tian'
import { ElMessage } from 'element-plus'
import AppAttrsUploader from '@/components/AppAttrsUploader.vue'
const { proxy } = getCurrentInstance()
let props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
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
  },
  num: {
    type: Number,
    default: null
  }
})
let emit = defineEmits(['setData', 'close', 'goToPage', 'dataChanged', 'dataSaved','setReadOnly'])
let singleImg = ref([])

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
      ElMessage.success('保存成功')
      getData()
    } else {
      ElMessage.error(res.Message)
    }
  } catch (error) {
    ElMessage.error('保存失败')
  }
}
const getData = async () => {
  try {
    const res = await api3({ appid: props.appid })
    if (res.code === 200) {
      emit('setData', res.data)
    } else {
      ElMessage.error(res.Message)
    }
  } catch (error) {
    ElMessage.error('获取申请书数据失败')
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
const close = () => {
  emit('close')
}
defineExpose({
  clearValidate,
  submit
})

const download = async () => {
  
  try {
    const res = await api34()
    if (res.code == 200) {
      const base64Data = res.data
      const link = document.createElement('a')
      link.href = `data:application/pdf;base64,${base64Data}`
      link.download = '项目承诺书.docx'
      link.click()
      document.body.removeChild(link)
      ElMessage.success('下载成功')
    } else {
      ElMessage.warning(res.Message)
    }
  } catch (error) {
    console.error('下载失败:', error)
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
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="30" fill="rgba(0,0,0,0.1)">承诺书</text></svg>')
    repeat;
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
