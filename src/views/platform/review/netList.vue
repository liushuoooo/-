<template>
  <!-- 网评 -->
  <div class="app-container">
    <el-alert
      style="margin-bottom: 10px"
      :title="`系统提示信息：当前您评审的项目类别是${reviewTypeName}。`"
      type="error"
      :description="alertDescription"
      :closable="false" />
    <el-alert
      v-if="isSubmitOver"
      style="margin-bottom: 10px"
      :title="`您已经完成${reviewTypeName}的评审结果提交。`"
      type="success"
      show-icon
      :closable="false" />
    <!-- 搜索 -->
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" @submit.native.prevent>
      <el-form-item label="项目名称" prop="businesstype">
        <el-input v-model="queryParams.businesstype" placeholder="请输入项目名称" style="width: 200px" />
      </el-form-item>
      <el-form-item label="评分状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择状态" clearable>
          <el-option label="已评分" value="已评分" />
          <el-option label="未评分" value="未评分" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button size="small" icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
      </el-form-item>
    </el-form>
    <!-- 提交全部评审结果 -->
    <el-button v-if="isAddButton" type="warning" plain icon="check" :disabled="isAllReviewedDisabled" @click="handleAdd"
      >提交全部评审结果</el-button
    >
    <!-- 右侧工具栏 -->
    <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    <!-- 列表 -->
    <el-table :data="dataList" :row-class-name="setRowClass">
      <el-table-column
        v-for="item in isMajorIndustries ? tableColumnsMajorIndustries : tableColumns"
        :key="item.prop"
        :label="item.label"
        :prop="item.prop"
        align="center"
        :min-width="item.minWidth"
        :fixed="item.fixed">
        <template v-if="item.prop == 'name'" #default="{ row }">
          <el-link type="primary" @click="handleBatchFail(row)">{{ row.name }}</el-link>
        </template>
        <template v-else-if="item.prop == 'aiscore'" #default="{ row }">
          <el-popover
            effect="light"
            trigger="hover"
            placement="top"
            width="900px"
            popper-style="box-shadow: rgb(14 18 22 / 35%) 0px 10px 38px -10px, rgb(14 18 22 / 20%) 0px 10px 20px -15px; padding: 20px;">
            <template #default>
              <h4>{{ row.name }}</h4>
              <div style="max-height: 300px; overflow: auto; white-space: pre-line">AI评分参考: {{ row.aiopinions }}</div>
            </template>
            <template #reference>
              <span style="color: #000; text-decoration: underline">{{ row.aiscore }}</span>
            </template>
          </el-popover>
        </template>
        <template v-else-if="item.prop == 'comments'" #default="{ row }">
          <el-popover placement="top" width="auto">
            <template #default>
              <h4>{{ row.name }}</h4>
              <div>具体意见: {{ row.comments }}</div>
            </template>
            <template #reference> 查看 </template>
          </el-popover>
        </template>
        <template v-else-if="item.prop == 'state'" #default="{ row }">
          <el-tag :type="stateTypeComputed(row.state)">{{ row.state }} </el-tag>
        </template>
        <template v-else-if="item.prop == 'actions'" #default="{ row }">
          <el-button @click="handleUpdate(row)" :disabled="pingFlag(row)" size="small" type="primary" plain>{{
            row.state == '已评分' || row.state == '已退回' ? '重评' : '评审'
          }}</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getList('pagination')" />
    <el-dialog title="网络评审评分" v-model="open" width="50%" @close="cancel">
      <el-form ref="formRef" :model="form" :rules="rules">
        <!-- 产业重大项目 -->
        <template v-if="isMajorIndustries">
          <!-- 专家评审 -->
          <el-row v-if="expertType == 1 || expertType == 3" :gutter="15">
            <el-col :span="24">
              <el-form-item class="project-name" label="项目名称" prop="name">
                {{ form.name }}
              </el-form-item></el-col
            >
            <el-col :span="24">
              <el-form-item class="ai-score" style="margin-bottom: 0" label="AI评分" prop="name">
                {{ form.aiscore }}
              </el-form-item></el-col
            >
            <el-col :span="24">
              <hr />
            </el-col>
            <el-col :span="12">
              <el-form-item label="项目必要性、先进性、可行性(40分)" prop="score1" label-position="top">
                <el-input-number :min="1" :max="40" v-model="form.score1" /> </el-form-item
            ></el-col>
            <el-col :span="12">
              <el-form-item label="产业领域(20分)" prop="score2" label-position="top">
                <el-input-number :min="1" :max="20" v-model="form.score2" /> </el-form-item
            ></el-col>
            <el-col :span="12">
              <el-form-item label="团队能力(20分)" prop="score3" label-position="top">
                <el-input-number :min="1" :max="20" v-model="form.score3" /> </el-form-item
            ></el-col>
            <el-col :span="12">
              <el-form-item label="项目预算(10分)" prop="score4" label-position="top">
                <el-input-number :min="1" :max="10" v-model="form.score4" /> </el-form-item
            ></el-col>
            <el-col :span="12">
              <el-form-item label="材料完整度(10分)" prop="score5" label-position="top">
                <el-input-number :min="1" :max="10" v-model="form.score5" /> </el-form-item
            ></el-col>
            <el-col :span="12">
              <el-form-item label="合计总分" label-position="top"> <el-input v-model="form.totalscore" disabled /></el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="快速评审">
                <el-select v-model="form.fastreview" placeholder="" style="width: 100%" clearable>
                  <el-option label="优先立项" :value="0" />
                  <el-option label="建议立项" :value="1" />
                  <el-option label="不建议立项" :value="2" />
                  <el-option label="不予立项" :value="3" />
                </el-select> </el-form-item
            ></el-col>
            <el-col :span="24">
              <el-form-item label="具体意见" prop="comments">
                <el-input v-model="form.comments" :rows="3" type="textarea" placeholder="请您填写具体意见。" />
              </el-form-item>
            </el-col>
          </el-row>
          <!-- 财务评审 -->
          <el-row v-else :gutter="15">
            <el-col :span="24">
              <el-form-item class="project-name" label="项目名称">
                {{ form.name }}
              </el-form-item></el-col
            >
            <el-col :span="24">
              <el-form-item class="ai-score" style="margin-bottom: 0" label="AI评分">
                {{ form.aiscore }}
              </el-form-item></el-col
            >
            <el-col :span="24">
              <hr />
            </el-col>
            <el-col :span="12">
              <el-form-item label="合计总分" prop="totalscore">
                <el-input-number :min="1" :max="100" v-model="form.totalscore" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="快速评审">
                <el-select v-model="form.fastreview" placeholder="" style="width: 100%" clearable>
                  <el-option label="优先立项" :value="0" />
                  <el-option label="建议立项" :value="1" />
                  <el-option label="不建议立项" :value="2" />
                  <el-option label="不予立项" :value="3" />
                </el-select> </el-form-item
            ></el-col>
            <el-col :span="24">
              <el-form-item label="具体意见" prop="comments">
                <el-input v-model="form.comments" :rows="3" type="textarea" placeholder="请您填写具体意见。" />
              </el-form-item> </el-col
          ></el-row>
        </template>
        <!-- 一般项目 -->
        <template v-else>
          <!-- 专家评审 -->
          <el-row v-if="expertType == 1 || expertType == 3" :gutter="15">
            <el-col :span="24">
              <el-form-item class="project-name" label="项目名称" prop="name">
                {{ form.name }}
              </el-form-item></el-col
            >
            <el-col :span="24">
              <el-form-item class="ai-score" style="margin-bottom: 0" label="AI评分" prop="name">
                {{ form.aiscore }}
              </el-form-item></el-col
            >
            <el-col :span="24">
              <hr />
            </el-col>
            <el-col :span="12">
              <el-form-item label="选题科学性(25分)" prop="score1" label-position="top">
                <el-input-number :min="1" :max="25" v-model="form.score1" /> </el-form-item
            ></el-col>
            <el-col :span="12">
              <el-form-item label="项目创新性(25分)" prop="score2" label-position="top">
                <el-input-number :min="1" :max="25" v-model="form.score2" /> </el-form-item
            ></el-col>
            <el-col :span="12">
              <el-form-item label="方案可行性(20分)" prop="score3" label-position="top">
                <el-input-number :min="1" :max="20" v-model="form.score3" /> </el-form-item
            ></el-col>
            <el-col :span="12">
              <el-form-item label="申请人发展潜力(20分)" prop="score4" label-position="top">
                <el-input-number :min="1" :max="20" v-model="form.score4" /> </el-form-item
            ></el-col>
            <el-col :span="12">
              <el-form-item label="预期研究成果合理性(10分)" prop="score5" label-position="top">
                <el-input-number :min="1" :max="10" v-model="form.score5" /> </el-form-item
            ></el-col>
            <el-col :span="12">
              <el-form-item label="合计总分" label-position="top"> <el-input v-model="form.totalscore" disabled /></el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="快速评审">
                <el-select v-model="form.fastreview" placeholder="" style="width: 100%" clearable>
                  <el-option label="优先立项" :value="0" />
                  <el-option label="建议立项" :value="1" />
                  <el-option label="不建议立项" :value="2" />
                  <el-option label="不予立项" :value="3" />
                </el-select> </el-form-item
            ></el-col>
            <el-col :span="24">
              <el-form-item label="具体意见" prop="comments">
                <el-input v-model="form.comments" :rows="3" type="textarea" placeholder="请您填写具体意见。" />
              </el-form-item>
            </el-col>
          </el-row>
          <!-- 财务评审 -->
          <el-row v-else :gutter="15">
            <el-col :span="24">
              <el-form-item class="project-name" label="项目名称">
                {{ form.name }}
              </el-form-item></el-col
            >
            <el-col :span="24">
              <el-form-item class="ai-score" style="margin-bottom: 0" label="AI评分">
                {{ form.aiscore }}
              </el-form-item></el-col
            >
            <el-col :span="24">
              <hr />
            </el-col>
            <el-col :span="12">
              <el-form-item label="合计总分" prop="totalscore">
                <el-input-number :min="1" :max="100" v-model="form.totalscore" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="快速评审">
                <el-select v-model="form.fastreview" placeholder="" style="width: 100%" clearable>
                  <el-option label="优先立项" :value="0" />
                  <el-option label="建议立项" :value="1" />
                  <el-option label="不建议立项" :value="2" />
                  <el-option label="不予立项" :value="3" />
                </el-select> </el-form-item
            ></el-col>
            <el-col :span="24">
              <el-form-item label="具体意见" prop="comments">
                <el-input v-model="form.comments" :rows="3" type="textarea" placeholder="请您填写具体意见。" />
              </el-form-item> </el-col
          ></el-row>
        </template>
      </el-form>
      <template #footer>
        <el-button text @click="cancel">{{ $t('btn.cancel') }}</el-button>
        <el-button type="primary" @click="submitForm">{{ $t('btn.submit') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { listreviewexpertsnetalloc, reviewexpertsnetscore, reviewexpertsnetsubmit, getCount } from '@/api/platform/review'
import { useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import { jwtDecode } from 'jwt-decode'
import { getToken } from '@/utils/auth'
const router = useRouter()
const showSearch = ref(true)
// 是否显示弹出层
const open = ref(false)
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
const tableColumns = [
  { label: '项目名称', prop: 'name', minWidth: 350 },
  { label: 'AI评分', prop: 'aiscore', minWidth: 80 },
  { label: '选题科学性', prop: 'score1', minWidth: 100 },
  { label: '项目创新性', prop: 'score2', minWidth: 100 },
  { label: '方案可行性', prop: 'score3', minWidth: 100 },
  { label: '申请人发展潜力', prop: 'score4', minWidth: 100 },
  { label: '预期研究成果合理性', prop: 'score5', minWidth: 100 },
  { label: '总分', prop: 'totalscore', minWidth: 80 },
  { label: '网评意见', prop: 'comments', minWidth: 80 },
  { label: '状态', prop: 'state', minWidth: 140 },
  { label: '操作', prop: 'actions', minWidth: 80, fixed: 'right' }
]
const tableColumnsMajorIndustries = [
  { label: '项目名称', prop: 'name', minWidth: 350 },
  { label: 'AI评分', prop: 'aiscore', minWidth: 80 },
  { label: '项目必要性、先进性、可行性', prop: 'score1', minWidth: 140 },
  { label: '产业领域', prop: 'score2', minWidth: 100 },
  { label: '团队能力', prop: 'score3', minWidth: 100 },
  { label: '项目预算', prop: 'score4', minWidth: 100 },
  { label: '材料完整度', prop: 'score5', minWidth: 100 },
  { label: '合计总分', prop: 'totalscore', minWidth: 80 },
  { label: '网评意见', prop: 'comments', minWidth: 80 },
  { label: '状态', prop: 'state', minWidth: 140 },
  { label: '操作', prop: 'actions', minWidth: 80, fixed: 'right' }
]
const state = reactive({
  form: {},
  rules: {
    score1: [{ required: true, message: '选题科学性不能为空', trigger: 'change' }],
    score2: [{ required: true, message: '方案可行性不能为空', trigger: 'change' }],
    score3: [{ required: true, message: '申请人发展潜力不能为空', trigger: 'change' }],
    score4: [{ required: true, message: '预期研究成果合理性不能为空', trigger: 'change' }],
    score5: [{ required: true, message: '预期研究成果合理性不能为空', trigger: 'change' }],
    totalscore: [{ required: true, message: '合计总分不能为空', trigger: 'change' }],
    comments: [
      {
        validator: (rule, value, callback) => {
          const score = form.value.totalscore
          if (score != null && Number(score) < 80 && value == '') {
            return callback(new Error('评分低于80分时，具体意见不能为空'))
          }
          callback()
        },
        trigger: 'blur'
      }
    ]
  }
})
const { form, rules } = toRefs(state)
watch(
  () => [form.value.score1, form.value.score2, form.value.score3, form.value.score4, form.value.score5],
  ([score1, score2, score3, score4, score5]) => {
    if (expertType.value == 1 || expertType.value == 3) {
      form.value.totalscore = [score1, score2, score3, score4, score5].map((item) => Number(item || 0)).reduce((a, b) => a + b, 0) || null
      return
    }
    form.value.totalscore = form.value.totalscore
  }
)
watch(
  () => form.value.totalscore,
  (totalscore) => {
    if (!isFormInitializing.value) {
      if (totalscore >= 90) form.value.fastreview = 0
      else if (totalscore >= 80) form.value.fastreview = 1
      else if (totalscore >= 60) form.value.fastreview = 2
      else form.value.fastreview = 3
    }
    nextTick(() => {
      if (formRef.value) {
        formRef.value.validateField('comments', () => {})
      }
    })
  }
)
watch(
  () => form.value.fastreview,
  (fastreview) => {
    if (isFormInitializing.value) return
    else if (fastreview == undefined) return (form.value.comments = '')
    else if (fastreview == 0) form.value.comments = '建议优先立项'
    else if (fastreview == 1) form.value.comments = '建议立项'
    else if (fastreview == 2) form.value.comments = ''
    else if (fastreview == 3) form.value.comments = ''
  }
)
const formRef = ref()
const { proxy } = getCurrentInstance()
const alertDescription = computed(() => {
  if (total.value === 0) {
    return '尚未为您分配项目。'
  } else if (counts.value.count3 > 0) {
    return `此类别分配的评审项目${total.value}个，已经完成评分的项目数为${counts.value.count2}个，须为建议立项的${counts.value.count3}个，当前评分已建议立项的${counts.value.count4}个。须为不建议立项的${counts.value.count5}个，当前评分已不建议立项的${counts.value.count6}个。`
  }
  return '建议择优立项。'
})
function setRowClass({ row }) {
  if (row.totalscore == 0 || row.totalscore == '-') return ''
  else if (row.totalscore > 0 && row.totalscore < 80) return 'danger-row'
  else return 'success-row'
}
// 提交全部评审结果
const isSubmitOver = ref(false)
const isAddButton = ref(true)
async function handleAdd() {
  if (counts.value.count3 && counts.value.count4 != counts.value.count3) {
    return proxy.$modal.msgWarning(`须建议立项的项目${counts.value.count3}个，当前评分已建议立项的项目${counts.value.count4}个。`)
  }
  try {
    await ElMessageBox.confirm('确定要提交全部评审结果吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    const response = await reviewexpertsnetsubmit(
      dataList.value.map((item) => ({
        appid: item.appid,
        businesscode: history.state.businesscode,
        expertid: item.expertid,
        batchid: item.batchid
      }))
    )
    if (response.code == 200) {
      getList()
      isSubmitOver.value = true
      isAddButton.value = false
      proxy.$modal.msgSuccess('提交成功')
    }
  } catch (error) {
    return
  }
}
//
function stateTypeComputed(state) {
  const stateMap = {
    未评分: 'warning',
    已评分: 'success',
    已提交: 'warning',
    已退回: 'danger',
    教育厅审核不通过: 'danger',
    教育厅审核通过: 'success'
  }
  return stateMap[state]
}
// 取消按钮
function cancel() {
  open.value = false
  formRef.value.resetFields()
  isFormInitializing.value = false
}
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.pageNum = 1
  getList('', '', false)
}
/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm('queryForm')
  handleQuery()
}
// 查看申报书
function handleBatchFail(row) {
  if (row.routepath) {
    router.push({
      path: row.routepath + 'Ps',
      state: {
        batchid: row.batchid,
        appid: row.appid,
        form: '/netList',
        isReadOnly: true,
        xiangmuMing: row.businesstype,
        userid: row.userid,
        businesscode: history.state.businesscode,
        reviewTypeName: history.state.type,
        expertType: expertType.value,
        pageNum: queryParams.pageNum
      }
    })
  }
}
function pingFlag(row) {
  return row.state == '已提交' || row.state == '教育厅审核不通过' || row.state == '教育厅审核通过'
}
/** 修改按钮操作 */
const isFormInitializing = ref(false)
function handleUpdate(row) {
  isFormInitializing.value = true
  let fastreview, comments
  if (row.totalscore >= 90) {
    fastreview = 0
    comments = row.comments || '建议优先立项'
  } else if (row.totalscore >= 80) {
    fastreview = 1
    comments = row.comments || '建议立项'
  } else if (row.totalscore >= 60) {
    fastreview = 2
    comments = row.comments || ''
  } else {
    fastreview = 3
    comments = row.comments || ''
  }
  form.value = {
    ...row,
    score1: row.score1 == '-' ? null : Number(row.score1),
    score2: row.score2 == '-' ? null : Number(row.score2),
    score3: row.score3 == '-' ? null : Number(row.score3),
    score4: row.score4 == '-' ? null : Number(row.score4),
    score5: row.score5 == '-' ? null : Number(row.score5),
    fastreview,
    comments
  }
  open.value = true
  nextTick(() => {
    isFormInitializing.value = false
  })
}
/** 提交按钮 */
async function submitForm() {
  try {
    await formRef.value.validate()
    const result = await reviewexpertsnetscore({ ...form.value, businesscode: history.state.businesscode })
    if (result.code == 200) {
      getList('', true)
      getCounts()
      proxy.$modal.msgSuccess('提交成功')
      open.value = false
    }
  } catch (error) {
    return
  }
}
// 获取评审项目数量
const reviewTypeName = ref('')
const isMajorIndustries = ref()
const isAllReviewedDisabled = ref(true)
const counts = ref({})
function getCounts() {
  if (!history.state.type) return router.push('/basic/reviews/netreview')
  reviewTypeName.value = history.state.type
  isMajorIndustries.value = reviewTypeName.value == '科学技术类专项任务（产业重大专项）'
  const { batchid, businesscode } = history.state
  getCount({ batchid, businesscode })
    .then((response) => {
      if (response.code === 200) {
        counts.value = response.data
        const { count1, count2 } = counts.value
        isAllReviewedDisabled.value = count1 != count2
        if (count1 == count2) {
          isSubmitOver.value = true
          isAddButton.value = false
        }
      }
    })
    .catch(() => {
      return
    })
}
// 查询列表数据
const total = ref(0)
const dataList = ref([])
function getList(flag, reset, submitOverFlag) {
  if (submitOverFlag === false) isSubmitOver.value = false
  const { pageNum } = history.state
  if (pageNum && !flag) {
    queryParams.pageNum = pageNum
    history.state.pageNum = 1
  }
  getListApi(reset)
}
function getListApi(reset) {
  if (reset) isAddButton.value = true
  listreviewexpertsnetalloc({ ...queryParams, businesscode: history.state.businesscode }).then((response) => {
    dataList.value = response.data.result
      .filter((item) => item != null)
      .map((item) => ({
        ...item,
        aiopinions: item.aiopinions ? item.aiopinions.replace(/\\n/g, '\n') : null,
        score1: item.score1 ? item.score1 : '-',
        score2: item.score2 ? item.score2 : '-',
        score3: item.score3 ? item.score3 : '-',
        score4: item.score4 ? item.score4 : '-',
        score5: item.score5 ? item.score5 : '-',
        totalscore: item.totalscore ? item.totalscore : '-'
      }))
    total.value = response.data.totalNum
    if (dataList.value.length === 0 && isAddButton.value) isAddButton.value = false
    if (dataList.value.length > 0) {
      if (dataList.value.some((item) => item.state == '已评分')) {
        isAddButton.value = true
      }
    }
  })
}
const expertType = ref()
onMounted(() => {
  expertType.value = JSON.parse(jwtDecode(getToken())['http://schemas.microsoft.com/ws/2008/06/identity/claims/userdata']).ExpertType
  getCounts()
  getList()
})
</script>
<style lang="scss" scoped>
.el-link.is-underline:after {
  bottom: 3px;
}

.el-tab-pane {
  height: 100%;
  overflow-y: auto;
}
:deep(.el-table) {
  .danger-row {
    background-color: #ffeded;
  }
  .success-row {
    background-color: #edfff5;
  }
}
:deep(.el-form) {
  .el-form-item__label {
    text-align: center;
  }
  .el-form-item__content {
    justify-content: center;
    .el-input-number {
      width: 100%;
    }
  }
  .project-name,
  .ai-score {
    margin-bottom: 0;
    .el-form-item__content {
      justify-content: start;
    }
  }
}
</style>
