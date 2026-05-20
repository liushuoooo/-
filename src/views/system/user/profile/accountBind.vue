<template>
  <el-row :gutter="30">
    <el-col>
      <div style="font-size: 12px; font-weight: 700; margin-bottom: 8px">承担国家级课题情况</div>
      <el-select v-model="forms.nationallevelprojectList" style="margin-bottom: 20px; width: 180px" clearable multiple collapse-tags collapse-tags-tooltip>
        <el-option label="国家发改委及科技部项目" value="国家发改委及科技部项目" />
        <el-option label="国家自然科学基金项目" value="国家自然科学基金项目" />
        <el-option label="国家社科基金项目" value="国家社科基金项目" />
      </el-select>
    </el-col>
    <el-col>
      <div style="font-size: 12px; font-weight: 700; margin-bottom: 8px">承担省部级课题情况</div>
      <el-select v-model="forms.provincialprojectList" style="margin-bottom: 20px; width: 180px" clearable multiple collapse-tags collapse-tags-tooltip>
        <el-option label="教育部项目" value="教育部项目" />
        <el-option label="国务院其他部门项目" value="国务院其他部门项目" />
        <el-option label="省级科技计划" value="省级科技计划" />
        <el-option label="省自然基金项目" value="省自然基金项目" />
        <el-option label="省社科基金项目" value="省社科基金项目" />
        <el-option label="省教育厅项目" value="省教育厅项目" />
      </el-select>
    </el-col>
    <el-col>
      <div style="font-size: 12px; font-weight: 700; margin-bottom: 8px">获省部级及以上成果奖励情况</div>
      <el-select v-model="forms.provincialachievementawardsList" style="width: 180px" clearable multiple collapse-tags collapse-tags-tooltip>
        <el-option label="国家级科技奖励" value="国家级科技奖励" />
        <el-option label="教育部优秀成果奖" value="教育部优秀成果奖" />
        <el-option label="省科学技术奖" value="省科学技术奖" />
        <el-option label="省社科奖" value="省社科奖" />
      </el-select>
    </el-col>
  </el-row>
  <div style="margin: 20px 0">
    <div style="font-size: 16px; font-weight: bold; text-align: center; padding: 10px 0; background-color: #f5f7fa; margin-bottom: 10px">
      服务经济社会发展情况
    </div>
    <el-row :gutter="30">
      <el-col :span="6">
        <div style="font-size: 12px; font-weight: 700; margin-bottom: 8px">签订科技成果转化合同总数(项)</div>
        <el-input-number v-model="forms.achitranscontractnumbers" style="width: 220px"/>
      </el-col>
      <el-col :span="7">
        <div style="font-size: 12px; font-weight: 700; margin-bottom: 8px">签订科技成果转化合同总金额(万元)</div>
        <el-input-number v-model="forms.achitranscontractamount" :precision="2" style="width: 220px"/>
      </el-col>
      <el-col :span="11">
        <div style="font-size: 12px; font-weight: 700; margin-bottom: 8px">研究/咨政报告获得副省级以上党政领导肯定性批示件数(件)</div>
        <el-input-number v-model="forms.leaderinstructions" style="width: 320px"/>
      </el-col>
    </el-row>
  </div>

  <div style="margin-bottom: 20px">
    <div style="font-size: 16px; font-weight: bold; text-align: center; background-color: #f5f7fa; padding: 10px 0">承担项目情况</div>
    <div style="margin: 10px 0 4px 0">
      <el-button type="primary" size="small" plain @click="showProjectDialog">新增</el-button>
    </div>
    <el-table :data="forms.reviewExpertsprojects" border :header-cell-style="{ color: '#303133' }">
      <el-table-column prop="projectsource" label="项目来源" align="center"/>
      <el-table-column prop="projectname" label="项目名称及编号" align="center"/>
      <el-table-column prop="approvaldate" label="批准时间" align="center"/>
      <el-table-column prop="approvalfunds" label="批准经费（万元）" align="center"/>
      <el-table-column prop="completionsituation" label="完成情况" align="center"/>
      <el-table-column label="操作" width="150" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" plain @click="editProject(scope.row, scope.$index)">修改</el-button>
          <el-button type="danger" size="small" plain @click="deleteProject(scope.$index)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
  <div style="margin-bottom: 20px">
    <div style="font-size: 16px; font-weight: bold; text-align: center; background-color: #f5f7fa; padding: 10px 0">成果获奖情况</div>
    <div style="margin: 10px 0 4px 0">
      <el-button type="primary" size="small" plain @click="showAwardDialog">新增</el-button>
    </div>
    <el-table :data="forms.reviewExpertsachiawards" border :header-cell-style="{ color: '#303133' }">
      <el-table-column prop="name" label="成果名称" align="center"/>
      <el-table-column prop="awardnamelevel" label="获奖名称及等级" align="center"/>
      <el-table-column prop="awardingunit" label="授予单位" align="center"/>
      <el-table-column prop="awardingdate" label="授予时间" align="center"/>
      <el-table-column label="操作" width="150" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" plain @click="editAward(scope.row, scope.$index)">修改</el-button>
          <el-button type="danger" size="small" plain @click="deleteAward(scope.$index)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
  <div style="margin-bottom: 20px">
    <div style="font-size: 16px; font-weight: bold; text-align: center; background-color: #f5f7fa; padding: 10px 0">学术任职具体情况</div>
    <div style="margin: 10px 0 4px 0">
      <el-button type="primary" size="small" plain @click="showAppointmentDialog">新增</el-button>
    </div>
    <el-table :data="forms.reviewExpertsappointments" border :header-cell-style="{ color: '#303133' }">
      <el-table-column prop="platformname" label="平台/学会名称" align="center"/>
      <el-table-column prop="position" label="职务" align="center"/>
      <el-table-column prop="approvalunit" label="批复单位" align="center"/>
      <el-table-column prop="approvaldate" label="批复时间" align="center"/>
      <el-table-column label="操作" width="150" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" plain @click="editAppointment(scope.row, scope.$index)">修改</el-button>
          <el-button type="danger" size="small" plain @click="deleteAppointment(scope.$index)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
  <div>
    <div style="font-size: 16px; font-weight: bold; text-align: center; background-color: #f5f7fa; padding: 10px 0; margin-bottom: 10px">
      个人简介
    </div>
    <el-input v-model="forms.profile" type="textarea" :rows="5" :header-cell-style="{ color: '#303133' }" />
  </div>
  <br />
  <el-button type="primary" size="small" icon="Check" @click="submit">{{ $t('btn.save') }}</el-button>

  <!-- 项目弹窗 -->
  <el-dialog v-model="projectDialogVisible" :title="projectDialogTitle" width="600px">
    <el-form :model="projectForm" label-width="120px">
      <el-form-item label="项目来源">
        <el-input v-model="projectForm.projectsource" />
      </el-form-item>
      <el-form-item label="项目名称及编号">
        <el-input v-model="projectForm.projectname" />
      </el-form-item>
      <el-form-item label="批准时间">
        <el-date-picker v-model="projectForm.approvaldate" type="date" value-format="YYYY-MM-DD" placeholder="选择日期" style="width: 100%" />
      </el-form-item>
      <el-form-item label="批准经费（万元）">
        <el-input-number v-model="projectForm.approvalfunds" :min="0" />
      </el-form-item>
      <el-form-item label="完成情况">
        <el-input v-model="projectForm.completionsituation" />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="projectDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveProject">确定</el-button>
      </span>
    </template>
  </el-dialog>

  <!-- 获奖弹窗 -->
  <el-dialog v-model="awardDialogVisible" :title="awardDialogTitle" width="600px">
    <el-form :model="awardForm" label-width="120px">
      <el-form-item label="成果名称">
        <el-input v-model="awardForm.name" />
      </el-form-item>
      <el-form-item label="获奖名称及等级">
        <el-input v-model="awardForm.awardnamelevel" />
      </el-form-item>
      <el-form-item label="授予单位">
        <el-input v-model="awardForm.awardingunit" />
      </el-form-item>
      <el-form-item label="授予时间">
        <el-date-picker v-model="awardForm.awardingdate" type="date" value-format="YYYY-MM-DD" placeholder="选择日期" style="width: 100%" />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="awardDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveAward">确定</el-button>
      </span>
    </template>
  </el-dialog>

  <!-- 任职弹窗 -->
  <el-dialog v-model="appointmentDialogVisible" :title="appointmentDialogTitle" width="600px">
    <el-form :model="appointmentForm" label-width="120px">
      <el-form-item label="平台/学会名称">
        <el-input v-model="appointmentForm.platformname" />
      </el-form-item>
      <el-form-item label="职务">
        <el-input v-model="appointmentForm.position" />
      </el-form-item>
      <el-form-item label="批复单位">
        <el-input v-model="appointmentForm.approvalunit" />
      </el-form-item>
      <el-form-item label="批复时间">
        <el-date-picker v-model="appointmentForm.approvaldate" type="date" value-format="YYYY-MM-DD" placeholder="选择日期" style="width: 100%" />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="appointmentDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveAppointment">确定</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { api19 } from '@/api/platform/summary'
const { proxy } = getCurrentInstance()
const props = defineProps({
  form: {
    type: Object,
    default: () => ({})
  },
  obj: {
    type: Object,
    default: () => ({})
  }
})

const forms = ref({
  // nationallevelproject: '',
  // provincialproject: '',
  // provincialachievementawards: '',
  // achitranscontractnumbers: '',
  // achitranscontractamount: '',
  // leaderinstructions: '',
  // reviewExpertsprojects: [],
  // reviewExpertsachiawards: [],
  // reviewExpertsappointments: [],
  // profile: ''
})

// 弹窗状态管理
const projectDialogVisible = ref(false)
const awardDialogVisible = ref(false)
const appointmentDialogVisible = ref(false)

// 弹窗标题
const projectDialogTitle = ref('新增项目')
const awardDialogTitle = ref('新增获奖')
const appointmentDialogTitle = ref('新增任职')

// 表单数据
const projectForm = ref({
  projectsource: '',
  projectname: '',
  approvaldate: '',
  approvalfunds: 0,
  completionsituation: ''
})

const awardForm = ref({
  name: '',
  awardnamelevel: '',
  awardingunit: '',
  awardingdate: ''
})

const appointmentForm = ref({
  platformname: '',
  position: '',
  approvalunit: '',
  approvaldate: ''
})

// 当前编辑的行索引
const currentEditIndex = ref()

// 显示项目弹窗
const showProjectDialog = () => {
  projectDialogTitle.value = '新增项目'
  currentEditIndex.value = -1
  projectForm.value = {
    projectsource: '',
    projectname: '',
    approvaldate: '',
    approvalfunds: 0,
    completionsituation: ''
  }
  projectDialogVisible.value = true
}

// 编辑项目
const editProject = (row, index) => {
  projectDialogTitle.value = '修改项目'
  currentEditIndex.value = index
  projectForm.value = { ...row }
  projectDialogVisible.value = true
}

// 保存项目
const saveProject = () => {
  if (currentEditIndex.value === -1) {
    // 新增
    forms.value.reviewExpertsprojects.push({ ...projectForm.value })
  } else {
    // 修改
    forms.value.reviewExpertsprojects[currentEditIndex.value] = { ...projectForm.value }
  }
  projectDialogVisible.value = false
  proxy.$modal.msgSuccess(currentEditIndex.value === -1 ? '新增成功' : '修改成功')
}

// 删除项目
const deleteProject = (index) => {
  proxy.$modal
    .confirm({ content: '确认删除这条数据吗？' })
    .then(() => {
      forms.value.reviewExpertsprojects.splice(index, 1)
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => {})
}

// 显示获奖弹窗
const showAwardDialog = () => {
  awardDialogTitle.value = '新增项目'
  currentEditIndex.value = -1
  awardForm.value = {
    name: '',
    awardnamelevel: '',
    awardingunit: '',
    awardingdate: ''
  }
  awardDialogVisible.value = true
}

// 编辑获奖
const editAward = (row, index) => {
  awardDialogTitle.value = '修改项目'
  currentEditIndex.value = index
  awardForm.value = { ...row }
  awardDialogVisible.value = true
}

// 保存获奖
const saveAward = () => {
  if (currentEditIndex.value === -1) {
    // 新增
    forms.value.reviewExpertsachiawards.push({ ...awardForm.value })
  } else {
    // 修改
    forms.value.reviewExpertsachiawards[currentEditIndex.value] = { ...awardForm.value }
  }
  awardDialogVisible.value = false
  proxy.$modal.msgSuccess(currentEditIndex.value === -1 ? '新增成功' : '修改成功')
}

// 删除获奖
const deleteAward = (index) => {
  proxy.$modal
    .confirm({ content: '确认删除这条数据吗？' })
    .then(() => {
      forms.value.reviewExpertsachiawards.splice(index, 1)
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => {})
}

// 显示任职弹窗
const showAppointmentDialog = () => {
  appointmentDialogTitle.value = '新增项目'
  currentEditIndex.value = -1
  appointmentForm.value = {
    platformname: '',
    position: '',
    approvalunit: '',
    approvaldate: ''
  }
  appointmentDialogVisible.value = true
}

// 编辑任职
const editAppointment = (row, index) => {
  appointmentDialogTitle.value = '修改项目'
  currentEditIndex.value = index
  appointmentForm.value = { ...row }
  appointmentDialogVisible.value = true
}

// 保存任职
const saveAppointment = () => {
  if (currentEditIndex.value === -1) {
    // 新增
    forms.value.reviewExpertsappointments.push({ ...appointmentForm.value })
  } else {
    // 修改
    forms.value.reviewExpertsappointments[currentEditIndex.value] = { ...appointmentForm.value }
  }
  appointmentDialogVisible.value = false
  proxy.$modal.msgSuccess(currentEditIndex.value === -1 ? '新增成功' : '修改成功')
}

// 删除任职
const deleteAppointment = (index) => {
  proxy.$modal
    .confirm({ content: '确认删除这条数据吗？' })
    .then(() => {
      forms.value.reviewExpertsappointments.splice(index, 1)
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => {})
}

const submit = async () => {
  try {
    const obj = {
      id: props.obj.id,
      userid: props.obj.userid,
      nationallevelprojectlist: forms.value.nationallevelprojectList,
      provincialprojectlist: forms.value.provincialprojectList,
      provincialachievementawardslist: forms.value.provincialachievementawardsList,
      achitranscontractnumbers: forms.value.achitranscontractnumbers || 0,
      achitranscontractamount: forms.value.achitranscontractamount || 0,
      leaderinstructions: forms.value.leaderinstructions || 0,
      reviewExpertsprojects: forms.value.reviewExpertsprojects,
      reviewExpertsachiawards: forms.value.reviewExpertsachiawards,
      reviewExpertsappointments: forms.value.reviewExpertsappointments,
      profile: forms.value.profile,
      loginaccount: props.form.loginaccount
    }
    const res = await api19(obj)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('保存成功')
    }
  } catch (error) {
    // proxy.$modal.msgError(error.msg)
  }
}

onMounted(() => {
  if (Object.keys(props.form).length > 0) {
    forms.value = props.form
  }
})
</script>

<style lang="scss" scoped>
.el-col-24 {
  flex: none;
}

.el-table .cell {
  padding: 8px;
}

.el-input {
  width: 100%;
}

.dialog-footer {
  text-align: right;
}
</style>
