<template>
  <!-- 基本科研业务费浏览 -->
  <div>
    <el-form :model="queryParams" ref="queryForm" :inline="true">
      <el-form-item label="关键字" prop="keyword">
        <el-input v-model="queryParams.keyword" placeholder="请输入学校名称、填报人" style="width: 200px" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择状态" clearable>
          <el-option label="已提交" value="已提交" />
          <el-option label="教育厅审核通过" value="教育厅审核通过" />
          <el-option label="教育厅退回修改" value="教育厅退回修改" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
      </el-form-item>
    </el-form>
    <el-table :data="tableData" stripe>
      <el-table-column label="序号" type="index" width="60" align="center" />
      <el-table-column prop="batchName" label="批次名称" align="center" min-width="80" />
      <el-table-column prop="relyuniversity" label="学校名称" align="center" min-width="60" />
      <el-table-column prop="leader" label="填报人" align="center" min-width="50" />
      <el-table-column label="状态" align="center" min-width="60">
        <template #default="{ row }">
          <el-tag
            :type="row.appStatusName === '教育厅审核通过' ? 'success' : row.appStatusName === '教育厅退回修改' ? 'danger' : 'primary'">{{
              row.appStatusName
            }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" min-width="30">
        <template #default="{ row }">
          <el-button @click="viewDetail(row)" type="info" plain size="small">查看</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList" />
    <!-- 基本科研业务费查看 -->
    <el-dialog v-model="isShowDialog" title="查看" width="90%" class="dialog">
      <el-form :model="formData" label-position="top">
        <el-form-item label="基本科研业务费投入机制和规章制度建立完善情况">
          <div style="line-height: 3vh; font-size: 12px">
            {{ formData.establishmentsituation }}
          </div>
        </el-form-item>
        <el-form-item label="基本科研业务费详细使用情况">
          <div style="line-height: 3vh; font-size: 12px">
            {{ formData.usage }}
          </div>
        </el-form-item>
        <el-form-item label="总体绩效目标完成情况">
          <div style="line-height: 3vh; font-size: 12px">
            {{ formData.performancecompletion }}
          </div>
        </el-form-item>
        <el-form-item label="存在主要问题及整改措施">
          <div style="line-height: 3vh; font-size: 12px">
            {{ formData.problemimprovement }}
          </div>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>
<script setup>
import { getBasicResearchBusinessFeeShow, getBasicResearchBusinessFeeShowSchool } from '@/api/platform/summary'
import useUserStore from '@/store/modules/user'
const userStore = useUserStore()
const { proxy } = getCurrentInstance()
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
const total = ref(0)
const tableData = ref([])
const isShowDialog = ref(false)
const formData = ref({})
const queryForm = ref()
function handleQuery() {
  queryParams.pageNum = 1
  getList()
}
function resetQuery() {
  proxy.resetForm('queryForm')
  handleQuery()
}
function viewDetail(row) {
  formData.value = row
  isShowDialog.value = true
}
async function getList() {
  const userType = userStore.userInfo.userType
  if (userType == 4) {
    try {
      const res = await getBasicResearchBusinessFeeShowSchool(queryParams)
      if (res.code == 200) {
        tableData.value = res.data.result
        total.value = res.data.totalNum
      }
    } catch (error) {
      return
    }
  } else {
    try {
      const res = await getBasicResearchBusinessFeeShow(queryParams)
      if (res.code == 200) {
        tableData.value = res.data.result
        total.value = res.data.totalNum
      }
    } catch (error) {
      return
    }
  }
}
onMounted(() => {
  getList()
})
</script>
<style lang="scss" scoped>
:deep(.dialog) {
  .el-dialog__body {
    height: 500px;
    overflow-y: auto;
  }
}
</style>
