<template>
  <!-- 年度绩效浏览 -->
  <div>
    <el-form :model="queryParams" ref="queryForm" :inline="true">
      <el-form-item label="关键字" prop="keyword">
        <el-input v-model="queryParams.keyword" placeholder="请输入平台名称、依托单位、负责人" style="width: 220px" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select v-if="userStore.userInfo.userType == 4" v-model="queryParams.status" placeholder="请选择状态" clearable>
          <el-option label="已提交" value="已提交" />
          <el-option label="学校审核通过" value="学校审核通过" />
          <el-option label="学校退回修改" value="学校退回修改" />
          <el-option label="教育厅审核通过" value="教育厅审核通过" />
          <el-option label="教育厅退回修改" value="教育厅退回修改" />
        </el-select>
        <el-select v-else v-model="queryParams.status" placeholder="请选择状态" clearable>
          <el-option label="已提交" value="已提交" />
          <el-option label="学校审核通过" value="学校审核通过" />
          <el-option label="教育厅审核通过" value="教育厅审核通过" />
          <el-option label="教育厅退回修改" value="教育厅退回修改" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button icon="refresh" size="small" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
      </el-form-item>
    </el-form>
    <el-table stripe :data="tableData" :cell-style="{ fontSize: '12px' }">
      <el-table-column label="序号" type="index" width="60" align="center" />
      <el-table-column prop="name" label="平台名称" align="center" min-width="200">
        <template #default="{ row }">
          <el-link type="primary" @click="viewDetail(row)">{{ row.name }}</el-link>
        </template>
      </el-table-column>
      <el-table-column prop="businesstype" label="平台类别" align="center" min-width="110" />
      <el-table-column prop="relyuniversity" label="依托单位" align="center" min-width="110" />
      <el-table-column prop="leader" label="平台负责人" align="center" min-width="60" />
      <el-table-column label="盖章页" align="center" min-width="60">
        <template #default="{ row }">
          <div v-if="row.isStamp">
            <el-link type="primary" @click="handleView(row)">查看</el-link>
            &nbsp;
            <el-link type="success" @click="handleDownload(row)">下载</el-link>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="状态" align="center" min-width="100">
        <template #default="{ row }">
          <el-tag :type="row.appStatusName == '学校审核通过'
            ? 'primary'
            : row.appStatusName == '教育厅审核通过'
              ? 'success'
              : row.appStatusName == '已提交'
                ? 'primary'
                : 'danger'
            ">
            {{ row.appStatusName }}
          </el-tag>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList('pagination')" />
    <el-dialog body-class="pdf-preview-dialog" destroy-on-close v-model="previewVisible" width="80%">
      <iframe :src="previewUrl" style="width: 100%; height: 70vh" />
    </el-dialog>
  </div>
</template>
<script setup>
import { getAnnualPerformanceShowList, getAnnualPerformanceShowJyt, getAnnualPerformanceShowSchool, getAnnualPerformanceSealFile } from '@/api/platform/annualperformance'
import { base64ToBlobUrl, base64ToBlob, binaryViewDownload } from '@/utils/ruoyi'
import { useRouter } from 'vue-router'
import useUserStore from '@/store/modules/user'
const userStore = useUserStore()
const { proxy } = getCurrentInstance()
const router = useRouter()
const tableData = ref([{}])
const total = ref()
const previewUrl = ref('')
const previewVisible = ref(false)
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
const queryForm = ref()
// 查看年度绩效表单
function viewDetail(row) {
  router.push({
    path: '/formance',
    state: {
      isReadOnly: true,
      batchid: row.batchid,
      appid: row.appid,
      form: '/research/apilist',
      pageNum: queryParams.pageNum
    }
  })
}
function handleQuery() {
  queryParams.pageNum = 1
  getList()
}
function resetQuery() {
  proxy.resetForm('queryForm')
  getList()
}
function getList(flag) {
  const userType = userStore.userInfo.userType
  const { pageNum } = history.state
  if (pageNum && !flag) {
    queryParams.pageNum = pageNum
    history.state.pageNum = 1
  }
  userType == 4 ? getListApi('school') : userType == 32 ? getListApi('jyt') : getListApi()
}
async function getListApi(flag) {
  try {
    if (flag == 'school') {
      const res = await getAnnualPerformanceShowSchool(queryParams)
      if (res.code == 200) {
        tableData.value = res.data.result
        total.value = res.data.totalNum
      }
    } else if (flag == 'jyt') {
      const res = await getAnnualPerformanceShowJyt(queryParams)
      if (res.code == 200) {
        tableData.value = res.data.result
        total.value = res.data.totalNum
      }
    } else {
      const res = await getAnnualPerformanceShowList(queryParams)
      if (res.code == 200) {
        tableData.value = res.data.result
        total.value = res.data.totalNum
      }
    }
  } catch (error) { }
}
// 预览pdf
async function handleView(row) {
  try {
    const res = await getAnnualPerformanceSealFile({ appid: row.appid })
    if (res.code == 200) {
      const base64 = res.data.replace('data:application/pdf;base64,', '')
      previewUrl.value = base64ToBlobUrl(base64)
      previewVisible.value = true
    }
  } catch (error) {
    return
  }
}
// 下载pdf
async function handleDownload(row) {
  try {
    const res = await getAnnualPerformanceSealFile({ appid: row.appid })
    if (res.code == 200) {
      const blob = base64ToBlob(res.data.replace('data:application/pdf;base64,', ''))
      binaryViewDownload(blob, 'application/pdf', false, '盖章页.pdf')
    }
  } catch (error) {
    return
  }
}
onMounted(() => {
  getList()
})
</script>
<style lang="scss" scoped>
:deep(.pdf-preview-dialog) {
  overflow: auto;
}
</style>
