<template>
  <el-table
    v-if="!isShowTianxie"
    stripe
    :data="tableData"
    v-loading="loading"
    :header-cell-style="{ color: '#000' }"
    :cell-style="{ fontSize: '12px' }"
    style="margin-top: 10px"
    max-height="600"
    ref="tableRef">
    <el-table-column label="序号" type="index" min-width="60" align="center" />
    <el-table-column prop="name" label="项目批次" align="center" min-width="80" />
    <el-table-column prop="isreview" label="是否需要评审" align="center" min-width="80">
      <template #default="scope">
        {{ scope.row.isreview ? '是' : '否' }}
      </template>
    </el-table-column>
    <el-table-column prop="reviewmethod" label="评审方式" align="center" min-width="80" />
    <el-table-column prop="batchstartdate" label="开始时间" align="center" min-width="80">
      <template #default="scope">
        {{ scope.row.batchstartdate ? parseTime(scope.row.batchstartdate, 'YYYY-MM-DD') : '' }}
      </template>
    </el-table-column>
    <el-table-column prop="batchenddate" label="结束时间" align="center" min-width="80">
      <template #default="scope">
        {{ scope.row.batchenddate ? parseTime(scope.row.batchenddate, 'YYYY-MM-DD') : '' }}
      </template>
    </el-table-column>
    <el-table-column prop="status" label="状态" align="center" min-width="80">
      <template #default="scope">
        {{ scope.row.status == 0 ? '正常' : '停用' }}
      </template>
    </el-table-column>
    <el-table-column class-name="operation" label="操作" align="center" min-width="310">
      <template #default="scope">
        <el-button color="#44a0ff" plain size="small" @click="handleTianxie(scope.row)">填报</el-button>
      </template>
    </el-table-column>
  </el-table>
  <div v-else>
    <MajorSpecialProjects @close="handleCloseTianxie" :appid="appid" :batchid="batchid" :initialTab="initialTab" />
  </div>
  <el-dialog
    v-model="isOnePage"
    title="请先填写第一页表单"
    fullscreen
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    @closed="handleDialogClosed">
    <div style="text-align: center; margin-bottom: 20px">
      <p style="font-weight: bold; font-size: 25px">河北省高等学校<br />科学研究项目申请书</p>
    </div>
    <el-form ref="formRef" :model="formData" :rules="formRules" label-width="120px" size="default" style="max-width: 600px; margin: 0 auto">
      <el-form-item label="所属学科" prop="belongsubjects">
        <el-cascader
          v-model="formData.belongsubjects"
          :options="subjectOptions"
          :props="{ value: 'value', label: 'label', children: 'children' }"
          placeholder="请选择所属学科"
          style="width: 100%"
          clearable />
      </el-form-item>
      <el-form-item label="项目名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入项目名称" />
      </el-form-item>
      <el-form-item label="项目负责人" prop="leader">
        <el-input v-model="formData.leader" placeholder="请输入项目负责人" />
      </el-form-item>
      <el-form-item label="邮政编码" prop="zipcode">
        <el-input v-model="formData.zipcode" placeholder="请输入邮政编码" />
      </el-form-item>
      <el-form-item label="依托学校" prop="relyuniversity">
        <el-input v-model="formData.relyuniversity" placeholder="请输入依托学校" />
      </el-form-item>
      <el-form-item label="合作单位" prop="cooperatepartner">
        <el-input v-model="formData.cooperatepartner" placeholder="请输入合作单位" />
      </el-form-item>
      <el-form-item label="申请日期" prop="applicationdate">
        <el-date-picker v-model="formData.applicationdate" type="date" placeholder="请选择申请日期" style="width: 100%" value-format="YYYY-MM-DD" />
      </el-form-item>
    </el-form>
    <div style="text-align: center; margin-top: 20px">
      <p style="font-weight: 100">河北省教育厅制 <br />二〇二四年</p>
    </div>
    <template #footer>
      <div style="text-align: center">
        <el-button type="success" @click="handleSubmit">提交</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { api4, api16, api1, api2 } from '@/api/sqs_tian'
// 产业重大专项
import MajorSpecialProjects from '@/components/sqTian/majorSpecialProjects/index.vue'
import { parseTime } from '@/utils/ruoyi'
import { ElMessage } from 'element-plus'
const tableData = ref([])
const isShowTianxie = ref(false)
const isOnePage = ref(false)
const currentRow = ref(null)
const formRef = ref()
const appid = ref(null)
const batchid = ref(null)
const subjectOptions = ref([])
const initialTab = ref('tab1')
// 表单数据
const formData = ref({
  belongsubjects: [],
  name: '',
  leader: '',
  zipcode: '',
  relyuniversity: '',
  cooperatepartner: '',
  applicationdate: ''
})
// 表单验证规则
const formRules = ref({
  belongsubjects: [{ required: true, message: '请选择所属学科', trigger: 'change' }],
  name: [{ required: true, message: '请输入项目名称', trigger: 'blur' }],
  leader: [{ required: true, message: '请输入项目负责人', trigger: 'blur' }],
  zipcode: [{ required: true, message: '请输入邮政编码', trigger: 'blur' }],
  relyuniversity: [{ required: true, message: '请输入依托学校', trigger: 'blur' }],
  cooperatepartner: [{ required: true, message: '请输入合作单位', trigger: 'blur' }],
  applicationdate: [{ required: true, message: '请选择申请日期', trigger: 'change' }]
})
async function handleTianxie(row) {
  try {
    currentRow.value = row
    const res = await api16({ batchid: row.batchid })
    if (res.code === 200) {
      if (res.data === 0) {
        isOnePage.value = true
        await getSubjectData()
        return
      } else {
        appid.value = res.data
        batchid.value = row.batchid
        isShowTianxie.value = true
        if (initialTab.value !== 'tab2') {
          initialTab.value = 'tab1'
        }
      }
    }
  } catch (error) {
    return
  }
}
// 获取学科数据
async function getSubjectData() {
  try {
    const res = await api1()
    if (res.code === 200) {
      subjectOptions.value = res.data.map((item) => ({
        label: item.name,
        value: item.codeNum,
        children: item.children.map((item2) => ({
          label: item2.name,
          value: item2.codeNum
        }))
      }))
    }
  } catch (error) {
    return
  }
}
async function handleSubmit() {
  try {
    await formRef.value.validate()
    const res = await api2({
      ...formData.value,
      belongsubjects: formData.value.belongsubjects[1],
      universitycode: 1,
      batchid: currentRow.value?.batchid || 1
    })
    if (res.code === 200) {
      ElMessage.success('提交成功')
      isOnePage.value = false
      appid.value = res.data.appid
      batchid.value = res.data.batchid
      isShowTianxie.value = true
      initialTab.value = 'tab2'
    }
  } catch (error) {
    return
  }
}
function handleCloseTianxie() {
  isShowTianxie.value = false
  initialTab.value = 'tab1'
}
// 弹窗关闭处理
function handleDialogClosed() {
  currentRow.value = null
  // 重置表单
  formData.value = {
    belongsubjects: [],
    name: '',
    leader: '',
    zipcode: '',
    relyuniversity: '',
    cooperatepartner: '',
    applicationdate: ''
  }
}
async function getList() {
  try {
    const res = await api4()
    if (res.code === 200) {
      tableData.value = res.data.result
    }
  } catch (error) {
    return
  }
}
onMounted(() => {
  getList()
})
</script>
<style lang="scss" scoped></style>
