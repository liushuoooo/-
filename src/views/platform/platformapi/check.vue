<template>
  <!-- 年度绩效审核 -->
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" @submit.native.prevent>
      <el-form-item label="关键字" prop="keyword">
        <el-input v-model="queryParams.keyword" placeholder="请输入平台名称、依托单位、负责人" style="width: 220px" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button icon="refresh" size="small" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
      </el-form-item>
    </el-form>
    <el-table stripe :data="dataList">
      <el-table-column prop="name" label="平台名称" align="center" min-width="260">
        <template #default="{ row }">
          <el-link type="primary" @click="viewDetail(row)">{{ row.name }}</el-link>
        </template>
      </el-table-column>
      <el-table-column prop="businesstype" label="平台类别" align="center" min-width="110" />
      <el-table-column prop="relyuniversity" label="依托单位" align="center" min-width="130" />
      <el-table-column prop="leader" label="负责人" align="center" min-width="80" />
      <el-table-column label="盖章页" align="center" min-width="90">
        <template #default="{ row }">
          <div v-if="row.isStamp">
            <el-link type="primary" @click="handleView(row)">查看</el-link>
            &nbsp;
            <el-link type="success" @click="handleDownload(row)">下载</el-link>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="appStatusName" label="状态" align="center" min-width="100">
        <template #default="{ row }">
          <el-tag :type="row.appStatusName == '学校审核通过'
            ? 'primary'
            : row.appStatusName == '教育厅审核通过'
              ? 'success'
              : row.appStatusName == '已提交'
                ? 'primary'
                : 'danger'
            ">{{ row.appStatusName }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" min-width="200">
        <template #default="{ row }">
          <el-button @click="approved(row)" :disabled="row.appStatusName == '教育厅审核通过' || row.appStatusName == '教育厅退回修改'"
            size="small" color="#83cc60" plain>通过</el-button>
          <el-button @click="returnforModification(row)"
            :disabled="row.appStatusName == '教育厅审核通过' || row.appStatusName == '教育厅退回修改'" size="small" color="#f47172"
            plain>退回修改</el-button>
          <el-button @click="exportPDF(row)" size="small" color="#eab567" plain>导出PDF</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList('pagination')" />
    <el-dialog body-class="pdf-preview-dialog" destroy-on-close v-model="previewVisible" width="80%">
      <iframe :src="previewUrl" style="width: 100%; height: 70vh;"></iframe>
    </el-dialog>
  </div>
</template>

<script setup>
import {
  downloadPDF,
  schoolPass,
  schoolBack,
  jytPass,
  jytBack
} from '@/api/platform/summary'
import {
  getAnnualPerformance,
  getAnnualPerformanceSchool,
  getAnnualPerformanceSealFile
} from '@/api/platform/annualperformance'
import { base64ToBlobUrl, base64ToBlob, binaryViewDownload } from '@/utils/ruoyi'
import { useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import useUserStore from '@/store/modules/user'
const router = useRouter()
const userStore = useUserStore()
const { proxy } = getCurrentInstance()
const previewVisible = ref(false)
const previewUrl = ref('')
// 总条数
const total = ref(0)
// 参数表格数据
const dataList = ref([])
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
const queryForm = ref()
// 预览pdf
async function handleView(row) {
  try {
    const res = await getAnnualPerformanceSealFile({ appid: row.appid })
    if (res.code == 200) {
      previewUrl.value = base64ToBlobUrl(res.data.replace('data:application/pdf;base64,', ''))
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
async function handleAuditOperation(row, confirmText, apiFn, successText = '操作成功') {
  try {
    // 统一的确认弹窗
    await ElMessageBox.confirm(confirmText, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    const res = await apiFn({ appid: row.appid })
    if (res.code === 200) {
      proxy.$modal.msgSuccess(successText)
      getList()
    }
  } catch (error) {
    return
  }
}
// 审核通过
async function approved(row) {
  const userType = userStore.userInfo.userType
  // 根据用户类型选择接口，调用通用函数
  const apiFn = userType === 4 ? schoolPass : jytPass
  await handleAuditOperation(row, '确定要审核通过吗？', apiFn)
}
// 退回修改
async function returnforModification(row) {
  const userType = userStore.userInfo.userType
  // 根据用户类型选择接口，调用通用函数
  const apiFn = userType === 4 ? schoolBack : jytBack
  await handleAuditOperation(row, '确定要退回修改吗？', apiFn)
}
// // 审核通过
// async function approved(row) {
//   const userType = userStore.userInfo.userType
//   if (userType == 4) {
//     try {
//       await ElMessageBox.confirm('确定要审核通过吗？', '提示', {
//         confirmButtonText: '确定',
//         cancelButtonText: '取消',
//         type: 'warning'
//       })
//       const res = await schoolPass({ appid: row.appid })
//       if (res.code == 200) {
//         proxy.$modal.msgSuccess('操作成功')
//         getList()
//       }
//     } catch (error) {
//       return
//     }
//   } else {
//     try {
//       await ElMessageBox.confirm('确定要审核通过吗？', '提示', {
//         confirmButtonText: '确定',
//         cancelButtonText: '取消',
//         type: 'warning'
//       })
//       const res = await jytPass({ appid: row.appid })
//       if (res.code == 200) {
//         proxy.$modal.msgSuccess('操作成功')
//         getList()
//       }
//     } catch (error) {
//       return
//     }
//   }
// }
// // 退回修改
// async function returnforModification(row) {
//   const userType = userStore.userInfo.userType
//   if (userType == 4) {
//     try {
//       await ElMessageBox.confirm('确定要退回修改吗？', '提示', {
//         confirmButtonText: '确定',
//         cancelButtonText: '取消',
//         type: 'warning'
//       })
//       const res = await schoolBack({ appid: row.appid })
//       if (res.code == 200) {
//         proxy.$modal.msgSuccess('操作成功')
//         getList()
//       }
//     } catch (error) {
//       return
//     }
//   } else {
//     try {
//       await ElMessageBox.confirm('确定要退回修改吗？', '提示', {
//         confirmButtonText: '确定',
//         cancelButtonText: '取消',
//         type: 'warning'
//       })
//       const res = await jytBack({ appid: row.appid })
//       if (res.code == 200) {
//         proxy.$modal.msgSuccess('操作成功')
//         getList()
//       }
//     } catch (error) {
//       return
//     }
//   }
// }
function viewDetail(row) {
  router.push({
    path: '/formance',
    state: {
      isReadOnly: true,
      batchid: row.batchid,
      appid: row.appid,
      form: '/research/apichks',
      pageNum: queryParams.pageNum
    }
  })
}
// 导出PDF
function exportPDF(row) {
  downloadPDF({ appid: row.appid, routepath: '/platformperformance' })
    .then((res) => {
      if (res.code == 200) {
        const base64Data = res.data
        const link = document.createElement('a')
        link.href = `data:application/pdf;base64,${base64Data}`
        link.download = `${row.name}.pdf`
        link.click()
        proxy.$modal.msgSuccess('导出成功')
      }
    })
    .catch((err) => {
      proxy.$modal.msgError('导出失败')
    })
}
/** 查询参数列表 */
function getList(flag) {
  const userType = userStore.userInfo.userType
  const pageNum = history.state.pageNum
  if (!pageNum) userType == 4 ? getListApi('school') : getListApi()
  else if (flag == 'pagination') userType == 4 ? getListApi('school') : getListApi()
  else {
    queryParams.pageNum = pageNum
    userType == 4 ? getListApi('school') : getListApi()
    history.state.pageNum = 1
  }
}
function getListApi(flag) {
  if (flag == 'school') {
    getAnnualPerformanceSchool(queryParams)
      .then((res) => {
        if (res.code == 200) {
          dataList.value = res.data.result
          total.value = res.data.totalNum
        }
      })
      .catch(() => {
        return
      })
  } else {
    getAnnualPerformance(queryParams)
      .then((res) => {
        if (res.code == 200) {
          dataList.value = res.data.result
          total.value = res.data.totalNum
        }
      })
      .catch(() => {
        return
      })
  }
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
})
</script>

<style lang="scss" scoped>
:deep(.pdf-preview-dialog) {
  overflow: auto;
}
</style>
