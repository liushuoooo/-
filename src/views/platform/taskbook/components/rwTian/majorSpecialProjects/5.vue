<template>
  <div class="sub-project-container">
    <h3 class="pagetitle">项目组成员</h3>
    <template v-for="section in sections" :key="section">
      <div class="section-title">
        <span>
          {{ section.title }}
        </span>
      </div>
      <Table :showIndex="true" :stripe="true" :tableData="section.tableData" :tableConfig="section.tableConfig"> </Table>
    </template>
    <div class="pagefooter">
      <el-button plain size="small" @click="() => emit('close')"> 关闭 </el-button>
    </div>
  </div>
</template>

<script setup>
import Table from '@/components/CustomTable/index.vue'
const props = defineProps({
  projectData: {
    type: Object,
    default: () => ({})
  }
})
const emit = defineEmits(['close'])
const sections = ref([])
function convertAppAttrs(appAttrs) {
  if (!appAttrs || !Array.isArray(appAttrs)) {
    return []
  }
  return appAttrs.map((item) => {
    // 如果是字符串（旧格式），转换为新格式
    if (typeof item === 'string') {
      return {
        filetype: 15,
        filename: 'signature.jpg',
        filedata: item
      }
    }
    // 如果已经是对象格式，直接返回
    return item
  })
}
// 初始化 sections
// 项目成员表格配置
const MEMBER_TABLE_CONFIG = [
  { prop: 'name', label: '姓名' },
  { prop: 'gender', label: '性别' },
  { prop: 'age', label: '年龄' },
  { prop: 'idnumber', label: '证件号码' },
  { prop: 'wokunits', label: '所在单位' },
  { prop: 'protitle', label: '职称' },
  { prop: 'degree', label: '学位' },
  { prop: 'researchdirection', label: '研究方向' },
  { prop: 'undertakework', label: '承担任务' },
  { prop: 'appAttrs', label: '本人签名', type: 'img', width: '150px' },
]
function initializeSections(appSubtopics) {
  let title
  sections.value = appSubtopics?.map((subtopic) => {
    subtopic.name == null ? (title = '子课题') : (title = `子课题: ${subtopic.name}`)
    return {
      title,
      tableData: [],
      tableConfig: MEMBER_TABLE_CONFIG
    }
  })
}
function setData(res) {
  const { projectmembers, appAttrs } = res
  // 处理项目成员数据
  if (projectmembers?.length) {
    projectmembers.forEach((member, index) => {
      // 转换 appAttrs 数据格式
      if (member.appAttrs) {
        member.appAttrs = convertAppAttrs(member.appAttrs)
      }
      // 确保 sections.value[index] 存在再赋值
      if (sections.value[index]) {
        sections.value[index].tableData = member
      }
    })
  }
  // 处理附件数据
  if (appAttrs && appAttrs[14]) {
    const signatureAttrs = appAttrs[14]
    // 将签名附件分配给对应的成员
    let signatureIndex = 0
    sections.value.forEach((section) => {
      if (Array.isArray(section.tableData)) {
        section.tableData.forEach((member) => {
          if (signatureIndex < signatureAttrs.length) {
            // 为每个成员分配一个签名附件
            member.appAttrs = [signatureAttrs[signatureIndex]]
            signatureIndex++
          }
        })
      }
    })
  }
}
watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      initializeSections(newVal.appSubtopics)
      setData(newVal)
    }
  },
  { immediate: true }
)
onMounted(() => {

})
</script>

<style lang="scss" scoped>
.sub-project-container {
  padding-bottom: 60px;
}

.link-text {
  display: inline-block;
  color: #409eff;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  text-decoration: underline;
  transition: all 0.3s ease;

  &:hover {
    color: #66b1ff;
  }

  &:active {
    color: #3a8ee6;
  }
}
</style>
