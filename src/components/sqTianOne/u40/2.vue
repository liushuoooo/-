<template>
  <div class="page-container">
    <h3 class="pagetitle">基本信息</h3>
    <div style="display: flex; border: 1px solid #ebeef5; border-bottom: none">
      <div style="writing-mode: vertical-lr; text-align: center; border-right: 1px solid #ebeef5; padding: 20px">申请人信息</div>
      <el-descriptions :column="4" size="small" border label-width="12%">
        <el-descriptions-item label="姓名">
          {{ applicationFormData.name }}
        </el-descriptions-item>
        <el-descriptions-item label="出生年月">
          {{ dayjs(applicationFormData.birthdate).format('YYYY-MM-DD') }}
        </el-descriptions-item>
        <el-descriptions-item label="性别" width="10%">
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
      <div style="writing-mode: vertical-lr; text-align: center; padding: 20px; border-top: 1px solid #ebeef5">高校信息</div>
      <el-descriptions size="small" border label-width="12%">
        <el-descriptions-item label="学校名称" min-width="12%">
          {{ applicationFormData3.universityname }}
        </el-descriptions-item>
        <el-descriptions-item label="联系人" min-width="12%">
          {{ applicationFormData3.universitycontacts }}
        </el-descriptions-item>
        <el-descriptions-item label="电话" min-width="12%">
          {{ applicationFormData3.universityphone }}
        </el-descriptions-item>
      </el-descriptions>
    </div>
    <div style="display: flex; border: 1px solid #ebeef5; border-top: none">
      <div style="writing-mode: vertical-lr; text-align: center; border-right: 1px solid #ebeef5;border-top: 1px solid #ebeef5; padding: 20px">项目基本信息</div>
      <el-descriptions size="small" border label-width="12%">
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
  </div>
</template>
<script setup>
import { api1, api13 } from '@/api/sqs_tian'
import { getUserInfoApi } from '@/api/system/user'
import dayjs from 'dayjs'
const props = defineProps({
  projectData: {
    type: Object,
    default: () => ({})
  }
})
const xiangGuanXueKe = ref([])
const xueKeFenLei = ref([])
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
const protitleOptions = ref([])
const filteredProtitleOptions = ref([])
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
  } catch (error) {}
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
    return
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
    return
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
// 监听 projectData 的变化
watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      setData(newVal)
    }
  },
  { immediate: true }
)
onMounted(() => {
  getSubject()
  getJobTitleData()
})

</script>

<style lang="scss" scoped>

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
