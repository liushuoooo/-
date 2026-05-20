<template>
  <div class="page-container">
    <h3 class="pagetitle">基本信息</h3>
    <div style="display: flex; border: 1px solid #ebeef5; border-bottom: none">
      <div style="writing-mode: vertical-lr; text-align: center; border-right: 1px solid #ebeef5; padding: 20px">申请人信息
      </div>
      <el-descriptions :column="4" size="small" border>
        <el-descriptions-item label="姓名">
          {{ applicationFormData.name }}
        </el-descriptions-item>
        <el-descriptions-item label="出生年月">
          {{ dayjs(applicationFormData.birthdate).format('YYYY-MM-DD') }}
        </el-descriptions-item>
        <el-descriptions-item label="性别">
          {{ applicationFormData.gender }}
        </el-descriptions-item>
        <el-descriptions-item label="民族">
          {{ applicationFormData.ethnicity }}
        </el-descriptions-item>
        <el-descriptions-item label="电话">
          {{ applicationFormData.telphone }}
        </el-descriptions-item>
        <el-descriptions-item label="证件类型">
          {{ applicationFormData.idtype }}
        </el-descriptions-item>
        <el-descriptions-item label="证件号码">
          {{ applicationFormData.idnumber }}
        </el-descriptions-item>
        <el-descriptions-item label="入职时间">
          {{ applicationFormData.entrytime }}
        </el-descriptions-item>
        <el-descriptions-item label="国家/地区">
          {{ applicationFormData.country }}
        </el-descriptions-item>
        <el-descriptions-item label="学位">
          {{ applicationFormData.degree }}
        </el-descriptions-item>
        <el-descriptions-item label="职称">
          {{ applicationFormData.protitle }}
        </el-descriptions-item>
        <el-descriptions-item label="电子邮箱">
          {{ applicationFormData.email }}
        </el-descriptions-item>
        <el-descriptions-item label="工作单位">
          {{ applicationFormData.workunit }}
        </el-descriptions-item>
        <el-descriptions-item label="行政任职情况">
          {{ applicationFormData.adminposition }}
        </el-descriptions-item>
      </el-descriptions>
    </div>
    <div style="display: flex; border: 1px solid #ebeef5; border-top: none;border-bottom: none;">
      <div style="writing-mode: vertical-lr; text-align: center; padding: 20px; border-top: 1px solid #ebeef5">高校信息
      </div>
      <el-descriptions size="small" border>
        <el-descriptions-item label="学校名称">
          {{ applicationFormData3.universityname }}
        </el-descriptions-item>

        <el-descriptions-item label="联系人">
          {{ applicationFormData3.universitycontacts }}
        </el-descriptions-item>
        <el-descriptions-item label="电话">
          {{ applicationFormData3.universityphone }}
        </el-descriptions-item>
      </el-descriptions>
    </div>
    <div style="display: flex; border: 1px solid #ebeef5; border-top: none">
      <div
        style="writing-mode: vertical-lr; text-align: center; border-right: 1px solid #ebeef5;border-top: 1px solid #ebeef5; padding: 20px">
        项目基本信息</div>
      <el-descriptions size="small" border>
        <el-descriptions-item label="项目名称">
          {{ applicationFormData3.name }}
        </el-descriptions-item>
        <el-descriptions-item label="英文名称">
          {{ applicationFormData3.engname }}
        </el-descriptions-item>
        <el-descriptions-item label="研究期限">
          {{ applicationFormData3.researchduration }}
        </el-descriptions-item>
        <el-descriptions-item label="项目类别">
          {{ applicationFormData3.category }}
        </el-descriptions-item>
        <el-descriptions-item label="一级学科">
          {{ applicationFormData3.firstsubjects?.join(', ') }}
        </el-descriptions-item>
        <el-descriptions-item label="二级学科">
          {{ applicationFormData3.secondarysubjects?.join(', ') }}
        </el-descriptions-item>
        <el-descriptions-item label="申请资助经费额度">
          {{ applicationFormData3.fundingamount }}
        </el-descriptions-item>
      </el-descriptions>
    </div>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit"> 暂存本页 </el-button>
      <el-button type="success" size="small" @click="submit2"> 提交本页 </el-button>
    </div>
  </div>
</template>
<script setup>
import { api1, api13, api31, api5, api6, api29 } from '@/api/sqs_tian'
import { getUserInfoApi } from '@/api/system/user'
import { ElMessage } from 'element-plus'
import dayjs from 'dayjs'
const props = defineProps({
  projectData: {
    type: Object,
    default: () => ({})
  },
  subject: {
    type: Array,
    default: () => []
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
const tableFormData = ref({})
const isDialog = ref(false)
const formRef = ref()
const formRef2 = ref()
const formRef3 = ref()
const type = ref()
const xiangGuanXueKe = ref([])
const xueKeFenLei = ref([])
const yanJiuLeiXing = ref([])
const yuQiChengGuoXingShi = ref([])
const currentSectionIndex = ref(0)
let currentIndex = ref(0)
const applicationFormData = ref({
  name: '',
  gender: '',
  birthdate: '',
  ethnicity: '',
  degree: '',
  protitle: '',
  country: '',
  idnumber: '',
  telphone: '',
  idtype: '',
  entrytime: '',
  email: '',
  workunit: '',
  adminposition: ''
})
const applicationFormData3 = ref({
  universityname: '',
  universitycontacts: '',
  universityphone: '',
  name: '',
  engname: '',
  researchduration: '',
  category: null,
  firstsubjects: [],
  secondarysubjects: [],
  fundingamount: 0
})
const genderOptions = [
  {
    label: '男',
    value: '男'
  },
  {
    label: '女',
    value: '女'
  }
]
const idtypeOptions = [
  {
    label: '身份证',
    value: '身份证'
  },
  {
    label: '社保卡',
    value: '社保卡'
  },
  {
    label: '护照',
    value: '护照'
  },
  {
    label: '港澳台通行证',
    value: '港澳台通行证'
  },
  {
    label: '外国人永久居留证',
    value: '外国人永久居留证'
  }
]
const degreeOptions = [
  {
    label: '专科',
    value: '专科'
  },
  {
    label: '本科',
    value: '本科'
  },
  {
    label: '硕士',
    value: '硕士'
  },
  {
    label: '博士',
    value: '博士'
  }
]
const protitleOptions = ref([])
const filteredProtitleOptions = ref([])

const applicationRules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  gender: [{ required: true, message: '请输入性别', trigger: 'blur' }],
  birthdate: [{ required: true, message: '请输入出生年月', trigger: 'blur' }],
  ethnicity: [{ required: true, message: '请输入民族', trigger: 'blur' }],
  degree: [{ required: true, message: '请输入学位', trigger: 'blur' }],
  protitle: [{ required: true, message: '请输入职称', trigger: 'blur' }],
  country: [{ required: true, message: '请输入国家/地区', trigger: 'blur' }],
  idnumber: [
    { required: true, message: '请输入证件号码', trigger: 'blur' }
    // {
    //   pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)|(^[A-Z]\d{6,10}(\(\w{1}\))?$)/,
    //   message: '请输入正确的身份证号码或护照号码',
    //   trigger: 'blur'
    // }
  ],
  telphone: [
    { required: true, message: '请输入电话', trigger: 'blur' },
    {
      pattern: /^1[3-9]\d{9}$/,
      message: '请输入正确的手机号码',
      trigger: 'blur'
    }
  ],
  idtype: [{ required: true, message: '请输入证件类型', trigger: 'blur' }],
  entrytime: [{ required: true, message: '请输入入职时间', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入电子邮箱', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      message: '请输入正确的邮箱地址',
      trigger: 'blur'
    }
  ],
  workunit: [{ required: true, message: '请输入工作单位', trigger: 'blur' }],
  adminposition: [{ required: true, message: '请输入行政任职情况', trigger: 'blur' }]
}
const applicationRules3 = {
  universityname: [{ required: true, message: '请输入学校名称', trigger: 'blur' }],
  universitycontacts: [{ required: true, message: '请输入联系人', trigger: 'blur' }],
  universityphone: [{ required: true, message: '请输入电话', trigger: 'blur' }],
  name: [{ required: true, message: '请输入项目名称', trigger: 'blur' }],
  engname: [{ required: true, message: '请输入英文名称', trigger: 'blur' }],
  researchduration: [{ required: true, message: '请输入研究期限', trigger: 'blur' }],
  category: [{ required: true, message: '请选择项目类别', trigger: 'change' }],
  firstsubjects: [{ required: true, message: '请选择一级学科', trigger: 'change' }],
  secondarysubjects: [{ required: true, message: '请选择二级学科', trigger: 'change' }],
  fundingamount: [{ required: true, message: '请输入申请资助经费额度', trigger: 'blur' }]
}
const emit = defineEmits(['setData', 'dataChanged', 'dataSaved'])

const submitForm = (data) => {
  const dateFields = ['出生年月', '批准时间', '日期']
  dateFields.forEach((field) => {
    if (data[field]) {
      data[field] = formatDate(data[field])
    }
  })
  let currentSection = sections.value[currentSectionIndex.value]
  if (type.value == 1) {
    // 编辑操作
    currentSection.tableData[currentIndex.value] = data
  } else {
    // 新增操作
    currentSection.tableData.push(data)
  }
  isDialog.value = false
  tableFormData.value = {}
  // 数据已变更
  emit('dataChanged')
}
const cancelForm = () => {
  isDialog.value = false
  tableFormData.value = {}
}

const submit = async () => {
  try {
    emit('dataSaved')
    const data = {
      appRecoapplicant: {
        ...applicationFormData.value
      },
      appRecobaseinfo: {
        ...applicationFormData3.value
      },
      appid: props.appid,
      batchid: props.batchid
    }
    const res = await api29(data)
    if (res.code === 200) {
      ElMessage.success('暂存成功')
      getData()
    } else {
      ElMessage.error(res.Message)
    }
  } catch (error) {
    const firstErrorField = document.querySelector('.el-form-item.is-error')
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }
}
const submit2 = async () => {
  try {
    emit('dataSaved')
    const a = await Promise.all([formRef.value.validate(), formRef2.value.validate(), formRef3.value.validate()])
    if (a.some((item) => !item)) {
      return
    }
    const data = {
      appRecoapplicant: {
        ...applicationFormData.value
      },
      appRecobaseinfo: {
        ...applicationFormData3.value
      },
      appid: props.appid,
      batchid: props.batchid
    }
    const res = await api29(data)
    if (res.code === 200) {
      ElMessage.success('保存成功')
      getData()
    } else {
      ElMessage.error(res.Message)
    }
  } catch (error) {
    const firstErrorField = document.querySelector('.el-form-item.is-error')
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }
}
const getData = async () => {
  try {
    const res = await api31({ appid: props.appid })
    if (res.code === 200) {
      emit('setData', res.data)
    } else {
      ElMessage.error(res.Message)
    }
  } catch (error) {
    ElMessage.error('获取申请书数据失败')
  }
}
const getResearchTypeData = async () => {
  try {
    const res = await api5()
    yanJiuLeiXing.value = res.data.result.map((item) => {
      return {
        label: item.name,

        value: item.name
      }
    })
  } catch (error) {
    ElMessage.error('获取研究类型失败')
  }
}
const getSubject = async () => {
  try {
    const res = await api1()
    if (res.code === 200) {
      xueKeFenLei.value = res.data.map((item) => {
        return {
          label: item.name,
          value: item.name
        }
      })
      xiangGuanXueKe.value = res.data.flatMap((item) =>
        item.children.map((item2) => ({
          label: item2.name,
          value: item2.name
        }))
      )
    }
  } catch (error) { }
}
const getExpectedResultsData = async () => {
  try {
    const res = await api6()
    yuQiChengGuoXingShi.value = res.data.result.map((item) => {
      return {
        label: item.name,

        value: item.name
      }
    })
  } catch (error) {
    ElMessage.error('获取预期成果形式失败')
  }
}
const getUserInfo = async () => {
  try {
    const res = await getUserInfoApi()
    if (res.code === 200 && res.data?.declarerinfo) {
      // 使用展开运算符确保所有字段都被正确设置
      applicationFormData.value = {
        ...applicationFormData.value,
        ...res.data.declarerinfo,
        telphone: res.data.declarerinfo?.tel || '',
        adminposition: res.data.declarerinfo?.curradminposition || '',
        name: res.data.nickName || ''
      }
      if (res.data.declarerinfo?.relyingunit) {
        applicationFormData3.value.universityname = res.data.declarerinfo.relyingunit
      }
    }
  } catch (error) {
    console.log('获取用户信息失败:', error)
  }
}
// 获取职称数据
const getJobTitleData = async () => {
  try {
    const res = await api13()
    if (res.data) {
      // 去重处理，确保没有重复的职称名称
      const uniqueData = res.data.filter((item, index, self) => index === self.findIndex((t) => t.name === item.name))
      protitleOptions.value = uniqueData.map((item, index) => ({
        value: item.name,
        label: item.name
        // id: index
      }))
      // 初始化过滤后的选项
      filteredProtitleOptions.value = protitleOptions.value
    }
  } catch (error) {
    ElMessage.error('获取职称数据失败')
  }
}
const setData = (res) => {
  const { appRecoapplicant, appRecobaseinfo, applicationArrayDto, appSummary } = res
  applicationFormData.value = {
    ...applicationFormData.value,
    ...appRecoapplicant
  }
  getUserInfo()

  if (appRecobaseinfo && applicationArrayDto) {
    applicationFormData3.value = {
      ...applicationFormData3.value,
      ...appRecobaseinfo,
      fundingamount: Number(appRecobaseinfo.fundingamount) || 0,
      firstsubjects: applicationArrayDto.firstsubjects || [],
      secondarysubjects: applicationArrayDto.secondarysubjects || []
    }
  } else if (appSummary?.name) {
    applicationFormData3.value.name = appSummary.name
  }
  if (!appRecobaseinfo?.universityname) {
    getUserInfo()
  }
}
onMounted(() => {
  getSubject()
  getJobTitleData()
  // getResearchTypeData()
  // getExpectedResultsData()
})

// 监听 projectData 的变化
watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      // setJointTypeAndUnitType(newVal)
      setData(newVal)
    }
  },
  { immediate: true }
)

provide('cancelForm', cancelForm)
provide('submitForm', submitForm)
const clearValidate = () => {
  if (formRef.value) {
    formRef.value.clearValidate()
    formRef2.value.clearValidate()
    formRef3.value.clearValidate()
  }
}
defineExpose({
  clearValidate,
  submit
})
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}

:deep(.el-form-item__label) {
  font-size: 12px;
}

:deep(.el-descriptions) {
  flex: 1;

  .el-descriptions__body {
    height: 100%;

    .el-descriptions__table {
      height: 100%;
    }
  }
}
</style>
