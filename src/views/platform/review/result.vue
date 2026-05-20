<template>
  <!-- 评审结果 -->
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch">
      <el-form-item label="关键字" prop="businesstype">
        <el-input v-model="queryParams.businesstype" />
      </el-form-item>
      <el-form-item label="发布状态" prop="status">
        <el-select v-model="queryParams.status">
          <el-option label="已发布" value="已发布" />
          <el-option label="未发布" value="未发布" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button size="small" icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
        <el-button type="success" size="small" icon="finished" plain @click="batchImport">批量导入</el-button>
        <el-button type="info" size="small" icon="finished" plain @click="batchExport">批量导出</el-button>
        <el-button type="danger" size="small" icon="finished" plain @click="batchPublish">发布评审结果</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <right-toolbar v-model:showSearch="showSearch" :showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>
    <el-table stripe :data="dataList">
      <el-table-column prop="appno" label="项目编号" align="center" min-width="160" />
      <el-table-column prop="name" label="项目名称" align="center" min-width="320" />
      <el-table-column prop="businesstype" label="项目类别" align="center" min-width="160"> </el-table-column>
      <el-table-column prop="relyuniversity" label="学校名称" align="center" min-width="140"> </el-table-column>
      <el-table-column prop="leader" label="申请人" align="center" min-width="80"> </el-table-column>
      <el-table-column label="申请书" align="center" min-width="60">
        <template #default="{ row }">
          <el-link type="primary" underline="always" @click="handleBatchFail(row)">查看</el-link>
        </template>
      </el-table-column>
      <el-table-column label="状态" align="center" min-width="80">
        <template #default="{ row }">
          <el-tag :type="row.publish == '已发布' ? 'success' : 'danger'">{{ row.publish }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="经费（万元）" align="center" min-width="80">
        <template #default="{ row }">
          <span v-if="row.publish == '已发布'">{{ row.funds }}</span>
          <el-input v-else v-model="row.funds"></el-input>
        </template>
      </el-table-column>
      <el-table-column class-name="operation" label="操作" align="center" min-width="80" fixed="right">
        <template #default="{ row }">
          <el-button @click="handleUpdate(row)" size="small" type="primary" plain :disabled="row.publish == '已发布'">确认</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getList" />
  </div>
</template>

<script setup>
import { listreviewexpertsnetallocresult, updatereviewresult, reviewresultImport, reviewresultPublish } from '@/api/platform/review'
import { useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'

const router = useRouter()
// 显示搜索条件
const showSearch = ref(true)
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
const { proxy } = getCurrentInstance()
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
// 申请书查看
function handleBatchFail(row) {
  if (row.routepath) {
    router.push({
      path: row.routepath + 'Ps',
      state: {
        batchid: row.batchId,
        appid: row.appid,
        form: '/basic/reviews/reviewresult',
        isReadOnly: true,
        xiangmuMing: row.businesstype,
        userid: row.userId,
        jytflag: true
      }
    })
  }
}
// 批量导入
function batchImport() {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.xlsx,.xls'
  input.style.display = 'none'
  input.onchange = (event) => {
    const file = event.target.files[0]
    if (!file) return
    const allowedTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
      'application/vnd.ms-excel' // .xls
    ]
    if (!allowedTypes.includes(file.type)) {
      proxy.$modal.msgError('请选择Excel格式的文件(.xlsx或.xls)')
      return
    }
    const formData = new FormData()
    formData.append('file', file)
    // 调用导入API
    reviewresultImport(formData)
      .then((response) => {
        if (response.code === 200) {
          proxy.$modal.msgSuccess('导入成功')
          isImport.value = true
          importData = {
            ...response.data,
            appidlosted: response.data.appidlosted || null,
            idnumberlosted: response.data.idnumberlosted || null,
            notfoundidnumber: response.data.notfoundidnumber || null,
            successcount: response.data.successcount || null,
            illegalcount: response.data.illegalcount || null
          }
          openDetail.value = true
          getList()
        }
      })
      .catch(() => {})
  }
  // 触发文件选择
  document.body.appendChild(input)
  input.click()
  // 清理DOM元素
  setTimeout(() => {
    document.body.removeChild(input)
  }, 100)
}
// 批量导出
function batchExport() {
  exportexpert({
    reviewstatus: queryParams.reviewstatus,
    status: queryParams.status
  })
    .then((response) => {
      const blob = new Blob([response.data], {
        type: response.data.type || 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = '网评专家.xlsx'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      proxy.$modal.msgSuccess('导出成功')
    })
    .catch(() => {
      return
    })
}
// 批量发布评审结果
function batchPublish() {
  ElMessageBox.confirm('确认发布评审结果吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      reviewresultPublish().then((response) => {
        if (response.code == 200) {
          getList()
          proxy.$modal.msgSuccess('发布成功')
        }
      })
    })
    .catch(() => {})
}
/** 修改按钮操作 */
function handleUpdate(row) {
  updatereviewresult({
    id: row.id,
    appid: row.appid,
    batchid: row.batchId,
    funds: row.funds
  }).then((response) => {
    if (response.code == 200) {
      getList()
      proxy.$modal.msgSuccess('修改成功')
    }
  })
}
/** 查询列表 */
const total = ref(0)
const dataList = ref([])
function getList() {
  listreviewexpertsnetallocresult({ ...queryParams }).then((response) => {
    dataList.value = response.data.result
    total.value = response.data.totalNum
  })
}
onMounted(() => {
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
