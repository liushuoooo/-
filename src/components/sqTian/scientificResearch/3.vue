<template>
  <div class="sub-project-container">
    <h3 class="pagetitle">项目组成员</h3>
    <div class="section-title">
      <span>项目成员</span>
      <el-button type="primary" size="small" @click="handleAdd" style="float: right" :disabled="isReadOnly || tableData.length >= num" v-show="!isReadOnly">新增</el-button>
    </div>
    <Table
      :showIndex="true"
      :stripe="true"
      :tableData="tableData"
      :tableConfig="tableConfig"
      @modify="handleEdit"
      @sc="handleDelete"
      :isReadOnly="isReadOnly">
    </Table>
    <Dialog
      v-if="isDialog"
      :title="dialogTitle"
      :formConfig="formConfig"
      :formData="formData"
      width="90%"
      :rules="formRules"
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
import { api28, api13, api17 } from '@/api/sqs_tian'
import { ElMessage, ElMessageBox } from 'element-plus'
import Table from '@/components/CustomTable/index.vue'
import Dialog from '@/components/CustomDialog/index.vue'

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
  },
  num: {
    type: Number,
    default: null
  }
})

const emit = defineEmits(['setData', 'close', 'dataChanged', 'dataSaved'])

// 常量配置
const DATE_FIELDS = ['出生年月', '批准时间', '日期']
const SIGNATURE_FILE_TYPE = 15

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
  { prop: 'appAttrs', label: '本人签名', type: 'img', width: '150px' },
  { slot: 'cz', label: '操作', minWidth: '120' }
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
  { type: 'input', label: '研究方向', key: 'researchdirection', disabled: computed(() => props.isReadOnly) },
  { type: 'input', label: '承担任务', key: 'undertakework', disabled: computed(() => props.isReadOnly) },
  { type: 'appAttrs', label: '本人签名', key: 'appAttrs', filetype: SIGNATURE_FILE_TYPE, disabled: computed(() => props.isReadOnly) }
])

// 验证规则
const formRules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  age: [
    { required: true, message: '请输入年龄', trigger: 'blur' },
    { pattern: /^[1-9]\d*$/, message: '年龄必须为正整数', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value && (value < 1 || value > 150)) {
          callback(new Error('年龄必须在1-150之间'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  idnumber: [
    { required: true, message: '请输入证件号码', trigger: 'blur' },
    {
      pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)|(^[A-Z]\d{6,10}(\(\w{1}\))?$)/,
      message: '请输入正确的身份证号码或护照号码',
      trigger: 'blur'
    }
  ],
  wokunits: [{ required: true, message: '请输入所在单位', trigger: 'blur' }],
  protitle: [{ required: true, message: '请选择职称', trigger: 'change' }],
  degree: [{ required: true, message: '请选择学位', trigger: 'change' }],
  researchdirection: [{ required: true, message: '请输入研究方向', trigger: 'blur' }],
  undertakework: [{ required: true, message: '请输入承担任务', trigger: 'blur' }],
  appAttrs: [{ required: true, message: '请上传本人签名', trigger: 'change' }]
}

// 响应式数据
const tableData = ref([])
const isDialog = ref(false)
const formData = ref({})
const currentIndex = ref(0)
const type = ref(0)
const dialogTitle = ref('')

// 工具函数
const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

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

// 事件处理函数
const handleAdd = () => {
  dialogTitle.value = '新增'
  isDialog.value = true
  type.value = 0
  formData.value = {}
  // 操作状态变更
  emit('dataChanged')
}

const handleEdit = (data, index) => {
  dialogTitle.value = '编辑'
  isDialog.value = true
  formData.value = {
    ...data,
    appAttrs: data.appAttrs === null ? [] : data.appAttrs
  }
  currentIndex.value = index
  type.value = 1
  // 操作状态变更
  emit('dataChanged')
}

const handleDelete = (row, index) => {
  // 数据已变更
  emit('dataChanged')
  ElMessageBox.confirm('确定删除该行吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      tableData.value.splice(index, 1)
    })
    .catch(() => {
      // 用户取消删除
    })
}

const cancelForm = () => {
  isDialog.value = false
  formData.value = {}
  // 数据已变更
  emit('dataChanged')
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

  if (type.value === 1) {
    // 编辑操作
    tableData.value[currentIndex.value] = data
  } else {
    // 新增操作
    tableData.value.push(data)
  }

  isDialog.value = false
  formData.value = {}
}

// API 调用函数
const createSubmitData = () => {
  const allAppAttrs = []

  const projectMembers = tableData.value.map((member) => {
    // 提取 appAttrs 并添加到统一数组中
    if (member.appAttrs && member.appAttrs.length > 0) {
      allAppAttrs.push(...member.appAttrs)
    }

    // 从成员数据中移除 appAttrs，创建新对象
    const { appAttrs, ...memberWithoutAttrs } = member
    return {
      ...memberWithoutAttrs,
      subtopicsid: props.batchid || 1
    }
  })

  return {
    appid: props.appid,
    batchid: props.batchid,
    projectmembers: projectMembers,
    appAttrs: allAppAttrs
  }
}

const submit = async () => {
  try {
    emit('dataSaved')
    const res = await api17(createSubmitData())
    if (res.code === 200) {
      ElMessage.success('暂存成功')
      await getData()
    } else {
      ElMessage.error(res.message || '暂存失败')
    }
  } catch (error) {
    console.error('暂存失败:', error)
    ElMessage.error('暂存失败')
  }
}

const submit2 = async () => {
  try {
    emit('dataSaved')
    const res = await api17(createSubmitData())
    if (res.code === 200) {
      ElMessage.success('保存成功')
      await getData()
    } else {
      ElMessage.error(res.message || '保存失败')
    }
  } catch (error) {
    console.error('保存失败:', error)
    ElMessage.error('保存失败')
  }
}

const getData = async () => {
  try {
    const res = await api28({ appid: props.appid })
    if (res.code === 200) {
      emit('setData', res.data)
    } else {
      ElMessage.error(res.message || '获取申请书数据失败')
    }
  } catch (error) {
    console.error('获取数据失败:', error)
    ElMessage.error('获取申请书数据失败')
  }
}

const setData = (res) => {
  const { projectmembers, appAttrs } = res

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
