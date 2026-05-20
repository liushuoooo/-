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
      <div v-if="page2Result.length > 0" style="color: #e6a23c; text-align: left; margin: 0 5px">
        第二页没有填写完整
      </div>
      <div v-if="page3Result.length > 0" style="color: #e6a23c; text-align: left; margin: 0 5px">
        第三页没有填写完整
      </div>
      <div v-if="page6Result.length > 0" style="color: #e6a23c; text-align: left; margin: 0 5px">
        第六页没有填写完整
      </div>
      <div v-if="page7Result.length > 0" style="color: #e6a23c; text-align: left; margin: 0 5px">
        第七页没有填写完整
      </div>

      <!-- 完成状态提示 -->
      <div v-if="isShow1 && !page2Result.length && !page3Result.length && !page6Result.length && !page7Result.length">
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
import { getAcceptanceInfoApi, fillInCompleteApi } from '@/api/platform/check'
import { ElMessage } from 'element-plus'

const props = defineProps({
  projectData: {
    type: Object,
    default: () => ({})
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['setReadOnly'])
const page2Result = ref([])
const page3Result = ref([])
const page6Result = ref([])
const page7Result = ref([])
const isShow1 = ref(false)
const isShow3 = ref(false)

// 第五页经费支出列对应的接口字段（与 5.vue budgetExpenditureKeys 经费支出一致）
const PAGE5_EXPENDITURE_KEYS = [
  'zhijiejingfeizhichu',
  'shebeifeizhichu',
  'gouzhifeizhichu',
  'yewufeizhichu',
  'laowufeizhichu',
  'jianjiefeizhichu',
  'jixiaozhichuzhichu'
]
const PAGE5_EXPENDITURE_LABELS = [
  '(一) 直接经费',
  '1.设备费',
  '其中:购置设备费',
  '2.业务费',
  '3.劳务费',
  '(二) 间接经费',
  '其中:绩效支出'
]

const need = (val) => val !== null && val !== undefined && val !== ''

// 第二页校验函数 - 仅检查项目计划完成时间、项目实际完成时间
const checkPage2Fields = (data) => {
  const missingFields = []
  // 验收申请第二页数据在 acceptancesummary 或 appBaseinfo
  const summary = data.acceptancesummary || {}
  const baseInfo = data.appBaseinfo || {}
  const planned = summary.plannedfinishdate ?? baseInfo.plannedcompdate ?? baseInfo.plannedfinishdate
  const actual = summary.actualfinishdate ?? baseInfo.actualfinishdate ?? baseInfo.actualcompdate
  if (!need(planned)) missingFields.push('第二页:项目计划完成时间')
  if (!need(actual)) missingFields.push('第二页:项目实际完成时间')
  return { isValid: missingFields.length === 0, missingFields }
}

// 第三页字段映射（与 3.vue 绩效指标完成情况一致，仅用于校验）
const PAGE3_FIELD_MAPPING = {
  '发表学术论文(篇)': { 任务书约定指标: 'fabiaolunwenquantity', 完成指标情况: 'fabiaolunwenactuallygoal' },
  '出版著作(本)': { 任务书约定指标: 'chubanzhuzuoquantity', 完成指标情况: 'chubanzhuzuoactuallygoal' },
  '成果转化数量(个)': { 任务书约定指标: 'chengguozhuanhuanquantity', 完成指标情况: 'chengguozhuanhuanactuallygoal' },
  '横向到账经费(万元)': { 任务书约定指标: 'hengxiangdaozhangquantity', 完成指标情况: 'hengxiangdaozhangactuallygoal' },
  '培养研究生(人)': { 任务书约定指标: 'peiyangyanjiushengquantity', 完成指标情况: 'peiyangyanjiushengactuallygoal' },
  '立项省级以上项目(项)': { 任务书约定指标: 'lixiangshengjiquantity', 完成指标情况: 'lixiangshengjiactuallygoal' },
  '获省级以上奖励(项)': { 任务书约定指标: 'huoshengjiyishangquantity', 完成指标情况: 'huoshengjiyishangactuallygoal' },
  '制定企业/地方/行业/国家/国际标准(项)': { 任务书约定指标: 'zhidingbiaozhunquantity', 完成指标情况: 'zhidingbiaozhunactuallygoal' },
  '用户使用报告/采纳证明(个)': { 任务书约定指标: 'yonghubaogaoquantity', 完成指标情况: 'yonghubaogaoactuallygoal' },
  '(申请/授权)知识产权(件)': { 任务书约定指标: 'zhishichanquanquantity', 完成指标情况: 'zhishichanquanactuallygoal' },
  '撰写决策参考/调研/研究报告(件)': { 任务书约定指标: 'zuanxiebaogaoquantity', 完成指标情况: 'zuanxiebaogaoactuallygoal' },
  '获领导批示(件)': { 任务书约定指标: 'huolingdaopishiquantity', 完成指标情况: 'huolingdaopishiactuallygoal' },
  '形成相关新产品(件)': { 任务书约定指标: 'xingchengxinchanpinquantity', 完成指标情况: 'xingchengxinchanpinactuallygoal' },
  '企业研发投入增加额(万元)': { 任务书约定指标: 'qiyeyanfaquantity', 完成指标情况: 'qiyeyanfaactuallygoal' },
  '软件著作权(个)': { 任务书约定指标: 'ruanjianzhuzuoquantity', 完成指标情况: 'ruanjianzhuzuoactuallygoal' },
  '植物新品种(个)': { 任务书约定指标: 'zhiwuxinwuzhongquantity', 完成指标情况: 'zhiwuxinwuzhongactuallygoal' },
  '新技术/新产品/新工艺(个)': { 任务书约定指标: 'sanxinquantity', 完成指标情况: 'sanxinactuallygoal' },
  '突破卡脖子技术难题(个)': { 任务书约定指标: 'kaboziquantity', 完成指标情况: 'kaboziactuallygoal' },
  '落地成果转化项目(项)': { 任务书约定指标: 'luandichengguoquantity', 完成指标情况: 'luandichengguoactuallygoal' },
  '打造创新应用场景(个)': { 任务书约定指标: 'chaunxinyingyongquantity', 完成指标情况: 'chaunxinyingyongactuallygoal' }
}

// 第三页校验函数 - 仅检查任务书约定指标有数据的，完成指标情况必填
const checkPage3Fields = (data) => {
  const missingFields = []
  const pi = data.acceptancePi || {}
  // 预定义指标：任务书约定指标有值则完成指标情况必填
  for (const [label, keys] of Object.entries(PAGE3_FIELD_MAPPING)) {
    const taskVal = pi[keys.任务书约定指标]
    const completionVal = pi[keys.完成指标情况]
    const hasTask = need(taskVal) || (typeof taskVal === 'number' && !Number.isNaN(taskVal))
    const hasCompletion = need(completionVal) || (typeof completionVal === 'number' && !Number.isNaN(completionVal))
    if (hasTask && !hasCompletion) {
      missingFields.push(`第三页:指标「${label}」已填写任务书约定指标，请填写完成指标情况`)
    }
  }
  // 自定义指标（morepi）
  let morepi = pi.morepi
  if (typeof morepi === 'string') {
    try {
      morepi = morepi ? JSON.parse(morepi) : {}
    } catch {
      morepi = {}
    }
  }
  if (morepi && typeof morepi === 'object') {
    for (let i = 1; i <= 5; i++) {
      const prefix = `custom_indicator_${i}_`
      const name = morepi[prefix + 'name']
      const quantity = morepi[prefix + 'quantity']
      const completed = morepi[prefix + 'completedIndicator']
      if (!name) continue
      const hasTask = need(quantity) || (typeof quantity === 'number' && !Number.isNaN(quantity))
      const hasCompletion = need(completed) || (typeof completed === 'number' && !Number.isNaN(completed))
      if (hasTask && !hasCompletion) {
        const displayName = typeof name === 'string' ? name : `自定义指标${i}`
        missingFields.push(`第三页:指标「${displayName}」已填写任务书约定指标，请填写完成指标情况`)
      }
    }
  }
  return { isValid: missingFields.length === 0, missingFields }
}

// 第六页校验函数 - 验收专家名单表格全部为必填 + 项目验收安排 5 项必填（拟验收时间、验收方式、验收主持单位、委托单位名称、验收文件和资料目录）
const PAGE6_EXPERT_KEYS = ['realname', 'unit', 'subjects', 'position', 'classification']
const page6Incomplete = () => ({ isValid: false, missingFields: ['第六页:未填写完整'] })

const checkPage6Fields = (data) => {
  const summary = data.acceptancesummary || {}

  // 5 个表单必填项
  if (!need(summary.plannedcompdate)) return page6Incomplete()
  if (!need(summary.acceptancemethod)) return page6Incomplete()
  if (!need(summary.acceptanceunit)) return page6Incomplete()
  if (summary.acceptanceunit === '省教育厅委托承担单位' && !need(summary.delegateunitname)) return page6Incomplete()
  if (!need(summary.documentation) || (typeof summary.documentation === 'string' && summary.documentation.trim() === '')) return page6Incomplete()

  // 验收专家名单表格：5 行，每行 5 项必填
  const experts = data.experts || []
  if (experts.length < 5) return page6Incomplete()
  for (let i = 0; i < 5; i++) {
    const row = experts[i] || {}
    for (const key of PAGE6_EXPERT_KEYS) {
      const val = row[key]
      if (val === null || val === undefined || (typeof val === 'string' && val.trim() === '')) return page6Incomplete()
    }
  }
  return { isValid: true, missingFields: [] }
}

// 第七页校验函数 - 附件：除「河北省高等学校科学技术研究项目变更审批表」外，其余 4 个默认附件必传（项目验收大纲、项目经费决算表、任务书（盖章版）、成果佐证材料）
const PAGE7_REQUIRED_FILETYPES = ['项目验收大纲', '项目经费决算表', '任务书（盖章版）', '成果佐证材料']
const checkPage7Fields = (data) => {
  const files = data.files || []
  for (const filetype of PAGE7_REQUIRED_FILETYPES) {
    const found = files.find((f) => f.filetype === filetype && need(f.fileurl))
    if (!found) return { isValid: false, missingFields: ['第七页:未填写完整'] }
  }
  return { isValid: true, missingFields: [] }
}

const submit = async () => {
  try {
    const res = await getAcceptanceInfoApi({ appid: history.state.appid })
    if (res.code !== 200) {
      ElMessage.error(res.message || '获取数据失败')
      return
    }
    const data = res.data
    const page2Check = checkPage2Fields(data)
    const page3Check = checkPage3Fields(data)
    const page6Check = checkPage6Fields(data)
    const page7Check = checkPage7Fields(data)
    page2Result.value = page2Check.missingFields
    page3Result.value = page3Check.missingFields
    page6Result.value = page6Check.missingFields
    page7Result.value = page7Check.missingFields
    const allMissingFields = [...page2Check.missingFields, ...page3Check.missingFields, ...page6Check.missingFields, ...page7Check.missingFields]
    if (allMissingFields.length === 0) {
      ElMessage.success('全部填写完成')
      isShow1.value = true
      const submitBtn = document.querySelector('el-button[type="success"]')
      if (submitBtn) {
        submitBtn.disabled = false
      }
    }
  } catch (error) {
    ElMessage.error('检查失败，请重试')
  }
}

const submit1 = async () => {
  try {
    const res = await fillInCompleteApi({ acceptanceid: props.projectData.acceptancesummary.acceptanceid })
    if (res.code === 200) {
      ElMessage.success('您已经完成信息填写确认')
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
