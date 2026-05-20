<template>
  <div class="page-container">
    <h3 class="pagetitle">校验并提交申报</h3>
    <div v-if="!isShow3">
      <el-button type="primary" size="small" class="text-align: center" @click="submit"
        :disabled="isReadOnly">开始完整性检查</el-button>
      <el-button type="danger" size="small" class="text-align: center" @click="submit1"
        :disabled="!isShow1">确认信息完整</el-button>
    </div>
    <div v-if="!isShow3" :class="[isReadOnly ? 'scroll-container-readonly' : 'scroll-container']">
      <!-- 第一页项目情况问题项 -->
      <div v-if="page1Result.length > 0">
        <h3 style="color: #e6a23c; text-align: left; margin: 10px 0 5px 0">第一页项目基本信息问题项：</h3>
        <div v-for="(value, key) in page1Result" :key="value">
          <div style="color: #333; text-align: left; margin-left: 20px; margin: 3px 0">
            {{ value.replace(/^第.*?页.*?:/, '') }}
          </div>
        </div>
      </div>

      <!-- 第二页项目情况问题项 -->
      <div v-if="page2Result.length > 0">
        <h3 style="color: #e6a23c; text-align: left; margin: 10px 0 5px 0">第二页基本信息问题项：</h3>
        <div v-for="(value, key) in page2Result" :key="value">
          <div style="color: #333; text-align: left; margin-left: 20px; margin: 3px 0">
            {{ value.replace(/^第.*?页.*?:/, '') }}
          </div>
        </div>
      </div>

      <!-- 第三页个人申报材料问题项 -->
      <div v-if="page3Result.length > 0">
        <h3 style="color: #e6a23c; text-align: left; margin: 10px 0 5px 0">第三页个人申报材料问题项：</h3>
        <div v-for="(value, key) in page3Result" :key="value">
          <div style="color: #333; text-align: left; margin-left: 20px; margin: 3px 0">
            {{ value.replace(/^第.*?页.*?:/, '') }}
          </div>
        </div>
      </div>

      <!-- 第四页项目承诺书问题项 -->
      <div v-if="page4Result.length > 0">
        <h3 style="color: #e6a23c; text-align: left; margin: 10px 0 5px 0">第四页项目承诺书问题项：</h3>
        <div v-for="(value, key) in page4Result" :key="value">
          <div style="color: #333; text-align: left; margin-left: 20px; margin: 3px 0">
            {{ value.replace(/^第.*?页.*?:/, '') }}
          </div>
        </div>
      </div>

      <!-- 第五页附件目录问题项 -->
      <div v-if="page5Result.length > 0">
        <h3 style="color: #e6a23c; text-align: left; margin: 10px 0 5px 0">第五页附件目录问题项：</h3>
        <div v-for="(value, key) in page5Result" :key="value">
          <div style="color: #333; text-align: left; margin-left: 20px; margin: 3px 0">
            {{ value.replace(/^第.*?页.*?:/, '') }}
          </div>
        </div>
      </div>

      <!-- 完成状态提示 -->
      <div
        v-if="isShow1 && !page1Result.length && !page2Result.length && !page3Result.length && !page4Result.length && !page5Result.length">
        <div style="text-align: center; color: #67c23a; font-size: 18px; font-weight: bold; margin: 20px 0">
          ✅ 所有必填项已填写完成，可以提交申报！
        </div>
      </div>
    </div>
    <div v-if="isShow3" style="text-align: center; font-size: 20px; font-weight: bold">
      <el-result icon="success" title="填写确认" sub-title="您已经完成所有必填项的填写确认，请前往列表页进行提交"></el-result>
    </div>
  </div>
</template>
<script setup>
import { api31, api33 } from '@/api/sqs_tian'
import { getUserInfoApi } from '@/api/system/user'
import { ElMessage } from 'element-plus'

const props = defineProps({
  id: {
    type: Number,
    default: 0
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
const page1Result = ref([])
const page2Result = ref([])
const page3Result = ref([])
const page4Result = ref([])
const page5Result = ref([])
const isShow1 = ref(false)
const isShow3 = ref(false)

// 各页面必填字段定义
// 第一页：项目基本信息（appSummary中的字段）
const page1Fields = ['name', 'leader', 'relyuniversity', 'domain', 'applicationdate']
// 第二页：项目情况（分为appRecoapplicant和appRecobaseinfo两部分）
const page2ApplicantFields = [
  'name',
  'gender',
  'birthdate',
  'ethnicity',
  'degree',
  'protitle',
  'idnumber',
  'telphone',
  'idtype',
  'entrytime',
  'country',
  'email',
  'workunit',
  'adminposition'
]
const page2BaseFields = [
  'universityname',
  'universitycontacts',
  'universityphone',
  'name',
  'engname',
  'researchduration',
  'category',
  'firstsubjects',
  'secondarysubjects',
  'fundingamount'
]
const page2ApplicantFieldNameMap = {
  name: '姓名',
  gender: '性别',
  birthdate: '出生年月',
  ethnicity: '民族',
  degree: '学位',
  protitle: '职称',
  idnumber: '证件号码',
  telphone: '电话',
  idtype: '证件类型',
  entrytime: '入职时间',
  country: '国家/地区',
  email: '电子邮箱',
  workunit: '工作单位',
  adminposition: '行政任职情况'
}
const page2BaseFieldNameMap = {
  universityname: '学校名称',
  universitycontacts: '联系人',
  universityphone: '电话',
  name: '项目名称',
  engname: '英文名称',
  researchduration: '研究期限',
  category: '项目类别',
  firstsubjects: '一级学科',
  secondarysubjects: '二级学科',
  fundingamount: '申请资助经费额度(万/年)'
}
// 第三页：个人申报材料（appRecobaseinfo中的字段）
const page3Fields = ['researchplan', 'expectedresults', 'representativeachievements']

// 第五页：附件目录（appFiles 中固定 8 个附件）
const page5AttachmentFields = [
  { key: 'filedata1', name: '经费预算方案' },
  { key: 'filedata2', name: '学校配套支持方案' },
  { key: 'filedata3', name: '佐证材料-项目申请人入职相关证明材料' },
  { key: 'filedata4', name: '佐证材料-项目经费预算必要性说明' },
  { key: 'filedata5', name: '佐证材料-代表性成果佐证材料' },
  { key: 'filedata6', name: '佐证材料-学校党委公函' },
  { key: 'filedata7', name: '推荐表' },
  // { key: 'filedata8', name: '省内相关行业专家推荐意见' }
]

// 字段名称映射
const fieldNameMap = {
  // 第一页字段
  name: '项目名称',
  leader: '申请人姓名',
  relyuniversity: '所在学校',
  domain: '所属领域',
  applicationdate: '填表时间',

  // 第二页申请人信息字段
  gender: '性别',
  birthdate: '出生年月',
  ethnicity: '民族',
  degree: '学位',
  protitle: '职称',
  idnumber: '证件号码',
  telphone: '电话',
  idtype: '证件类型',
  entrytime: '入职时间',
  country: '国家/地区',
  email: '电子邮箱',
  workunit: '工作单位',
  adminposition: '行政任职情况',

  // 第二页高校信息字段
  universityname: '学校名称',
  universitycontacts: '联系人',
  universityphone: '电话',

  // 第二页项目基本信息字段
  engname: '英文名称',
  researchduration: '研究期限',
  category: '项目类别',
  firstsubjects: '一级学科',
  secondarysubjects: '二级学科',
  fundingamount: '申请资助经费额度(万/年)',

  // 第三页字段
  researchplan: '拟开展研究计划及科学意义',
  expectedresults: '未来五年的预期成效和总体目标',
  representativeachievements: '代表性成果、学术创新点及其科学价值',

  // 第四页字段
  appAttrs: '项目承诺书PDF文件'
}

// 辅助函数：检查字段值是否为空
const isEmptyValue = (value) => {
  if (value === null || value === undefined || value === '') {
    return true
  }
  if (Array.isArray(value)) {
    return value.length === 0
  }
  if (typeof value === 'string') {
    return value.trim() === ''
  }
  return false
}

const normalizeArrayFieldValue = (value) => {
  if (Array.isArray(value)) {
    return value
  }
  if (typeof value === 'string') {
    const trimmed = value.trim()
    if (!trimmed) return []
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
      try {
        const parsed = JSON.parse(trimmed)
        return Array.isArray(parsed) ? parsed : [trimmed]
      } catch (error) {
        return [trimmed]
      }
    }
    return trimmed.split(',').map((item) => item.trim()).filter(Boolean)
  }
  return value
}

const pickFirstObject = (...candidates) => {
  for (const item of candidates) {
    if (item && typeof item === 'object' && !Array.isArray(item)) {
      return item
    }
  }
  return {}
}

const mergePreferNonEmpty = (fallbackObj, apiObj) => {
  const result = { ...(fallbackObj || {}) }
  const source = apiObj || {}
  Object.keys(source).forEach((key) => {
    if (!isEmptyValue(source[key])) {
      result[key] = source[key]
    }
  })
  return result
}

const emit = defineEmits(['setReadOnly'])

// 第一页校验函数 - 检查appSummary
const checkPage1Fields = (data) => {
  const missingFields = []
  const summaryData = data.appSummary || {}

  // 检查appSummary中的基本字段
  page1Fields.forEach((field) => {
    const fieldValue = summaryData[field]
    if (isEmptyValue(fieldValue)) {
      missingFields.push(`第一页项目情况:${fieldNameMap[field]}`)
    }
  })

  return {
    isValid: missingFields.length === 0,
    missingFields
  }
}

// 第二页校验函数 - 检查appRecoapplicant和appRecobaseinfo
const buildApplicantFallbackFromUserInfo = (userInfoRes) => {
  const userInfo = userInfoRes?.data || {}
  const declarerInfo = userInfo.declarerinfo || {}
  return {
    name: userInfo.nickName || userInfo.realName || userInfo.name || declarerInfo.nickName || declarerInfo.realName || '',
    gender: declarerInfo.gender || '',
    birthdate: declarerInfo.birthdate || '',
    ethnicity: declarerInfo.ethnicity || '',
    degree: declarerInfo.degree || '',
    protitle: declarerInfo.protitle || '',
    idnumber: declarerInfo.idnumber || '',
    telphone: declarerInfo.tel || '',
    idtype: declarerInfo.idtype || '',
    entrytime: declarerInfo.entrytime || '',
    country: declarerInfo.country || declarerInfo.countryregion || '',
    email: declarerInfo.email || '',
    workunit: declarerInfo.workunit || declarerInfo.relyingunit || '',
    adminposition: declarerInfo.curradminposition || ''
  }
}

const buildBaseInfoFallbackFromUserInfo = (userInfoRes) => {
  const declarerInfo = userInfoRes?.data?.declarerinfo || {}
  return {
    universityname: declarerInfo.relyingunit || ''
  }
}

const checkPage2Fields = (data, userInfoRes) => {
  const missingFields = []
  const applicantData = mergePreferNonEmpty(
    buildApplicantFallbackFromUserInfo(userInfoRes),
    pickFirstObject(
      data.appRecoapplicant,
      data.appRecoApplicant,
      data.appRecoapplicantDto,
      data.appRecoApplicantDto,
      data.applicationArrayDto?.appRecoapplicant,
      data.applicationArrayDto?.appRecoApplicant
    )
  )
  const baseInfoData = mergePreferNonEmpty(
    buildBaseInfoFallbackFromUserInfo(userInfoRes),
    pickFirstObject(
      data.appRecobaseinfo,
      data.appRecoBaseinfo,
      data.appRecobaseinfoDto,
      data.appRecoBaseinfoDto,
      data.applicationArrayDto?.appRecobaseinfo,
      data.applicationArrayDto?.appRecoBaseinfo
    )
  )
  const arrayData = pickFirstObject(data.applicationArrayDto)

  // 兼容后端可能将 phone 字段命名为 telephone 的情况
  if (isEmptyValue(applicantData.telphone) && !isEmptyValue(applicantData.telephone)) {
    applicantData.telphone = applicantData.telephone
  }

  // 检查申请人信息字段（appRecoapplicant）
  page2ApplicantFields.forEach((field) => {
    const fieldValue = applicantData[field]
    if (isEmptyValue(fieldValue)) {
      missingFields.push(`第二页申请人信息:${page2ApplicantFieldNameMap[field] || fieldNameMap[field] || field}`)
    }
  })

  // 检查项目基本信息字段（appRecobaseinfo）
  page2BaseFields.forEach((field) => {
    let fieldValue = baseInfoData[field]

    // 学科字段优先取 applicationArrayDto，不存在时回退到 appRecobaseinfo
    if (field === 'firstsubjects') {
      fieldValue = normalizeArrayFieldValue(arrayData.firstsubjects)
      if (isEmptyValue(fieldValue)) {
        fieldValue = normalizeArrayFieldValue(baseInfoData.firstsubjects)
      }
    } else if (field === 'secondarysubjects') {
      fieldValue = normalizeArrayFieldValue(arrayData.secondarysubjects)
      if (isEmptyValue(fieldValue)) {
        fieldValue = normalizeArrayFieldValue(baseInfoData.secondarysubjects)
      }
    }

    if (isEmptyValue(fieldValue)) {
      missingFields.push(`第二页项目基本信息:${page2BaseFieldNameMap[field] || fieldNameMap[field] || field}`)
    }
  })

  return {
    isValid: missingFields.length === 0,
    missingFields
  }
}

// 第三页校验函数 - 检查appRecobaseinfo中的个人申报材料
const checkPage3Fields = (data) => {
  const missingFields = []
  const baseInfoData = data.appRecobaseinfo || {}

  // 检查个人申报材料字段
  page3Fields.forEach((field) => {
    const fieldValue = baseInfoData[field]
    if (isEmptyValue(fieldValue)) {
      missingFields.push(`第三页个人申报材料:${fieldNameMap[field]}`)
    }
  })

  return {
    isValid: missingFields.length === 0,
    missingFields
  }
}

// 第四页校验函数 - 检查appAttrs中的项目承诺书
const checkPage4Fields = (data) => {
  const missingFields = []
  const appAttrs = data.appAttrs || {}

  // 检查项目承诺书PDF文件（appAttrs[13]）
  const commitmentFile = appAttrs[13]
  if (isEmptyValue(commitmentFile) || !Array.isArray(commitmentFile) || commitmentFile.length === 0) {
    missingFields.push(`第四页项目承诺书:${fieldNameMap.appAttrs}`)
  }

  return {
    isValid: missingFields.length === 0,
    missingFields
  }
}

// 第五页校验函数 - 检查附件目录固定 8 项
const checkPage5Fields = (data) => {
  const missingFields = []
  const appFiles = data.appFiles || {}

  page5AttachmentFields.forEach((item) => {
    const fieldValue = appFiles[item.key]
    if (isEmptyValue(fieldValue)) {
      missingFields.push(`第五页附件目录:${item.name}`)
    }
  })

  return {
    isValid: missingFields.length === 0,
    missingFields
  }
}

// 完整性检查
const submit = async () => {
  try {
    const [res, userInfoRes] = await Promise.allSettled([api31({ appid: props.appid }), getUserInfoApi()])
    const checkRes = res.status === 'fulfilled' ? res.value : null
    const userInfo = userInfoRes.status === 'fulfilled' ? userInfoRes.value : null
    if (!checkRes || checkRes.code !== 200) {
      ElMessage.error(checkRes?.message || '检查失败，请重试')
      return
    }
    const data = checkRes.data

    const allMissingFields = []

    // 执行第一二三四五页校验
    const page1Check = checkPage1Fields(data)
    const page2Check = checkPage2Fields(data, userInfo)
    const page3Check = checkPage3Fields(data)
    const page4Check = checkPage4Fields(data)
    const page5Check = checkPage5Fields(data)

    // 合并缺失字段
    page1Result.value = page1Check.missingFields
    page2Result.value = page2Check.missingFields
    page3Result.value = page3Check.missingFields
    page4Result.value = page4Check.missingFields
    page5Result.value = page5Check.missingFields

    allMissingFields.push(
      ...page1Check.missingFields,
      ...page2Check.missingFields,
      ...page3Check.missingFields,
      ...page4Check.missingFields,
      ...page5Check.missingFields
    )

    const totalErrors = allMissingFields.length

    if (totalErrors === 0) {
      ElMessage.success('全部填写完成')
      isShow1.value = true
      // 启用提交按钮
      const submitBtn = document.querySelector('el-button[type="success"]')
      if (submitBtn) {
        submitBtn.disabled = false
      }
    }
  } catch (error) {
    console.error(error)
    ElMessage.error('检查失败，请重试')
  }
}

const submit1 = async () => {
  try {
    const res = await api33({ appid: props.appid })
    if (res.code === 200) {
      ElMessage.success('您已经完成信息填写确认')
      isShow1.value = false
      isShow3.value = true
      // 触发全局只读状态
      emit('setReadOnly', true)
    } else {
      ElMessage.error('提交失败')
    }
  } catch (error) {
    console.error(error)
    ElMessage.error('提交失败，请重试')
  }
}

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
  clearValidate
})
</script>
<style lang="scss" scoped>
.page-container {
  padding-bottom: 80px;
  /* 为底部悬浮按钮预留空间 */
}

.scroll-container {
  display: flex;
  flex-wrap: wrap;
  margin: 10px 0;
  padding: 10px;
  font-size: 12px;
  width: 100%;
  min-height: 60vh;
  height: 100%;
  overflow-y: auto;
  display: flex;
  border: 2px solid #ebeef5;

  >div:not(:last-child) {
    margin-right: 20px;
  }
}

.scroll-container-readonly {
  margin: 10px 0;
  padding: 10px;
  font-size: 12px;
  width: 100%;
  min-height: 60vh;
  height: 100%;
  overflow-y: auto;
  display: flex;

  >div:not(:last-child) {
    margin-right: 20px;
  }
}
</style>
