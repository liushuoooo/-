<!-- 教育厅任务书审核 -->
<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true">
      <el-form-item label="关键字" prop="keyword">
        <el-input v-model="queryParams.keyword" placeholder="请输入选题批次、联系电话、单位名称" style="width: 14vw" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择状态" filterable clearable>
          <el-option label="已填写" value="已填写" />
          <el-option label="已上传盖章页" value="已上传盖章页" />
          <el-option label="已提交" value="已提交" />
          <el-option label="教育厅审核通过" value="教育厅审核通过" />
          <el-option label="教育厅退回修改" value="教育厅退回修改" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button icon="refresh" size="small" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
      </el-form-item>
    </el-form>
    <el-table stripe :data="topicList">
      <el-table-column label="选题批次" align="center" prop="batchname" min-width="180" />
      <el-table-column label="联系人" align="center" prop="contact" min-width="60" />
      <el-table-column label="联系电话" align="center" prop="telephone" min-width="80" />
      <el-table-column label="单位名称" align="center" prop="unitname" min-width="100" />
      <el-table-column label="限填数量" align="center" prop="indicatorNum" min-width="60" />
      <el-table-column label="已填数量" align="center" prop="topicenum" min-width="60" />
      <el-table-column label="状态" align="center" min-width="100">
        <template #default="{ row }">
          <el-tag v-if="row.tpstatus != null" :type="stateTagType(row.tpstatus)[0]">{{ stateTagType(row.tpstatus)[1] }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" min-width="180" fixed="right">
        <template #default="{ row }">
          <el-button @click="viewTopic(row)" size="small" type="primary" plain>查看</el-button>
          <el-button @click="viewSealPage(row)" size="small" type="info" plain :disabled="!row.attrurl">盖章页</el-button>
          <el-button @click="pass(row)" size="small" type="success" plain :disabled="isPass(row)">通过</el-button>
          <el-button @click="back(row)" size="small" type="warning" plain :disabled="isBack(row)">退回修改</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog v-model="uploadPreviewVisible" title="盖章页预览" append-to-body fullscreen>
      <iframe :src="uploadBlobUrl" style="width: 100%; height: 90vh; border: none;"></iframe>
    </el-dialog>
  </div>
</template>

<script setup>
import {
  eduTopicListApi,
  eduTopicPassApi,
  eduTopicBackApi,
  showSealPageApi
} from '@/api/platform/topic'
import { useRouter } from 'vue-router'
import { fileToDataURL } from '@/utils/ruoyi'
const { proxy } = getCurrentInstance()
const router = useRouter()
const uploadPreviewVisible = ref(false)
const uploadBlobUrl = ref('')
const queryParams = reactive({})
// 状态标签类型
function stateTagType(state) {
  const stateMap = {
    1: ['primary', '已填写'], // 已填写
    2: ['primary', '已上传盖章页'], // 已上传盖章页
    3: ['warning', '已提交'], // 已提交
    4: ['success', '教育厅审核通过'], // 教育厅审核通过
    5: ['warning', '教育厅退回修改'] // 教育厅退回修改
  }
  return stateMap[state]
}


// 通过按钮是否禁用
function isPass(row) {
  const { tpstatus } = row
  return tpstatus != 3
}
// 退回按钮是否禁用
function isBack(row) {
  const { tpstatus } = row
  return tpstatus != 3
}
// 查看选题
function viewTopic(row) {
  router.push({
    path: '/fillInAndView',
    state: {
      topicName: row.batchname,
      topid: row.id,
      isView: true,
      batchId: row.batchid
    }
  })
}
// 查看盖章页
async function viewSealPage(row) {
  try {
    const res = await showSealPageApi({ attrurl: row.attrurl })
    const pdfBlob = res.data
    const dataUrl = await fileToDataURL(pdfBlob)
    uploadBlobUrl.value = dataUrl
    uploadPreviewVisible.value = true
  } catch (error) {
    proxy.$modal.msgError('盖章页加载失败')
  }
}
// 通过
async function pass(row) {
  try {
    await proxy.$modal.confirm({ content: '确定通过吗？' })
    const res = await eduTopicPassApi({ topicid: row.id })
    if (res.code === 200) {
      proxy.$modal.msgSuccess('审核通过')
      getList()
    }
  } catch (error) { }
}
// 退回
async function back(row) {
  try {
    await proxy.$modal.confirm({ content: '确定退回吗？' })
    const res = await eduTopicBackApi({ topicid: row.id })
    if (res.code === 200) {
      proxy.$modal.msgSuccess('退回成功')
      getList()
    }
  } catch (error) { }
}
/** 查询参数列表 */
const topicList = ref([])
function getList() {
  eduTopicListApi(queryParams).then((res) => {
    if (res.code === 200) {
      topicList.value = res.data.result
    }
  })
}
/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm('queryForm')
  getList()
}
/** 搜索按钮操作 */
function handleQuery() {
  getList()
}
onMounted(() => {
  getList()
})
</script>

<style lang="scss" scoped></style>
