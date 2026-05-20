<template>
  <!-- AI -->
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true">
      <el-form-item label="批次" prop="batchName">
        <el-cascader
          v-model="queryParams.batchName"
          :options="batchList"
          placeholder="请选择批次"
          filterable
          clearable
          separator=""
          :show-all-levels="false"
          style="width: 240px" />
      </el-form-item>
      <el-form-item label="关键字" prop="keyword">
        <el-input v-model="queryParams.keyword" placeholder="请输入项目、学校或申请人名称" style="width: 200px" />
      </el-form-item>
      <el-form-item label="是否有评分" prop="isScore">
        <el-select v-model="queryParams.isScore" placeholder="请选择是否有评分" filterable clearable>
          <el-option label="是" value="是" />
          <el-option label="否" value="否" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button size="small" icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
        <el-button type="success" size="small" icon="upload" @click="onaiupload">AI数据上传</el-button>
        <el-button type="primary" size="small" icon="Refresh" @click="onaisync">AI数据同步</el-button>
        <el-button type="warning" size="small" icon="download" @click="onaiexport">导出AI数据</el-button>
      </el-form-item>
    </el-form>
    <el-table stripe :data="summaryList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" min-width="40" align="center" />
      <el-table-column label="项目名称" align="center" prop="name" min-width="200">
        <template #default="scope">
          <el-link type="primary" @click="handleBatchFail(scope.row)">{{ scope.row.name }}</el-link>
        </template></el-table-column
      >
      <el-table-column label="项目类别" align="center" prop="businesstype" min-width="150" />
      <el-table-column label="学科" align="center" prop="subject" min-width="160" />
      <el-table-column label="申请人" align="center" prop="leader" min-width="80" />
      <el-table-column label="学校" align="center" prop="relyuniversity" min-width="120" />
      <el-table-column label="AI评分" align="center" prop="aiScore" min-width="80"> </el-table-column>
      <el-table-column label="AI意见" prop="comments" align="center" min-width="80">
        <template #default="scope">
          <el-popover placement="top" width="auto">
            <template #default>
              <h4>{{ scope.row.name }}</h4>
              <div style="max-height: 300px; overflow: auto; white-space: pre-line">具体意见: {{ scope.row.comments }}</div>
            </template>
            <template #reference> 查看 </template>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="同步日期" align="center" prop="updateDate" min-width="120"> </el-table-column>
      <el-table-column label="操作" align="center" width="140">
        <template #default="scope">
          <el-button @click="shanch(scope.row)" size="small" type="success" plain> 上传 </el-button>
          <el-button @click="tongbu(scope.row)" size="small" type="primary" plain> 同步 </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getList('pagination')" />
  </div>
</template>

<script setup>
import { listaiApi, api6, aiTongbu, aiShanch, aiListTongbu, aiListShanch, aiListTongbuAll, aiListShanchAll, aiExport } from '@/api/platform/summary'
import { useRouter } from 'vue-router'
import dayjs from 'dayjs'
const router = useRouter()
const { proxy } = getCurrentInstance()
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
const multipleSelection = ref([])
function handleSelectionChange(val) {
  multipleSelection.value = val
}
// AI数据上传
async function onaiupload() {
  try {
    if (multipleSelection.value.length == 0) {
      await proxy.$modal.confirm({ content: '未选择数据，是否上传所有数据？' })
      const res = await listaiApi()
      if (res.code == 200) {
        const arr = res.data.result.map((item) => ({ appid: item.appid, routepath: item.routepath }))
        const res2 = await aiListShanchAll(arr)
        if (res2.code == 200) {
          proxy.$modal.msgSuccess(res2.data)
        }
      }
    } else {
      const res = await aiListShanch(multipleSelection.value.map((item) => ({ appid: item.appid, routepath: item.routepath })))
      if (res.code == 200) {
        proxy.$modal.msgSuccess(res.data)
      }
    }
  } catch (error) {
    return
  }
}
// AI数据同步
async function onaisync() {
  try {
    if (multipleSelection.value.length == 0) {
      await proxy.$modal.confirm({ content: '未选择数据，是否同步所有数据？' })
      const res = await listaiApi()
      if (res.code == 200) {
        const arr = res.data.result.map((item) => ({ appid: item.appid }))
        const res2 = await aiListTongbuAll(arr)
        if (res2.code == 200) {
          proxy.$modal.msgSuccess(res2.data)
        }
      }
    } else {
      const res = await aiListTongbu(multipleSelection.value.map((item) => ({ appid: item.appid })))
      if (res.code == 200 && res.data.match(/正在分析排队数量：(\d+)/)[1] == 0) {
        proxy.$modal.msgSuccess(res.data)
        getList()
      } else if (res.code == 200 && res.data.match(/正在分析排队数量：(\d+)/)[1] != 0) {
        proxy.$modal.msgSuccess(res.data)
      }
    }
  } catch (error) {
    return
  }
}
// 导出
function onaiexport() {
  aiExport()
    .then((response) => {
      // 创建Blob对象
      const blob = new Blob([response.data], {
        type: response.data.type || 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      })
      // 创建下载链接
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'ai.xlsx'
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
// 同步
function tongbu(row) {
  aiTongbu({ appid: row.appid })
    .then((res) => {
      if (res.code == 200) {
        proxy.$modal.msgSuccess('AI数据同步成功')
        getList()
      }
    })
    .catch((err) => {
      return
    })
}
// 上传
function shanch(row) {
  aiShanch({ appid: row.appid, routepath: row.routepath })
    .then((res) => {
      if (res.code == 200) {
        proxy.$modal.msgSuccess('AI数据上传成功')
        getList()
      }
    })
    .catch((err) => {
      return
    })
}
// 查看
function handleBatchFail(row) {
  if (row.routepath) {
    router.push({
      path: row.routepath + 'Ps',
      state: {
        batchid: row.batchId,
        appid: row.appid,
        form: '/ai/aireview',
        isReadOnly: true,
        xiangmuMing: row.businesstype,
        userid: row.userId,
        jytflag: true,
        pageNum: queryParams.pageNum
      }
    })
  }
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
/** 查询参数列表 */
const total = ref(0)
const summaryList = ref([])
function getList(flag) {
  const { pageNum } = history.state
  if (pageNum && !flag) {
    queryParams.pageNum = pageNum
    history.state.pageNum = 1
  }
  getListApi()
}
function getListApi() {
  listaiApi({ ...queryParams, batchName: queryParams.batchName?.[0], batchName1: queryParams.batchName?.[1] })
    .then((response) => {
      summaryList.value = response.data.result.map((item) => ({
        ...item,
        aiScore: item.aiScore ? item.aiScore : null,
        updateDate: item.updateDate ? dayjs(item.updateDate).format('YYYY-MM-DD') : null,
        comments: item.comments ? item.comments.replace(/\\n/g, '\n') : null
      }))
      total.value = response.data.totalNum
    })
    .catch((err) => {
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
onMounted(() => {
  getList()
  getSubject()
})
</script>

<style lang="scss" scoped>
.el-button {
  margin-right: 6px;
}
</style>
