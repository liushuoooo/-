<template>
  <!-- 项目填报 -->
  <el-table stripe :data="tableData" style="margin-top: 10px" max-height="600" ref="tableRef">
    <el-table-column prop="name" label="项目批次" align="center" min-width="280" />
    <el-table-column prop="batchId" label="项目选择" align="center" min-width="200">
      <template #default="scope">
        <el-select v-model="scope.row.selectedProject" placeholder="请选择批次对应的项目" style="width: 100%"
          @change="handleProjectSelect(scope.row)" filterable>
          <el-option v-for="project in scope.row.projectList" :key="project.businessId" :label="project.name"
            :value="project.businessId">
          </el-option>
        </el-select>
      </template>
    </el-table-column>
    <el-table-column prop="batchstartdate" label="申请书开始时间" align="center" min-width="100">
      <template #default="scope">
        <span>{{ parseTime(scope.row.batchstartdate, 'YYYY-MM-DD') }}</span>
      </template>
    </el-table-column>
    <el-table-column prop="batchenddate" label="申请书结束时间" align="center" min-width="100">
      <template #default="scope">
        <span>{{ parseTime(scope.row.batchenddate, 'YYYY-MM-DD') }}</span>
      </template>
    </el-table-column>
    <el-table-column prop="isreview" label="评审" align="center" min-width="80">
      <template #default="scope">
        {{ scope.row.isreview ? scope.row.reviewmethod : '否' }}
      </template>
    </el-table-column>
    <el-table-column prop="status" label="状态" align="center" min-width="80">
      <template #default="scope">
        <el-tag disable-transitions :type="scope.row.isEnabled ? 'success' : 'danger'">
          {{ scope.row.isEnabled ? '正常' : '停用' }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column class-name="operation" label="操作" align="center" min-width="160">
      <template #default="scope">
        <el-button :type="isButtonType(scope.row.xiangmuObj.appStatus)" size="small"
          :disabled="!scope.row.isEnabled || scope.row.isXiangmuTian" @click="handleTianxie(scope.row)">{{
            isButtonText(scope.row.xiangmuObj.appStatus) }}</el-button>
      </template>
    </el-table-column>
  </el-table>
  <el-dialog v-model="isOnePage" :title="`${isType?.name || ''}: 请先填写第一页表单`" fullscreen :close-on-click-modal="false"
    :close-on-press-escape="false" @closed="handleDialogClosed">
    <div style="text-align: center; margin-bottom: 20px">
      <p style="font-weight: bold; font-size: 25px" v-if="isXiangmu === 0">河北省高等学校<br />科学研究项目申请书</p>
      <p style="font-weight: bold; font-size: 25px" v-if="isXiangmu === 1">河北省高等学校人文社会科学研究<br />重大课题攻关项目<br />申请书</p>
      <p style="font-weight: bold; font-size: 25px" v-if="isXiangmu === 2">河北省高等学校<br />科学研究项目申请书</p>
    </div>
    <!-- 产业重大专项 -->
    <el-form v-if="isXiangmu === 0" ref="formRef" :model="formData" :rules="formRules" label-width="120px"
      size="default" style="max-width: 600px; margin: 0 auto">
      <el-form-item label="所属学科" prop="belongsubjects">
        <el-cascader v-model="formData.belongsubjects" :options="subjectOptions"
          :props="{ value: 'value', label: 'label', children: 'children' }" placeholder="请选择所属学科" style="width: 100%"
          clearable />
      </el-form-item>
      <el-form-item label="项目名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入项目名称" />
      </el-form-item>
      <el-form-item label="项目负责人" prop="leader">
        <el-input v-model="formData.leader" placeholder="请输入项目负责人" />
      </el-form-item>
      <el-form-item label="联系电话" prop="telphone">
        <el-input v-model="formData.telphone" placeholder="请输入联系电话" />
      </el-form-item>
      <el-form-item label="通信地址" prop="address">
        <el-input v-model="formData.address" placeholder="请输入通信地址" />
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
        <el-date-picker v-model="formData.applicationdate" :disabled-date="pickerOptions" type="date"
          placeholder="请选择申请日期" style="width: 100%" value-format="YYYY-MM-DD" />
      </el-form-item>
    </el-form>
    <!-- 重大课题攻关 -->
    <el-form v-if="isXiangmu === 1" ref="formRef" :model="formData" :rules="formRules" label-width="120px"
      size="default" style="max-width: 600px; margin: 0 auto">
      <el-form-item label="所属学科" prop="belongsubjects">
        <el-cascader v-model="formData.belongsubjects" :options="subjectOptions"
          :props="{ value: 'value', label: 'label', children: 'children' }" placeholder="请选择所属学科" style="width: 100%"
          clearable />
      </el-form-item>

      <el-form-item label="项目名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入项目名称" />
      </el-form-item>

      <el-form-item label="首席专家" prop="leader">
        <el-input v-model="formData.leader" placeholder="请输入项目负责人" />
      </el-form-item>
      <el-form-item label="联系电话" prop="telphone">
        <el-input v-model="formData.telphone" placeholder="请输入联系电话" />
      </el-form-item>
      <el-form-item label="通信地址" prop="address">
        <el-input v-model="formData.address" placeholder="请输入通信地址" />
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
        <el-date-picker v-model="formData.applicationdate" :disabled-date="pickerOptions" type="date"
          placeholder="请选择申请日期" style="width: 100%" value-format="YYYY-MM-DD" />
      </el-form-item>
    </el-form>
    <!-- 科研项目 -->
    <el-form v-if="isXiangmu === 2" ref="formRef" :model="formData" :rules="formRules" label-width="120px"
      size="default" style="max-width: 600px; margin: 0 auto">
      <el-form-item label="所属学科" prop="belongsubjects">
        <el-cascader v-model="formData.belongsubjects" :options="subjectOptions"
          :props="{ value: 'value', label: 'label', children: 'children' }" placeholder="请选择所属学科" style="width: 100%"
          clearable />
      </el-form-item>

      <el-form-item label="项目名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入项目名称" />
      </el-form-item>

      <el-form-item label="项目负责人" prop="leader">
        <el-input v-model="formData.leader" placeholder="请输入项目负责人" />
      </el-form-item>
      <el-form-item label="联系电话" prop="telphone">
        <el-input v-model="formData.telphone" placeholder="请输入联系电话" />
      </el-form-item>
      <el-form-item label="通信地址" prop="address">
        <el-input v-model="formData.address" placeholder="请输入通信地址" />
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
        <el-date-picker v-model="formData.applicationdate" :disabled-date="pickerOptions" type="date"
          placeholder="请选择申请日期" style="width: 100%" value-format="YYYY-MM-DD" />
      </el-form-item>
    </el-form>
    <div style="text-align: center; margin-top: 20px">
      <p style="font-weight: 600">
        {{ isXiangmu === 2 ? '河北省教育厅科学技术处制' : '河北省教育厅制' }} <br />
        {{ currentYearText }}
      </p>
    </div>
    <template #footer>
      <div style="text-align: center">
        <el-button type="success" @click="handleSubmit">提交</el-button>
      </div>
    </template>
  </el-dialog>
  <!-- U40表单弹框 -->
  <el-dialog v-model="isU40Dialog" :title="`${isType?.name || '项目'}: 请先填写第一页表单`" fullscreen
    :close-on-click-modal="false" :close-on-press-escape="false" @closed="handleU40DialogClosed">
    <div style="text-align: center; margin-bottom: 20px">
      <p style="font-weight: bold; font-size: 25px">教育部<br />河北省高校青年教师科研创新能力支持项目<br />（部省联动试点）<br />申报书</p>
    </div>
    <el-form ref="u40FormRef" :model="u40FormData" :rules="u40FormRules" label-width="120px" size="default"
      style="max-width: 600px; margin: 0 auto">
      <el-form-item label="项目名称" prop="name">
        <el-input v-model="u40FormData.name" placeholder="请输入项目名称" />
      </el-form-item>
      <el-form-item label="申请人姓名" prop="leader">
        <el-input v-model="u40FormData.leader" placeholder="请输入申请人姓名" />
      </el-form-item>
      <el-form-item label="所在学校" prop="relyuniversity">
        <el-input v-model="u40FormData.relyuniversity" placeholder="请输入所在学校" />
      </el-form-item>
      <el-form-item label="所属领域" prop="domain">
        <el-select v-model="u40FormData.domain" placeholder="请选择所属领域" style="width: 100%" filterable>
          <el-option v-for="item in domainList" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="填表时间" prop="applicationdate">
        <el-date-picker v-model="u40FormData.applicationdate" :disabled-date="pickerOptions" type="date"
          placeholder="请选择填表时间" style="width: 100%" value-format="YYYY-MM-DD" />
      </el-form-item>
    </el-form>
    <div style="text-align: center; margin-top: 20px">
      <p style="font-weight: 600">河北省教育厅 河北省财政厅制<br />2025年7月</p>
    </div>
    <template #footer>
      <div style="text-align: center">
        <el-button type="success" @click="handleU40Submit">提交</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { api1, api2, api16, api19, api27, api37 } from '@/api/sqs_tian'
import { getUserInfoApi } from '@/api/system/user'
import { useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import dayjs from 'dayjs'
const { proxy } = getCurrentInstance()
const router = useRouter()
const formRef = ref()
const currentRow = ref()
const isType = ref()
const domainList = [
  {
    label: '信息',
    value: '信息'
  },
  {
    label: '装备',
    value: '装备'
  },
  {
    label: '能源',
    value: '能源'
  },
  {
    label: '材料',
    value: '材料'
  },
  {
    label: '生物',
    value: '生物'
  },
  {
    label: '健康',
    value: '健康'
  },
  {
    label: '农业',
    value: '农业'
  },
  {
    label: '海洋',
    value: '海洋'
  },
  {
    label: '生态',
    value: '生态'
  }
]
const subjectOptions = ref([])
const tableData = ref([])
const isOnePage = ref(false)
const isU40Dialog = ref(false)
const u40FormRef = ref()
const isXiangmu = ref()
const xiangmuMing = ref()
// 表单数据
const formData = ref({})
// 表单验证规则
const formRules = {
  belongsubjects: [{ required: true, message: '请选择所属学科', trigger: 'change' }],
  name: [{ required: true, message: '请输入项目名称', trigger: 'blur' }],
  leader: [{ required: true, message: '请输入项目负责人', trigger: 'blur' }],
  telphone: [{ required: true, message: '请输入联系电话', trigger: 'blur' }],
  address: [{ required: true, message: '请输入通信地址', trigger: 'blur' }],
  zipcode: [{ required: true, message: '请输入邮政编码', trigger: 'blur' }],
  relyuniversity: [{ required: true, message: '请输入依托学校', trigger: 'blur' }],
  // cooperatepartner: [{ required: true, message: '请输入合作单位', trigger: 'blur' }],
  applicationdate: [{ required: true, message: '请选择申请日期', trigger: 'change' }]
}
// U40表单验证规则
const u40FormRules = {
  name: [{ required: true, message: '请输入项目名称', trigger: 'blur' }],
  leader: [{ required: true, message: '请输入申请人姓名', trigger: 'blur' }],
  relyuniversity: [{ required: true, message: '请输入所在学校', trigger: 'blur' }],
  domain: [{ required: true, message: '请选择所属领域', trigger: 'change' }],
  applicationdate: [{ required: true, message: '请选择填表时间', trigger: 'change' }]
}
function pickerOptions(time) {
  return time.getTime() > Date.now()
}
const kexueObj = [
  '科学技术类专项任务（产学研合作专项）',
  '科学技术类专项任务（基础研究重点培育专项）',
  '科学技术类青年拔尖人才项目',
  '科学技术类青年基金项目',
  '科学技术类自筹经费项目'
]
const xiangmuBiaozhu = {
  '科学技术类专项任务（产学研合作专项）':
    '项目验收时，须同时完成以下四项绩效指标：1.在重点产业领域转化核心成果形成新产品1项及以上；2.申请（授权）专利2件及以上，且对新产品有重要支撑作用；3.科技成果转化单笔合同登记额50万元及以上；4.撬动企业投入研发经费100万元及以上。',
  '人文社科类专项任务（基础研究重点培育专项）':
    '项目验收时，承担单位为第一单位，项目负责人为第一人（通讯）须完成以下三项绩效指标之一：1.新增立项国家自然科学基金优青、杰青、重点或重大项目、重大研发计划或国家社科基金重大、重点项目；2.获得省部级自然科学（人文社会科学优秀成果）二等奖及以上成果奖励；3.在nature、cell、science主刊，或“三报一刊”《中国社会科学》等高水平学术刊物上发表学术论文。',
  '科学技术类专项任务（基础研究重点培育专项）':
    '项目验收时，承担单位为第一单位，项目负责人为第一人（通讯）须完成以下三项绩效指标之一：1.新增立项国家自然科学基金优青、杰青、重点或重大项目、重大研发计划或国家社科基金重大、重点项目；2.获得省部级自然科学（人文社会科学优秀成果）二等奖及以上成果奖励；4.在nature、cell、science主刊，或“三报一刊”《中国社会科学》等高水平学术刊物上发表学术论文。',
  '科学技术类专项任务（科研平台建设专项）':
    '项目验收时，承担单位为第一单位，项目负责人为第一人（通讯）须完成以下四项绩效指标：1.新增主持国家级项目1项；2.发表本领域顶尖学术论文1篇；3.在国内外重要学术会议做大会（分会场）学术报告1次；4.省级及以上领导人批示或科技成果转化单个合同100万以上（以合同和到账经费为准）。',
  '人文社科类专项任务（科研平台建设专项）':
    '项目验收时，承担单位为第一单位，项目负责人为第一人（通讯）须完成以下四项绩效指标：1.新增主持国家级项目1项；2.发表本领域顶尖学术论文1篇；3.在国内外重要学术会议做大会（分会场）学术报告1次；4.省级及以上领导人批示或科技成果转化单个合同101万以上（以合同和到账经费为准）。',
  人文社会科学重大课题攻关项目:
    '基础研究类项目满足以下条件之一：1.正式出版高水平学术专著1部及以上；2.在SSCI、A&HCI等国际索引期刊及CSSCI来源期刊发表论文、“三报一刊”上发表理论文章，2篇及以上；3.研究成果（专著、论文）获得教育部高等学校科学研究优秀成果奖（人文社会科学）、河北省社会科学优秀成果奖二等奖及以上。应用对策研究类项目应正式出版高水平学术专著1部及以上；或在SSCI、A&HCI等国际索引期刊及CSSCI来源期刊发表论文1篇及以上。还须提交高质量研究报告一份，研究报告满足以下条件之一：1.研究报告获得分管相应领域工作的副省级以上党政领导肯定性批示；2.研究报告提出的政策建议等被省直行政单位采纳，形成指导性文件，取得实际效果，并由采纳单位出具应用证明；3.研究报告获得教育部高等学校科学研究优秀成果奖（人文社会科学）、河北省社会科学优秀成果奖二等奖及以上。'
}
const isJine = {
  '科学技术类专项任务（产业重大专项）': '',
  '科学技术类专项任务（产学研合作专项）': '',
  '人文社科类专项任务（基础研究重点培育专项）': '',
  '科学技术类专项任务（基础研究重点培育专项）': '',
  '科学技术类专项任务（科研平台建设专项）': '',
  '人文社科类专项任务（科研平台建设专项）': '',
  人文社会科学重大课题攻关项目: '',
  人文社会科学类青年拔尖人才项目: '',
  科学技术类青年拔尖人才项目: '',
  人文社会科学类青年基金项目: '',
  科学技术类青年基金项目: ''
}
// 计算当前年份的中文表示
const currentYearText = computed(() => {
  const currentYear = new Date().getFullYear()
  const yearMap = {
    2020: '二〇二〇',
    2021: '二〇二一',
    2022: '二〇二二',
    2023: '二〇二三',
    2024: '二〇二四',
    2025: '二〇二五',
    2026: '二〇二六',
    2027: '二〇二七',
    2028: '二〇二八',
    2029: '二〇二九',
    2030: '二〇三〇'
  }
  return yearMap[currentYear] || currentYear.toString()
})
function isButtonType(appStatus) {
  if (appStatus == undefined) {
    return 'primary'
  }
  return appStatus == -1 ? 'success' : appStatus == 0 || appStatus == 1 || appStatus == 5 || appStatus == 7 ? 'primary' : 'info'
}
function isButtonText(appStatus) {
  if (appStatus == undefined) {
    return '填报'
  }
  return appStatus == -1 ? '开始填报' : appStatus == 0 || appStatus == 1 || appStatus == 5 || appStatus == 7 ? '继续填报' : '查看'
}
function isPathCanView(appStatus) {
  return appStatus == 3 || appStatus == 4 || appStatus == 6
}
// 点击项目
async function handleTianxie(row) {
  try {
    // 判断填报是否已结束
    const today = dayjs(new Date()).format('YYYY-MM-DD HH:mm')
    const endTimeDate = dayjs(new Date(row.batchenddate)).format('YYYY-MM-DD HH:mm')
    if (today > endTimeDate) {
      proxy.$modal.msgError('填报已结束')
      return
    }
    const check = await api37()
    if (check.code === 200 && !check.data) {
      await ElMessageBox.confirm('您的基本信息不完整，您需要进一步完善基本信息。', '信息完善提醒', {
        confirmButtonText: '确定',
        type: 'warning',
        showCancelButton: false,
        showClose: false,
        closeOnClickModal: false
      })
      router.push('/user/profile')
      return
    }
    currentRow.value = row
    isType.value = row.xiangmuObj
    localStorage.setItem('currentRow', JSON.stringify(row))
    localStorage.setItem('biaozhu', JSON.stringify(xiangmuBiaozhu[isType.value.name] || ''))
    const res = await api16({ batchid: isType.value.batchId, businessId: isType.value.businessId })
    if (res.code === 200) {
      if (res.data === 0) {
        // 特殊处理 /u40 路径
        if (isType.value.routepath === '/u40') {
          isU40Dialog.value = true
          await getU40UserInfo()
          return
        }
        isXiangmu.value = isType.value.routepath == '/majorSpecialProjects' ? 0 : isType.value.routepath == '/topicResearchDevelopment' ? 1 : 2
        xiangmuMing.value = isType.value.name
        isOnePage.value = true
        await getSubjectData()
        await getUserInfo()
        return
      }
      // 使用路由跳转到对应页面
      if (isType.value.routepath && isPathCanView(isType.value.appStatus)) {
        router.push({
          path: isType.value.routepath,
          query: {
            batchid: isType.value.batchId,
            appid: res.data,
            isReadOnly: true,
            xiangmuMing: isType.value.name
          }
        })
        return
      }
      let number
      if (kexueObj.includes(isType.value.name)) number = 10
      else number = 8
      router.push({
        path: isType.value.routepath,
        query: {
          batchid: isType.value.batchId,
          appid: res.data,
          xiangmuMing: isType.value.name,
          num: number
        }
      })
    }
  } catch (error) {
    return
  }
}
// 第一页表单提交
async function handleSubmit() {
  try {
    await formRef.value.validate()
    const res = await api2({
      ...formData.value,
      belongsubjects: formData.value.belongsubjects[1],
      universitycode: 1,
      batchid: currentRow.value.batchId,
      businessId: isType.value.businessId,
      businesscode: isType.value.businesscode,
      businesstype: isType.value.name
    })
    if (res.code === 200) {
      proxy.$modal.msgSuccess('提交成功')
      isOnePage.value = false
      // 跳转到对应的项目表单页面，并传递参数指定跳转到第二页
      let num
      if (kexueObj.includes(isType.value.name)) num = 10
      else num = 8
      const { batchId, appid } = res.data
      router.push({
        path: isType.value.routepath,
        query: {
          initialTab: 'tab2',
          batchid: batchId,
          appid,
          xiangmuMing: isType.value.name,
          num
        }
      })
    }
  } catch (error) {
    return
  }
}
// 弹窗关闭处理
function handleDialogClosed() {
  formRef.value.resetFields()
  getList()
}
// U40弹窗关闭处理
function handleU40DialogClosed() {
  u40FormRef.value.resetFields()
  getList()
}
// 获取用户信息
async function getUserInfo() {
  try {
    const res = await getUserInfoApi()
    if (res.code === 200) {
      const { nickName, declarerinfo } = res.data
      formData.value = {
        ...formData.value,
        relyuniversity: declarerinfo?.relyingunit,
        leader: nickName,
        telphone: declarerinfo?.tel
      }
    }
  } catch (error) {
    return
  }
}
const u40FormData = ref({})
// 获取U40用户信息
async function getU40UserInfo() {
  try {
    const res = await getUserInfoApi()
    if (res.code === 200) {
      const { name, nickName, declarerinfo } = res.data
      u40FormData.value = {
        ...u40FormData.value,
        name,
        relyuniversity: declarerinfo?.relyingunit,
        leader: nickName
      }
    }
  } catch (error) {
    return
  }
}
// U40表单提交
async function handleU40Submit() {
  try {
    await u40FormRef.value.validate()
    const res = await api2({
      ...u40FormData.value,
      universitycode: 1,
      batchid: currentRow.value.batchId,
      businessId: isType.value.businessId,
      businesscode: isType.value.businesscode,
      businesstype: isType.value.name
    })
    if (res.code === 200) {
      proxy.$modal.msgSuccess('提交成功')
      isU40Dialog.value = false
      const { batchId, appid } = res.data
      // 跳转到对应的项目表单页面，并传递参数指定跳转到第二页
      router.push({
        path: isType.value.routepath,
        query: {
          initialTab: 'tab2',
          batchid: batchId,
          appid,
          xiangmuMing: isType.value.name
        }
      })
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
async function getList() {
  try {
    const res = await api19()
    if (res.code === 200) {
      // 为每个批次添加项目列表和选中状态
      tableData.value = res.data.result.map((batch) => ({
        ...batch,
        projectList: [],
        selectedProject: null,
        xiangmuObj: {},
        isXiangmuTian: true
      }))
      // 为每个批次获取项目列表
      for (let batch of tableData.value) {
        await loadProjectList(batch)
      }
    }
  } catch (error) {
    return
  }
}
// 加载批次对应的项目列表
async function loadProjectList(batch) {
  try {
    const res = await api27(batch.batchId)
    if (res.code === 200) {
      // 合并iscreatd到business
      const businessList = res.data.business.map((item, idx) => ({
        ...item,
        iscreatd: res.data.iscreatd[idx],
        appStatus: res.data.appStatus[idx]
      }))
      batch.projectList = businessList
    }
  } catch (error) {
    return
  }
}
// 处理项目选择
async function handleProjectSelect(row) {
  row.isXiangmuTian = false
  const selectedProject = row.projectList.find((project) => project.businessId === row.selectedProject)
  isButtonText(selectedProject.appStatus)
  row.xiangmuObj = selectedProject
  if (isJine.hasOwnProperty(selectedProject.name)) {
    localStorage.setItem('isJine', selectedProject.funding)
  }
}
onMounted(() => {
  getList()
})
</script>
<style lang="scss" scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
}

.project-cards {
  margin-top: 20px;
}

.card-col {
  margin-bottom: 20px;
}

.project-card {
  height: 120px;
  display: flex;
  flex-direction: column;

  :deep(.el-card__header) {
    padding: 15px 20px;
    background-color: #f8f9fa;
    border-bottom: 1px solid #e9ecef;
  }

  :deep(.el-card__body) {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }
}

.project-title {
  font-weight: 600;
  font-size: 14px;
  color: #333;
  line-height: 1.4;
  display: block;
  text-align: center;
  word-break: break-word;
}

.card-content {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.fill-button {
  min-width: 80px;
  height: 32px;
  border-radius: 4px;
  font-weight: 500;

  &:hover {
    background-color: #409eff;
    color: white;
    border-color: #409eff;
  }
}

.section-title {
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #e9ecef;

  span {
    font-size: 18px;
    font-weight: 600;
    color: #333;
  }
}

// 响应式调整
@media (max-width: 768px) {
  .project-card {
    height: 140px;
  }

  .project-title {
    font-size: 13px;
  }

  .fill-button {
    min-width: 70px;
    height: 28px;
    font-size: 12px;
  }
}
</style>
