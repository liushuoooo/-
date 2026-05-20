<template>
  <div class="sub-project-container">
    <h3 class="pagetitle">项目组成员</h3>
    <template v-for="(section) in sections" :key="section">
      <div class="section-title">
        <span>
          {{ section.title }}
        </span>
      </div>
      <Table
        :showIndex="true"
        :stripe="true"
        :tableData="section.tableData"
        :tableConfig="section.tableConfig"
        :isReadOnly="true"
      ></Table>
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
})
const SIGNATURE_FILE_TYPE = 15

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
  { prop: 'appAttrs', label: '本人签名', type: 'img', width: '150px' }
]

const MEMBER_FORM_CONFIG = ref([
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

// 验证规则
const MEMBER_VALIDATION_RULES = {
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
const sections = ref([])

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
// 初始化 sections 的函数
const initializeSections = (appSubtopics) => {
  let str
  sections.value = (appSubtopics || []).map((subtopic) => {
    subtopic.name == null ? (str = '子课题') : (str = `子课题: ${subtopic.name}`)
    return {
      title: str,
      tableData: [],
      tableConfig: MEMBER_TABLE_CONFIG,
      formConfig: MEMBER_FORM_CONFIG.value,
      rules: MEMBER_VALIDATION_RULES
    }
  })
}

const setData = (res) => {
  if (!res) return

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
      initializeSections(props.projectData?.appSubtopics)
      setData(newVal)
    }
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>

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
