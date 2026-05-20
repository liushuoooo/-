<template>
  <div>
    <div class="page-container">
      <h3 class="pagetitle">任务书签订各方签章</h3>
      <div class="word-container">
        <h4>甲方：河北省教育厅（科研专用章）</h4>
        <div>
          <span>负责人签章：</span>
          <span style="margin-left: 16%;">日期：</span>
        </div>
        <br>
        <br>
        <br>
        <h4>乙方 (承担单位) : （公章）</h4>
        <br>
        <p style="text-indent: 2em;">
          本单位同意承担河北省高等学校科学研究项目，严格履行法人负责制，为项目实施提供保障条件，严格遵守科研项目管理、财务管理等相关规定，严格落实科研诚信有关要求。
        </p>
        <br>
        <br>
        <div>
          <span>所在单位负责人签章：</span>
          <span style="margin-left: 16%;">日期：</span>
        </div>
        <br>
        <h4>(首席专家) ：</h4>
        <p style="text-indent: 2em;">
          本人保证严格按照任务书填写内容，认真履行项目负责人职责，严格遵守科研项目管理、财务管理等相关规定，积极组织开展研究工作，按时完成研究计划，按要求及时报送过程管理和验收有关资料，并接受检查。遵守学术道德和科研诚信要求，及时报告变更情况。如有违反，本人将承担相关责任。
        </p>
        <br>
        <br>
        <div>
          <span>首席专家签字：</span>
          <span style="margin-left: 10%;">日期：</span>
        </div>
        <br>
        <h4>合作单位:（公章）</h4>
      </div>
      <div class="pagefooter">
        <el-button plain size="small" @click="close"> 关闭 </el-button>
      </div>
    </div>
    <div class="watermark"></div>
  </div>
</template>

<script setup>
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
let emit = defineEmits(['close'])
let singleImg = ref([])
const setData = (res) => {
  const { appAttrs } = res
  if (appAttrs && appAttrs[13] && Array.isArray(appAttrs[13])) {
    singleImg.value = appAttrs[13]
  } else {
    singleImg.value = []
  }
}
const close = () => {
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

.word-container {
  min-width: 500px;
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
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="30" fill="rgba(0,0,0,0.1)">任务书签订</text></svg>')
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
