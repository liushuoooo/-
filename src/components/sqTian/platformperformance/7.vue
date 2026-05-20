<template>
  <div class="page-container">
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

      <!-- 完成状态提示 -->
      <div v-if="isShow1 && !page1Result.length && !page2Result.length">
        <div style="text-align: center; color: #67c23a; font-size: 18px; font-weight: bold; margin: 20px 0">
          ✅ 所有必填项已填写完成，可以提交申报！
        </div>
      </div>
    </div>
    <div v-if="isShow3" style="text-align: center; font-size: 20px; font-weight: bold">
      <el-result icon="success" title="填写确认" sub-title="您已经完成所有必填项的填写确认，请前往列表页进行提交"></el-result>
    </div>
    <div class="pagefooter">
      <el-button plain size="small" @click="router.back()"> 关闭 </el-button>
    </div>
  </div>
</template>
<script setup>
import { getAnnualPerformanceShow } from '@/api/platform/annualperformance'
import { api33 } from '@/api/sqs_tian'
const { proxy } = getCurrentInstance()
const router = useRouter()
const props = defineProps({
  isReadOnly: {
    type: Boolean,
    default: false
  },
  appid: {
    type: Number,
    default: null
  }
})
const emit = defineEmits(['setReadOnly'])

const page1Result = ref([])
const page2Result = ref([])
const isShow1 = ref(false)
const isShow3 = ref(false)

const need = (val) => val !== null && val !== undefined && val !== ''

const hasValue = (val) => {
  if (typeof val === 'number' && !Number.isNaN(val)) return true
  if (typeof val === 'string') return val.trim() !== ''
  return need(val)
}

// 第一页基础信息字段
const PAGE1_BASIC_FIELDS = ['平台名称', '平台负责人', '平台负责人电话', '填表人', '填表人电话']

// 第一页科研项目字段（与 1.vue projectFields 后端字段名一致）
const PAGE1_PROJECT_KEYS = [
  '科研经费',
  '国家级项目数',
  '国家级经费',
  '省部级项目数',
  '省部级经费',
  '学术论文数量',
  'scI_EI收录',
  '中国社会科学人民日报光明日报刊发',
  'ssC_ICSSCI收录',
  '学术专著',
  '突破重大理论_科学问题和关键技术',
  '新增省部级以上基地平台',
  '新增省部级以上创新团队',
  '新增获省级以上人才称号',
  '依托中心新增硕士学位授权学科',
  '依托中心新增博士学位授权学科',
  '召开学术_技术委员会',
  '主办承办学术会议',
  '转化应用成果',
  '产生经济效益',
  '被政府采纳智库决策'
]

const PAGE1_PATENT_KEYS = ['国际', '国内']
const PAGE1_STANDARD_KEYS = ['国家', '行业']
const PAGE1_AWARD_KEYS = ['国家级', '省部级']

const page1Incomplete = () => ({ isValid: false, missingFields: ['第一页:未填写完整'] })
const page2Incomplete = () => ({ isValid: false, missingFields: ['第二页:未填写完整'] })

const checkRowFields = (row, keys) => {
  if (!row || typeof row !== 'object') return false
  return keys.every((k) => hasValue(row[k]))
}

const checkArraySection = (data, key, rowKeys, minRows = 2) => {
  const section = data[key]
  if (!Array.isArray(section) || section.length < minRows) return false
  for (let i = 0; i < minRows; i++) {
    if (!checkRowFields(section[i], rowKeys)) return false
  }
  return true
}

// 第一页校验：基础信息 + 科研项目 + 发明专利申请/授权 + 标准制定 + 科研奖励，所有输入项必填
const checkPage1Fields = (data) => {
  for (const field of PAGE1_BASIC_FIELDS) {
    if (!hasValue(data[field])) return page1Incomplete()
  }

  if (!checkArraySection(data, '科研项目', PAGE1_PROJECT_KEYS)) return page1Incomplete()
  if (!checkArraySection(data, '发明专利申请', PAGE1_PATENT_KEYS)) return page1Incomplete()
  if (!checkArraySection(data, '发明专利授权', PAGE1_PATENT_KEYS)) return page1Incomplete()
  if (!checkArraySection(data, '标准制定', PAGE1_STANDARD_KEYS)) return page1Incomplete()
  if (!checkArraySection(data, '科研奖励', PAGE1_AWARD_KEYS)) return page1Incomplete()

  return { isValid: true, missingFields: [] }
}

// 第二页校验：年度标志性成果简介必填
const checkPage2Fields = (data) => {
  const intro = data.平台年度标志性成果简介
  if (!hasValue(intro)) return page2Incomplete()
  return { isValid: true, missingFields: [] }
}

const submit = async () => {
  try {
    const res = await getAnnualPerformanceShow({
      appid: props.appid,
      batchid: history.state.batchid,
      businessid: history.state.businessId
    })
    if (res.code !== 200) {
      proxy.$modal.msgError('获取数据失败')
      return
    }
    const data = res.data?.data || {}
    const page1Check = checkPage1Fields(data)
    const page2Check = checkPage2Fields(data)
    page1Result.value = page1Check.missingFields
    page2Result.value = page2Check.missingFields
    const allMissingFields = [...page1Check.missingFields, ...page2Check.missingFields]
    if (allMissingFields.length === 0) {
      isShow1.value = true
    } else {
      isShow1.value = false
    }
  } catch (error) {

  }
}

const submit1 = async () => {
  try {
    const res = await api33({ appid: props.appid })
    if (res.code == 200) {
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
