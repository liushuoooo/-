<template>
  <div class="sub-project-container">
    <h3 class="pagetitle">项目组成员</h3>
    <div class="section-title">
      <span>项目成员</span>
    </div>
    <Table :showIndex="true" :stripe="true" :tableData="tableData" :tableConfig="tableConfig" :isReadOnly="true"> </Table>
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
// 项目成员表格配置
const tableConfig = [
  { prop: 'name', label: '姓名' },
  { prop: 'gender', label: '性别' },
  { prop: 'age', label: '年龄' },
  { prop: 'idnumber', label: '证件号码' },
  { prop: 'wokunits', label: '所在单位' },
  { prop: 'protitle', label: '职称' },
  { prop: 'degree', label: '学位' },
  { prop: 'researchdirection', label: '研究方向' },
  { prop: 'undertakework', label: '承担任务' },
  { prop: 'appAttrs', label: '本人签名', type: 'img', width: '150px' }
]
const tableData = ref([])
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
function setData(res) {
  const { projectmembers, appAttrs } = res
  // 处理项目成员数据
  if (projectmembers?.length) {
    // 将所有成员数据合并到一个数组中
    const allMembers = []
    projectmembers.forEach((memberGroup) => {
      if (Array.isArray(memberGroup)) {
        allMembers.push(...memberGroup)
      } else {
        allMembers.push(memberGroup)
      }
    })
    // // 转换 appAttrs 数据格式
    allMembers.forEach((member) => {
      if (member.appAttrs) {
        member.appAttrs = convertAppAttrs(member.appAttrs)
      }
    })
    tableData.value = allMembers
  }
  // 处理附件数据
  if (appAttrs && appAttrs[14]) {
    const signatureAttrs = appAttrs[14]
    // 将签名附件分配给对应的成员
    tableData.value.forEach((member, index) => {
      if (index < signatureAttrs.length) {
        // 为每个成员分配一个签名附件
        member.appAttrs = [signatureAttrs[index]]
      }
    })
  }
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
