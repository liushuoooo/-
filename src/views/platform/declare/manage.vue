<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true">
      <el-form-item label="批次" prop="batchName">
        <el-cascader v-model="queryParams.batchName" :options="batchList" placeholder="请选择批次" filterable separator=""
          :show-all-levels="false" style="width: 240px" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="" filterable>
          <el-option label="填写中" value="填写中" />
          <el-option label="已提交" value="已提交" />
          <el-option label="学校审核通过" value="学校审核通过" />
          <el-option label="学校审核不通过" value="学校审核不通过" />
          <el-option label="学校退回修改" value="学校退回修改" />
          <el-option label="教育厅审核通过" value="教育厅审核通过" />
          <el-option label="教育厅审核不通过" value="教育厅审核不通过" />
          <el-option label="教育厅退回修改" value="教育厅退回修改" />
          <el-option label="教育厅评审中" value="教育厅评审中" />
          <el-option label="评审通过" value="评审通过" />
          <el-option label="评审不通过" value="评审不通过" />
        </el-select>
      </el-form-item>
      <el-form-item label="关键字" prop="businesstype">
        <el-input v-model="queryParams.businesstype" style="width: 200px" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button size="small" icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
      </el-form-item>
    </el-form>
    <el-table stripe :data="summaryList">
      <el-table-column label="申报批次" align="center" prop="batchName" min-width="200" />
      <el-table-column label="项目类别" align="center" prop="businesstype" min-width="200" />
      <el-table-column label="项目名称" align="center" prop="name" min-width="240" />
      <el-table-column label="申报日期" align="center" prop="applicationdate" min-width="100">
        <template #default="{ row }">
          <span>{{ parseTime(row.applicationdate, 'YYYY-MM-DD') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" align="center" min-width="140">
        <template #default="{ row }">
          <el-tag :type="appStatusTagType(row.appStatus)">{{ row.appStatusName }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column class-name="operation" label="操作" align="center" min-width="340">
        <template #default="{ row }">
          <el-button @click="tianxie(row)" size="small" color="#44a0ff" plain :disabled="isTianxie(row)">
            {{ row.appStatus == 5 ? '重填写' : '填写' }}
          </el-button>
          <el-button @click="daochuPDF(row)" size="small" color="#83cc60" plain
            :disabled="isdaochuPDF(row)">导出PDF</el-button>
          <el-button @click="tijiao(row)" :disabled="isTijiao(row)" size="small" color="#eab567" plain>提交</el-button>
          <el-button @click="view(row)" size="small">查看</el-button>
          <el-button :disabled="row.appStatus != 0" @click="deleteRow(row)" size="small" color="#f47172"
            plain>删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList" />
  </div>
</template>

<script setup>
import { listsummary, api1, api2, api6, downloadPDF } from '@/api/platform/summary'
import { base64ToBlob, binaryViewDownload } from '@/utils/ruoyi'
import { useRouter } from 'vue-router'
import dayjs from 'dayjs'
const router = useRouter()
const { proxy } = getCurrentInstance()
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
function appStatusTagType(appStatus) {
  return appStatus == 0
    ? 'info'
    : appStatus == 3
      ? 'primary'
      : appStatus == 4
        ? 'success'
        : appStatus == 5
          ? 'danger'
          : appStatus == 6
            ? 'success'
            : appStatus == 7
              ? 'danger'
              : appStatus == 8
                ? 'warning'
                : appStatus == 9
                  ? 'danger'
                  : appStatus == 11
                    ? 'success'
                    : 'danger'
}
function isTianxie(row) {
  return row.appStatus >= 3 && row.appStatus != 5
}
function isTijiao(row) {
  return row.appStatus == 0 || row.appStatus >= 3
}
function isdaochuPDF(row) {
  return row.appStatus == 0
}
// 填写
const kexueObj = [
  '科学技术类专项任务（产学研合作专项）',
  '科学技术类专项任务（基础研究重点培育专项）',
  '科学技术类青年拔尖人才项目',
  '科学技术类青年基金项目',
  '科学技术类自筹经费项目'
]
function tianxie(row) {
  // 判断填报是否已结束
  const today = dayjs(new Date()).format('YYYY-MM-DD HH:mm')
  const endTimeDate = dayjs(new Date(row.batchenddate)).format('YYYY-MM-DD HH:mm')
  if (today > endTimeDate) {
    proxy.$modal.msgError('填报已结束')
    return
  }
  if (row.routepath) {
    let number
    if (kexueObj.includes(row.businesstype)) number = 10
    else number = 8
    router.push({
      path: row.routepath,
      query: {
        batchid: row.batchId,
        appid: row.appid,
        form: '/basic/list',
        xiangmuMing: row.businesstype,
        num: number,
        userid: row.userId
      }
    })
  }
  localStorage.setItem('isJine', row.funding)
}
// 查看
function view(row) {
  if (row.routepath) {
    router.push({
      path: row.routepath + 'Ps',
      state: {
        batchid: row.batchId,
        appid: row.appid,
        form: '/basic/list',
        isReadOnly: true,
        xiangmuMing: row.businesstype,
        userid: row.userId,
        jytflag: true
      }
    })
  }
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
// 提交
function tijiao(row) {
  // 判断填报是否已结束
  const today = dayjs(new Date()).format('YYYY-MM-DD HH:mm')
  const endTimeDate = dayjs(new Date(row.batchenddate)).format('YYYY-MM-DD HH:mm')
  if (today > endTimeDate) {
    proxy.$modal.msgError('填报已结束')
    return
  }
  proxy.$modal
    .confirm({ content: '提交后将无法修改，确认提交吗？' })
    .then(() => {
      api1({
        appid: row.appid
      }).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess('提交成功')
          getList()
        }
      })
    })
    .catch(() => {
      return
    })
}
// 删除
function deleteRow(row) {
  proxy.$modal
    .confirm({ content: '删除后将无法恢复，确认删除吗？' })
    .then(() => {
      api2({
        appid: row.appid,
        routepath: row.routepath
      }).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess('删除成功')
          getList()
        }
      })
    })
    .catch(() => {
      return
    })
}
// 查询列表
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
const summaryList = ref([])
const total = ref(0)
function getList() {
  listsummary({ ...queryParams, batchName: queryParams.batchName?.[0], batchName1: queryParams.batchName?.[1] })
    .then((response) => {
      summaryList.value = response.data.result
      total.value = response.data.totalNum
    })
    .catch(() => { })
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

.mb8 {
  background-color: rgb(244, 244, 245);
  border-radius: 4px;
  box-sizing: border-box;
  color: rgb(144, 147, 153);
  font-size: 12px;
}
</style>
