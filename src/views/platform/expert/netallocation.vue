<template>
  <!-- 网评分配专家 -->
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true">
      <el-form-item label="关键字" prop="businesstype">
        <el-input v-model="queryParams.businesstype" clearable @keyup.enter="handleQuery" placeholder="项目、学校或者申报人" />
      </el-form-item>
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
      <el-form-item label="专家姓名" prop="ExpertName">
        <el-input v-model="queryParams.ExpertName" clearable placeholder="请输入专家姓名" @keyup.enter="handleQuery" />
      </el-form-item>
      <el-form-item label="是否分配专家" prop="reviewstatus">
        <el-select v-model="queryParams.reviewstatus" placeholder="请选择是否分配专家" filterable clearable style="width: 140px">
          <el-option label="是" value="是" />
          <el-option label="否" value="否" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择状态" filterable clearable style="width: 140px">
          <el-option label="形式审查通过" value="形式审查通过" />
          <el-option label="已分配网评专家" value="已分配网评专家" />
          <el-option label="已确认网评专家" value="已确认网评专家" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
        <el-button size="small" icon="refresh" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
        <el-button type="primary" size="small" icon="finished" plain @click="handleBatchConfirm">批量确认</el-button>
        <el-button type="info" size="small" icon="close" plain @click="handleBatchCancelConfirm">批量取消确认</el-button>
        <el-button type="warning" size="small" icon="download" plain @click="handleBatchExport">导出分配专家</el-button>
        <el-button type="danger" size="small" icon="upload" plain @click="handleBatchImport">导入网评专家</el-button>
        <el-button type="success" size="small" icon="check" @click="handleBatchAuto">自动分配专家</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <right-toolbar @queryTable="getList"></right-toolbar>
    </el-row>
    <el-table stripe :data="dataList" @selection-change="handleSelectionChange" max-height="430">
      <el-table-column type="selection" min-width="40" align="center" />
      <el-table-column label="项目名称" align="center" min-width="280" prop="name">
        <template #default="{ row }">
          <el-link type="primary" @click="ondetail(row)">{{ row.name }}</el-link>
        </template>
      </el-table-column>
      <el-table-column label="项目类别" align="center" min-width="220" prop="businesstype" />
      <el-table-column label="学科" align="center" min-width="120" prop="subject" />
      <el-table-column label="学校名称" align="center" min-width="180" prop="relyuniversity" />
      <el-table-column label="申请人" align="center" min-width="90" prop="leader" />
      <el-table-column label="评审专家" align="center" min-width="80">
        <template #default="scope">
          <el-popover effect="light" trigger="hover" placement="top" width="auto">
            <template #default>
              <div>
                <p v-if="scope.row.reviewExpertNames[0] != '' && scope.row.reviewExpertNames[0] != undefined">
                  专家1: {{ scope.row.reviewExpertNames[0] }}
                </p>
                <p v-if="scope.row.reviewExpertNames[1] != '' && scope.row.reviewExpertNames[1] != undefined">
                  专家2: {{ scope.row.reviewExpertNames[1] }}
                </p>
                <p v-if="scope.row.reviewExpertNames[2] != '' && scope.row.reviewExpertNames[2] != undefined">
                  专家3: {{ scope.row.reviewExpertNames[2] }}
                </p>
                <p v-if="scope.row.reviewExpertNames[3] != '' && scope.row.reviewExpertNames[3] != undefined">
                  专家4: {{ scope.row.reviewExpertNames[3] }}
                </p>
                <p v-if="scope.row.reviewExpertNames[4] != '' && scope.row.reviewExpertNames[4] != undefined">
                  专家5: {{ scope.row.reviewExpertNames[4] }}
                </p>
              </div>
            </template>
            <template #reference>
              <el-tag v-if="scope.row.reviewExpertNames.length > 0" type="success">{{ scope.row.reviewExpertNames.length }}</el-tag>
              <span v-else></span>
            </template>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="财务专家" align="center" min-width="80" prop="financialexperts" />
      <el-table-column label="状态" align="center" min-width="120" prop="reviewstatus"> </el-table-column>
      <el-table-column label="操作" align="center" width="140" fixed="right">
        <template #default="scope">
          <el-button
            size="small"
            color="#44a0ff"
            :disabled="scope.row.reviewstatus == '已确认网评专家'"
            plain
            @click="handleUpdate(scope.row)"
            v-hasPermi="['platform:expertnet:list']"
            >修改
          </el-button>
          <el-button
            size="small"
            color="#83cc60"
            :disabled="confirmFlag(scope.row)"
            plain
            @click="handleConfirm(scope.row)"
            v-hasPermi="['platform:expertnet:list']"
            >确认
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getList" />
    <!-- 修改网评专家弹框 -->
    <el-dialog title="修改" v-model="open" width="500px" @close="cancel">
      <el-form ref="formRef" :model="form" label-width="100px">
        <el-form-item label="专家1" prop="reviewexperts1">
          <el-select v-model="form.reviewexperts1" placeholder="请选择专家1" clearable filterable>
            <el-option v-for="item in expertList" :key="item.id" :label="item.name" :value="item.id"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="专家2" prop="reviewexperts2">
          <el-select v-model="form.reviewexperts2" placeholder="请选择专家2" clearable filterable>
            <el-option v-for="item in expertList" :key="item.id" :label="item.name" :value="item.id"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="专家3" prop="reviewexperts3">
          <el-select v-model="form.reviewexperts3" placeholder="请选择专家3" clearable filterable>
            <el-option v-for="item in expertList" :key="item.id" :label="item.name" :value="item.id"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="专家4" prop="reviewexperts4">
          <el-select v-model="form.reviewexperts4" placeholder="请选择专家4" clearable filterable>
            <el-option v-for="item in expertList" :key="item.id" :label="item.name" :value="item.id"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="专家5" prop="reviewexperts5">
          <el-select v-model="form.reviewexperts5" placeholder="请选择专家5" clearable filterable>
            <el-option v-for="item in expertList" :key="item.id" :label="item.name" :value="item.id"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="财务专家" prop="financialexperts">
          <el-select v-model="form.financialexperts" placeholder="请选择财务专家" clearable filterable>
            <el-option v-for="item in financialExpertList" :key="item.id" :label="item.name" :value="item.id"></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button text @click="cancel">{{ $t('btn.cancel') }}</el-button>
        <el-button type="primary" @click="submitForm">{{ $t('btn.submit') }}</el-button>
      </template>
    </el-dialog>
    <!-- 项目单页面查看 -->
    <el-dialog
      title=""
      v-model="openDetail"
      class="detail-dialog"
      width="96%"
      :destroy-on-close="true"
      style="height: 78vh; overflow-y: auto"
      :close-on-click-modal="false">
      <div v-if="isImport">
        <el-descriptions size="small" border :column="5" style="margin-bottom: 10px">
          <el-descriptions-item label="项目号丢失数量" label-width="120">{{ importData.appidlosted }}</el-descriptions-item>
          <el-descriptions-item label="身份证号丢失数量" label-width="120">{{ importData.idnumberlosted }}</el-descriptions-item>
          <el-descriptions-item label="未找到对应身份证号的专家数量" label-width="200">
            {{ importData.notfoundidnumber }}
          </el-descriptions-item>
          <el-descriptions-item label="导入成功数量" label-width="100">
            {{ importData.successcount }}
          </el-descriptions-item>
          <el-descriptions-item label="不符合分配条件数量" label-width="140">
            {{ importData.illegalcount }}
          </el-descriptions-item>
        </el-descriptions>
        <p v-for="(item, index) in importData.detail" :key="index">{{ item }}</p>
      </div>
      <div v-else>
        <majorSpecialProjects
          v-if="rowDetail.routepath == '/majorSpecialProjects'"
          :appid="rowDetail.appid"
          :batchid="rowDetail.batchId"
          :xiangmuMing="rowDetail.businesstype"
          :userid="rowDetail.userId" />
        <scientificResearch
          v-else-if="rowDetail.routepath == '/scientificResearch'"
          :appid="rowDetail.appid"
          :batchid="rowDetail.batchId"
          :xiangmuMing="rowDetail.businesstype"
          :userid="rowDetail.userId" />
        <topicResearchDevelopment
          v-else-if="rowDetail.routepath == '/topicResearchDevelopment'"
          :appid="rowDetail.appid"
          :batchid="rowDetail.batchId"
          :xiangmuMing="rowDetail.businesstype"
          :userid="rowDetail.userId" />
        <u40
          v-else="rowDetail.routepath == '/u40'"
          :appid="rowDetail.appid"
          :batchid="rowDetail.batchId"
          :xiangmuMing="rowDetail.businesstype"
          :userid="rowDetail.userId" />
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import {
  listallocationexpert,
  reviewexpertsnetalloc,
  updateallocationexpert,
  listreviewexperts,
  listfinancialexpert,
  batchConfirm,
  batchCancel,
  exportexpert,
  importexpert
} from '@/api/platform/expert'
import { api6 } from '@/api/platform/summary'
import { hasDuplicates } from '@/utils'
import { useRouter } from 'vue-router'
import scientificResearch from '@/components/sqTianOne/scientificResearch'
import majorSpecialProjects from '@/components/sqTianOne/majorSpecialProjects'
import topicResearchDevelopment from '@/components/sqTianOne/topicResearchDevelopment'
import u40 from '@/components/sqTianOne/u40'

const router = useRouter()
const multipleSelection = ref([])
const batchList = ref([])
const formRef = ref()
const { proxy } = getCurrentInstance()
// 确认按钮是否禁用
function confirmFlag(row) {
  return (row.reviewExpertNames.length == 0 && (row.financialexperts == '' || row.financialexperts == null)) || row.reviewstatus == '已确认网评专家'
}
// 多选框选中数据
function handleSelectionChange(val) {
  multipleSelection.value = val
}
// 批量确认
function handleBatchConfirm() {
  if (multipleSelection.value.length == 0) {
    proxy.$modal.msgWarning('请选择要确认的项目')
    return
  }
  proxy.$modal
    .confirm({ content: '是否批量确认？' })
    .then(() => {
      batchConfirm(multipleSelection.value).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess('批量确认操作成功')
          getList()
        }
      })
    })
    .catch(() => {
      return
    })
}
// 批量取消确认
function handleBatchCancelConfirm() {
  if (multipleSelection.value.length == 0) {
    proxy.$modal.msgWarning('请选择要取消的项目')
    return
  }
  proxy.$modal
    .confirm({ content: '是否批量取消确认？' })
    .then(() => {
      batchCancel(multipleSelection.value).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess('批量取消确认操作成功')
          getList()
        }
      })
    })
    .catch(() => {
      return
    })
}
// 导出分配专家
function handleBatchExport() {
  exportexpert({
    businesstype: queryParams.businesstype,
    batchName: queryParams.batchName?.[0],
    batchName1: queryParams.batchName?.[1],
    ExpertName: queryParams.ExpertName,
    reviewstatus: queryParams.reviewstatus,
    status: queryParams.status
  })
    .then((response) => {
      // 创建Blob对象
      const blob = new Blob([response.data], {
        type: response.data.type || 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      })
      // 创建下载链接
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = '网评专家.xlsx'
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
let importData = {}
// 导入网评专家
const isImport = ref(false)
function handleBatchImport() {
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
    importexpert(formData)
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
      .catch((error) => {
        return
      })
  }
  document.body.appendChild(input)
  input.click()
  setTimeout(() => {
    document.body.removeChild(input)
  }, 100)
}
// 自动分配专家
function handleBatchAuto() {
  router.push({ path: 'netauto' })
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
              value: item
            }))
          : []
      }))
    }
    return res
  } catch (error) {
    return
  }
}
const openDetail = ref(false)
const rowDetail = ref({})
// 项目查看
function ondetail(row) {
  rowDetail.value = row
  openDetail.value = true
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

async function handleConfirm(row) {
  try {
    await proxy.$modal.confirm({ content: '是否确认？' })
  } catch (error) {
    return
  }
  try {
    const response = await reviewexpertsnetalloc({ appid: row.appid })
    if (response.code == 200) {
      proxy.$modal.msgSuccess('确认成功')
      getList()
    }
  } catch (error) {
    return
  }
}
/** 修改网评专家 */
// 是否显示弹出层
const open = ref(false)
// 专家列表
const expertList = ref([])
// 财务专家列表
const financialExpertList = ref([])
const form = ref({})
async function handleUpdate(row) {
  try {
    const [expertResponse, financialExpertResponse] = await Promise.all([listreviewexperts(), listfinancialexpert()])
    expertResponse.code == 200 && (expertList.value = expertResponse.data)
    financialExpertResponse.code == 200 && (financialExpertList.value = financialExpertResponse.data)
    // 复制行数据到表单
    form.value = { ...row }
    // 查找评审专家ID
    const reviewExpertIds = row.reviewExpertNames.map((name) => {
      const expert = expertList.value.find((item) => item.name == name)
      return expert ? expert.id : null
    })
    // 查找财务专家ID
    const financialExpert = financialExpertList.value.find((item) => item.name == row.financialexperts)
    // 设置表单值
    form.value = {
      ...form.value,
      reviewexperts1: reviewExpertIds[0],
      reviewexperts2: reviewExpertIds[1],
      reviewexperts3: reviewExpertIds[2],
      reviewexperts4: reviewExpertIds[3],
      reviewexperts5: reviewExpertIds[4],
      financialexperts: financialExpert ? financialExpert.id : null
    }
    // 打开表单
    open.value = true
  } catch (error) {
    return
  }
}
// 取消修改网评专家
function cancel() {
  open.value = false
  formRef.value.resetFields()
}
/** 提交按钮 */
async function submitForm() {
  try {
    const {
      reviewexperts1,
      reviewexperts2,
      reviewexperts3,
      reviewexperts4,
      reviewexperts5,
      financialexperts,
      id,
      appid,
      appno,
      batchId,
      businessId
    } = form.value
    const reviewExpertsList = [reviewexperts1, reviewexperts2, reviewexperts3, reviewexperts4, reviewexperts5]
    if (hasDuplicates(reviewExpertsList)) {
      proxy.$modal.msgWarning('专家重复, 请检查')
      return
    }
    if (reviewExpertsList.includes(financialexperts) && financialexperts) {
      proxy.$modal.msgWarning('专家和财务专家不能相同, 请检查')
      return
    }
    const response = await updateallocationexpert({
      reviewExpertsList,
      financialexperts,
      id,
      appid,
      appno,
      batchId,
      businessId
    })
    if (response.code == 200) {
      getList()
      proxy.$modal.msgSuccess('修改成功')
      open.value = false
    }
  } catch (error) {
    return
  }
}
/** 查询参数列表 */
const total = ref(0)
const dataList = ref([])
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
function getList() {
  listallocationexpert({ ...queryParams, batchName: queryParams.batchName?.[0], batchName1: queryParams.batchName?.[1] })
    .then((response) => {
      dataList.value = response.data.result
      total.value = response.data.totalNum
    })
    .catch((err) => {
      return
    })
}
onMounted(() => {
  getSubject()
  if (Object.keys(history.state).length > 0) {
    queryParams.businessId = history.state.businessId
    queryParams.batchName = [history.state.batchName, history.state.name]
    queryParams.reviewstatus = history.state.reviewstatus
    return getList()
  }
  getList()
})
</script>
<style lang="scss" scoped>
:deep(.detail-dialog .el-dialog__headerbtn) {
  position: fixed;
  top: 15%;
  right: 3%;
  z-index: 10;
}
</style>
