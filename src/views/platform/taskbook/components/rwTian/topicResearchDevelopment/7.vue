<template>
  <div>
    <div class="page-container">
      <h3 class="pagetitle">承诺条款</h3>
      <div class="word-container">
        <h4>签约各方在遵守河北省高等学校科学研究项目管理有关规定前提下，承诺如下。</h4>
        <h4>甲方：</h4>
        <ol>
          <li><p>负责对项目完成情况进行评估验收，协调解决项目执行中的重大问题。</p></li>
          <li><p>按任务书规定的拨款计划拨付乙方科研经费。</p></li>
          <li><p>对于不能恰当履行任务书义务的乙方，应通报批评，并视情况终止或撤消项目。此款将作为对承担单位和项目负责人信誉评估的重要依据。</p></li>
        </ol>
        <h4>乙方：</h4>
        <ol>
          <li><p>落实项目任务书约定的自筹经费及有关匹配条件，保证项目实施所必需的场所、仪器、设备等支撑条件。</p></li>
          <li><p>项目实施期内，按要求向甲方上报执行情况和相关材料，逾期不报，甲方有权终止或撤消项目。</p></li>
          <li>
            <p>
              严格按照《河北省高等学校科学研究项目管理办法》及本任务书等要求使用专项经费，对专项经费及单位自筹经费单独记账、单独核算，并接受财政、审计等部门的监督和检查。
            </p>
          </li>
          <li>
            <p>按《河北省高等学校科学研究项目管理办法》和任务书要求完成省教育厅下达的计划任务，接受省教育厅及其授权或委托机构的监督和评估。</p>
          </li>
          <li><p>项目实行验收结题制，应在任务书规定执行期结束后3个月内提出验收申请，6个月内完成验收。项目验收后向甲方上报验收证书。</p></li>
        </ol>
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
const emit = defineEmits(['close'])
const singleImg = ref([])
const setData = (res) => {
  const { appAttrs } = res
  // 处理附件数据，确保数据格式正确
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
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="30" fill="rgba(0,0,0,0.1)">承诺条款</text></svg>')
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
