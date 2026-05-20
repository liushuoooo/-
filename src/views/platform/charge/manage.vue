<template>
  <!-- 学校项目变更审核 -->
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch">
      <el-row :gutter="20">
        <el-col :span="4"><el-form-item label="关键字" prop="keyword" style="width: 100%">
            <el-input v-model="queryParams.keyword" placeholder="项目编号、项目名称、申请人" style="width: 100%" />
          </el-form-item></el-col>
        <el-col :span="5"><el-form-item label="批次" prop="batchName" style="width: 100%">
            <el-cascader v-model="queryParams.batchName" :options="batchList" placeholder="请选择批次" filterable clearable
              separator="" :show-all-levels="false" style="width: 100%" />
          </el-form-item></el-col>
        <el-col :span="4"><el-form-item label="变更状态" prop="status" style="width: 100%">
            <el-select v-model="queryParams.status" clearable filter-multiple style="width: 100%">
              <el-option label="已提交" value="已提交" />
              <el-option label="学校退回修改" value="学校退回修改" />
              <el-option label="学校审核通过" value="学校审核通过" />
              <el-option label="教育厅退回修改" value="教育厅退回修改" />
              <el-option label="教育厅审核通过" value="教育厅审核通过" />
            </el-select>
          </el-form-item></el-col>
        <el-col :span="6" style="display: flex;">
          <el-form-item>
            <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
            <el-button size="small" icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-table stripe :data="dataList">
      <el-table-column prop="approvalno" label="项目编号" align="center" min-width="120" />
      <el-table-column prop="name" label="项目名称" align="center" min-width="260" />
      <el-table-column prop="businesstype" label="项目类别" align="center" min-width="220"> </el-table-column>
      <el-table-column label="项目起止时间" align="center" min-width="200">
        <template #default="{ row }"> {{ parseTime(row.startdate, 'YYYY-MM-DD') }} - {{ parseTime(row.enddate,
          'YYYY-MM-DD') }} </template>
      </el-table-column>
      <el-table-column prop="leader" label="申请人" align="center" min-width="80"></el-table-column>
      <el-table-column prop="changestatus" label="变更状态" align="center" min-width="120"></el-table-column>
      <el-table-column label="申请表" align="center" min-width="60">
        <template #default="{ row }">
          <span v-if="!row.isStamp">-</span>
          <el-link v-else type="primary" underline="always" @click="handleApplicationFormView(row)">查看</el-link>
        </template>
      </el-table-column>
      <el-table-column label="任务书" align="center" min-width="60">
        <template #default="{ row }">
          <el-link type="primary" underline="always" @click="handleTaskBookView(row)">查看</el-link>
        </template>
      </el-table-column>
      <el-table-column class-name="operation" label="操作" align="center" min-width="260" fixed="right">
        <template #default="{ row }">
          <el-button @click="handleView(row)" size="small" plain>查看</el-button>
          <el-button @click="handleAudit(row)" :disabled="isAudit(row)" size="small" type="success" plain>审核</el-button>
          <el-button @click="handleReturn(row)" :disabled="isReturn(row)" size="small" type="danger"
            plain>退回</el-button>
          <el-button @click="handleAuditRecord(row)" size="small" color="#bcadff" plain>审核记录</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList" />
    <!-- 查看变更内容和审核记录 -->
    <el-dialog v-model="isChangeDialog" :title="dialogTitle" :fullscreen="true" center>
      <el-descriptions v-if="dialogTitle == '查看变更内容'" border size="small" :column="2"
        style="width: 100%; margin-bottom: 20px;">
        <el-descriptions-item v-for="item in formConfig" :key="item.key" :label="item.label">
          {{ formData[item.key] }}
        </el-descriptions-item>
      </el-descriptions>
      <el-timeline v-else style="width: 40%">
        <el-timeline-item v-for="item in recordsData" :key="item.id" :timestamp="item.createTime" placement="top"
          type="primary" :hollow="true">
          <el-card>
            <h4>{{ item.checktype }}</h4>
            <p>提交人/审核人：{{ item.createBy }}</p>
            <p>{{ item.opinion }}</p>
          </el-card>
        </el-timeline-item>
      </el-timeline>
      <template #footer>
        <el-button plain size="small" @click="() => isChangeDialog = false">关闭</el-button>
      </template>
    </el-dialog>
    <!-- 任务书申请书对比 -->
    <el-dialog v-model="isCompareDialog" title="任务书申请书对比" width="50%" center :fullscreen="true">
      <div style="display: flex; justify-content: space-between; gap: 10px; width: 100%; height: 90vh;">
        <iframe :src="`${taskbookFile}#navpanes=0`" style="width: 100%; height: 100%;"></iframe>
        <iframe :src="`${changeFile}#navpanes=0`" style="width: 100%; height: 100%;"></iframe>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { listUniChangeApi, returnUniChangeApi, auditUniChangeApi, getRecordsApi, getChangeInfoApi, getPdfFileApi } from '@/api/platform/change'
import { api6 } from '@/api/platform/summary'
import { useRouter } from 'vue-router'
import { parseTime } from '@/utils/ruoyi'
const router = useRouter()
// 显示搜索条件
const showSearch = ref(true)
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
const { proxy } = getCurrentInstance()
const dialogTitle = ref('')
const formConfig = ref([
  {
    label: '项目目名称',
    key: 'name'
  },
  {
    label: '项目编号',
    key: 'approvalno'
  },
  {
    label: '项目类型',
    key: 'businesstype'
  },
  {
    label: '项目起止时间',
    key: 'startonoff'
  },
  {
    label: '项目承担单位',
    key: 'relyuniversity'
  },
  {
    label: '预期成果',
    key: 'expectedoutcome'
  },
  {
    label: '项目负责人',
    key: 'leader'
  },
  {
    label: '联系电话',
    key: 'telphone'
  },
  {
    label: '变更事项',
    key: 'changetype',
    options: [
      { value: 1, label: '变更项目负责人' },
      { value: 2, label: '变更项目组成员' },
      { value: 3, label: '变更项目名称' },
      { value: 4, label: '变更预期成果' },
      { value: 5, label: '变更研究内容' },
      { value: 6, label: '延期(延期12个月)' },
      { value: 7, label: '申请撤项' },
      { value: 8, label: '其他' }
    ],
    placeholder: '请选择变更事项',
    span: 2
  },
  {
    label: '变更原因',
    key: 'reason',
    span: 2
  }
])
let formData = {}
const recordsData = ref([])
const isChangeDialog = ref(false)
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
function handleApplicationFormView(row) {
  router.push({
    path: '/changeUpload',
    state: {
      changeid: row.changeid,
      isView: true
    }
  })
}
// 任务书查看
let changeFile = ''
let taskbookFile = ''
const isCompareDialog = ref(false)
function handleTaskBookView(row) {
  const { changeid, appid, routepath } = row
  getPdfFileApi({ changeid, appid, routepath }).then((response) => {
    if (response.code === 200) {
      changeFile = 'data:application/pdf;base64,' + response.data.changeFile
      taskbookFile = 'data:application/pdf;base64,' + response.data.taskbookFile
      isCompareDialog.value = true
    }
  })
}
// 查看
function handleView(row) {
  const changeTypeMeun = {
    1: '变更项目负责人',
    2: '变更项目组成员',
    3: '变更项目名称',
    4: '变更预期成果',
    5: '变更研究内容',
    6: '延期',
    7: '申请撤项',
    8: '其他'
  }
  getChangeInfoApi({ changeid: row.changeid, appid: row.appid })
    .then((response) => {
      if (response.code === 200) {
        formData = {
          ...response.data,
          changetype: changeTypeMeun[response.data.changetype],
          startonoff: parseTime(response.data.startdate, 'YYYY-MM-DD') + ' - ' + parseTime(response.data.enddate, 'YYYY-MM-DD'),
          expectedoutcome: JSON.parse(response.data.expectedoutcome)
            ?.map((item) => item.Name)
            .join(','),
        }
        dialogTitle.value = '查看变更内容'
        isChangeDialog.value = true
      }
    })
    .catch(() => { })
}
// 是否可以审核
function isAudit(row) {
  return row.changestatus != '已提交'
}
// 是否可以退回
function isReturn(row) {
  return row.changestatus !== '已提交' && row.changestatus !== '教育厅退回修改'
}
// 审核
function handleAudit(row) {
  proxy.$modal.confirm({ content: '确定审核通过吗？' }).then(() => {
    auditUniChangeApi({ changeid: row.changeid }).then((response) => {
      if (response.code === 200) {
        proxy.$modal.msgSuccess('审核成功')
        getList()
      }
    })
  }).catch(() => { })
}
// 退回
function handleReturn(row) {
  proxy.$modal.prompt(
    '请输入退回原因'
  ).then(({ value }) => {
    returnUniChangeApi({ changeid: row.changeid, reason: value }).then((response) => {
      if (response.code === 200) {
        proxy.$modal.msgSuccess('退回成功')
        getList()
      }
    })
  }).catch(() => { })
}
// 审核记录
function handleAuditRecord(row) {
  getRecordsApi({ changeid: row.changeid })
    .then((response) => {
      if (response.code === 200) {
        if (response.data.length > 0) {
          recordsData.value = response.data.reverse()
        } else {
          proxy.$modal.msgWarning('暂无审核记录')
        }
      }
      dialogTitle.value = '审核记录'
      isChangeDialog.value = true
    })
    .catch(() => { })
}
// 查询列表
const total = ref(0)
const dataList = ref([])
function getList() {
  listUniChangeApi({ ...queryParams, batchName: queryParams.batchName?.[0], batchName1: queryParams.batchName?.[1] }).then((response) => {
    dataList.value = response.data.result
    total.value = response.data.totalNum
  }).catch(() => { })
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
    return res
  } catch (error) {
    return
  }
}
onMounted(() => {
  getList()
  getSubject()
})
</script>
<style lang="scss" scoped>
.el-link.is-underline:after {
  bottom: 3px;
}
</style>
