<template>
  <div class="page-container">
    <h3 class="pagetitle">项目基本信息</h3>
    <div style="margin-bottom: 10px">
      <div class="section-title">
        <span> 项目情况 </span>
      </div>
      <el-descriptions size="small" border label-width="12%">
        <el-descriptions-item label="研究类型">{{ applicationFormData.researchtype?.join(', ') }}</el-descriptions-item>
        <el-descriptions-item label="预期成果应用行业及领域">{{ applicationFormData.expectedresults }}</el-descriptions-item>
        <el-descriptions-item label="关键词">{{ applicationFormData.keyword }}</el-descriptions-item>
        <el-descriptions-item label="预期成果形式">{{ applicationFormData.expectedoutcome?.join(', ')
          }}</el-descriptions-item>
        <el-descriptions-item label="计划完成时间">{{ applicationFormData.plannedcompdate }}</el-descriptions-item>
        <el-descriptions-item label="学科分类">{{ subjectLabels }}</el-descriptions-item>
        <el-descriptions-item label="相关学科">{{ relatedSubjectsLabels }}</el-descriptions-item>
      </el-descriptions>
    </div>
    <div style="margin-bottom: 10px">
      <div class="section-title">
        <span> 首席专家情况 </span>
      </div>
      <div class="form-container">
        <div>
          <div class="label">姓名</div>
          <div class="value">{{ applicationFormData2.nickName }}</div>
        </div>

        <div>
          <div class="label">性别</div>
          <div class="value">{{ applicationFormData2.gender }}</div>
        </div>
        <div>
          <div class="label">出生年月</div>
          <div class="value">{{ applicationFormData2.birthdate }}</div>
        </div>
        <div>
          <div class="label">证件号码</div>
          <div class="value">{{ applicationFormData2.idnumber }}</div>
        </div>

        <div>
          <div class="label">专业领域</div>
          <div class="value">{{ applicationFormData2.specialty }}</div>
        </div>

        <div>
          <div class="label">联系电话</div>
          <div class="value">{{ applicationFormData2.tel }}</div>
        </div>

        <div>
          <div class="label">E-mail</div>
          <div class="value">{{ applicationFormData2.email }}</div>
        </div>

        <div>
          <div class="label">学位</div>
          <div class="value">{{ applicationFormData2.degree }}</div>
        </div>

        <div>
          <div class="label">学位授予时间</div>
          <div class="value">{{ applicationFormData2.degreedate }}</div>
        </div>

        <div>
          <div class="label">学历</div>
          <div class="value">{{ applicationFormData2.educational }}</div>
        </div>
        <div>
          <div class="label">获得学历时间</div>
          <div class="value">{{ applicationFormData2.educationaldate }}</div>
        </div>
        <div>
          <div class="label">职称</div>
          <div class="value">{{ applicationFormData2.protitle }}</div>
        </div>
        <div>
          <div class="label">行政职务</div>
          <div class="value">{{ applicationFormData2.curradminposition }}</div>
        </div>
        <div>
          <div class="label">所依托的科研平台、重点学科名称</div>
          <div class="value">{{ applicationFormData2.relyplatform }}</div>
        </div>
      </div>
    </div>
    <template v-for="(section, indexs) in sections" :key="section">
      <div class="section-title">
        <span>
          {{ section.title }}
        </span>
        <el-button type="primary" size="small" @click="handleAdd(indexs)" style="float: right"
          :disabled="props.isReadOnly" v-show="!props.isReadOnly">新增</el-button>
      </div>
      <Table :showIndex="true" :stripe="true" :tableData="section.tableData" :tableConfig="section.tableConfig" @modify="
        (data, index) => {
          if (!props.isReadOnly) handleEdit(data, indexs, index)
        }
      " @sc="
          (data, index) => {
            if (!props.isReadOnly) handleDelete(data, indexs, index)
          }
        " :isReadOnly="props.isReadOnly">
      </Table>
    </template>
    <Dialog v-if="isDialog" width="90%" :title="dialogTitle" :formConfig="currentFormConfig" :formData="tableFormData"
      :rules="tableRules" @close="cancelForm" @submit="submitForm"></Dialog>
    <div v-if="!props.isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit" :disabled="props.isReadOnly"> 暂存本页 </el-button>
      <el-button type="success" size="small" @click="submit2" :disabled="props.isReadOnly"> 提交本页 </el-button>
    </div>
  </div>
</template>
<script setup>
import { api1, api3, api5, api6, api7, api32 } from '@/api/sqs_tian'
import { ElMessage, ElMessageBox } from 'element-plus'
import Table from '@/components/CustomTable/index.vue'
import Dialog from '@/components/CustomDialog/index.vue'
import { getUserInfoApi2ps, getUserInfoApi2 } from '@/api/system/user'
import { useRoute } from 'vue-router'
const { proxy } = getCurrentInstance()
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
const route = useRoute()
let dialogTitle = ref('')
let tableData9 = ref([])
let tableData10 = ref([])
let tableData11 = ref([])
const applicationForMajorIndustrialProjects_2_2 = [
  {
    prop: 'name',
    label: '单位名称'
  },
  {
    prop: 'jointype',
    label: '参加形式'
  },
  {
    prop: 'unittype',
    label: '单位性质'
  }
]
const applicationForMajorIndustrialProjects_2_3 = [
  {
    prop: 'source',
    label: '项目来源'
  },
  {
    prop: 'name',
    label: '项目名称及编号'
  },
  {
    prop: 'approvaldate',
    label: '批准时间'
  },
  {
    prop: 'approvalfunds',
    label: '批准经费（万元）'
  },
  {
    prop: 'completionsituation',
    label: '完成情况'
  }
]
const applicationForMajorIndustrialProjects_2_4 = [
  {
    prop: 'category',
    label: '成果类别'
  },
  {
    prop: 'name',
    label: '成果名称（如论文、著作须注明刊物或出版社）'
  },
  {
    prop: 'pubdate',
    label: '日期'
  },
  {
    prop: 'awardsituation',
    label: '获奖情况'
  },
  {
    prop: 'conversionsituation',
    label: '成果转化情况'
  }
]
const applicationForMajorIndustrialProjects_2_2_config = ref([
  {
    type: 'input',
    label: '单位名称',
    key: 'name'
  },
  {
    type: 'select',
    label: '参加形式',
    key: 'jointype',
    width: '100%',
    options: []
  },
  {
    type: 'select',
    label: '单位性质',
    key: 'unittype',
    width: '100%',
    options: []
  }
])
const applicationForMajorIndustrialProjects_2_3_config = ref([
  {
    type: 'input',
    label: '项目来源',
    key: 'source'
  },
  {
    type: 'input',
    label: '项目名称及编号',
    key: 'name'
  },
  {
    type: 'time',
    label: '批准时间',
    key: 'approvaldate',
    width: '100%'
  },
  {
    type: 'inputNumber',
    label: '批准经费（万元）',
    key: 'approvalfunds',
    width: '100%'
  },
  {
    type: 'select',
    label: '完成情况',
    key: 'completionsituation',
    width: '100%',
    options: []
  }
])
const applicationForMajorIndustrialProjects_2_4_config = [
  {
    type: 'input',
    label: '成果类别',
    key: 'category'
  },
  {
    type: 'input',
    label: '成果名称（如论文、著作须注明刊物或出版社）',
    key: 'name'
  },
  {
    type: 'time',
    label: '日期',
    key: 'pubdate',
    width: '100%'
  },
  {
    type: 'input',
    label: '获奖情况',
    key: 'awardsituation'
  },
  {
    type: 'input',
    label: '成果转化情况',
    key: 'conversionsituation'
  }
]
const tableFormData = ref({})
const sections = ref([
  {
    title: '其他主要联合申请单位（根据实际情况可填无）',
    tableData: tableData9.value,
    tableConfig: applicationForMajorIndustrialProjects_2_2,
    formConfig: applicationForMajorIndustrialProjects_2_2_config
  },
  {
    title: '首席专家作为主持人承担省级以上科研项目（横向项目）及完成情况（根据实际情况可填无）',
    tableData: tableData10.value,
    tableConfig: applicationForMajorIndustrialProjects_2_3,
    formConfig: applicationForMajorIndustrialProjects_2_3_config
  },
  {
    title: '首席专家及成员取得的与本项目有关的研究成果及获奖、转化情况（根据实际情况可填无）',
    tableData: tableData11.value,
    tableConfig: applicationForMajorIndustrialProjects_2_4,
    formConfig: applicationForMajorIndustrialProjects_2_4_config
  }
])
const isDialog = ref(false)
const formRef = ref()
const formRef2 = ref()
const type = ref()
const xiangGuanXueKe = ref([])
const xueKeFenLei = ref([])
const yanJiuLeiXing = ref([])
const yuQiChengGuoXingShi = ref([])
const currentSectionIndex = ref(0)
let currentIndex = ref(0)
const applicationFormData = ref({})
const applicationFormData2 = ref({})

const tableRules = {
  name: [{ required: true, message: '请输入子课题名称', trigger: 'blur' }],
  undertakingunit: [{ required: true, message: '请输入子课题承担单位', trigger: 'blur' }],
  leader: [{ required: true, message: '请输入子课题负责人', trigger: 'blur' }]
}

const emit = defineEmits(['setData', 'dataChanged', 'dataSaved'])
const currentFormConfig = computed(() => {
  return sections.value[currentSectionIndex.value].formConfig
})
const subjectLabels = computed(() => {
  if (!applicationFormData.value.subjectstype || applicationFormData.value.subjectstype.length === 0) {
    return ''
  }
  const parentOption = xueKeFenLei.value.find((item) => item.value == applicationFormData.value.subjectstype)
  if (!parentOption) {
    return ''
  }
  return `${parentOption.label}`
})
const relatedSubjectsLabels = computed(() => {
  if (!applicationFormData.value.relatedsubjects || applicationFormData.value.relatedsubjects.length === 0 || !xiangGuanXueKe.value) {
    return ''
  }

  return applicationFormData.value.relatedsubjects
    .map((subjectPair) => {
      if (!Array.isArray(subjectPair) || subjectPair.length < 2) {
        return ''
      }
      const [parentId, childId] = subjectPair
      const parentOption = xiangGuanXueKe.value.find((item) => item.value == parentId)
      if (!parentOption) {
        return ''
      }
      const childOption = parentOption.children?.find((item) => item.value == childId)
      if (!childOption) {
        return {}
      }
      return `${parentOption.label}/${childOption.label}`
    }) // 过滤掉空字符串
    .join(', ') // 用顿号连接多个学科
})
const handleDelete = (data, indexs, index) => {
  // 数据已变更
  emit('dataChanged')
  ElMessageBox.confirm('确定删除该条数据吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      sections.value[indexs].tableData.splice(index, 1)
    })
    .catch(() => {
      return
    })
}
// 新增
const handleAdd = (indexs) => {
  const length = sections.value[indexs].tableData.length
  if (length == 5) {
    proxy.$modal.msgWarning('最多添加5条数据')
    return
  }
  dialogTitle.value = '新增'
  isDialog.value = true
  currentSectionIndex.value = indexs
  type.value = 0
  // 操作状态变更
  emit('dataChanged')
}
// 编辑
const handleEdit = (data, indexs, index) => {
  dialogTitle.value = '编辑'
  isDialog.value = true
  tableFormData.value = {
    ...data,
    本人签名: data.本人签名 === null ? [] : data.本人签名
  }
  currentSectionIndex.value = indexs
  currentIndex.value = index
  type.value = 1
  // 操作状态变更
  emit('dataChanged')
}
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
// 设置参加形式和单位性质,完成情况
const setJointTypeAndUnitType = async (res) => {
  const { applicationArrayDto } = res
  const obj = applicationForMajorIndustrialProjects_2_2_config.value.find((item) => item.key == 'jointype')
  obj.options = applicationArrayDto.joinMethodEnum.map((item, index) => ({
    value: item,
    label: item
  }))
  const obj2 = applicationForMajorIndustrialProjects_2_2_config.value.find((item) => item.key == 'unittype')
  // obj2.options = applicationArrayDto.unitTypeEnum.map((item, index) => ({
  //   value: item,
  //   label: item
  // }))
  const res2 = await api32()
  obj2.options = res2.data.map((item) => ({
    value: item.name,
    label: item.name
  }))
  const obj3 = applicationForMajorIndustrialProjects_2_3_config.value.find((item) => item.key == 'completionsituation')
  obj3.options = applicationArrayDto.completionStatusEnum.map((item, index) => ({
    value: item,
    label: item
  }))
}

const submit = async () => {
  if (props.isReadOnly) return
  try {
    emit('dataSaved')
    const data = {
      appBaseinfo: {
        ...applicationFormData.value,
        plannedcompdate: applicationFormData.value.plannedcompdate,
        relatedsubjects: applicationFormData.value.relatedsubjects?.map((item) => item[1])
      },
      jointunitDtos: sections.value[0].tableData,
      leaderprojectDtos: sections.value[1].tableData,
      leaderresearchDtos: sections.value[2].tableData,
      appid: props.appid,
      batchid: props.batchid
    }
    const res = await api7(data)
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
  if (props.isReadOnly) return
  try {
    emit('dataSaved')
    await formRef.value.validate()
    const data = {
      appBaseinfo: {
        ...applicationFormData.value,
        plannedcompdate: applicationFormData.value.plannedcompdate,
        relatedsubjects: applicationFormData.value.relatedsubjects.map((item) => item[1])
      },
      jointunitDtos: sections.value[0].tableData,
      leaderprojectDtos: sections.value[1].tableData,
      leaderresearchDtos: sections.value[2].tableData,
      appid: props.appid,
      batchid: props.batchid
    }
    const res = await api7(data)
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
    const res = await api3({ appid: props.appid })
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
    yanJiuLeiXing.value = res.data.map((item) => {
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
      xiangGuanXueKe.value = res.data.map((item) => ({
        label: item.name,
        value: item.codeNum,
        children: item.children.map((item2) => {
          return {
            label: item2.name,
            value: item2.codeNum
          }
        })
      }))
      xueKeFenLei.value = res.data.map((item) => {
        return {
          label: item.name,
          value: item.codeNum
        }
      })
    }
  } catch (error) { }
}
const getExpectedResultsData = async () => {
  try {
    const res = await api6()
    yuQiChengGuoXingShi.value = res.data.map((item) => {
      return {
        label: item.name,

        value: item.name
      }
    })
  } catch (error) {
    ElMessage.error('获取预期成果形式失败')
  }
}
const setData = async (res) => {
  const { appBaseinfo, applicationArrayDto, leaderproject, leaderresearch, jointunit, appDeclarerinfo } = res
  if (appBaseinfo) {
    applicationFormData.value.expectedresults = appBaseinfo.expectedresults
    if (appBaseinfo.plannedcompdate) {
      const date = new Date(appBaseinfo.plannedcompdate)
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      applicationFormData.value.plannedcompdate = `${year}-${month}-${day}`
    }
    applicationFormData.value.keyword = appBaseinfo.keyword
    if (appBaseinfo.subjectstype) {
      applicationFormData.value.subjectstype = appBaseinfo.subjectstype
    }
  }

  if (!history.state.jytflag) {
    const res2 = await getUserInfoApi2ps({ userid: history.state.userid })
    if (res2.code === 200) {
      applicationFormData2.value = res2.data.declarerinfo || {}
      applicationFormData2.value.nickName = res2.data.nickName || ''
    }
  } else {
    const res = await getUserInfoApi2({ userid: history.state.userid })
    if (res.code === 200) {
      applicationFormData2.value = res.data.declarerinfo || {}
      applicationFormData2.value.nickName = res.data.nickName || ''
    }
  }
  if (applicationArrayDto) {
    if (applicationArrayDto.researchtype) {
      applicationFormData.value.researchtype = applicationArrayDto.researchtype
    }
    if (applicationArrayDto.expectedoutcome) {
      applicationFormData.value.expectedoutcome = applicationArrayDto.expectedoutcome
    }
    if (applicationArrayDto.relatedsubjects) {
      applicationFormData.value.relatedsubjects = applicationArrayDto.relatedsubjects.map((item) => {
        return item.map((item2) => {
          return Number(item2)
        })
      })
    }
  }
  sections.value[0].tableData = jointunit || []
  sections.value[1].tableData = leaderproject || []
  sections.value[2].tableData = leaderresearch || []
}

onMounted(() => {
  getSubject()
  getResearchTypeData()
  getExpectedResultsData()
})

// 监听 projectData 的变化
watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      setJointTypeAndUnitType(newVal)
      setData(newVal)
    }
  },
  { immediate: true }
)
const clearValidate = () => {
  if (formRef.value) {
    formRef.value.clearValidate()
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

.form-container {
  display: flex;
  flex-wrap: wrap;

  &>div {
    display: flex;

    &:not(:last-child) {
      min-width: 25%;
    }

    &:last-child {
      flex: 1;
    }

    .label {
      background-color: #f5f7fa;
      border: 1px solid #ebeef5;
      color: rgba(0, 0, 0, 0.7);
      padding: 10px;
      font-size: 12px;
      font-weight: 600;
      width: 100px;
      display: flex;
      align-items: center;
      justify-content: center;

      &:not(.onlabel) {
        border-top: none;
        border-left: none;
      }
    }

    .value {
      display: flex;
      align-items: center;
      flex: 1;
      padding: 5px;
      font-size: 12px;
      color: #303133;
      border: 1px solid #ebeef5;

      &:not(.onevalue) {
        border-left: none;
        border-top: none;
      }
    }

    .onevalue {
      border-left: none;
    }
  }
}
</style>
