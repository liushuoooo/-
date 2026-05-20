<template>
  <div>
    <p>申请项目类别: {{ xiangmuMing }}</p>
    <div class="page-container">
      <div style="text-align: center">
        <p style="font-weight: bold; font-size: 25px">教育部 河北省高校青年教师<br />科研创新能力支持项目（部省联动试点）<br />申报书</p>
        <div class="form-container">
          <div>
            <div class="label">项目名称</div>
            <div class="value">{{ majorIndustrialProjects_formData.name }}</div>
          </div>
          <div>
            <div class="label">申请人姓名</div>
            <div class="value">{{ majorIndustrialProjects_formData.leader }}</div>
          </div>
          <div>
            <div class="label">所在学校</div>
            <div class="value">{{ majorIndustrialProjects_formData.relyuniversity }}</div>
          </div>
          <div>
            <div class="label">所属领域</div>
            <div class="value">{{ majorIndustrialProjects_formData.domain }}</div>
          </div>
          <div>
            <div class="label">填表时间</div>
            <div class="value">{{ majorIndustrialProjects_formData.applicationdate }}</div>
          </div>
        </div>
        <p style="font-weight: 600">河北省教育厅 河北省财政厅制<br />2025年7月</p>
      </div>
    </div>
  </div>
</template>
<script setup>
import { getUserInfoApi, getUserInfoApi2 } from '@/api/system/user'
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

const emit = defineEmits(['setData'])
const formRef = ref()
const xiangmuMing = ref()
const majorIndustrialProjects_formData = ref({
  domain: null
})

const getUserInfo = async () => {
  try {
    if (props.isReadOnly) {
      const res = await getUserInfoApi2({ userid: history.state.userid })
      if (res.code === 200) {
        majorIndustrialProjects_formData.value.relyuniversity = res.data.declarerinfo?.relyingunit
      }
    } else {
      const res = await getUserInfoApi()
      if (res.code === 200) {
        majorIndustrialProjects_formData.value.relyuniversity = res.data.declarerinfo?.relyingunit
      }
    }
  } catch (error) {
    return
  }
}
const setData = (res) => {
  const { appSummary } = res
  if (appSummary) {
    majorIndustrialProjects_formData.value = {
      ...majorIndustrialProjects_formData.value,
      name: appSummary.name,
      leader: appSummary.leader,
      relyuniversity: appSummary.relyuniversity,
      applicationdate: appSummary.applicationdate,
      domain: appSummary.domain
    }
  }
  if (!appSummary?.relyuniversity) {
    getUserInfo()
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
watch(
  () => history.state,
  (newQuery) => {
    xiangmuMing.value = newQuery.xiangmuMing
  },
  { immediate: true }
)
onMounted(() => { })
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}

:deep(.el-form-item__label) {
  font-size: 12px;
}

.form-container {
  max-width: 30%;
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
