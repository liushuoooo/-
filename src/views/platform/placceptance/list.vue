<template>
  <!-- 平台验收列表 -->
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true">
      <el-form-item label="关键字" prop="keyword">
        <el-input v-model="queryParams.keyword" placeholder="平台名称、依托学校、负责人" style="width: 200px" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button icon="refresh" size="small" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
        <el-button type="danger" dark icon="download" size="small" @click="handleDownload">平台绩效报告模板及验收大纲下载</el-button>
      </el-form-item>
    </el-form>
    <el-table stripe :data="dataList">
      <el-table-column prop="name" label="平台名称" align="center" min-width="180">
        <template #default="{ row }">
          <el-link type="primary" @click="viewDetail(row)">{{ row.name }}</el-link>
        </template>
      </el-table-column>
      <el-table-column prop="platform" label="平台类别" align="center" min-width="140" />
      <el-table-column prop="relyuniversity" label="依托高校" align="center" min-width="100" />
      <el-table-column prop="username" label="负责人" align="center" min-width="80" />
      <el-table-column label="状态" align="center" min-width="140">
        <template #default="{ row }">
          <el-tag :type="stateType(row.plstatus)">{{ row.plstatus }} </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="280" fixed="right">
        <template #default="{ row }">
          <el-button size="small" type="primary" plain :disabled="isFillIn(row)"
            @click="handleFillIn(row)">填写</el-button>
          <el-button size="small" type="success" plain :disabled="isSubmit(row)"
            @click="handleSubmit(row)">提交</el-button>
          <el-button size="small" type="warning" plain :disabled="isComments(row)"
            @click="handleComments(row)">审核意见</el-button>
          <el-button v-if="row.result && (row.plstatus == '学校退回修改' || row.plstatus == '教育厅退回修改')" size="small"
            type="danger" plain @click="handleReturn(row)">退回原因</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList" />
    <el-dialog v-model="downloadDialog" style="height: 50vh" width="50%" title="平台绩效报告模板及验收大纲下载">
      <el-divider style="margin-top: 0" />
      <template v-for="item in [
        { name: '河北省高校应用技术研发中心绩效总结报告模板', type: 'primary' },
        { name: '河北省人文社科重点研究基地建设运行绩效总结报告', type: 'success' },
        { name: '河北省协同创新中心建设运行绩效总结报告', type: 'info' },
        { name: '验收大纲', type: 'warning' }
      ]" :key="item.name">
        <el-tag :type="item.type" solid effect="dark" size="large" style="margin: 10px; cursor: pointer"
          @click="download(item.name)">
          {{ item.name }}
        </el-tag>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { platformAcceptanceListApi, submitApi, downloadTemplateApi } from '@/api/platform/placceptance'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
const { proxy } = getCurrentInstance()
const router = useRouter()
const queryForm = ref(null)
const downloadDialog = ref(false)
function handleDownload() {
  downloadDialog.value = true
}
function download(name) {
  const href =
    name === '河北省高校应用技术研发中心绩效总结报告模板' || name === '河北省人文社科重点研究基地建设运行绩效总结报告'
      ? 'data:application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,'
      : 'data:application/msword;base64,'
  const extension =
    name === '河北省高校应用技术研发中心绩效总结报告模板' || name === '河北省人文社科重点研究基地建设运行绩效总结报告' ? 'docx' : 'doc'
  downloadTemplateApi({ platform: name }).then((res) => {
    if (res.code === 200) {
      const link = document.createElement('a')
      link.href = `${href}${res.data}`
      link.download = `${name}.${extension}`
      link.click()
      document.body.removeChild(link)
      proxy.$modal.msgSuccess('导出成功')
    }
  })
}
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
function stateType(state) {
  const stateMap = {
    填写中: 'info',
    已填写: 'info',
    已提交: 'success',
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
function viewDetail(row) {
  const { platform } = row
  if (platform === '高校应用技术研发中心') {
    router.push({
      path: '/R&DCenter',
      state: {
        form: '/pl/placceptance/pllist',
        platform: row.platform,
        isReadOnly: true
      }
    })
  } else if (platform === '高等学校人文社会科学重点研究基地') {
    router.push({
      path: '/researchBase',
      state: {
        form: '/pl/placceptance/pllist',
        platform: row.platform,
        isReadOnly: true
      }
    })
  } else {
    router.push({
      path: '/InnovationCenter',
      state: {
        form: '/pl/placceptance/pllist',
        platform: row.platform,
        isReadOnly: true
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
// 是否可以填写
function isFillIn(row) {
  return row.plstatus != '填写中' && row.plstatus != '已填写' && row.plstatus != '学校退回修改' && row.plstatus != '教育厅退回修改'
}
// 是否可以提交
function isSubmit(row) {
  return row.plstatus != '已填写'
}
// 审核意见按钮
function isComments(row) {
  return (row.plstatus != '教育厅审核通过' && row.plstatus != '教育厅审核不通过') || row.comment === null
}
// 点击审核意见按钮
async function handleComments(row) {
  ElMessageBox.alert(`<p>评审意见：${row.comment}</p><p>评审结果：${row.plstatus}</p>`, {
    dangerouslyUseHTMLString: true
  }).catch(() => { })
}
// 填写
function handleFillIn(row) {
  const { platform } = row
  if (platform === '高校应用技术研发中心') {
    router.push({
      path: '/R&DCenter',
      state: {
        form: '/pl/placceptance/pllist',
        platform: row.platform
      }
    })
  } else if (platform === '高等学校人文社会科学重点研究基地') {
    router.push({
      path: '/researchBase',
      state: {
        form: '/pl/placceptance/pllist',
        platform: row.platform
      }
    })
  } else {
    router.push({
      path: '/InnovationCenter',
      state: {
        form: '/pl/placceptance/pllist',
        platform: row.platform
      }
    })
  }
}
// 提交
async function handleSubmit(row) {
  try {
    await ElMessageBox.confirm('确定要提交吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    const res = await submitApi({ id: row.id })
    if (res.code === 200) {
      ElMessage.success('提交成功')
      getList()
    }
  } catch (error) { }
}
// 退回原因
async function handleReturn(row) {
  ElMessageBox.alert(`退回原因：${row.result}`, {
    confirmButtonText: '确定',
  }).catch(() => { })
}
const total = ref(0)
const dataList = ref([{}])
// 查询列表
function getList() {
  platformAcceptanceListApi(queryParams).then((response) => {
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
