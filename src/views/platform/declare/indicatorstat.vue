<template>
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
          :show-all-levels="false"
          style="width: 240px">
        </el-cascader>
      </el-form-item>
      <el-form-item label="学校名称" prop="univerityName">
        <el-input v-model="queryParams.univerityName" placeholder="请输入学校名称" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button size="small" icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
      </el-form-item>
    </el-form>

    <el-table stripe :data="summaryList">
      <el-table-column label="申报批次" align="center" prop="batchName" min-width="280" />
      <el-table-column label="申请书截止" align="center" prop="batchEndDate" min-width="100"> </el-table-column>
      <el-table-column label="任务书截止" align="center" prop="signEndDate" min-width="100"> </el-table-column>
      <el-table-column label="项目类别" align="center" prop="businesstype" min-width="240" />
      <el-table-column label="学校" align="center" prop="univerityName" min-width="100" />
      <el-table-column label="指标数" align="center" prop="assignednumber" min-width="70" />
      <el-table-column label="已用指标数" align="center" prop="usednumber" min-width="90" />
      <el-table-column class-name="operation" label="操作" align="center" min-width="150">
        <template #default="scope">
          <el-button @click="chakan(scope.row)" size="small" color="#44a0ff" plain>查看项目列表</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getList" />
  </div>
</template>

<script setup>
import { api6, api21 } from '@/api/platform/summary'
import { getInfo } from '@/api/system/login'
import { ElMessageBox } from 'element-plus'
import { useRouter } from 'vue-router'
const { proxy } = getCurrentInstance()
const router = useRouter()
// 显示搜索条件
const showSearch = ref(true)
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10,
  name: undefined
})
const batchList = ref([])
// 查看
function chakan(row) {
  router.push({
    path: '/basic/prototal',
    state: {
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        batchName: [row.batchName, row.businesstype],
        univerityName: row.univerityName
      },
      returnKeepQuery: true
    }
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
  // getInfo().then((res) => {
  //   if (res.code == 200 && !res.data.user.isCompleteinfo && res.data.user.userType == 4) {
  //     ElMessageBox.confirm('您的学校信息不完整，您需要进一步完善学校基本信息。', '信息完善提醒', {
  //       confirmButtonText: '确定',
  //       type: 'warning',
  //       showCancelButton: false,
  //       showClose: false,
  //       closeOnClickModal: false
  //     }).then(() => {
  //       router.push('/user/profile')
  //     })
  //   }
  // })
}
/** 查询参数列表 */
const total = ref(0)
const summaryList = ref([])
function getList() {
  api21({ ...queryParams, batchName: queryParams.batchName?.[0], batchName1: queryParams.batchName?.[1].split('/')[1] }).then((response) => {
    summaryList.value = response.data.result
    total.value = response.data.totalNum
  })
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
              value: `${key}/${item}`, // 使用完整路径作为值
              displayLabel: item // 添加显示标签，只显示最后一级
            }))
          : []
      }))
    }
  } catch (error) {
    return
  }
}
onMounted(async () => {
  await getUserInfo()
  getList()
  getSubject()
})
</script>

<style lang="scss" scoped>
.el-button {
  margin-right: 6px;
}

.mb8 {
  background-color: rgb(244, 244, 245);
  border-radius: 4px;
  box-sizing: border-box;
  color: rgb(144, 147, 153);
  font-size: 12px;
}
</style>
