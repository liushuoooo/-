<template>
  <!-- 平台验收列表 -->
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true">
      <el-form-item label="关键字" prop="keyword">
        <el-input v-model="queryParams.keyword" placeholder="平台名称、依托单位、负责人" style="width: 200px" />
      </el-form-item> 
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button icon="refresh" size="small" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
      </el-form-item>
    </el-form>
    <el-table stripe :data="dataList">
      <el-table-column prop="name" label="平台名称" align="center" min-width="300" />
      <el-table-column prop="platform" label="平台类别" align="center" min-width="220" />
      <el-table-column prop="universityname" label="所属高校" align="center" min-width="160" />
      <el-table-column prop="relyuniversity" label="依托单位" align="center" min-width="160" />
      <el-table-column prop="username" label="平台负责人" align="center" min-width="100" />
      <el-table-column label="状态" align="center" min-width="120">
        <template #default="{ row }">
          <el-tag :type="stateType(row.plstatus)">{{ row.plstatus }} </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="100" fixed="right">
        <template #default="{ row }">
          <el-button type="warning" size="small" plain @click="handleView(row)">查看内容</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList" />
  </div>
</template>

<script setup>
import { listJytApi } from '@/api/platform/placceptance'
import { useRouter } from 'vue-router'
const { proxy } = getCurrentInstance()
const router = useRouter()
const queryForm = ref(null)
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
function stateType(state) {
  const stateMap = {
    已填写: 'info',
    已提交: 'primary',
    学校审核通过: 'success',
    学校退回修改: 'warning',
    学校审核不通过: 'danger',
    教育厅审核通过: 'success',
    教育厅退回修改: 'warning',
    教育厅审核不通过: 'danger'
  }
  return stateMap[state]
}
// 点击平台名称查看
function handleView(row) {
  const { platform } = row
  if (platform === '高校应用技术研发中心') {
    router.push({
      path: '/R&DCenter',
      state: {
        form: '/pl/placceptance/pldisp',
        platform: row.platform,
        isReadOnly: true,
        id: row.id
      }
    })
  } else if (platform === '高等学校人文社会科学重点研究基地') {
    router.push({
      path: '/researchBase',
      state: {
        form: '/pl/placceptance/pldisp',
        platform: row.platform,
        isReadOnly: true,
        id: row.id
      }
    })
  } else {
    router.push({
      path: '/InnovationCenter',
      state: {
        form: '/pl/placceptance/pldisp',
        platform: row.platform,
        isReadOnly: true,
        id: row.id
      }
    })
  }
}
// 搜索按钮操作
function handleQuery() {
  queryParams.pageNum = 1
  getList()
}
// 重置按钮操作
function resetQuery() {
  proxy.resetForm('queryForm')
  handleQuery()
}
const total = ref(0)
const dataList = ref([])
// 查询列表
function getList() {
  listJytApi(queryParams).then((response) => {
    dataList.value = response.data.result
    total.value = response.data.totalNum
  })
}
onMounted(() => {
  getList()
})
</script>
<style lang="scss" scoped>
.search-form {
  margin-bottom: 10px;

  .el-form-item {
    margin: 0;
  }
}
</style>
