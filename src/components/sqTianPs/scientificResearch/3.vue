<template>
  <div class="sub-project-container">
    <h3 class="pagetitle">项目组成员</h3>
    <div class="section-title">
      <span>项目成员</span>
    </div>
    <Table :showIndex="true" :stripe="true" :tableData="tableData" :tableConfig="tableConfig" :isReadOnly="true">
    </Table>
  </div>
</template>

<script setup>
import { api13 } from '@/api/sqs_tian'
import { ElMessage } from 'element-plus'
import Table from '@/components/CustomTable/index.vue'

// Props 定义
const props = defineProps({
  projectData: {
    type: Object,
    default: () => ({})
  }
})

const SIGNATURE_FILE_TYPE = 15

// 项目成员表格配置
let tableConfig = [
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

const formConfig = ref([
  { type: 'input', label: '姓名', key: 'name' },
  {
    type: 'select',
    label: '性别',
    key: 'gender',
    width: '100%',
    options: [
      { value: '男', label: '男' },
      { value: '女', label: '女' }
    ]
  },
  { type: 'input', label: '年龄', key: 'age', inputType: 'number', min: 1, max: 150 },
  { type: 'input', label: '证件号码', key: 'idnumber' },
  { type: 'input', label: '所在单位', key: 'wokunits' },
  { type: 'select', label: '职称', key: 'protitle', width: '100%', options: [] },
  {
    type: 'select',
    label: '学位',
    key: 'degree',
    width: '100%',
    options: [
      { value: '学士', label: '学士' },
      { value: '硕士', label: '硕士' },
      { value: '博士', label: '博士' }
    ]
  },
  { type: 'input', label: '研究方向', key: 'researchdirection' },
  { type: 'input', label: '承担任务', key: 'undertakework' },
  { type: 'appAttrs', label: '本人签名', key: 'appAttrs', filetype: SIGNATURE_FILE_TYPE }
])
// 响应式数据
const tableData = ref([])

const convertAppAttrs = (appAttrs) => {
  if (!appAttrs || !Array.isArray(appAttrs)) {
    return []
  }

  return appAttrs.map((item) => {
    // 如果是字符串（旧格式），转换为新格式
    if (typeof item === 'string') {
      return {
        filetype: SIGNATURE_FILE_TYPE,
        filename: 'signature.jpg',
        filedata: item
      }
    }
    // 如果已经是对象格式，直接返回
    return item
  })
}

const setData = (res) => {
  const { projectmembers, appAttrs } = res
  if (!history.state.jytflag) {
    tableConfig = [
      { prop: 'name', label: '姓名' },
      { prop: 'gender', label: '性别' },
      { prop: 'age', label: '年龄' },
      { prop: 'idnumber', label: '证件号码' },
      { prop: 'wokunits', label: '所在单位' },
      { prop: 'protitle', label: '职称' },
      { prop: 'degree', label: '学位' },
      { prop: 'researchdirection', label: '研究方向' },
      { prop: 'undertakework', label: '承担任务' }
    ]
  }
  // 处理项目成员数据
  if (projectmembers?.length) {
    // 将所有成员数据合并到一个数组中
    const allMembers = []
    projectmembers.forEach((memberGroup) => {
      // console.log(memberGroup);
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

const getJobTitleData = async () => {
  try {
    const res = await api13()
    const protitleConfig = formConfig.value.find((item) => item.key === 'protitle')
    if (protitleConfig && res.data) {
      protitleConfig.options = res.data.map((item) => ({
        value: item.name,
        label: item.name
      }))
    }
  } catch (error) {
    console.error('获取职称数据失败:', error)
    ElMessage.error('获取职称数据失败')
  }
}

// 监听器
watch(
  () => props.projectData,
  (newProjectData) => {
    if (newProjectData) {
      setData(newProjectData)
    }
  },
  { immediate: true }
)

// 生命周期
onMounted(() => {
  getJobTitleData()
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
