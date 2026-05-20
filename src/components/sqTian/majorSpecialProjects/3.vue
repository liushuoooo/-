<template>
  <div class="sub-project-container">
    <h3 class="pagetitle">子课题</h3>
    <template v-for="(section, indexs) in sections" :key="section">
      <div class="section-title">
        <span>
          {{ section.title }}
        </span>
        <el-button
          v-if="section.title === '子课题情况'"
          type="primary"
          size="small"
          @click="handleAdd(indexs)"
          style="float: right"
          :disabled="isReadOnly"
          v-show="!isReadOnly"
          >新增</el-button
        >
      </div>
      <Table
        :showIndex="true"
        :stripe="true"
        :tableData="section.tableData"
        :tableConfig="section.tableConfig"
        @modify="(data, index) => handleEdit(data, indexs, index)"
        @sc="(data, index) => handleDelete(data, indexs, index)"
        :isReadOnly="isReadOnly">
      </Table>
    </template>
    <Dialog
      v-if="isDialog"
      :title="dialogTitle"
      :formConfig="currentFormConfig"
      :formData="formData"
      width="90%"
      :rules="currentFormRules"
      @close="cancelForm"
      @submit="submitForm">
    </Dialog>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit"> 暂存本页 </el-button>
      <el-button type="success" size="small" @click="submit2"> 提交本页 </el-button>
      <el-button plain size="small" @click="close"> 关闭 </el-button>
    </div>
    <div v-if="isReadOnly" class="pagefooter">
      <el-button plain size="small" @click="close"> 关闭 </el-button>
    </div>
  </div>
</template>

<script setup>
import { api3, api12, api13 } from '@/api/sqs_tian'
import Table from '@/components/CustomTable/index.vue'
import Dialog from '@/components/CustomDialog/index.vue'
const { proxy } = getCurrentInstance()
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
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['setData', 'close', 'dataChanged', 'dataSaved'])

// 常量配置
const DATE_FIELDS = ['出生年月', '批准时间', '日期']

// 子课题表格配置
const SUB_TOPIC_CONFIG = [
  { prop: 'name', label: '子课题名称' },
  { prop: 'undertakingunit', label: '子课题承担单位' },
  { prop: 'leader', label: '子课题负责人' },
  { slot: 'cz', label: '操作' }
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
  { prop: 'worksunit', label: '所在单位' },
  { slot: 'modify-only', label: '操作' }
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

const isDialog = ref(false)
const formData = ref({})
const currentSectionIndex = ref(0)
const currentIndex = ref(0)
const type = ref(0)
const dialogTitle = ref('')

// 计算属性
const currentFormRules = computed(() => {
  return sections.value[currentSectionIndex.value]?.rules || {}
})

const currentFormConfig = computed(() => {
  return sections.value[currentSectionIndex.value]?.formConfig || []
})

// 工具函数
const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

const syncListsLength = () => {
  const subTopicCount = sections.value[0].tableData.length
  const leaderCount = sections.value[1].tableData.length

  if (leaderCount > subTopicCount) {
    sections.value[1].tableData.splice(subTopicCount)
  } else if (leaderCount < subTopicCount) {
    const needToAdd = subTopicCount - leaderCount
    const emptyObjects = Array(needToAdd)
      .fill()
      .map(() => ({}))
    sections.value[1].tableData.push(...emptyObjects)
  }
}

// 事件处理函数
const handleAdd = (indexs) => {
  dialogTitle.value = '新增'
  isDialog.value = true
  currentSectionIndex.value = indexs
  type.value = 0
  formData.value = {}
  // 操作状态变更
  emit('dataChanged')
}

const handleEdit = (data, indexs, index) => {
  dialogTitle.value = '编辑'
  isDialog.value = true
  formData.value = {
    ...data,
    本人签名: data.本人签名 === null ? [] : data.本人签名
  }
  currentSectionIndex.value = indexs
  currentIndex.value = index
  type.value = 1
  // 操作状态变更
  emit('dataChanged')
}

const handleDelete = (row, indexs, index) => {
  // 数据已变更
  emit('dataChanged')
  proxy.$modal
    .confirm({ content: '确定删除该行吗？' })
    .then(() => {
      // 删除子课题时，同时删除对应的负责人
      if (indexs === 0) {
        sections.value[0].tableData.splice(index, 1)
        if (sections.value[1].tableData.length > index) {
          sections.value[1].tableData.splice(index, 1)
        }
      } else {
        sections.value[indexs].tableData.splice(index, 1)
      }
    })
    .catch(() => {})
}

const cancelForm = () => {
  isDialog.value = false
  formData.value = {}
}

const close = () => {
  emit('close')
}

const submitForm = (data) => {
  // 格式化日期字段
  DATE_FIELDS.forEach((field) => {
    if (data[field]) {
      data[field] = formatDate(data[field])
    }
  })

  const currentSection = sections.value[currentSectionIndex.value]
  if (type.value === 1) {
    // 编辑操作
    currentSection.tableData[currentIndex.value] = data
  } else {
    // 新增操作
    currentSection.tableData.push(data)
  }

  // 如果是子课题情况的操作，同步两个列表的长度
  if (currentSectionIndex.value === 0) {
    syncListsLength()
  }

  isDialog.value = false
  formData.value = {}
  // 数据已变更
  emit('dataChanged')
}

// API 调用函数
const createSubmitData = () => ({
  appid: props.appid,
  batchid: props.batchid,
  appSubtopics: sections.value[0].tableData,
  subtopicsleaderDtos: sections.value[1].tableData
})

const submit = async () => {
  try {
    emit('dataSaved')
    const res = await api12(createSubmitData())
    if (res.code === 200) {
      proxy.$modal.msgSuccess('暂存成功')
      await getData()
    }
  } catch (error) {}
}

const submit2 = async () => {
  try {
    emit('dataSaved')
    const res = await api12(createSubmitData())
    if (res.code === 200) {
      proxy.$modal.msgSuccess('保存成功')
      await getData()
    }
  } catch (error) {}
}

const getData = async () => {
  try {
    const res = await api3({ appid: props.appid })
    if (res.code === 200) {
      emit('setData', res.data)
    }
  } catch (error) {}
}

const setData = (res) => {
  if (!res) return
  const { appSubtopics, subtopicsleader } = res
  sections.value[0].tableData = appSubtopics || []
  sections.value[1].tableData = subtopicsleader || []
  syncListsLength()
}

// 监听器
watch(
  () => props.projectData?.appSubtopics,
  (newVal, oldVal) => {
    // 如果是数据长度变化（比如从其他页面删除了子课题），不更新本页面数据
    if (oldVal && newVal && newVal.length !== oldVal.length) {
      return
    }

    if (newVal && newVal.length >= 0) {
      sections.value[0].tableData = [...newVal]
      syncListsLength()
    }
  },
  { immediate: true }
)

// 生命周期
onMounted(() => {
  setData(props.projectData)
  syncListsLength()
})

// 暴露给父组件的方法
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
</script>

<style lang="scss" scoped>
.sub-project-container {
  padding-bottom: 60px;
}
</style>
