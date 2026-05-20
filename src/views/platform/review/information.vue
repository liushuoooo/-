<template>
  <!-- 项目评审情况 -->
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch">
      <el-form-item label="关键字" prop="businesstype">
        <el-input v-model="queryParams.businesstype" placeholder="请输入项目名称、申请人、学校" style="width: 200px" />
      </el-form-item>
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

      <el-form-item label="状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择状态" filterable clearable style="width: 140px">
          <el-option label="形式审查通过" value="形式审查通过" />
          <el-option label="已分配网评专家" value="已分配网评专家" />
          <el-option label="已确认网评专家" value="已确认网评专家" />
          <el-option label="网络评审通过" value="网络评审通过" />
          <el-option label="网络评审不通过" value="网络评审不通过" />
          <el-option label="已分配会评专家" value="已分配会评专家" />
          <el-option label="已确认会评专家" value="已确认会评专家" />
          <el-option label="会议评审通过" value="会议评审通过" />
          <el-option label="会议评审不通过" value="会议评审不通过" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button size="small" icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <right-toolbar v-model:showSearch="showSearch" :showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>
    <el-table stripe :data="dataList">
      <el-table-column prop="name" label="项目名称" align="center" min-width="360">
        <template #default="{ row }">
          <el-link type="primary" @click="handleCheck(row)">{{ row.name }}</el-link>
        </template>
      </el-table-column>
      <el-table-column prop="businesstype" label="项目类别" align="center" min-width="200"> </el-table-column>
      <el-table-column label="申请人" prop="leaderName" align="center" min-width="100"></el-table-column>
      <el-table-column label="学校" prop="leaderUniversity" align="center" min-width="160"></el-table-column>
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
      <el-table-column label="网评分数" align="center" min-width="80">
        <template #default="{ row }">
          <el-link type="success" @click="handleStat(row, 1)">{{ row.totalscore ? row.totalscore : '' }}</el-link>
        </template>
      </el-table-column>
      <el-table-column label="会评分数" align="center" min-width="80">
        <template #default="{ row }">
          <el-link type="danger" @click="handleStat(row, 2)">{{ row.totalscore2 ? row.totalscore2 : '' }}</el-link>
        </template>
      </el-table-column>
      <el-table-column label="状态" align="center" min-width="120" fixed="right">
        <template #default="{ row }">
          <el-tag :type="stateTypeComputed(row.appstate)">{{ row.appstate }} </el-tag>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getList('pagination')" />
    <!-- 评分详情 -->
    <el-dialog
      :title="dlgFlag"
      v-model="open"
      width="96%"
      :close-on-click-modal="false"
      :destroy-on-close="true"
      style="height: 36vh; overflow-y: auto">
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
      <el-table stripe :data="detailData" border size="small">
        <template v-if="isMajorIndustries">
          <el-table-column label="项目必要性、先进性、可行性" prop="expertsscore1" align="center" min-width="80"></el-table-column>
          <el-table-column label="产业领域" prop="expertsscore2" align="center" min-width="100"></el-table-column>
          <el-table-column label="团队能力" prop="expertsscore3" align="center" min-width="80"></el-table-column>
          <el-table-column label="项目预算" prop="expertsscore4" align="center" min-width="100"></el-table-column>
          <el-table-column label="材料完整度" prop="expertsscore5" align="center" min-width="100"></el-table-column>
        </template>
        <template v-else>
          <el-table-column label="选题科学性" prop="expertsscore1" align="center" min-width="80"></el-table-column>
          <el-table-column label="项目创新性" prop="expertsscore2" align="center" min-width="100"></el-table-column>
          <el-table-column label="方案可行性" prop="expertsscore3" align="center" min-width="80"></el-table-column>
          <el-table-column label="申请人发展潜力" prop="expertsscore4" align="center" min-width="100"></el-table-column>
          <el-table-column label="预期研究成果合理性" prop="expertsscore5" align="center" min-width="100"></el-table-column>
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
        <el-table-column label="状态" align="center" min-width="160">
          <template #default="{ row }">
            <el-tag v-if="row.state" :type="stateTypeComputed(row.state)">{{ row.state }} </el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup>
import { listreviewexpertsnetallocjytresult } from '@/api/platform/review'
import { api6 } from '@/api/platform/summary'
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
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
const { proxy } = getCurrentInstance()
function stateTypeComputed(state) {
  const stateMap = {
    未评分: 'warning',
    已评分: 'primary',
    已提交: 'success',
    已退回: 'danger',
    教育厅审核不通过: 'danger',
    教育厅审核通过: 'success',
    网络评审通过: 'success',
    网络评审不通过: 'danger',
    已确认网评专家: 'primary'
  }
  return stateMap[state]
}
const batchList = ref([])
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
const detailData = ref([])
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
  if (type === 1) {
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
const rowData = ref({})
const dlgFlag = ref()
// 类别详情
function handleStat(row, type) {
  dlgFlag.value = type == 1 ? '网评详情' : '会评详情'
  isMajorIndustries.value = row.businesstype == '科学技术类专项任务（产业重大专项）'
  rowData.value = row
  setDetailData(row, type)
  open.value = true
}
/** 查询参数列表 */
function getList(flag) {
  const { pageNum } = history.state
  if (pageNum && !flag) {
    queryParams.pageNum = pageNum
    history.state.pageNum = 1
  }
  getListApi()
}
function getListApi() {
  listreviewexpertsnetallocjytresult({ ...queryParams, batchName: queryParams.batchName?.[0], batchName1: queryParams.batchName?.[1] }).then(
    (response) => {
      dataList.value = response.data.result.map((item) => ({
        ...item,
        aiopinions: item.aiopinions ? item.aiopinions.replace(/\\n/g, '\n') : null,
        comments: item.comments ? item.comments.replace(/\\n/g, '\n') : null
      }))
      total.value = response.data.totalNum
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
        form: '/basic/reviews/projectoverview',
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
