<template>
  <div class="sub-project-container">
    <h3 class="pagetitle">子课题</h3>
    <template v-for="section in sections" :key="section">
      <div class="section-title">
        <span>
          {{ section.title }}
        </span>
      </div>
      <Table :showIndex="true" :stripe="true" :tableData="section.tableData" :tableConfig="section.tableConfig" :isReadOnly="true"></Table>
    </template>
  </div>
</template>

<script setup>
import Table from '@/components/CustomTable/index.vue'

// Props 定义
const props = defineProps({
  projectData: {
    type: Object,
    default: () => ({})
  },
  appid: {
    type: Number,
    default: null
  },
  batchid: {
    type: Number,
    default: null
  }
})
// 子课题表格配置
const SUB_TOPIC_CONFIG = [
  { prop: 'name', label: '子课题名称' },
  { prop: 'undertakingunit', label: '子课题承担单位' },
  { prop: 'leader', label: '子课题负责人' }
]
const SUB_TOPIC_FORM_CONFIG = [
  { type: 'input', label: '子课题名称', key: 'name' },
  { type: 'input', label: '子课题承担单位', key: 'undertakingunit' },
  { type: 'input', label: '子课题负责人', key: 'leader' }
]
// 负责人表格配置
const LEADER_CONFIG = [
  { prop: 'name', label: '姓名' },
  { prop: 'birthdate', label: '出生年月' },
  { prop: 'proposition', label: '专业职务' },
  { prop: 'researchexpertise', label: '研究专长' },
  { prop: 'degree', label: '学位' },
  { prop: 'worksunit', label: '所在单位' }
]
const LEADER_FORM_CONFIG = [
  { type: 'input', label: '姓名', key: 'name' },
  { type: 'time', label: '出生年月', key: 'birthdate', width: '100%' },
  { type: 'input', label: '专业职务', key: 'proposition' },
  { type: 'input', label: '研究专长', key: 'researchexpertise' },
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
  { type: 'input', label: '所在单位', key: 'worksunit' }
]
// 验证规则
const LEADER_RULES = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  birthdate: [{ required: true, message: '请选择出生年月', trigger: 'change' }],
  proposition: [{ required: true, message: '请输入专业职务', trigger: 'blur' }],
  researchexpertise: [{ required: true, message: '请输入研究专长', trigger: 'blur' }],
  degree: [{ required: true, message: '请选择学位', trigger: 'change' }],
  worksunit: [{ required: true, message: '请输入所在单位', trigger: 'blur' }]
}
// 响应式数据
const sections = ref([
  {
    title: '子课题情况',
    tableData: [],
    tableConfig: SUB_TOPIC_CONFIG,
    formConfig: SUB_TOPIC_FORM_CONFIG,
    rules: {}
  },
  {
    title: '子课题负责人情况',
    tableData: [],
    tableConfig: LEADER_CONFIG,
    formConfig: LEADER_FORM_CONFIG,
    rules: LEADER_RULES
  }
])
const setData = (res) => {
  if (!res) return
  const { appSubtopics, subtopicsleader } = res
  sections.value[0].tableData = appSubtopics || []
  sections.value[1].tableData = subtopicsleader || []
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

<style lang="scss" scoped></style>
