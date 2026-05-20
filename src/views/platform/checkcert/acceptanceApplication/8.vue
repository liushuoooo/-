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
      <!-- 按页提示，不展示具体缺失项 -->
      <div v-if="page1Result.length > 0" style="color: #e6a23c; text-align: left; margin: 0 5px">
        第一页没有填写完整
      </div>
      <div v-if="page2Result.length > 0" style="color: #e6a23c; text-align: left; margin: 0 5px">
        第二页没有填写完整
      </div>
      <div v-if="page4Result.length > 0" style="color: #e6a23c; text-align: left; margin: 0 5px">
        第四页没有填写完整
      </div>
      <div v-if="page6Result.length > 0" style="color: #e6a23c; text-align: left; margin: 0 5px">
        {{ isHumanitiesNature === '人文' ? '第五' : '第六' }}页没有填写完整
      </div>
      <div v-if="page7Result.length > 0" style="color: #e6a23c; text-align: left; margin: 0 5px">
        {{ isHumanitiesNature === '人文' ? '第六' : '第七' }}页没有填写完整
      </div>

      <!-- 完成状态提示 -->
      <div
        v-if="isShow1 && !page1Result.length && !page2Result.length && !page4Result.length && !page6Result.length && !page7Result.length">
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
import { getAcceptanceInfoApi, completionAcceptanceCertApi } from '@/api/platform/checkcert'

const props = defineProps({
  projectData: {
    type: Object,
    default: () => ({})
  },
  isReadOnly: {
    type: Boolean,
    default: false
  },
  isHumanitiesNature: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['setReadOnly'])
const { proxy } = getCurrentInstance()
const page1Result = ref([])
const page2Result = ref([])
const page4Result = ref([])
const page6Result = ref([])
const page7Result = ref([])
const isShow1 = ref(false)
const isShow3 = ref(false)

function need(val) {
  return val !== null && val !== undefined && val !== ''
}
// 第一页校验：人文项目批准日期必填，自然项目验收日期必填
function checkPage1Fields(data) {
  const missingFields = []
  const summary = data.acceptancesummary || {}
  if (props.isHumanitiesNature === '人文') {
    if (!need(summary.subjects)) missingFields.push('第一页:学科门类')
    if (!need(summary.approvaldate)) missingFields.push('第一页:批准日期')
  } else {
    if (!need(summary.acceptancedate)) missingFields.push('第一页:验收日期')
  }
  return { isValid: missingFields.length === 0, missingFields }
}
// 第二页校验
function needStr(val) {
  return need(val) && (typeof val !== 'string' || val.trim() !== '')
}
function checkPage2Fields(data) {
  const missingFields = []
  const summary = data.acceptancesummary || {}
  if (props.isHumanitiesNature === '自然') {
    const fields = [
      ['education', '学历'],
      ['professionaltitle', '职称'],
      ['peopletotalnumber', '总人数（人）'],
      ['investedcumulativeworkload', '累计投入项目研究的工作量（人月）'],
      ['otherprovincestalent', '吸引省外人才（人）'],
      ['seniorprofessionaltitle', '高级职称'],
      ['intermediateprofessionaltitle', '中级职称'],
      ['juniorprofessionaltitle', '初级职称'],
      ['otherpersonnel', '其他人员'],
      ['doctorate', '博士'],
      ['masters', '硕士'],
      ['bachelor', '学士'],
      ['otherdegree', '其他'],
      ['projectfield', '项目所属领域'],
      ['maincollaboratingunit', '主要合作单位名称'],
      ['collaboratingunitnature', '合作单位性质'],
      ['collaboration', '合作形式'],
      ['totalinvestment', '总投入'],
      ['departmentfunding', '省教育厅拨款'],
      ['supportingunitfunding', '项目承担单位配套资金'],
      ['unitfunding', '单位自筹'],
      ['otherfunding', '其他']
    ]
    for (const [key, label] of fields) {
      if (!needStr(summary[key])) missingFields.push(`第二页:${label}`)
    }
  } else {
    const fields = [
      ['approvedfunding', '批准经费'],
      ['releasedfunding', '已拨经费'],
      ['expenditure', '支出'],
      ['finaloutcomename', '最终成果名称'],
      ['wordcount', '字数(千字)'],
      ['researchcategory', '研究类别'],
      ['resultssummaryreport', '成果摘要报告']
    ]
    for (const [key, label] of fields) {
      if (!needStr(summary[key])) {
        missingFields.push(`第二页:${label}`)
      }
    }
  }
  return { isValid: missingFields.length === 0, missingFields }
}

// 第四页校验：仅自然模块，校验实施内容、创新性、项目提升、主要技术文件目录及来源
function checkPage4Fields(data) {
  const missingFields = []
  if (props.isHumanitiesNature !== '自然') return { isValid: true, missingFields }
  const summary = data.acceptancesummary || {}
  const fields = [
    ['implementationcontent', '实施内容'],
    ['innovation', '创新性及应用前景简介'],
    ['technicalprogress', '项目提升'],
    ['documentsource', '主要技术文件目录及来源']
  ]
  for (const [key, label] of fields) {
    if (!need(summary[key])) missingFields.push(`第四页:${label}`)
  }
  return { isValid: missingFields.length === 0, missingFields }
}

function checkPage6Fields(data) {
  const summary = data.acceptancesummary || {}
  // 验收意见必填
  if (!need(summary.expertscomments)) {
    return { isValid: false, missingFields: ['第六页:验收意见'] }
  }
  // 验收专家名单：每行「所学专业」「本人签名」必填（与 6.vue 保存校验一致）
  const experts = data.experts || []
  for (let i = 0; i < experts.length; i++) {
    const row = experts[i] || {}
    const hasEducation = row.major != null && (typeof row.major !== 'string' || row.major.trim() !== '')
    const hasSignature = row.signature != null && (Array.isArray(row.signature) ? row.signature.length > 0 : !!row.signature)
    if (!hasEducation || !hasSignature) return { isValid: false, missingFields: ['第六页:验收专家名单'] }
  }
  return { isValid: true, missingFields: [] }
}
// 第七页校验函数 - 附件：与 7.vue baseConfigs 一致，验收函审表 5 份、专家签到表 1 份、验收意见 1 份均必传
const PAGE7_REQUIRED_BASE = [
  { baseType: '验收函审表', minCount: 5 },
  { baseType: '专家签到表', minCount: 1 },
  { baseType: '验收意见', minCount: 1 }
]
function checkPage7Fields(data) {
  const files = data.files || []
  for (const { baseType, minCount } of PAGE7_REQUIRED_BASE) {
    const matched = files.filter((f) => f.filetype && f.filetype.startsWith(baseType) && need(f.fileurl))
    if (matched.length < minCount) return { isValid: false, missingFields: ['第七页:未填写完整'] }
  }
  return { isValid: true, missingFields: [] }
}

async function submit() {
  try {
    const res = await getAcceptanceInfoApi({ appid: history.state.appid })
    if (res.code !== 200) {
      proxy.$modal.msgError(res.message || '获取数据失败')
      return
    }
    const data = res.data
    const page1Check = checkPage1Fields(data)
    const page2Check = checkPage2Fields(data)
    const page4Check = checkPage4Fields(data)
    const page6Check = checkPage6Fields(data)
    const page7Check = checkPage7Fields(data)
    page1Result.value = page1Check.missingFields
    page2Result.value = page2Check.missingFields
    page4Result.value = page4Check.missingFields
    page6Result.value = page6Check.missingFields
    page7Result.value = page7Check.missingFields
    const allMissingFields = [...page1Check.missingFields, ...page2Check.missingFields, ...page4Check.missingFields, ...page6Check.missingFields, ...page7Check.missingFields]
    if (allMissingFields.length === 0) {
      proxy.$modal.msgSuccess('全部填写完成')
      isShow1.value = true
      const submitBtn = document.querySelector('el-button[type="success"]')
      if (submitBtn) {
        submitBtn.disabled = false
      }
    }
  } catch (error) { }
}

async function submit1() {
  try {
    const res = await completionAcceptanceCertApi({ acceptancecertid: props.projectData.acceptancesummary.acceptancecertid })
    if (res.code === 200) {
      proxy.$modal.msgSuccess('您已经完成信息填写确认')
      isShow1.value = false
      isShow3.value = true
      emit('setReadOnly', true)
    }
  } catch (error) {
  }
}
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
