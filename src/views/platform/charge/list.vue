<template>
  <!-- 项目变更申请 -->
  <div class="app-container">
    <el-table :data="dataList">
      <el-table-column prop="approvalno" label="项目编号" align="center" min-width="120" />
      <el-table-column prop="name" label="项目名称" align="center" min-width="260" />
      <el-table-column prop="businesstype" label="项目类别" align="center" min-width="160"> </el-table-column>
      <el-table-column prop="relyuniversity" label="项目起止时间" align="center" min-width="200">
        <template #default="{ row }"> {{ parseTime(row.startdate, 'YYYY-MM-DD') }} - {{ parseTime(row.enddate,
          'YYYY-MM-DD') }} </template>
      </el-table-column>
      <el-table-column prop="changestatus" label="申请状态" align="center" min-width="120"></el-table-column>
      <el-table-column prop="status" label="变更状态" align="center" min-width="80"></el-table-column>
      <el-table-column label="申请表" align="center" min-width="80">
        <template #default="{ row }">
          <span v-if="isDefault(row)">-</span>
          <el-link v-else-if="row.changestatus == '已提交'" type="primary" underline="always"
            @click="handleChange(row)">上传</el-link>
          <el-link v-else type="primary" underline="always" @click="handleApplicationFormView(row)">查看</el-link>
        </template>
      </el-table-column>
      <el-table-column class-name="operation" label="操作" align="center" min-width="400" fixed="right">
        <template #default="{ row }">
          <el-button size="small" type="primary" plain @click="handleFillin(row)"
            :disabled="isFillIn(row)">填写</el-button>
          <el-button size="small" type="success" plain @click="handleSubmit(row)"
            :disabled="isSubmit(row)">提交</el-button>
          <el-button size="small" type="default" :disabled="isView(row)" @click="handleView(row)">查看</el-button>
          <el-button size="small" type="warning" plain :disabled="isDownload(row)"
            @click="handleDownload(row)">下载</el-button>
          <el-button @click="handleRecords(row)" :disabled="row.changestatus==='未申请'" size="small" color="#bcadff" plain>审核记录</el-button>
          <el-dropdown v-if="row.changestatus == '教育厅审核通过'&&row.status == '变更中'" popper-class="change-dropdown" size="small"
            @command="(command) => handleCommand(command, row)">
            <el-button size="small" type="danger" plain>变更内容<el-icon
                class="el-icon--right"><arrow-down /></el-icon></el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item icon="Edit" command="modifiedContent">内容修改</el-dropdown-item>
                <el-dropdown-item icon="Finished" command="confirmSubmission">确认提交</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>
    <!-- 填写变更内容 -->
    <Dialog v-if="isChangeDialog" :title="contentType" :formConfig="formConfig" :formData="formData"
      :rules="contentType == '填写变更内容' ? formRules : formRules2" :contentType="contentType" :recordsData="recordsData"
      :isView="isViewChangeDialog" :changeid="changeid" labelWidth="100px" @close="cancelForm" @submit="submitForm">
    </Dialog>
  </div>
</template>

<script setup>
import {
  changeListApi,
  getChangeInfoApi,
  getRecordsApi,
  updateChangeStatusApi,
  downloadChangeApi,
  getChangeContentApi,
  confirmChangeContentApi
} from '@/api/platform/change'
import { parseTime } from '@/utils/ruoyi'
import Dialog from './components/ChangeDialog.vue'
const router = useRouter()
const queryParams = reactive({})
const { proxy } = getCurrentInstance()
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.pageNum = 1
  getList()
}
function isDefault(row) {
  return row.changestatus == '未申请' || row.changestatus == '填写中' || row.changestatus == '已填写'
}
/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm('queryForm')
  handleQuery()
}
const isChangeDialog = ref(false)
const formData = ref({})
const formConfig = ref([
  // 填写变更内容
  {
    label: '项目目名称',
    key: 'name',
    readonly: true
  },
  {
    label: '项目编号',
    key: 'approvalno',
    readonly: true
  },
  {
    label: '项目类型',
    key: 'businesstype',
    readonly: true
  },
  {
    label: '项目起止时间',
    key: 'startonoff',
    readonly: true
  },
  {
    label: '项目承担单位',
    key: 'relyuniversity',
    readonly: true
  },
  {
    label: '预期成果',
    key: 'expectedoutcome',
    readonly: true
  },
  {
    label: '项目负责人',
    key: 'leader',
    readonly: true
  },
  {
    label: '联系电话',
    key: 'telphone',
    readonly: true
  },
  {
    label: '变更事项',
    key: 'changetype',
    type: 'select',
    options: [
      { value: 1, label: '变更项目负责人' },
      { value: 2, label: '变更项目组成员' },
      { value: 3, label: '变更项目名称' },
      { value: 4, label: '变更预期成果' },
      { value: 5, label: '变更研究内容' },
      { value: 6, label: '延期(延期12个月)' },
      { value: 7, label: '申请撤项' },
      { value: 8, label: '其他' }
    ],
    placeholder: '请选择变更事项',
    span: 2
  },
  {
    label: '变更原因',
    key: 'reason',
    type: 'textarea',
    span: 2
  }
])
const formRules = ref({
  changetype: [{ required: true, message: '请选择变更事项', trigger: 'change' }],
  reason: [{ required: true, message: '请输入变更原因', trigger: 'blur' }]
})
const formRules2 = ref({
  changeContent: [{ required: true, message: '请选择变更事项', trigger: 'change' }],
  changeReason: [{ required: true, message: '请输入变更原因', trigger: 'blur' }],
  leader: [
    { required: true, message: '请输入项目负责人', trigger: 'blur' },
    { pattern: /^[\u4e00-\u9fa5]{2,4}$/, message: '请输入正确的项目负责人', trigger: 'blur' }
  ],
  telephone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的联系电话', trigger: 'blur' }
  ],
  name: [{ required: true, message: '请输入项目名称', trigger: 'blur' }],
  expectedoutcome: [{ required: true, message: '请选择预期成果', trigger: 'change' }],
  researchcontents: [{ required: true, message: '请输入研究主要内容', trigger: 'blur' }],
  researchobjective: [{ required: true, message: '请输入研究目标', trigger: 'blur' }],
  expectedvalue: [{ required: true, message: '请输入预期价值', trigger: 'blur' }],
  solvedproblems: [{ required: true, message: '请输入拟解决的关键问题及拟突破的重点难点', trigger: 'blur' }]
})
const submitForm = () => {
  isChangeDialog.value = false
  formData.value = {}
}
const cancelForm = () => {
  isChangeDialog.value = false
  isViewChangeDialog.value = false
  formData.value = {}
  getList()
}
// 填写
const contentType = ref('')
function handleFillin(row) {
  getChangeInfoApi({ changeid: row.changeid, appid: row.appid }).then((response) => {
    const { startdate, enddate, expectedoutcome, changetype, changeid, appid } = response.data
    const startonoff = parseTime(startdate, 'YYYY-MM-DD') + ' - ' + parseTime(enddate, 'YYYY-MM-DD')
    formData.value = {
      ...response.data,
      startonoff,
      expectedoutcome: JSON.parse(expectedoutcome)
        ?.map((item) => item.Name)
        .join(','),
      changetype: changetype === 0 ? null : changetype,
      changeid,
      appid
    }
  })
  contentType.value = '填写变更内容'
  isChangeDialog.value = true
}
// 填写按钮状态
function isFillIn(row) {
  return (
    row.changestatus == '已提交' ||
    row.changestatus == '教育厅审核通过' ||
    row.changestatus == '教育厅审核不通过' ||
    row.changestatus == '学校审核通过' ||
    row.changestatus == '学校审核不通过'
  )
}
// 提交按钮状态
function isSubmit(row) {
  return row.changestatus != '已填写'
}
// 申请修改提交
async function handleSubmit(row) {
  try {
    await proxy.$modal.confirm({ content: '确认提交吗？' })
    const res = await updateChangeStatusApi({ changeid: row.changeid })
    if (res.code === 200) {
      proxy.$modal.msgSuccess('提交成功')
      getList()
    }
  } catch (error) { }
}
// 查看
const isViewChangeDialog = ref(false)
function handleView(row) {
  getChangeInfoApi({ changeid: row.changeid, appid: row.appid })
    .then((response) => {
      const { startdate, enddate, expectedoutcome, changetype, changeid, appid } = response.data
      const startonoff = parseTime(startdate, 'YYYY-MM-DD') + ' - ' + parseTime(enddate, 'YYYY-MM-DD')
      formData.value = {
        ...response.data,
        startonoff,
        expectedoutcome: JSON.parse(expectedoutcome)
          ?.map((item) => item.Name)
          .join(','),
        changetype: changetype === 0 ? null : changetype,
        changeid,
        appid
      }
    })
    .catch(() => { })
  isViewChangeDialog.value = true
  contentType.value = '查看填写内容'
  isChangeDialog.value = true
}
// 下载
async function handleDownload(row) {
  try {
    const res = await downloadChangeApi({ changeid: row.changeid })
    const link = document.createElement('a')
    link.href = `data:application/pdf;base64,${res.data}`
    link.download = '变更申请书.pdf'
    link.click()
  } catch (error) { }
}
// 下载按钮状态
function isDownload(row) {
  return row.changestatus == '未申请' || row.changestatus == '填写中'
}
// 查看按钮状态
function isView(row) {
  return row.changestatus == '未申请' || row.changestatus == '填写中'
}
// 审核记录
const recordsData = ref([])
function handleRecords(row) {
  getRecordsApi({ changeid: row.changeid })
    .then((response) => {
      if (response.code === 200) {
        if (response.data.length > 0) {
          recordsData.value = response.data.reverse()
        } else {
          proxy.$modal.msgWarning('暂无审核记录')
        }
      }
      contentType.value = '审核记录'
      isChangeDialog.value = true
    })
    .catch(() => { })
}
// 申请表文件变更
const changeid = ref(0)
async function handleChange(row) {
  // contentType.value = '申请文件列表'
  // changeid.value = row.changeid
  // getFileListApi({ changeid: row.changeid }).then((response) => {
  //   if (response.code === 200) {
  //     fileData.value = response.data.map(item => ({ ...item, fileName: item.filename }))
  //   }
  // })
  // isChangeDialog.value = true
  router.push({
    path: '/changeUpload',
    state: {
      changeid: row.changeid
    }
  })
}
function handleCommand(command, row) {
  if (command === 'modifiedContent') {
    modifiedContent(row)
  } else if (command === 'confirmSubmission') {
    confirmSubmission(row)
  }
}
// 变更内容
function modifiedContent(row) {
  const menuList = {
    1: '变更项目负责人',
    2: '变更项目组成员',
    3: '变更项目名称',
    4: '变更预期成果',
    5: '变更研究内容',
    6: '延期',
    7: '申请撤项',
    8: '其他'
  }
  contentType.value = menuList[row.changetype]
  getChangeContentApi({ changeid: row.changeid, changetype: row.changetype })
    .then((response) => {
      if (response.code === 200) {
        formData.value = { ...response.data, changetype: row.changetype, changeid: row.changeid }
      } else {
        formData.value = { changetype: row.changetype, changeid: row.changeid }
      }
    })
    .catch(() => { })
  isChangeDialog.value = true
}
// 确认提交
async function confirmSubmission(row) {
  try {
    await proxy.$modal.confirm({ content: '确认提交吗？' })
    const res = await confirmChangeContentApi({ changeid: row.changeid, appid: row.appid, changetype: row.changetype })
    if (res.code === 200) {
      proxy.$modal.msgSuccess('提交成功')
      getList()
    }
  } catch (error) { }
}
// 申请书查看
async function handleApplicationFormView(row) {
  router.push({
    path: '/changeUpload',
    state: {
      changeid: row.changeid,
      isView: true
    }
  })
}
/** 查询列表 */
const dataList = ref([])
function getList() {
  changeListApi({ ...queryParams }).then((response) => {
    dataList.value = response.data.result
  })
}
onMounted(() => {
  getList()
})
</script>
<style lang="scss" scoped>
.el-link.is-underline:after {
  bottom: 3px;
}
</style>
