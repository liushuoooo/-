<template>
  <div>
    <!-- 主弹框 -->
    <el-dialog class="main-dialog" v-model="showDialog" center :title="isShowTitle" :fullscreen="true"
      :close-on-press-escape="false" :show-close="showClose" :destroy-on-close="true" @close="close">
      <div v-if="
        contentType == '填写变更内容' ||
        contentType == '变更项目名称' ||
        contentType == '变更预期成果' ||
        contentType == '变更研究内容' ||
        contentType == '变更项目负责人'
      " style="padding: 20px;">
        <el-form ref="ruleFormRef" :label-width="'120px'" label-position="left" :model="localFormData" :rules="rules"
          class="change-content-form">
          <el-card style="width: 100%;height: 80vh;overflow: auto;" shadow="never">
            <template #header>
              <span style="font-size: 16px;font-weight: bold;">{{ contentType }}</span>
            </template>
            <el-row v-if="contentType == '填写变更内容'" :gutter="20">
              <el-descriptions border size="small" :column="2" style="width: 100%; margin-bottom: 20px;">
                <el-descriptions-item v-for="item in formConfig.filter(item => item.readonly)" :key="item.key"
                  :label="item.label">
                  {{ localFormData[item.key] }}
                </el-descriptions-item>
              </el-descriptions>
              <el-col v-for="item in formConfig.filter(item => !item.readonly)"
                :span="item.type === 'textarea' ? 24 : 12" :key="`edit-${item.key}`">
                <el-form-item :prop="item.key" :label="item.label">
                  <el-select v-if="item.type == 'select'" v-model="localFormData[item.key]" :multiple="item.multiple"
                    :placeholder="item.placeholder || ''" :disabled="item.readonly" style="width: 100%">
                    <el-option v-for="v in item.options" :key="v.value" :label="v.label" :value="v.value" />
                  </el-select>
                  <el-input v-if="item.type == 'textarea'" type="textarea" maxlength="1000" show-word-limit :rows="5"
                    v-model="localFormData[item.key]" :readonly="item.readonly" style="width: 100%"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <div v-else-if="contentType == '变更项目负责人'">
              <el-form-item label="项目负责人" prop="leader">
                <el-input v-model="localFormData.leader" placeholder="请输入项目负责人" style="width: 100%"></el-input>
              </el-form-item>
              <el-form-item label="联系电话" prop="telephone">
                <el-input v-model="localFormData.telephone" placeholder="请输入联系电话" style="width: 100%"></el-input>
              </el-form-item>
            </div>
            <el-form-item v-else-if="contentType == '变更项目名称'" label="项目名称" prop="name">
              <el-input v-model="localFormData.name" style="width: 100%"></el-input>
            </el-form-item>
            <el-form-item v-else-if="contentType == '变更预期成果'" label="预期成果" prop="expectedoutcome">
              <el-select v-model="localFormData.expectedoutcome" multiple style="width: 100%">
                <el-option v-for="item in [
                  { value: '论文', label: '论文' },
                  { value: '著作', label: '著作' },
                  { value: '咨询报告', label: '咨询报告' },
                  { value: '专利或其他知识产权', label: '专利或其他知识产权' },
                  { value: '软件著作权', label: '软件著作权' },
                  { value: '植物新品种', label: '植物新品种' },
                  { value: '国家或行业标准', label: '国家或行业标准' },
                  { value: '新技术、新产品、新方法', label: '新技术、新产品、新方法' },
                  { value: '其他', label: '其他' }
                ]" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
            <div v-else-if="contentType == '变更研究内容'">
              <el-form-item v-for="item in [
                {
                  label: '研究内容',
                  key: 'researchcontents',
                  type: 'textarea'
                },
                {
                  label: '研究目标',
                  key: 'researchobjective',
                  type: 'textarea'
                },
                {
                  label: '预期价值',
                  key: 'expectedvalue',
                  type: 'textarea'
                },
                {
                  label: '拟解决的关键问题及拟突破的重点难点',
                  key: 'solvedproblems',
                  type: 'textarea'
                }
              ]" :key="item.key" :label="item.label" :prop="item.key" label-position="top">
                <el-input v-model="localFormData[item.key]" type="textarea" maxlength="1000" show-word-limit :rows="8"
                  style="width: 100%"></el-input>
              </el-form-item>
            </div>
          </el-card>
        </el-form>
      </div>
      <div v-if="contentType == '查看填写内容' || contentType == '延期' || contentType == '申请撤项' || contentType == '其他'"
        style="padding: 20px;">
        <el-card style="width: 100%;height: 80vh;overflow: auto;" shadow="never">
          <template #header>
            <span style="font-size: 16px;font-weight: bold;">{{ contentType }}</span>
          </template>
          <el-descriptions v-if="contentType == '查看填写内容'" border size="small" :column="2" style="width: 100%">
            <el-descriptions-item v-for="item in formConfig" :key="item.key" :label="item.label" :span="item.span">{{
              isViewContent(item.key) }}
            </el-descriptions-item>
          </el-descriptions>
          <div v-else-if="contentType == '延期'">
            <div style="background-color: #fff; width: fit-content; border-radius: 4px">
              <span style="color: red">!</span> 信息变更后请保存
            </div>
            <h3>延期无需填写, 审核通过后自动延期</h3>
          </div>
          <div v-else-if="contentType == '申请撤项'">
            <div style="background-color: #fff; width: fit-content; border-radius: 4px">
              <span style="color: red">!</span> 信息变更后请保存
            </div>
            <h3>申请撤项无需填写, 审核通过后自动撤项</h3>
          </div>
          <div v-else-if="contentType == '其他'">
            <div style="background-color: #fff; width: fit-content; border-radius: 4px">
              <span style="color: red">!</span> 信息变更后请保存
            </div>
            <h3>其他无需填写</h3>
          </div>
        </el-card>
      </div>
      <div v-if="contentType == '变更项目组成员'">
        <!-- 有子课题 -->
        <template v-if="isubProject" v-for="(section, indexs) in leaderResearchData" :key="section">
          <div class="section-title">
            <span>
              {{ section.title }}
            </span>
            <el-button type="primary" size="small" @click="handleLeaderAdd(indexs)" style="float: right">新增</el-button>
          </div>
          <Table :showIndex="true" :stripe="true" :tableData="section.tableData" :tableConfig="section.tableConfig"
            @modify="(data, index) => handleLeaderEdit(data, indexs, index)"
            @sc="(data, index) => handleLeaderDelete(data, indexs, index)">
          </Table>
        </template>
        <!-- 没有子课题 -->
        <Table v-else :showIndex="true" :stripe="true" :tableData="leaderResearchData"
          :tableConfig="MEMBER_TABLE_CONFIG" @modify="(data, index) => handleLeaderEdit(data, indexs, index)"
          @sc="(data, index) => handleLeaderDelete(data, indexs, index)">
        </Table>
        <Dialog v-if="isLeaderDialog" :title="leaderDialogTitle" :formConfig="leaderDialogFormConfig"
          :formData="leaderFormData" width="90%" :rules="leaderDialogFormRules" @close="cancelLeaderDialog"
          @submit="submitLeaderDialog">
        </Dialog>
      </div>
      <div v-else-if="contentType == '审核记录'">
        <el-card style="width: 96%;height: 90vh;margin: 0 auto;overflow: auto;" shadow="never">
          <template #header>
            <span style="font-size: 16px;font-weight: bold;">审核记录</span>
          </template>
          <el-timeline style="width: 80%;">
            <el-timeline-item v-for="item in recordsData" :key="item.id" :timestamp="item.createTime" placement="top"
              type="primary">
              <el-card>
                <h4>{{ item.checktype }}</h4>
                <p>提交人/审核人：{{ item.createBy }}</p>
                <p>{{ item.opinion }}</p>
              </el-card>
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </div>
      <template #footer>
        <el-button v-if="contentType == '填写变更内容'" type="primary" size="small" @click="temporaryStorage">暂存</el-button>
        <el-button v-if="!isView && contentType != '审核记录'" type="success" size="small"
          @click="save(contentType)">确定</el-button>
        <el-button plain size="small" v-if="contentType != '审核记录'" @click="() => emit('close')">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
import {
  temporaryStorageChangeInfoApi,
  saveChangeInfoApi,
  saveChangeContentApi
} from '@/api/platform/change'
import { api13 } from '@/api/sqs_tian'
import Table from '@/components/CustomTable/index.vue'
import Dialog from './CustomDialog.vue'
const props = defineProps({
  width: {
    type: String,
    default: '50%'
  },
  labelPosition: {
    type: String,
    default: 'left'
  },
  labelWidth: {
    type: String,
    default: 'auto'
  },
  formData: {
    type: Object,
    default: () => { }
  },
  formConfig: {
    type: Array,
    required: true
  },
  rules: {
    type: Object,
    default: () => { }
  },
  inline: {
    type: Boolean,
    default: false
  },
  showClose: {
    type: Boolean,
    default: true
  },
  contentType: {
    type: String,
    default: ''
  },
  recordsData: {
    type: Array,
    default: () => []
  },
  isView: {
    type: Boolean,
    default: false
  },
  changeid: {
    type: Number,
    default: 0
  }
})
const emit = defineEmits(['close'])
const { proxy } = getCurrentInstance()
const showDialog = ref(true)
const ruleFormRef = ref()
const localFormData = ref({ leaderresearch: [] })
const leaderResearchData = ref([])
const isShowTitle = computed(() => {
  const titleMeun = ['变更项目组成员']
  return titleMeun.includes(props.contentType) ? props.contentType : ''
})
function isViewContent(key) {
  const changeTypeMeun = {
    1: '变更项目负责人',
    2: '变更项目组成员',
    3: '变更项目名称',
    4: '变更预期成果',
    5: '变更研究内容',
    6: '延期',
    7: '申请撤项',
    8: '其他'
  }
  return key == 'changetype' ? changeTypeMeun[localFormData.value.changetype] : localFormData.value[key]
}
watch(
  () => props.formData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      setData(newVal)
      if (!newVal.changetype) {
        setTimeout(() => {
          ruleFormRef.value?.clearValidate('changetype')
        }, 10)
      }
    }
  },
  { immediate: true }
)

const leaderDialogTitle = ref('')
const isLeaderDialog = ref(false)
const leaderCurrentSectionIndex = ref(null)
const leaderCurrentIndex = ref(null)
const leaderDialogType = ref(0)
const leaderFormData = ref({})
function handleLeaderAdd(indexs) {
  leaderDialogTitle.value = '新增'
  isLeaderDialog.value = true
  leaderCurrentSectionIndex.value = indexs
  leaderDialogType.value = 0
  leaderFormData.value = {}

}
function handleLeaderDelete(data, indexs, index) {
  proxy.$modal.confirm({ content: '确定删除该行吗？' }).then(() => {
    leaderResearchData.value[indexs].tableData.splice(index, 1)
  })
    .catch(() => {
      // 用户取消删除
    })
}
function handleLeaderEdit(data, indexs, index) {
  leaderDialogTitle.value = '编辑'
  isLeaderDialog.value = true
  leaderFormData.value = {
    ...data,
    appAttrs: data.appAttrs === null ? [] : data.appAttrs
  }
  leaderCurrentSectionIndex.value = indexs
  leaderCurrentIndex.value = index
  leaderDialogType.value = 1
}
function cancelLeaderDialog() {
  isLeaderDialog.value = false
  leaderFormData.value = {}
}
function submitLeaderDialog(data) {
  const currentSection = leaderResearchData.value[leaderCurrentSectionIndex.value]
  if (leaderDialogType.value === 1) {
    // 编辑操作
    isubProject ? currentSection.tableData[leaderCurrentIndex.value] = data : leaderResearchData.value[leaderCurrentIndex.value] = data
  } else {
    // 新增操作
    isubProject ? currentSection.tableData.push(data) : leaderResearchData.value.push(data)
  }
  isLeaderDialog.value = false
  leaderFormData.value = {}
}
function convertAppAttrs(appAttrs) {
  if (!appAttrs || !Array.isArray(appAttrs)) {
    return []
  }
  return appAttrs.map((item) => {
    // 如果是字符串（旧格式），转换为新格式
    if (typeof item === 'string') {
      return {
        filename: 'signature.jpg',
        filedata: item
      }
    }
    // 如果已经是对象格式，直接返回
    return item
  })
}
const MEMBER_TABLE_CONFIG = [
  { prop: 'name', label: '姓名' },
  { prop: 'gender', label: '性别' },
  { prop: 'age', label: '年龄' },
  { prop: 'idnumber', label: '证件号码' },
  { prop: 'wokunits', label: '所在单位' },
  { prop: 'protitle', label: '职称' },
  { prop: 'degree', label: '学位' },
  { prop: 'researchdirection', label: '研究方向' },
  { prop: 'undertakework', label: '承担任务' },
  { prop: 'appAttrs', label: '本人签名', type: 'img', width: '150px' },
  { slot: 'cz', label: '操作', minWidth: '120' }

]
const leaderDialogFormConfig = ref([
  { type: 'input', label: '姓名', key: 'name' },
  {
    type: 'select',
    label: '性别',
    key: 'gender',
    width: '100%',
    options: [
      { value: '男', label: '男' },
      { value: '女', label: '女' }
    ]
  },
  { type: 'input', label: '年龄', key: 'age', inputType: 'number', min: 1, max: 150 },
  { type: 'input', label: '证件号码', key: 'idnumber' },
  { type: 'input', label: '所在单位', key: 'wokunits' },
  {
    type: 'select', label: '职称', key: 'protitle', width: '100%', options: [
      { value: '教授', label: '教授' },
      { value: '副教授', label: '副教授' },
      { value: '讲师', label: '讲师' },
      { value: '助教', label: '助教' },
      { value: '其他', label: '其他' }
    ]
  },
  {
    type: 'select',
    label: '学位',
    key: 'degree',
    width: '100%',
    options: [
      { value: '学士', label: '学士' },
      { value: '硕士', label: '硕士' },
      { value: '博士', label: '博士' }
    ]
  },
  { type: 'input', label: '研究方向', key: 'researchdirection' },
  { type: 'input', label: '承担任务', key: 'undertakework' },
  { type: 'appAttrs', label: '本人签名', key: 'appAttrs' },

])
// 验证规则
const leaderDialogFormRules = ref({
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  age: [
    { required: true, message: '请输入年龄', trigger: 'blur' },
    { pattern: /^[1-9]\d*$/, message: '年龄必须为正整数', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value && (value < 1 || value > 150)) {
          callback(new Error('年龄必须在1-150之间'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  idnumber: [
    { required: true, message: '请输入证件号码', trigger: 'blur' },
    {
      pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)|(^[A-Z]\d{6,10}(\(\w{1}\))?$)/,
      message: '请输入正确的身份证号码或护照号码',
      trigger: 'blur'
    }
  ],
  wokunits: [{ required: true, message: '请输入所在单位', trigger: 'blur' }],
  protitle: [{ required: true, message: '请选择职称', trigger: 'change' }],
  degree: [{ required: true, message: '请选择学位', trigger: 'change' }],
  researchdirection: [{ required: true, message: '请输入研究方向', trigger: 'blur' }],
  undertakework: [{ required: true, message: '请输入承担任务', trigger: 'blur' }],
  appAttrs: [{ required: true, message: '请上传本人签名', trigger: 'change' }]
})
let isubProject = false
function setData(res) {
  localFormData.value = res
  const { projectmembers, appattrs, subtopic, subtopicmumber
  } = res
  // 有子课题
  if (subtopic?.length > 0) {
    isubProject = true
    let str
    leaderResearchData.value = (subtopic || []).map((subtopic, index) => {
      subtopic.name == null ? (str = '子课题') : (str = `子课题: ${subtopic.name}`)
      return {
        title: str,
        tableData: subtopicmumber[index] || [],
        tableConfig: MEMBER_TABLE_CONFIG,
        formConfig: leaderDialogFormConfig.value,
        rules: leaderDialogFormRules.value
      }
    })
    if (appattrs?.length) {
      const signatureAttrs = appattrs
      let signatureIndex = 0
      leaderResearchData.value.forEach((section) => {
        if (Array.isArray(section.tableData)) {
          section.tableData.forEach((member) => {
            if (signatureIndex < signatureAttrs.length) {
              // 为每个成员分配一个签名附件
              member.appAttrs = [signatureAttrs[signatureIndex]]
              signatureIndex++
            }
          })
        }
      })
    }
  } else {
    isubProject = false
    if (projectmembers?.length) {
      const allMembers = []
      projectmembers.forEach((memberGroup) => {
        if (Array.isArray(memberGroup)) {
          allMembers.push(...memberGroup)
        } else {
          allMembers.push(memberGroup)
        }
      })
      allMembers.forEach((member) => {
        if (member.appAttrs) {
          member.appAttrs = convertAppAttrs(member.appAttrs)
        }
      })
      leaderResearchData.value = allMembers
    }
    if (appattrs?.length) {
      const signatureAttrs = appattrs
      let signatureIndex = 0
      leaderResearchData.value.forEach((section) => {
        section.appAttrs = [signatureAttrs[signatureIndex]]
        signatureIndex++
      })
    }
  }
}
// function getFormData(changeid, type) {
//   const { appid, changetype } = localFormData.value
//   if (props.contentType == '填写变更内容') {
//     getChangeInfoApi({ changeid, appid }).then((response) => {
//       const { startdate, enddate, expectedoutcome, changetype } = response.data
//       const startonoff = parseTime(startdate, 'YYYY-MM-DD') + ' - ' + parseTime(enddate, 'YYYY-MM-DD')
//       localFormData.value = {
//         ...response.data,
//         startonoff,
//         expectedoutcome: JSON.parse(expectedoutcome)
//           ?.map((item) => item.Name)
//           .join(','),
//         changetype: changetype === 0 ? null : changetype
//       }
//     })
//   } else {
//     getChangeContentApi({ changeid, changetype: type }).then((response) => {
//       if (response.code === 200) {
//         localFormData.value = { ...response.data, changetype, changeid }
//       }
//     })
//   }
// }
// 暂存
async function temporaryStorage() {
  try {
    const { changetype, reason, changeid, appid } = localFormData.value
    const res = await temporaryStorageChangeInfoApi({
      appid,
      changeid,
      changetype,
      reason
    })
    if (res.code === 200) {
      proxy.$modal.msgSuccess('暂存成功')
      // getFormData(res.data.changeid)
    }
  } catch (error) { }
}
// 保存
async function save(contentType) {
  try {
    const { changetype, changeid } =
      localFormData.value
    if (contentType == '变更项目组成员') {
      if (isubProject) {
        const allSubProjectTableData = []
        const allAppAttrs = []
        leaderResearchData.value.forEach((item, index) => {
          const tableDataWithBatchId = item.tableData.map((member) => {
            // 提取 appAttrs 并添加到统一数组中
            if (member.appAttrs && member.appAttrs.length > 0) {
              allAppAttrs.push(...member.appAttrs)
            }
            // 从成员数据中移除 appAttrs，创建新对象
            const { appAttrs, ...memberWithoutAttrs } = member
            return {
              ...memberWithoutAttrs
            }
          })
          allSubProjectTableData.push(tableDataWithBatchId)
        })
        const res = await saveChangeContentApi({
          changeid,
          changetype,
          subtopicmumber: allSubProjectTableData,
          appattrs: allAppAttrs
        })
        if (res.code === 200) {
          proxy.$modal.msgSuccess('保存成功')
          // getFormData(changeid, changetype)
          emit('close')
        }
        return
      }
      const res = await saveChangeContentApi({
        changeid,
        changetype,
        projectmembers: leaderResearchData.value,
        appattrs: leaderResearchData.value.flatMap((item) => item.appAttrs)
      })
      if (res.code === 200) {
        proxy.$modal.msgSuccess('保存成功')
        // getFormData(changeid, changetype)
        emit('close')
      }
      return
    }
    await ruleFormRef.value.validate()
    if (contentType == '填写变更内容') {
      const { changetype, reason, changeid, appid } = localFormData.value
      const res = await saveChangeInfoApi({
        appid,
        changeid,
        changetype,
        reason
      })
      if (res.code === 200) {
        proxy.$modal.msgSuccess('保存成功')
        // getFormData(res.data.changeid)
        emit('close')
      }
    } else {
      const { changetype, changeid, telephone, leader, name, expectedoutcome, researchcontents, researchobjective, expectedvalue, solvedproblems } =
        localFormData.value
      const res = await saveChangeContentApi({
        changeid,
        changetype,
        telephone,
        leader,
        name,
        expectedoutcome,
        researchcontents,
        researchobjective,
        expectedvalue,
        solvedproblems
      })
      if (res.code === 200) {
        proxy.$modal.msgSuccess('保存成功')
        // getFormData(changeid, changetype)
        emit('close')
      }
    }
  } catch (error) { }
}
// 取消
function close() {
  emit('close')
}
const editRules = ref({
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  age: [{ required: true, message: '请输入年龄', trigger: 'blur' }],
  idnumber: [{ required: true, message: '请输入证件号码', trigger: 'blur' },
    // {
    //   pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)|(^[A-Z]\d{6,10}(\(\w{1}\))?$)/,
    //   message: '请输入正确的身份证号码或护照号码',
    //   trigger: 'blur'
    // }
  ],
  wokunits: [{ required: true, message: '请输入所在单位', trigger: 'blur' }],
  protitle: [{ required: true, message: '请选择职称', trigger: 'change' }],
  degree: [{ required: true, message: '请选择学位', trigger: 'change' }],
  researchdirection: [{ required: true, message: '请输入研究方向', trigger: 'blur' }],
  undertakework: [{ required: true, message: '请输入承担任务', trigger: 'blur' }],
  appAttrs: [{ required: true, message: '请上传本人签名', trigger: 'change' }]
})
const getJobTitleData = async () => {
  try {
    const res = await api13()
    const protitleConfig = leaderDialogFormConfig.value.find((item) => item.key === 'protitle')
    if (protitleConfig && res.data) {
      protitleConfig.options = res.data.map((item) => ({
        value: item.name,
        label: item.name
      }))
    }
  } catch (error) {
  }
}
onMounted(() => {
  getJobTitleData()
})
</script>

<style lang="scss" scoped>
.change-content-form {
  .el-form-item {
    :deep(.el-form-item__label) {
      font-weight: 500;
      padding-right: 12px;
    }
  }
}

.el-card__body {
  padding: 10px;
}

:deep(.main-dialog) {
  // background: linear-gradient(to bottom, #f0f7ff 0%, #f8fbff 100%);
}
</style>
