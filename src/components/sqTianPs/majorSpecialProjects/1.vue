<template>
  <div>
    <p>申请项目类别: {{ xiangmuMing }}</p>
    <div class="page-container">
      <div style="text-align: center">
        <p style="font-weight: bold; font-size: 25px">河北省高等学校<br />科学研究项目申请书</p>
        <div class="form-container">
          <div>
            <div class="label onlabel">所属学科</div>
            <div class="value onevalue">{{ subjectLabels }}</div>
          </div>
          <div>
            <div class="label">项目名称</div>
            <div class="value">{{ majorIndustrialProjects_formData.name }}</div>
          </div>

          <div>
            <div class="label">项目负责人</div>
            <div class="value">{{ majorIndustrialProjects_formData.leader }}</div>
          </div>
          <div>
            <div class="label">联系电话</div>
            <div class="value">{{ majorIndustrialProjects_formData.telphone }}</div>
          </div>

          <div>
            <div class="label">通信地址</div>
            <div class="value">{{ majorIndustrialProjects_formData.address }}</div>
          </div>
          <div>
            <div class="label">邮政编码</div>
            <div class="value">{{ majorIndustrialProjects_formData.zipcode }}</div>
          </div>

          <div>
            <div class="label">依托学校</div>
            <div class="value">{{ majorIndustrialProjects_formData.relyuniversity }}</div>
          </div>
          <div>
            <div class="label">合作单位</div>
            <div class="value">{{ majorIndustrialProjects_formData.cooperatepartner }}</div>
          </div>

          <div>
            <div class="label">申请日期</div>
            <div class="value">{{ majorIndustrialProjects_formData.applicationdate }}</div>
          </div>
        </div>
        <p style="font-weight: 600">河北省教育厅制 <br />{{ currentYearText }}</p>
      </div>
    </div>
  </div>
</template>
<script setup>
import { api1 } from '@/api/sqs_tian'
import { getUserInfoApi2ps, getUserInfoApi2 } from '@/api/system/user'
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
const suoshuxueke = ref([])
const xiangmuMing = ref()
const majorIndustrialProjects_formData = ref({})
const majorIndustrialProjects_config = ref([
  {
    type: 'cascader',
    label: '所属学科',
    key: 'belongsubjects',
    options: [],
    width: '100%'
  },
  {
    type: 'input',
    label: '项目名称',
    key: 'name'
  },
  {
    type: 'input',
    label: '项目负责人',
    key: 'leader',
    disabled: true
  },
  {
    type: 'input',
    label: '联系电话',
    key: 'telphone'
  },
  {
    type: 'input',
    label: '通信地址',
    key: 'address'
  },
  {
    type: 'input',
    label: '邮政编码',
    key: 'zipcode'
  },
  {
    type: 'input',
    label: '依托学校',
    key: 'relyuniversity'
  },
  {
    type: 'input',
    label: '合作单位',
    key: 'cooperatepartner'
  },
  {
    type: 'time',
    label: '申请日期',
    key: 'applicationdate',
    width: '100%'
  }
])
const currentYearText = computed(() => {
  const currentYear = new Date().getFullYear()
  const yearMap = {
    2020: '二〇二〇',
    2021: '二〇二一',
    2022: '二〇二二',
    2023: '二〇二三',
    2024: '二〇二四',
    2025: '二〇二五',
    2026: '二〇二六',
    2027: '二〇二七',
    2028: '二〇二八',
    2029: '二〇二九',
    2030: '二〇三〇'
  }
  return yearMap[currentYear] || currentYear.toString()
})
// 计算属性：获取当前学科的中文标签
const subjectLabels = computed(() => {
  return getSubjectLabels(majorIndustrialProjects_config.value[0].options, majorIndustrialProjects_formData.value.belongsubjects)
})
// 将belongsubjects数组转换为中文标签
const getSubjectLabels = (options, belongsubjects) => {
  if (!belongsubjects || !Array.isArray(belongsubjects) || belongsubjects.length === 0) {
    return ''
  }

  const [parentId, childId] = belongsubjects
  const parentOption = options.find((item) => item.value == parentId)

  if (!parentOption) {
    return ''
  }

  const childOption = parentOption.children?.find((item) => item.value == childId)

  if (!childOption) {
    return parentOption.label
  }
  return `${parentOption.label} - ${childOption.label}`
}
const getSubjectData = async () => {
  const res = await api1()
  const obj = majorIndustrialProjects_config.value.find((item) => item.key === 'belongsubjects')
  obj.options = res.data.map((item) => ({
    label: item.name,
    value: item.codeNum,
    children: item.children.map((item2) => {
      return {
        label: item2.name,
        value: item2.codeNum
      }
    })
  }))
  suoshuxueke.value = obj.options
}
const setData = (res) => {
  const { appSummary, belongsubjects } = res
  if (appSummary && belongsubjects) {
    majorIndustrialProjects_formData.value = {
      belongsubjects: belongsubjects.map((item) => Number(item)),
      name: appSummary.name,
      leader: appSummary.leader,
      telphone: appSummary.telphone,
      address: appSummary.address,
      zipcode: appSummary.zipcode,
      relyuniversity: appSummary.relyuniversity,
      cooperatepartner: appSummary.cooperatepartner,
      applicationdate: appSummary.applicationdate
    }
  }
}
const getUserInfo = async () => {
  try {
    if (!history.state.jytflag) {
      const res = await getUserInfoApi2ps({ userid: history.state.userid })
      if (res.code === 200) {
        majorIndustrialProjects_formData.value.leader = res.data.nickName
      }
    } else {
      const res = await getUserInfoApi2({ userid: history.state.userid })
      if (res.code === 200) {
        majorIndustrialProjects_formData.value.leader = res.data.nickName
      }
    }
  } catch (error) {
    console.log(error)
  }
}

watch(
  () => props.projectData,
  (newVal) => {
    if (newVal && Object.keys(newVal).length > 0) {
      setData(newVal)
    }
  },
  { immediate: true }
)
watch(
  () => history.state,
  (newQuery) => {
    xiangmuMing.value = newQuery.xiangmuMing
  },
  { immediate: true }
)
onMounted(() => {
  getSubjectData()
  getUserInfo()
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
  max-width: 60%;
  margin: 0 auto;

  &>div {
    display: flex;

    .label {
      background-color: #f5f7fa;
      border: 1px solid #ebeef5;
      color: rgba(0, 0, 0, 0.7);
      padding: 10px;
      font-size: 12px;
      font-weight: 600;
      min-width: 100px;
      display: flex;
      align-items: center;
      justify-content: center;

      &:not(.onlabel) {
        border-top: none;
      }
    }

    .value {
      display: flex;
      flex: 1;
      align-items: center;
      min-width: 100px;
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
