<template>
  <!-- 入库专家审核 -->
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch">
      <el-row :gutter="10">
        <el-col :span="6">
          <el-form-item label="关键字" prop="keyword">
            <el-input v-model="queryParams.keyword" placeholder="姓名、学校或联系方式" style="width: 90%" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="身份类型" prop="type">
            <el-select v-model="queryParams.type" placeholder="请选择" clearable style="width: 90%">
              <el-option v-for="item in expertList" :key="item.id" :label="item.name" :value="item.id" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="是否省外专家" prop="isotherprov">
            <el-select v-model="queryParams.isotherprov" placeholder="请选择" clearable style="width: 90%">
              <el-option label="是" value="是" />
              <el-option label="否" value="否" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="是否同意参加评审" prop="isAgree">
            <el-select v-model="queryParams.isAgree" placeholder="请选择" clearable style="width: 90%">
              <el-option label="是" value="是" />
              <el-option label="否" value="否" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="10">
        <el-col :span="6">
          <el-form-item label="是否批准参加评审" prop="isApprove">
            <el-select v-model="queryParams.isApprove" placeholder="请选择" clearable style="width: 100%">
              <el-option label="是" value="是" />
              <el-option label="否" value="否" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item>
            <el-button type="primary" size="small" icon="search" @click="handleQuery">{{ $t('btn.search') }}</el-button>
            <el-button icon="refresh" size="small" @click="resetQuery">{{ $t('btn.reset') }}</el-button>
            <el-button type="danger" size="small" plain icon="delete" :disabled="multiple" @click="handleDelete"
              v-hasPermi="['platform:university:remove']">
              {{ $t('btn.delete') }}
            </el-button>
            <el-upload accept=".xlsx,.xls" :show-file-list="false" :auto-upload="false">
              <el-button type="info" size="small" plain icon="upload">
                {{ $t('btn.import') }}
              </el-button>
            </el-upload>
            <el-button type="warning" size="small" icon="download" plain @click="handleExport">导出</el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>
    <el-table stripe :data="dataList" @selection-change="handleSelectionChange">
      <el-table-column label="姓名" align="center" min-width="80" prop="expertsName">
        <template #default="{ row }">
          <el-link type="primary" @click="ondetail(row)">{{ row.expertsName }}</el-link>
        </template></el-table-column>
      <el-table-column label="所在单位" align="center" min-width="120" prop="unit" />
      <el-table-column label="手机号" align="center" min-width="120" prop="tel" />
      <el-table-column label="职称" align="center" min-width="100" prop="protitle" />
      <el-table-column label="职务" align="center" min-width="100" prop="position" />
      <el-table-column label="关联学科" align="center" min-width="160" prop="subjects" />
      <el-table-column label="身份类型" align="center" min-width="80" prop="displaytype" />
      <el-table-column label="是否参加" align="center" min-width="100" prop="isAgree">
        <template #default="{ row }">
          <el-tag :type="row.isAgree ? 'success' : 'danger'">{{ row.isAgree ? '是' : '否' }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="是否批准" align="center" min-width="100">
        <template #default="{ row }">
          <el-tag :type="row.isapprove ? 'success' : 'danger'">{{ row.isapprove ? '是' : '否' }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="180" fixed="right">
        <template #default="scope">
          <el-button size="small" color="#44a0ff" plain @click="handleReview(scope.row)">审核</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-model:total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
      @pagination="getList" />
    <!-- 查看专家信息 -->
    <el-dialog v-model="showDetail" fullscreen :show-close="false">
      <el-card class="box-card">
        <template #header>
          <div class="card-header">
            <span> 评审专家详细信息</span>
          </div>
        </template>
        <el-descriptions :column="4" size="small" border label-width="100">
          <el-descriptions-item label="姓名">{{ form.expertsName }}</el-descriptions-item>
          <el-descriptions-item label="性别">{{ form.gender }}</el-descriptions-item>
          <el-descriptions-item label="所在单位" :span="0">{{ form.universitytype }}</el-descriptions-item>
          <el-descriptions-item label="职务">{{ form.position }}</el-descriptions-item>
          <el-descriptions-item label="职称">{{ form.protitle }}</el-descriptions-item>
          <el-descriptions-item label="最高学位">{{ form.degree }}</el-descriptions-item>
          <el-descriptions-item label="毕业专业">{{ form.major }}</el-descriptions-item>
        </el-descriptions>

        <el-tabs class="demo-tabs" v-model="activeName">
          <el-tab-pane label="基本信息" name="first">
            <el-descriptions size="small" border label-width="200">
              <el-descriptions-item label="是否参加本年度评审">{{ form.isAgree ? '是' : '否' }}</el-descriptions-item>
              <el-descriptions-item label="是否批准参加本年度评审">{{ form.isApprove ? '是' : '否' }}</el-descriptions-item>
              <el-descriptions-item label="证件号码">{{ form.idnumber }}</el-descriptions-item>
              <el-descriptions-item label="手机号">{{ form.tel }}</el-descriptions-item>
              <el-descriptions-item label="固定电话">{{ form.officenumber }}</el-descriptions-item>
              <el-descriptions-item label="银行卡号"> {{ form.bankcard }} </el-descriptions-item>
              <el-descriptions-item label="开户行(仅限工行)">{{ form.openingbank }} </el-descriptions-item>
              <el-descriptions-item label="持卡人姓名">{{ form.cardholder }} </el-descriptions-item>
              <el-descriptions-item label="持卡人身份证号">{{ form.cardholderidcard }} </el-descriptions-item>
            </el-descriptions>
          </el-tab-pane>
          <el-tab-pane label="专业信息" name="second">
            <el-descriptions size="small" border style="margin-bottom: 20px" label-width="100">
              <el-descriptions-item label="学科代码1">{{ form.subjectCode?.[0] }}</el-descriptions-item>
              <el-descriptions-item label="学科代码2">{{ form.subjectCode?.[1] }}</el-descriptions-item>
              <el-descriptions-item label="学科代码3">{{ form.subjectCode?.[2] }}</el-descriptions-item>
              <el-descriptions-item label="学科代码4">{{ form.subjectCode?.[3] }}</el-descriptions-item>
              <el-descriptions-item label="学科代码5">{{ form.subjectCode?.[4] }}</el-descriptions-item>
            </el-descriptions>
            <el-descriptions size="small" border style="margin-bottom: 20px" label-width="100">
              <el-descriptions-item label="研究领域">{{ form.researchfield }}</el-descriptions-item>
            </el-descriptions>
            <el-descriptions size="small" border style="margin-bottom: 20px" label-width="100">
              <el-descriptions-item label="关键词1">{{ form.keys?.[0] }}</el-descriptions-item>
              <el-descriptions-item label="关键词2">{{ form.keys?.[1] }}</el-descriptions-item>
              <el-descriptions-item label="关键词3">{{ form.keys?.[2] }}</el-descriptions-item>
              <el-descriptions-item label="关键词4">{{ form.keys?.[3] }}</el-descriptions-item>
              <el-descriptions-item label="关键词5">{{ form.keys?.[4] }}</el-descriptions-item>
            </el-descriptions>
          </el-tab-pane>
          <el-tab-pane label="学术成就" name="third">
            <el-descriptions size="small" border style="margin-bottom: 20px">
              <el-descriptions-item label="承担国家级课题情况" label-width="140">{{ form.nationallevelproject
                }}</el-descriptions-item>
              <el-descriptions-item label="承担省部级课题情况" label-width="140">{{ form.provincialproject
                }}</el-descriptions-item>
              <el-descriptions-item label="获省部级及以上成果奖励情况" label-width="200">{{
                form.provincialachievementawards
                }}</el-descriptions-item>
            </el-descriptions>

            <div style="margin: 20px 0">
              <div
                style="font-size: 16px; font-weight: bold; text-align: center; padding: 10px 0; background-color: #f5f7fa">
                服务经济社会发展情况
              </div>
              <el-descriptions size="small" border>
                <el-descriptions-item label="签订科技成果转化合同总数（项）" label-width="230">{{
                  form.achitranscontractnumbers
                  }}</el-descriptions-item>
                <el-descriptions-item label="签订科技成果转化合同总金额（万元）" label-width="240">{{
                  form.achitranscontractamount
                  }}</el-descriptions-item>
                <el-descriptions-item label="研究/咨政报告获得副省级以上党政领导肯定性批示件数（件）" label-width="360">{{
                  form.leaderinstructions
                  }}</el-descriptions-item>
              </el-descriptions>
            </div>
            <div style="margin-bottom: 20px">
              <div
                style="font-size: 16px; font-weight: bold; text-align: center; background-color: #f5f7fa; padding: 10px 0">
                承担项目情况</div>
              <el-table :data="form.reviewExpertsprojects" border :header-cell-style="{ color: '#303133' }">
                <el-table-column prop="projectsource" label="项目来源" align="center" />
                <el-table-column prop="projectname" label="项目名称及编号	" align="center" />
                <el-table-column prop="approvaldate" label="批准时间	" align="center" />
                <el-table-column prop="approvalfunds" label="批准经费（万元）	" align="center" />
                <el-table-column prop="completionsituation" label="完成情况" align="center" />
              </el-table>
            </div>
            <div style="margin-bottom: 20px">
              <div
                style="font-size: 16px; font-weight: bold; text-align: center; background-color: #f5f7fa; padding: 10px 0">
                成果获奖情况</div>
              <el-table :data="form.reviewExpertsachiawards" border :header-cell-style="{ color: '#303133' }">
                <el-table-column prop="name" label="成果名称" align="center" />
                <el-table-column prop="awardnamelevel" label="获奖名称及等级" align="center" />
                <el-table-column prop="awardingunit" label="授予单位" align="center" />
                <el-table-column prop="awardingdate" label="授予时间" align="center" />
              </el-table>
            </div>
            <div style="margin-bottom: 20px">
              <div
                style="font-size: 16px; font-weight: bold; text-align: center; background-color: #f5f7fa; padding: 10px 0">
                学术任职具体情况</div>
              <el-table :data="form.reviewExpertsappointments" border :header-cell-style="{ color: '#303133' }">
                <el-table-column prop="platformname" label="平台/学会名称" align="center" />
                <el-table-column prop="position" label="职务" align="center" />
                <el-table-column prop="approvalunit" label="批复单位" align="center" />
                <el-table-column prop="approvaldate" label="批复时间" align="center" />
              </el-table>
            </div>
          </el-tab-pane>
          <el-tab-pane label="个人简介" name="fourth">
            <div style="margin-bottom: 20px">
              <el-descriptions size="small" border style="margin-bottom: 20px" label-width="70px">
                <el-descriptions-item label="个人简介">{{ form.profile }}</el-descriptions-item>
              </el-descriptions>
            </div>
          </el-tab-pane>
        </el-tabs>
      </el-card>
      <div class="pagefooter">
        <el-button plain size="small" v-on:click="close"> 关闭 </el-button>
      </div>
    </el-dialog>
    <el-dialog v-model="showShenhe" width="500px" title="审核" @close="closeShenhe">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="身份类型" prop="typeList">
          <el-select v-model="form.typeList" placeholder="请选择身份类型" multiple collapse-tags collapse-tags-tooltip>
            <el-option v-for="item in expertList" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="批准参加评审" prop="isapprove">
          <el-radio-group v-model="form.isapprove">
            <el-radio label="是" :value="true">是</el-radio>
            <el-radio label="否" :value="false">否</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button plain v-on:click="closeShenhe"> 取消 </el-button>
        <el-button type="primary" v-on:click="submitForm"> 提交 </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { deluniversity, reviewexpertsagree, exportexperts } from '@/api/platform/expert'
import { api14, api16 } from '@/api/platform/summary'
import dayjs from 'dayjs'
// 选中数组
const ids = ref([])
// 非单个禁用
const single = ref(true)
// 非多个禁用
const multiple = ref(true)
// 显示搜索条件
const showSearch = ref(true)
// 总条数
const total = ref(0)
// 参数表格数据
const dataList = ref([])
// 是否显示查看专家信息
const showDetail = ref(false)
// 是否显示审核
const showShenhe = ref(false)
// 专家列表
const expertList = ref([
  {
    id: 1,
    name: '网评学术专家'
  },
  {
    id: 2,
    name: '财务专家'
  },
  {
    id: 3,
    name: '会议专家'
  }
])
const activeName = ref('first')
const queryParams = reactive({
  pageNum: 1,
  pageSize: 10
})
const state = reactive({
  form: {},
  rules: {
    type: [{ required: true, message: '身份类型不能为空', trigger: 'change' }],
    isagree: [{ required: true, message: '是否通过不能为空', trigger: 'change' }]
  }
})
const formRef = ref()
const { form, rules } = toRefs(state)
const { proxy } = getCurrentInstance()

/** 查询参数列表 */
function getList() {
  api14(queryParams).then((response) => {
    dataList.value = response.data.result
    total.value = response.data.totalNum
  })
}
// 取消按钮
function closeShenhe() {
  showShenhe.value = false
  formRef.value.resetFields()
}
function handleExport() {
  exportexperts()
    .then((response) => {
      // 创建Blob对象
      const blob = new Blob([response.data], {
        type: response.data.type || 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      })
      // 创建下载链接
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = '专家.xlsx'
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
function close() {
  showDetail.value = false
  activeName.value = 'first'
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
// 多选框选中数据
function handleSelectionChange(selection) {
  ids.value = selection.map((item) => item.universityId)
  single.value = selection.length != 1
  multiple.value = !selection.length
}
// 审核
function handleReview(row) {
  showShenhe.value = true
  form.value = {
    id: row.id,
    idnumber: row.idnumber,
    typeList: row.typeList.map((item) => Number(item)),
    isapprove: row.isapprove
  }
}
// 查看专家信息
function ondetail(row) {
  api16({ id: row.id }).then((response) => {
    if (response.code == 200) {
      showDetail.value = true
      form.value = response.data
      form.value.subjectCode = response.data.subjectCode || []
      form.value.keys = response.data.keys || []
      form.value.nationallevelproject = JSON.parse(response.data.nationallevelproject)?.join(', ') || ''
      form.value.provincialproject = JSON.parse(response.data.provincialproject)?.join(', ') || ''
      form.value.provincialachievementawards = JSON.parse(response.data.provincialachievementawards)?.join(', ') || ''
      form.value.reviewExpertsprojects = response.data.reviewExpertsprojects.map((item) => {
        item.approvaldate = dayjs(item.approvaldate).format('YYYY-MM-DD')
        return item
      })
      form.value.reviewExpertsachiawards = response.data.reviewExpertsachiawards.map((item) => {
        item.awardingdate = dayjs(item.awardingdate).format('YYYY-MM-DD')
        return item
      })
      form.value.reviewExpertsappointments = response.data.reviewExpertsappointments.map((item) => {
        item.approvaldate = dayjs(item.approvaldate).format('YYYY-MM-DD')
        return item
      })
    } else {
      proxy.$modal.msgError(response.msg)
    }
  })
}
/** 提交按钮 */
async function submitForm() {
  try {
    await formRef.value.validate()
    if (!form.value.idnumber) return proxy.$modal.msgWarning('该专家未填写身份证号,请补充!')
    reviewexpertsagree({ ...form.value, isAgree: form.value.isapprove })
      .then((response) => {
        if (response.code == 200) {
          proxy.$modal.msgSuccess('审核成功')
          getList()
        }
      })
      .catch(() => {
        return
      })
      .finally(() => {
        showShenhe.value = false
        formRef.value.resetFields()
      })
  } catch (error) {
    return
  }
}
/** 删除按钮操作 */
function handleDelete(row) {
  const universityIds = row.universityId || ids.value
  proxy
    .$confirm('是否确认删除参数编号为"' + universityIds + '"的数据项？')
    .then(function () {
      return deluniversity(universityIds)
    })
    .then(() => {
      getList()
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => { })
}
onMounted(() => {
  getList()
})
</script>
<style lang="scss" scoped>
.el-form-item {
  width: 100%;
  margin-right: 0;
}
</style>
