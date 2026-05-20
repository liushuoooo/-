<template>
  <!-- 会评确认 -->
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch">
      <el-form-item label="批次" prop="batchName">
        <el-cascader
          v-model="queryParams.batchName"
          :options="batchList"
          placeholder="请选择批次"
          filterable
          clearable
          separator=""
          :show-all-levels="false" />
      </el-form-item>
      <el-form-item label="关键字" prop="businesstype">
        <el-input v-model="queryParams.businesstype" placeholder="请输入项目名称、申请人、学校" style="width: 200px" />
      </el-form-item>
      <el-form-item label="是否有评分" prop="isScore">
        <el-select v-model="queryParams.isScore" placeholder="请选择是否有评分" filterable clearable>
          <el-option label="是" value="是" />
          <el-option label="否" value="否" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择状态" filterable clearable style="width: 140px">
          <el-option label="已确认会评专家" value="已确认会评专家" />
          <el-option label="会议评审通过" value="会议评审通过" />
          <el-option label="会议评审不通过" value="会议评审不通过" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button size="small" icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
        <el-button type="primary" size="small" plain @click="handleBatchPass(undefined)">批量通过</el-button>
        <el-button type="danger" size="small" plain @click="handleBatchFail(undefined)">批量不通过</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <right-toolbar v-model:showSearch="showSearch" :showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>
    <el-table stripe :data="dataList" @selection-change="handleSelectionChange" max-height="480">
      <el-table-column type="selection" min-width="40" align="center" :selectable="checkSelectable" />
      <el-table-column prop="name" label="项目名称" align="center" min-width="260">
        <template #default="{ row }">
          <el-link type="primary" @click="handleCheck(row)">{{ row.name }}</el-link>
        </template>
      </el-table-column>
      <el-table-column prop="businesstype" label="项目类别" align="center" min-width="200">
        <template #default="{ row }">
          <el-link type="success" @click="handleStat(row)">{{ row.businesstype }}</el-link>
        </template>
      </el-table-column>
      <el-table-column label="申请人" prop="leaderName" align="center" min-width="100"></el-table-column>
      <el-table-column label="学校" prop="leaderUniversity" align="center" min-width="100"></el-table-column>
      <el-table-column label="网评分" align="center" min-width="100">
        <template #default="{ row }">
          <el-link type="danger" @click="handleDetail(row, null, 1)">{{ row.totalscore ? row.totalscore : '' }}</el-link>
        </template>
      </el-table-column>
      <el-table-column label="AI评分" align="center" min-width="80">
        <template #default="{ row }">
          <el-popover
            effect="light"
            trigger="hover"
            placement="top"
            width="800px"
            popper-style="box-shadow: rgb(14 18 22 / 35%) 0px 10px 38px -10px, rgb(14 18 22 / 20%) 0px 10px 20px -15px; padding: 20px;">
            <template #default>
              <h4>{{ row.name }}</h4>
              <div style="max-height: 300px; overflow: auto; white-space: pre-line">AI评分参考: {{ row.aiopinions }}</div>
            </template>
            <template #reference>
              <span style="color: #000">{{ row.aiscore }}</span>
            </template>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="专家1" prop="score1" align="center" min-width="100"></el-table-column>
      <el-table-column label="专家2" prop="score2" align="center" min-width="100"></el-table-column>
      <el-table-column label="专家3" prop="score3" align="center" min-width="100"></el-table-column>
      <el-table-column label="专家4" prop="score4" align="center" min-width="100"></el-table-column>
      <el-table-column label="专家5" prop="score5" align="center" min-width="100"></el-table-column>
      <el-table-column label="平均分" align="center" min-width="100">
        <template #default="{ row }">
          <span>{{ row.totalscore2 ? row.totalscore2 : '' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="具体意见" prop="comments" align="center" min-width="100">
        <template #default="{ row }">
          <el-popover placement="top" width="auto">
            <template #default>
              <h4>{{ row.name }}</h4>
              <div style="white-space: pre-line">具体意见: {{ row.comments }}</div>
            </template>
            <template #reference> 查看 </template>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="状态" align="center" min-width="160">
        <template #default="{ row }">
          <el-tag :type="stateTypeComputed(row.appstate)">{{ row.appstate }} </el-tag>
        </template>
      </el-table-column>
      <el-table-column class-name="operation" label="操作" align="center" min-width="220" fixed="right">
        <template #default="{ row, $index }">
          <el-button @click="handleBatchPass(row, true)" :disabled="tgFlag(row, true)" size="small" type="success" plain>通过</el-button>
          <el-button @click="handleBatchFail(row, true)" :disabled="btgFlag(row, true)" size="small" type="danger" plain>不通过</el-button>
          <el-button @click="handleDetail(row, $index, 2)" size="small" type="warning" plain>详情</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
      v-model:total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList(false, 'pagination')" />
    <el-dialog
      :title="dlgFlag == '类别详情' ? '项目类别网络评审数据统计分析' : dlgFlag"
      v-model="open"
      width="96%"
      style="height: 65vh; overflow-y: auto"
      :close-on-click-modal="false"
      :destroy-on-close="true">
      <el-card v-if="dlgFlag == '类别详情'" class="box-card" style="margin-bottom: 20px">
        <el-descriptions size="small" :title="confirmData.businesstype" :column="3" border>
          <el-descriptions-item label="评审项目总数">{{ confirmData.reviewCount1 }}</el-descriptions-item>
          <el-descriptions-item label="指标要求通过率">{{ confirmData.passingRate1 }}</el-descriptions-item>
          <el-descriptions-item label="指标临界评分">
            <span style="color: #f56c6c"> {{ confirmData.reviewScore1 }} </span>
            <el-icon>
              <Top />
            </el-icon>
          </el-descriptions-item>
          <el-descriptions-item label="已评审项目数">{{ confirmData.reviewCount2 }}</el-descriptions-item>
          <el-descriptions-item label="当前通过率">{{ confirmData.passingRate2 }}</el-descriptions-item>
          <el-descriptions-item label="最高评分">{{ confirmData.reviewScore2 }}</el-descriptions-item>
          <el-descriptions-item label="未评审项目数">{{ confirmData.reviewCount3 }}</el-descriptions-item>
          <el-descriptions-item label="未通过项目">{{ confirmData.passingRate3 }}</el-descriptions-item>
          <el-descriptions-item label="最低分数">{{ confirmData.reviewScore3 }}</el-descriptions-item>
        </el-descriptions>
      </el-card>
      <el-card v-else class="box-card" style="margin-bottom: 20px; padding: 20px">
        <el-descriptions size="small" border style="margin-bottom: 10px" label-width="5%" :column="4">
          <el-descriptions-item label="项目名称" width="40%">{{ rowData.name }}</el-descriptions-item>
          <el-descriptions-item label="学校">{{ rowData.leaderUniversity }}</el-descriptions-item>
          <el-descriptions-item label="负责人">
            {{ rowData.leaderName }}
          </el-descriptions-item>
          <el-descriptions-item label="平均分">
            {{ dlgFlag == '网评详情' ? rowData.totalscore : rowData.totalscore2 }}
          </el-descriptions-item>
        </el-descriptions>
        <el-table stripe :data="detailData" @selection-change="handleSelectionChange" border size="small">
          <template v-if="!isMajorIndustries">
            <el-table-column label="选题科学性" prop="expertsscore1" align="center" min-width="80"></el-table-column>
            <el-table-column label="项目创新性" prop="expertsscore2" align="center" min-width="100"></el-table-column>
            <el-table-column label="方案可行性" prop="expertsscore3" align="center" min-width="80"></el-table-column>
            <el-table-column label="申请人发展潜力" prop="expertsscore4" align="center" min-width="100"></el-table-column>
            <el-table-column label="预期研究成果合理性" prop="expertsscore5" align="center" min-width="100"></el-table-column>
          </template>
          <template v-else>
            <el-table-column label="项目必要性、先进性、可行性" prop="expertsscore1" align="center" min-width="80"></el-table-column>
            <el-table-column label="产业领域" prop="expertsscore2" align="center" min-width="100"></el-table-column>
            <el-table-column label="团队能力" prop="expertsscore3" align="center" min-width="80"></el-table-column>
            <el-table-column label="项目预算" prop="expertsscore4" align="center" min-width="100"></el-table-column>
            <el-table-column label="材料完整度" prop="expertsscore5" align="center" min-width="100"></el-table-column>
          </template>
          <el-table-column label="总分" prop="expertstotalscore" align="center" min-width="60"></el-table-column>
          <el-table-column label="具体意见" prop="comments" align="center" min-width="100">
            <template #default="{ row }">
              <el-popover placement="top" width="auto">
                <template #default>
                  <h4>{{ row.name }}</h4>
                  <div>具体意见: {{ row.comments }}</div>
                </template>
                <template #reference> 查看 </template>
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column label="评分专家名称" prop="expertname" align="center" min-width="100"></el-table-column>
          <el-table-column v-if="dlgFlag == '会评详情'" label="状态" align="center" min-width="160">
            <template #default="{ row }">
              <el-tag v-if="row.state" :type="stateTypeComputed(row.state)">{{ row.state }} </el-tag>
            </template>
          </el-table-column>
          <el-table-column v-if="dlgFlag == '会评详情'" class-name="operation" label="操作" align="center" min-width="220" fixed="right">
            <template #default="{ row }">
              <el-button @click="handleBatchPass(row)" :disabled="tgFlag(row)" size="small" type="success" plain>通过</el-button>
              <el-button @click="handleBatchFail(row)" :disabled="btgFlag(row)" size="small" type="danger" plain>不通过</el-button>
              <el-button @click="handleBatchBack(row)" :disabled="thFlag(row)" size="small" type="warning" plain>退回</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </el-dialog>
  </div>
</template>

<script setup>
import {
  listreviewexpertsnetallocjythp,
  passFormalReviewJythp,
  failFormalReviewJythp,
  reviewexpertsnetconfirmdatahp,
  reviewexpertsnetjytbackhp,
  passFormalReviewJytNethp,
  failFormalReviewJytNethp,
  autoCompletehp
} from '@/api/platform/review'
import { api6 } from '@/api/platform/summary'
import { ElMessageBox } from 'element-plus'
import { useRouter } from 'vue-router'
const router = useRouter()
// 显示搜索条件
const showSearch = ref(true)
// 总条数
const total = ref(0)
// 参数表格数据
const dataList = ref([])
// 是否显示弹出层
const open = ref(false)
const multipleSelection = ref([])
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
const dlgFlag = ref()
const batchList = ref([])
const detailData = ref([])
const rowIndex = ref()
const rowData = ref()
const { proxy } = getCurrentInstance()
// 自动补全
function autocomplete() {
  ElMessageBox.confirm('确定要自动补全会评评分结果吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    autoCompletehp().then((res) => {
      if (res.code === 200) {
        proxy.$modal.msgSuccess('操作成功')
        getList()
      }
    })
  }).catch(() => {
    return
  })
}
// 选择是否禁用
function checkSelectable(row) {
  return row.appstate == '已确认会评专家'
}
// 通过按钮是否禁用
function tgFlag(row, isDefault) {
  if (isDefault) {
    const isScore = [row.score1, row.score2, row.score3, row.score4, row.score5].every(item => item == '-')
    return row.appstate == '会议评审通过' || row.appstate == '会议评审不通过' || isScore
  }
  // 评分详情按钮是否禁用
  return row.state == '教育厅审核通过' || row.state == '教育厅审核不通过' || row.state == null || row.state == '' || row.state == '已退回'
}
// 不通过按钮是否禁用
function btgFlag(row, isDefault) {
  if (isDefault) {
    const isScore = [row.score1, row.score2, row.score3, row.score4, row.score5].every(item => item == '-')
    return row.appstate == '会议评审通过' || row.appstate == '会议评审不通过' || isScore
  }
  // 评分详情按钮是否禁用
  return row.state == '教育厅审核通过' || row.state == '教育厅审核不通过' || row.state == null || row.state == '' || row.state == '已退回'
}
// 详情退回按钮是否禁用
function thFlag(row) {
  return row.state != '已提交'
}
function stateTypeComputed(state) {
  const stateMap = {
    未评分: 'warning',
    已评分: 'primary',
    已提交: 'success',
    已退回: 'danger',
    教育厅审核不通过: 'danger',
    教育厅审核通过: 'success',
    会议评审通过: 'success',
    会议评审不通过: 'danger',
    已确认会评专家: 'primary'
  }
  return stateMap[state]
}
let confirmData = {}
// 类别详情
function handleStat(row) {
  reviewexpertsnetconfirmdatahp({ batchid: row.batchid, businessid: row.businessid }).then((res) => {
    if (res.code === 200) {
      confirmData = {
        ...res.data,
        businesstype: row.businesstype
      }
      dlgFlag.value = '类别详情'
      open.value = true
    }
  })
}
function handleSelectionChange(val) {
  multipleSelection.value = val
}
async function getSubject() {
  try {
    const res = await api6()
    if (res.code === 200) {
      batchList.value = Object.entries(res.data).map(([key, value]) => ({
        label: key,
        value: key,
        children: Array.isArray(value)
          ? value.map((item, index) => ({
              label: item,
              value: item
            }))
          : []
      }))
    }
  } catch (error) {
    return
  }
}
// 设置详情数据
function setDetailData(row, type) {
  function formatExpert(expert) {
    return {
      ...expert,
      expertsscore1: expert.expertsscore1 ?? null,
      expertsscore2: expert.expertsscore2 ?? null,
      expertsscore3: expert.expertsscore3 ?? null,
      expertsscore4: expert.expertsscore4 ?? null,
      expertsscore5: expert.expertsscore5 ?? null,
      expertstotalscore: expert.expertstotalscore ?? null,
      expertname: expert.name
    }
  }
  let expertsList
  if (type == 1) {
    const formattedExperts = (row.experts || []).map(formatExpert)
    if (row.financeexpert?.name) {
      expertsList = [...formattedExperts, formatExpert(row.financeexpert)]
    } else {
      expertsList = formattedExperts
    }
  } else {
    expertsList = (row.experts2 || []).map(formatExpert)
  }
  detailData.value = expertsList
}
const isMajorIndustries = ref(false)
// 操作详情点击事件
function handleDetail(row, index, type) {
  dlgFlag.value = type == 1 ? '网评详情' : '会评详情'
  rowIndex.value = index
  rowData.value = row
  isMajorIndustries.value = row.businesstype == '科学技术类专项任务（产业重大专项）'
  setDetailData(row, type)
  open.value = true
}
// 提示语封装
// situation: 状态 1: 不通过和通过都有，2: 全部通过，3: 全部不通过
// isBatch: 是否批量
function getConfirmContent(situation, isDetail, isPass) {
  if (isPass) {
    if (isDetail) {
      return '是否通过？'
    }
    if (situation === 1) {
      return '您选中的项目有部分专家的评分尚未审核通过，点击确定将审核通过所有专家评分，是否继续操作？'
    }
    if (situation === 3) {
      return '您选中的项目专家的评分全为教育厅审核不通过，点击确定将审核通过所有专家评分，是否继续操作？'
    }
    return '是否确认通过网络评审评分结果？'
  } else {
    if (isDetail) {
      return '是否不通过？'
    }
    if (situation === 1) {
      return '您选中的项目有部分专家的评分未审核不通过，点击确定将审核不通过所有专家评分，是否继续操作？'
    }
    if (situation === 2) {
      return '您选中项目的专家评分全为教育厅审核通过，点击确定将审核不通过所有专家评分，是否继续操作？'
    }
    return '是否确认不通过网络评审评分结果？'
  }
}
// 抽取执行逻辑
// list: 列表数据
// situation: 状态
// isBatch: 是否批量
// isDetail: 是否详情页
async function doReview(list, situation, isDetail, isPass) {
  if (isPass) {
    try {
      await proxy.$modal.confirm({ content: getConfirmContent(situation, isDetail, isPass) })
    } catch {
      return
    }
    try {
      const api = isDetail ? passFormalReviewJythp : passFormalReviewJytNethp
      const res = await api(list)
      if (res.code === 200) {
        proxy.$modal.msgSuccess('操作成功')
        isDetail ? getList(true) : getList()
      }
    } catch {
      return
    }
  } else {
    try {
      await proxy.$modal.confirm({ content: getConfirmContent(situation, isDetail, isPass) })
    } catch {
      return
    }
    try {
      const api = isDetail ? failFormalReviewJythp : failFormalReviewJytNethp
      const res = await api(list)
      if (res.code === 200) {
        proxy.$modal.msgSuccess('操作成功')
        isDetail ? getList(true) : getList()
      }
    } catch {
      return
    }
  }
}
// 通过按钮点击事件
async function handleBatchPass(row, isDefault) {
  if (!row && multipleSelection.value.length === 0) {
    return proxy.$modal.msgWarning('请选择要操作的项目')
  }
  if (!row && multipleSelection.value.length > 0) {
    const arr = multipleSelection.value.map(({ appid, expertid }) => ({ appid, expertid }))
    if (multipleSelection.value.some((item) => item.state === '已退回')) {
      return proxy.$modal.msgWarning('您选中的项目中存在已退回的项目，请检查后重新操作')
    }
    const situation = multipleSelection.value.some((i) => i.passingsituation === 1)
      ? 1
      : multipleSelection.value.every((i) => i.passingsituation === 2)
      ? 2
      : 3
    return doReview(arr, situation, false, true)
  }
  const { appid, expertid, passingsituation } = row
  if (isDefault) {
    return doReview([{ appid, expertid }], passingsituation, false, true)
  }
  return doReview([{ appid, expertid }], passingsituation, true, true)
}
// 不通过按钮点击事件
async function handleBatchFail(row, isDefault) {
  // 没有选择
  if (!row && multipleSelection.value.length === 0) {
    return proxy.$modal.msgWarning('请选择要操作的项目')
  }
  // 批量
  if (!row && multipleSelection.value.length > 0) {
    const arr = multipleSelection.value.map(({ appid, expertid }) => ({ appid, expertid }))
    if (multipleSelection.value.some((item) => item.state === '已退回')) {
      return proxy.$modal.msgWarning('您选中的项目中存在已退回的项目，请检查后重新操作')
    }
    const situation = multipleSelection.value.some((i) => i.passingsituation === 1)
      ? 1
      : multipleSelection.value.every((i) => i.passingsituation === 2)
      ? 2
      : 3
    return doReview(arr, situation)
  }
  // 单选
  const { appid, expertid, passingsituation } = row
  if (isDefault) {
    return doReview([{ appid, expertid }], passingsituation)
  }
  // 详情页
  return doReview([{ appid, expertid }], passingsituation, true)
}
// 详情退回按钮点击事件
function handleBatchBack(row) {
  ElMessageBox.confirm('确定要退回吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      reviewexpertsnetjytbackhp([
        {
          appid: row.appid,
          expertid: row.expertid
        }
      ])
        .then((res) => {
          if (res.code == 200) {
            proxy.$modal.msgSuccess('操作成功')
            getList(true)
          }
        })
        .catch((err) => {
          return
        })
    })
    .catch((err) => {
      return
    })
}
/** 查询参数列表 */
function getList(blob, flag) {
  const { pageNum } = history.state;
  if (pageNum && !flag) {
    queryParams.pageNum = pageNum;
    history.state.pageNum = 1;
  }
  getListApi(blob);
}
function getListApi(blob) {
  listreviewexpertsnetallocjythp({ ...queryParams, batchName: queryParams.batchName?.[0], batchName1: queryParams.batchName?.[1] }).then(
    (response) => {
      dataList.value = response.data.result.map((item) => ({
        ...item,
        aiopinions: item.aiopinions ? item.aiopinions.replace(/\\n/g, '\n') : null,
        comments: item.comments ? item.comments.replace(/\\n/g, '\n') : null,
        totalscore: item.totalscore ? item.totalscore : null,
        score1: item.score1 ? item.score1 : '-',
        score2: item.score2 ? item.score2 : '-',
        score3: item.score3 ? item.score3 : '-',
        score4: item.score4 ? item.score4 : '-',
        score5: item.score5 ? item.score5 : '-',
        totalscore2: item.totalscore2 ? item.totalscore2 : '-'
      }))
      total.value = response.data.totalNum
      if (blob) {
        setDetailData(dataList.value[rowIndex.value], 2)
      }
    }
  )
}
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.pageNum = 1
  getList()
}
/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm('queryForm')
  handleQuery()
}
// 项目查看
function handleCheck(row) {
  if (row.routepath) {
    router.push({
      path: row.routepath + 'Ps',
      state: {
        batchid: row.batchid,
        appid: row.appid,
        form: '/basic/reviews/meetingconfirm',
        isReadOnly: true,
        xiangmuMing: row.businesstype,
        userid: row.userid,
        jytflag: true,
        pageNum: queryParams.pageNum
      }
    })
  }
}
onMounted(() => {
  getSubject()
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
</style>
