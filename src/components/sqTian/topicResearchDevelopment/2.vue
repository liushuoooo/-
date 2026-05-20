<template>
  <div class="page-container">
    <h3 class="pagetitle">项目基本信息</h3>
    <div style="display: flex; border: 1px solid #ebeef5">
      <div style="writing-mode: vertical-lr; text-align: center; border-right: 1px solid #ebeef5; padding: 20px">项目情况</div>
      <el-form
        :model="applicationFormData"
        :rules="applicationRules"
        ref="formRef"
        style="width: 90%; padding: 10px"
        label-width="auto"
        label-position="left">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="研究类型" prop="researchtype">
              <el-select v-model="applicationFormData.researchtype" multiple style="width: 100%" placeholder="" :disabled="props.isReadOnly">
                <el-option v-for="item in yanJiuLeiXing" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
            <el-form-item label="预期成果应用行业及领域" prop="expectedresults">
              <el-input v-model="applicationFormData.expectedresults" :disabled="props.isReadOnly" />
            </el-form-item>
            <el-form-item label="关键词" prop="keyword">
              <el-input v-model="applicationFormData.keyword" :disabled="props.isReadOnly" />
            </el-form-item>
            <el-form-item label="相关学科" prop="relatedsubjects">
              <el-cascader
                v-model="applicationFormData.relatedsubjects"
                :props="{ multiple: true }"
                :options="xiangGuanXueKe"
                style="width: 100%"
                placeholder=""
                @change="changeCascader"
                :disabled="props.isReadOnly"
                filterable />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="预期成果形式" prop="expectedoutcome">
              <el-select v-model="applicationFormData.expectedoutcome" multiple style="width: 100%" placeholder="" :disabled="props.isReadOnly">
                <el-option v-for="item in yuQiChengGuoXingShi" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
            <el-form-item label="计划完成时间" prop="plannedcompdate">
              <el-date-picker
                v-model="applicationFormData.plannedcompdate"
                :disabled-date="pickeroptions"
                type="date"
                value-format="YYYY-MM-DD"
                style="width: 100%"
                :disabled="props.isReadOnly" />
            </el-form-item>
            <el-form-item label="学科分类" prop="subjectstype">
              <el-select v-model="applicationFormData.subjectstype" style="width: 100%" placeholder="" :disabled="props.isReadOnly" filterable>
                <el-option v-for="item in xueKeFenLei" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div style="display: flex; border: 1px solid #ebeef5; border-top: none">
      <div style="writing-mode: vertical-lr; text-align: center; border-right: 1px solid #ebeef5; padding: 20px">首席专家情况</div>
      <el-form :model="applicationFormData2" ref="formRef2" style="width: 90%; padding: 10px" label-width="auto" label-position="left">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="姓名" prop="nickName">
              <el-input v-model="applicationFormData2.nickName" :disabled="true" />
            </el-form-item>
            <el-form-item label="性别" prop="gender">
              <el-input v-model="applicationFormData2.gender" :disabled="true" />
            </el-form-item>
            <el-form-item label="出生年月" prop="birthdate">
              <el-input v-model="applicationFormData2.birthdate" :disabled="true" />
            </el-form-item>
            <el-form-item label="证件号码" prop="idnumber">
              <el-input v-model="applicationFormData2.idnumber" :disabled="true" />
            </el-form-item>
            <el-form-item label="专业领域" prop="specialty">
              <el-input v-model="applicationFormData2.specialty" :disabled="true" />
            </el-form-item>
            <el-form-item label="联系电话" prop="tel">
              <el-input v-model="applicationFormData2.tel" :disabled="true" />
            </el-form-item>
            <el-form-item label="E-mail" prop="email">
              <el-input v-model="applicationFormData2.email" :disabled="true" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="学位" prop="degree">
              <el-input v-model="applicationFormData2.degree" :disabled="true" />
            </el-form-item>
            <el-form-item label="学位授予时间" prop="degreedate">
              <el-input v-model="applicationFormData2.degreedate" :disabled="true" />
            </el-form-item>
            <el-form-item label="学历" prop="educational">
              <el-input v-model="applicationFormData2.educational" :disabled="true" />
            </el-form-item>
            <el-form-item label="获得学历时间" prop="educationaldate">
              <el-input v-model="applicationFormData2.educationaldate" :disabled="true" />
            </el-form-item>
            <el-form-item label="职称" prop="protitle">
              <el-input v-model="applicationFormData2.protitle" :disabled="true" />
            </el-form-item>
            <el-form-item label="行政职务" prop="curradminposition">
              <el-input v-model="applicationFormData2.curradminposition" :disabled="true" />
            </el-form-item>

            <el-form-item label="所依托的科研平台、重点学科名称" prop="relyplatform">
              <el-input v-model="applicationFormData2.relyplatform" :disabled="true" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <template v-for="(section, indexs) in sections" :key="section">
      <div class="section-title">
        <span>
          {{ section.title }}
        </span>
        <el-button
          type="primary"
          size="small"
          @click="handleAdd(indexs)"
          style="float: right"
          :disabled="props.isReadOnly"
          v-show="!props.isReadOnly"
          >新增</el-button
        >
      </div>
      <Table
        :showIndex="true"
        :stripe="true"
        :tableData="section.tableData"
        :tableConfig="section.tableConfig"
        @modify="
          (data, index) => {
            if (!props.isReadOnly) handleEdit(data, indexs, index)
          }
        "
        @sc="
          (data, index) => {
            if (!props.isReadOnly) handleDelete(data, indexs, index)
          }
        "
        :isReadOnly="props.isReadOnly">
      </Table>
    </template>
    <Dialog
      v-if="isDialog"
      width="90%"
      :title="dialogTitle"
      :formConfig="currentFormConfig"
      :formData="tableFormData"
      :rules="tableRules"
      @close="cancelForm"
      @submit="submitForm"></Dialog>
    <div v-if="!props.isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit" :disabled="props.isReadOnly"> 暂存本页 </el-button>
      <el-button type="success" size="small" @click="submit2" :disabled="props.isReadOnly"> 提交本页 </el-button>
      <el-button plain size="small" @click="close"> 关闭 </el-button>
    </div>
    <div v-if="props.isReadOnly" class="pagefooter">
      <el-button plain size="small" @click="close"> 关闭 </el-button>
    </div>
  </div>
</template>
<script setup>
import { api1, api3, api5, api6, api7, api32 } from '@/api/sqs_tian'
import { ElMessage, ElMessageBox } from 'element-plus'
import Table from '@/components/CustomTable/index.vue'
import Dialog from '@/components/CustomDialog/index.vue'
import { getUserInfoApi2 } from '@/api/system/user'
import { useRoute, useRouter } from 'vue-router'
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
const router = useRouter()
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
  },
  {
    slot: 'cz',
    label: '操作'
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
  },
  {
    slot: 'cz',
    label: '操作'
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
  },
  {
    slot: 'cz',
    label: '操作'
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
const applicationRules = {
  researchtype: [{ required: true, message: '请选择研究类型', trigger: 'change' }],
  expectedoutcome: [{ required: true, message: '请选择预期成果形式', trigger: 'change' }],
  expectedresults: [
    {
      required: true,
      message: '请输入预期成果应用行业及领域',
      trigger: 'blur'
    }
  ],
  plannedcompdate: [{ required: true, message: '请选择计划完成时间', trigger: 'change' }],
  keyword: [{ required: true, message: '请输入关键词', trigger: 'blur' }],
  subjectstype: [{ required: true, message: '请选择学科分类', trigger: 'change' }],
  relatedsubjects: [{ required: true, message: '请选择相关学科', trigger: 'change' }],
  所属学科: [{ required: true, message: '请选择所属学科', trigger: 'change' }],
  学科代码: [{ required: true, message: '请输入学科代码', trigger: 'blur' }],
  项目名称: [{ required: true, message: '请输入项目名称', trigger: 'blur' }],
  姓名: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  性别: [{ required: true, message: '请选择性别', trigger: 'change' }],
  出生年月: [{ required: true, message: '请选择出生年月', trigger: 'change' }],
  证件号码: [
    { required: true, message: '请输入证件号码', trigger: 'blur' },
    {
      pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)|(^[A-Z]\d{6,10}(\(\w{1}\))?$)/,
      message: '请输入正确的身份证号码或护照号码',
      trigger: 'blur'
    }
  ],
  专业领域: [{ required: true, message: '请输入专业领域', trigger: 'blur' }],
  学位: [{ required: true, message: '请选择学位', trigger: 'change' }],
  学历: [{ required: true, message: '请选择学历', trigger: 'change' }],
  职称: [{ required: true, message: '请输入职称', trigger: 'blur' }],
  学位授予时间: [{ required: true, message: '请选择学位授予时间', trigger: 'change' }],
  获得学历时间: [{ required: true, message: '请选择获得学历时间', trigger: 'change' }],
  行政职务: [{ required: true, message: '请输入行政职务', trigger: 'blur' }],
  联系电话: [
    { required: true, message: '请输入联系电话', trigger: 'blur' },
    {
      pattern: /^1[3-9]\d{9}$/,
      message: '请输入正确的手机号码',
      trigger: 'blur'
    }
  ],
  'E-mail': [
    { required: true, message: '请输入E-mail', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      message: '请输入正确的邮箱地址',
      trigger: 'blur'
    }
  ],
  '所依托的科研平台、重点学科名称': [
    {
      required: true,
      message: '请输入所依托的科研平台、重点学科名称',
      trigger: 'blur'
    }
  ]
}
const tableRules = {
  name: [{ required: true, message: '请输入子课题名称', trigger: 'blur' }],
  undertakingunit: [{ required: true, message: '请输入子课题承担单位', trigger: 'blur' }],
  leader: [{ required: true, message: '请输入子课题负责人', trigger: 'blur' }]
}

const emit = defineEmits(['setData', 'close', 'dataChanged', 'dataSaved'])
const currentFormConfig = computed(() => {
  return sections.value[currentSectionIndex.value].formConfig
})
const pickeroptions = (time) => {
  var currentDate = new Date()
  currentDate.setDate(currentDate.getDate() - 1)
  return time.getTime() < currentDate
}
const changeCascader = (v) => {}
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

// 日期格式化函数
const formatDateToString = (date) => {
  if (!date) return null
  if (typeof date === 'string') return date
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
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
const close = () => {
  emit('close')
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
  } catch (error) {}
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

  if (props.isReadOnly) {
    const res2 = await getUserInfoApi2({ userid: route.query.userid })
    if (res2.code === 200) {
      applicationFormData2.value = res2.data.declarerinfo || {}
      applicationFormData2.value.nickName = res2.data.nickName || ''
    }
  } else {
    if (appDeclarerinfo) {
      applicationFormData2.value = appDeclarerinfo.declarerinfo || {}
      applicationFormData2.value.nickName = appDeclarerinfo.nickName || ''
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
</style>
