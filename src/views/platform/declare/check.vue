<template>
  <!-- 申报项目审核 -->
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true">
      <el-form-item label="批次" prop="batchName">
        <el-cascader v-model="queryParams.batchName" :options="batchList" placeholder="请选择批次" filterable clearable
          separator="" :show-all-levels="false" style="width: 240px" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择状态" filterable clearable>
          <el-option label="已提交" value="已提交" />
          <el-option label="学校审核通过" value="学校审核通过" />
          <el-option label="学校退回修改" value="学校退回修改" />
          <el-option label="评审通过" value="评审通过" />
          <el-option label="评审不通过" value="评审不通过" />
        </el-select>
      </el-form-item>
      <el-form-item label="关键字" prop="businesstype">
        <el-input v-model="queryParams.businesstype" placeholder="请输入编号或项目名称或负责人" clearable style="width: 200px" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button size="small" icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
        <el-button type="warning" size="small" icon="download" plain @click="exportProject">导出申报项目</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>
    <el-table stripe :data="summaryList">
      <el-table-column label="编号" align="center" prop="appno" min-width="150" />
      <el-table-column label="项目名称" align="center" min-width="280">
        <template #default="{ row }">
          <el-link type="primary" @click="projectView(row)">{{ row.name }}</el-link>
        </template>
      </el-table-column>
      <el-table-column label="项目类别" align="center" prop="businesstype" min-width="140" />
      <el-table-column label="负责人" align="center" prop="leader" min-width="100" />
      <el-table-column label="类别指标/已使用" align="center" min-width="120">
        <template #default="scope">
          <span>{{ scope.row.assignednumber }} / {{ scope.row.usednumber }}</span>
        </template>
      </el-table-column>
      <el-table-column label="申报日期" align="center" prop="applicationdate" min-width="100">
        <template #default="scope">
          <span>{{ parseTime(scope.row.applicationdate, 'YYYY-MM-DD') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" align="center" min-width="100">
        <template #default="{ row }">
          <el-tag v-if="row.appStatusName" :type="stateType(row.appStatusName)">{{ row.appStatusName }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" min-width="370" fixed="right">
        <template #default="scope">
          <el-button @click="tuijian(scope.row)" size="small" type="primary" plain :disabled="isTuijian(scope.row)">推荐
          </el-button>
          <el-button @click="quxiao(scope.row)" :disabled="isquxiao(scope.row)" type="warning" plain
            size="small">取消推荐</el-button>
          <el-button @click="butongguo(scope.row)" size="small" type="danger" plain
            :disabled="isbutongguo(scope.row)">不通过</el-button>
          <el-button @click="fanhui(scope.row)" size="small" type="info" plain
            :disabled="isfanhui(scope.row)">退回修改</el-button>
          <el-button @click="daochuPDF(scope.row)" size="small" plain>下载</el-button>
          <el-button v-if="scope.row.routepath === '/u40'" @click="handleSpare(scope.row)" size="small"
            :type="scope.row.isspare === 0 ? 'success' : 'danger'" plain>
            {{ scope.row.isspare === 0 ? '设为备选' : '取消备选' }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList('pagination')" />
  </div>
</template>

<script setup>
import { listsummaryuni, schoolPass, api4, schoolBack, api6, downloadPDF, api20, schoolButongguo, updateIsSpareApi } from '@/api/platform/summary'
import { base64ToBlob, binaryViewDownload } from '@/utils/ruoyi'
import { useRouter } from 'vue-router'
import { getInfo } from '@/api/system/login'
import { ElMessageBox } from 'element-plus'
const { proxy } = getCurrentInstance()
const router = useRouter()
// 显示搜索条件
const showSearch = ref(true)
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
const batchList = ref([])
function stateType(state) {
  const stateMap = {
    已提交: 'primary',
    学校审核通过: 'success',
    学校审核不通过: 'danger',
    学校退回修改: 'warning',
    评审通过: 'success',
    评审不通过: 'danger'
  }
  return stateMap[state]
}
function exportProject() {
  api20({
    batchName: queryParams.batchName?.[0],
    batchName1: queryParams.batchName?.[1],
    status: queryParams.status,
    businesstype: queryParams.businesstype
  })
    .then((response) => {
      // 创建Blob对象
      const blob = new Blob([response.data], {
        type: response.data.type || 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      })
      // 创建下载链接
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = '申报项目.xlsx'
      document.body.appendChild(link)
      link.click()
      // 清理
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      proxy.$modal.msgSuccess('导出成功')
    })
    .catch(() => {
      return
    })
}
function isTuijian(row) {
  return (row.appStatus > 3 && row.appStatus != 9) || row.assignednumber <= 0 || row.assignednumber - row.usednumber <= 0
}
function isquxiao(row) {
  return row.appStatus >= 3 && row.appStatus != 4
}
function isbutongguo(row) {
  return row.appStatus >= 3
}
function isfanhui(row) {
  return row.appStatus != 3 && row.appStatus != 7
}
// 推荐
function tuijian(row) {
  proxy.$modal
    .confirm({ content: '确认推荐吗？' })
    .then(() => {
      schoolPass({
        businessId: row.businessId,
        batchid: row.batchId,
        appid: row.appid
      }).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess('推荐成功')
          getList()
        }
      })
    })
    .catch(() => {
      return
    })
}
// 取消推荐
function quxiao(row) {
  proxy.$modal
    .confirm({ content: '确认取消推荐吗？' })
    .then(() => {
      api4({
        businessId: row.businessId,
        batchid: row.batchId,
        appid: row.appid
      }).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess('取消推荐成功')
          getList()
        }
      })
    })
    .catch(() => {
      return
    })
}
// 不通过
function butongguo(row) {
  proxy.$modal
    .confirm({ content: '确认不通过吗？' })
    .then(() => {
      schoolButongguo({
        businessId: row.businessId,
        batchid: row.batchId,
        appid: row.appid
      })
        .then((res) => {
          if (res.code == 200) {
            proxy.$modal.msgSuccess('操作成功')
            getList()
          }
        })
        .catch(() => {
          return
        })
    })
    .catch(() => {
      return
    })
}
// 退回修改
function fanhui(row) {
  proxy.$modal
    .confirm({ content: '确认退回修改吗？' })
    .then(() => {
      schoolBack({
        businessId: row.businessId,
        batchid: row.batchId,
        appid: row.appid
      })
        .then((res) => {
          if (res.code == 200) {
            proxy.$modal.msgSuccess('退回修改成功')
            getList()
          }
        })
        .catch((err) => {
          return
        })
    })
    .catch(() => {
      return
    })
}
// 查看
function projectView(row) {
  if (row.routepath) {
    router.push({
      path: row.routepath + 'Ps',
      state: {
        batchid: row.batchId,
        appid: row.appid,
        form: '/basic/chks',
        isReadOnly: true,
        xiangmuMing: row.businesstype,
        userid: row.userId,
        pageNum: queryParams.pageNum,
        jytflag: true
      }
    })
  }
  localStorage.setItem('isJine', row.funding)
}
// 导出PDF
async function daochuPDF(row) {
  downloadPDF({ appid: row.appid, routepath: row.routepath })
    .then((res) => {
      if (res.code == 200) {
        const blob = base64ToBlob(res.data, 'application/pdf')
        binaryViewDownload(blob, 'application/pdf', false, row.appno + ' - ' + row.businesstype + ' - ' + row.name + '.pdf')
      }
    })
    .catch((err) => {
      proxy.$modal.msgError('导出失败')
    })
}
// 设为/取消备选
function handleSpare(row) {
  const isSetSpare = row.isspare === 0
  const status = isSetSpare ? 1 : 0
  const actionText = isSetSpare ? '设为备选' : '取消备选'
  proxy.$modal
    .confirm({ content: `确认${actionText}吗？` })
    .then(() => {
      updateIsSpareApi({
        appid: row.appid,
        status
      }).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess('操作成功')
          getList()
        }
      })
    })
    .catch(() => {
      return
    })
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
    console.error('获取批次数据失败:', error)
    throw error
  }
}
async function getUserInfo() {
  try {
    const res = await getInfo()
    if (res.code == 200 && !res.data.user.isCompleteinfo && res.data.user.userType == 4) {
      await ElMessageBox.confirm('您的学校信息不完整，您需要进一步完善学校基本信息。', '信息完善提醒', {
        confirmButtonText: '确定',
        type: 'warning',
        showCancelButton: false,
        showClose: false,
        closeOnClickModal: false
      })
      router.push('/user/profile')
    }
  } catch (error) {
    return
  }
}
/** 查询参数列表 */
const total = ref(0)
const summaryList = ref([])
function getList(flag) {
  const pageNum = history.state.pageNum
  if (!pageNum) getListApi()
  else if (flag == 'pagination') getListApi()
  else {
    queryParams.pageNum = pageNum
    getListApi()
    history.state.pageNum = 1
  }
}
function getListApi() {
  listsummaryuni({ ...queryParams, batchName: queryParams.batchName?.[0], batchName1: queryParams.batchName?.[1] })
    .then((response) => {
      summaryList.value = response.data.result
      total.value = response.data.totalNum
    })
    .catch(() => {
      return
    })
}
function getQuery() {
  queryParams.batchName = [history.state.batchName, history.state.businesstype]
  getList()
}
onMounted(async () => {
  await getUserInfo()
  if (Object.keys(history.state).length === 0) {
    getList() // 如果没有路由参数，则执行默认查询
    return
  }
  getQuery() // 处理路由参数并查询
  getSubject()
})
</script>

<style lang="scss" scoped>
.el-button {
  margin-right: 6px;
}
</style>
