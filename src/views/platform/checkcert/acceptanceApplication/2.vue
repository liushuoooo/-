<template>
  <div class="page-container">
    <h3 class="pagetitle">项目基本情况表</h3>
    <div class="form-body">
      <div v-if="isHumanitiesNature === '自然'">
        <div v-if="!isReadOnly">
          <span style="font-weight: 600; font-size: 16px;">填写说明</span>
          <ol>
            <li>研究类型：请选择研究类型</li>
            <li>预期成果应用行业及领域：请输入预期成果应用行业及领域</li>
            <li>关键词：请输入关键词</li>
            <li>相关学科：请选择相关学科</li>
            <li>预期成果形式：请选择预期成果形式</li>
            <li>计划完成时间：请选择计划完成时间</li>
          </ol>
        </div>
        <el-form :model="formData" ref="formRef" label-position="left" label-width="auto">
          <table class="info-table">
            <tbody>
              <tr>
                <td class="label-cell">项目名称</td>
                <td colspan="8">
                  {{ formData.projectname }}
                </td>
              </tr>
              <tr>
                <td class="label-cell" rowspan="2">项目负责人</td>
                <td class="label-cell">姓名</td>
                <td>
                  {{ formData.contactname }}
                </td>
                <td class="label-cell">联系电话</td>
                <td>
                  {{ formData.contactnumber }}
                </td>
                <td class="label-cell">电子邮箱</td>
                <td colspan="3">
                  {{ formData.email }}
                </td>
              </tr>
              <tr>
                <td class="label-cell">学历</td>
                <td colspan="2">
                  <el-select v-if="!isReadOnly" v-model="formData.education" style="width: 100%" placeholder=""
                    clearable>
                    <el-option v-for="item in educationOptions" :key="item.value" :label="item.label"
                      :value="item.value" />
                  </el-select>
                  <span v-else>{{ formData.education }}</span>
                </td>
                <td class="label-cell" colspan="2">职称</td>
                <td colspan="3">
                  <el-select v-if="!isReadOnly" v-model="formData.professionaltitle" style="width: 100%" placeholder=""
                    clearable>
                    <el-option v-for="item in professionaltitleOptions" :key="item.value" :label="item.label"
                      :value="item.value" />
                  </el-select>
                  <span v-else>{{ formData.professionaltitle }}</span>
                </td>
              </tr>
              <tr>
                <td class="label-cell" rowspan="3">参研人情况</td>
                <td class="label-cell">总人数（人）</td>
                <td>
                  <el-input-number v-if="!isReadOnly" v-model="formData.peopletotalnumber" :min="0"
                    style="width: 100%" />
                  <span v-else>{{ formData.peopletotalnumber }}</span>
                </td>
                <td class="label-cell" colspan="2">累计投入项目研究的工作量（人月）</td>
                <td>
                  <el-input v-if="!isReadOnly" v-model="formData.investedcumulativeworkload" />
                  <span v-else>{{ formData.investedcumulativeworkload }}</span>
                </td>
                <td class="label-cell">吸引省外人才（人）</td>
                <td colspan="2">
                  <el-input-number v-if="!isReadOnly" v-model="formData.otherprovincestalent" :min="0"
                    style="width: 100%" />
                  <span v-else>{{ formData.otherprovincestalent }}</span>
                </td>
              </tr>
              <tr>
                <td class="label-cell" colspan="2">按专业技术职务分布</td>
                <td colspan="6">
                  <el-row :gutter="10">
                    <el-col :span="6">
                      <el-form-item label="高级职称">
                        <el-input v-if="!isReadOnly" v-model="formData.seniorprofessionaltitle" />
                        <span v-else>{{ formData.seniorprofessionaltitle }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="中级职称">
                        <el-input v-if="!isReadOnly" v-model="formData.intermediateprofessionaltitle" />
                        <span v-else>{{ formData.intermediateprofessionaltitle }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="初级职称">
                        <el-input v-if="!isReadOnly" v-model="formData.juniorprofessionaltitle" />
                        <span v-else>{{ formData.juniorprofessionaltitle }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="其他人员">
                        <el-input v-if="!isReadOnly" v-model="formData.otherpersonnel" />
                        <span v-else>{{ formData.otherpersonnel }}</span>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </td>
              </tr>
              <tr>
                <td class="label-cell" colspan="2">按学历分布</td>
                <td colspan="6">
                  <el-row :gutter="10">
                    <el-col :span="6">
                      <el-form-item label="博士">
                        <el-input v-if="!isReadOnly" v-model="formData.doctorate" />
                        <span v-else>{{ formData.doctorate }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="硕士">
                        <el-input v-if="!isReadOnly" v-model="formData.masters" />
                        <span v-else>{{ formData.masters }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="学士">
                        <el-input v-if="!isReadOnly" v-model="formData.bachelor" />
                        <span v-else>{{ formData.bachelor }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="其他">
                        <el-input v-if="!isReadOnly" v-model="formData.otherdegree" />
                        <span v-else>{{ formData.otherdegree }}</span>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </td>
              </tr>
              <tr>
                <td class="label-cell">项目所属领域</td>
                <td colspan="8">
                  <el-input v-if="!isReadOnly" v-model="formData.projectfield" />
                  <span v-else>{{ formData.projectfield }}</span>
                </td>
              </tr>
              <tr>
                <td class="label-cell" rowspan="2">产学研联合</td>
                <td class="label-cell">主要合作单位名称</td>
                <td colspan="3">
                  <el-input v-if="!isReadOnly" v-model="formData.maincollaboratingunit" />
                  <span v-else>{{ formData.maincollaboratingunit }}</span>
                </td>
                <td class="label-cell" colspan="2">合作单位性质</td>
                <td colspan="2">
                  <el-select v-if="!isReadOnly" v-model="formData.collaboratingunitnature" style="width: 100%"
                    placeholder="" clearable>
                    <el-option v-for="item in collaboratingunitnatureOptions" :key="item.value" :label="item.label"
                      :value="item.value" />
                  </el-select>
                  <span v-else>{{ formData.collaboratingunitnature }}</span>
                </td>
              </tr>
              <tr>
                <td class="label-cell" colspan="2">合作形式</td>
                <td colspan="6">
                  <el-select v-if="!isReadOnly" v-model="formData.collaboration" style="width: 100%" placeholder=""
                    clearable>
                    <el-option v-for="item in collaborationOptions" :key="item.value" :label="item.label"
                      :value="item.value" />
                  </el-select>
                  <span v-else>{{ formData.collaboration }}</span>
                </td>
              </tr>
              <tr>
                <td class="label-cell" rowspan="2">累计经费筹集情况（万元）</td>
                <td class="label-cell">总投入</td>
                <td class="label-cell">省教育厅拨款</td>
                <td class="label-cell">项目承担单位配套资金</td>
                <td class="label-cell">单位自筹</td>
                <td class="label-cell" colspan="4">其他</td>
              </tr>
              <tr>
                <td>
                  <el-input-number v-if="!isReadOnly" v-model="formData.totalinvestment" :min="0" :precision="2"
                    :step="0.01" style="width: 100%" />
                </td>
                <td>
                  <el-input-number v-if="!isReadOnly" v-model="formData.departmentfunding" :min="0" :precision="2"
                    :step="0.01" style="width: 100%" />
                </td>
                <td>
                  <el-input-number v-if="!isReadOnly" v-model="formData.supportingunitfunding" :min="0" :precision="2"
                    :step="0.01" style="width: 100%" />
                </td>
                <td>
                  <el-input-number v-if="!isReadOnly" v-model="formData.unitfunding" :min="0" :precision="2"
                    :step="0.01" style="width: 100%" />
                </td>
                <td colspan="4">
                  <el-input-number v-if="!isReadOnly" v-model="formData.otherfunding" :min="0" :precision="2"
                    :step="0.01" style="width: 100%" />
                </td>
              </tr>
            </tbody>
          </table>
        </el-form>
      </div>
      <div v-else>
        <el-form :model="formData" ref="formRef" label-position="left" label-width="auto">
          <table class="info-table">
            <tbody>
              <tr>
                <td class="label-cell">项目名称</td>
                <td colspan="8">
                  <el-input v-if="!isReadOnly" v-model="formData.projectname" />
                  <span v-else>{{ formData.projectname }}</span>
                </td>
              </tr>
              <tr>
                <td class="label-cell">项目经费(万元)</td>
                <td class="label-cell">批准经费</td>
                <td>
                  <el-input-number v-if="!isReadOnly" v-model="formData.approvedfunding" :min="0" :precision="1"
                    :step="0.1" style="width: 100%" />
                  <span v-else>{{ formData.approvedfunding }}</span>
                </td>
                <td class="label-cell">已拨经费</td>
                <td colspan="2">
                  <el-input-number v-if="!isReadOnly" v-model="formData.releasedfunding" :min="0" :precision="1"
                    :step="0.1" style="width: 100%" />
                  <span v-else>{{ formData.releasedfunding }}</span>
                </td>
                <td class="label-cell" colspan="">支出</td>
                <td colspan="2">
                  <el-input-number v-if="!isReadOnly" v-model="formData.expenditure" :min="0" :precision="1" :step="0.1"
                    style="width: 100%" />
                  <span v-else>{{ formData.expenditure }}</span>
                </td>
              </tr>
              <tr>
                <td class="label-cell">批准时间</td>
                <td colspan="3">
                  <span>{{ formData.approvaldate ? formatDateForPicker(formData.approvaldate) : '' }}</span>
                </td>
                <td class="label-cell">计划完成时间</td>
                <td colspan="2">
                  {{ formData.plannedcompletiontime ? formatDateForPicker(formData.plannedcompletiontime) : '' }}
                </td>
                <td class="label-cell">实际完成时间</td>
                <td>
                  {{ formData.actualcompletiontime ? formatDateForPicker(formData.actualcompletiontime) : '' }}
                </td>
              </tr>
              <tr>
                <td class="label-cell">最终成果名称</td>
                <td colspan="3">
                  <el-input v-if="!isReadOnly" v-model="formData.finaloutcomename" />
                  <span v-else>{{ formData.finaloutcomename }}</span>
                </td>
                <td class="label-cell" colspan="2">字数(千字)</td>
                <td colspan="3">
                  <el-input-number v-if="!isReadOnly" v-model="formData.wordcount" :min="0" style="width: 100%" />
                  <span v-else>{{ formData.wordcount }}</span>
                </td>
              </tr>
              <tr>
                <td class="label-cell">研究类别</td>
                <td colspan="8">
                  <el-select v-if="!isReadOnly" v-model="formData.researchcategory" style="width: 100%" placeholder=""
                    clearable>
                    <el-option v-for="item in researchcategoryOptions" :key="item.value" :label="item.label"
                      :value="item.value" />
                  </el-select>
                  <span v-else>{{ formData.researchcategory }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </el-form>
        <h3 class="pagetitle">成果摘要报告</h3>
        <p v-if="!isReadOnly">
          1．研究成果的框架和基本内容；2．研究内容的前沿性和创新性；3．研究方法；4．学术价值、应用价值或社会效益等。（著作类成果限3000字，论文类成果限1500字）
        </p>
        <el-input type="textarea" v-if="!isReadOnly" v-model="formData.resultssummaryreport" :rows="10" show-word-limit
          maxlength="3000" />
        <span v-else>{{ formData.resultssummaryreport }}</span>
      </div>
    </div>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit">暂存</el-button>
      <el-button type="success" size="small" @click="submit2">保存</el-button>
    </div>
  </div>
</template>
<script setup>
import { saveBasicInfoApi } from '@/api/platform/checkcert'
import { formatDateForPicker } from '@/utils'
const { proxy } = getCurrentInstance()
const props = defineProps({
  projectData: {
    type: Object,
    default: () => ({})
  },
  isReadOnly: {
    type: Boolean,
    default: false
  },
  isHumanitiesNature: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['getData'])
const formRef = ref()
const formData = ref({})
const researchcategoryOptions = ref([
  { value: '基础研究', label: '基础研究' },
  { value: '应用基础研究', label: '应用基础研究' },
  { value: '应用研究', label: '应用研究' }
])
const educationOptions = ref([
  { value: '博士', label: '博士' },
  { value: '硕士', label: '硕士' },
  { value: '学士', label: '学士' },
  { value: '其他', label: '其他' }
])
const professionaltitleOptions = ref([
  { value: '高级', label: '高级' },
  { value: '中级', label: '中级' },
  { value: '初级', label: '初级' }
])
const collaboratingunitnatureOptions = ref([
  { value: '大专院校', label: '大专院校' },
  { value: '科研院所', label: '科研院所' },
  { value: '企业', label: '企业' },
  { value: '其他', label: '其他' }
])
const collaborationOptions = ref([
  { value: '技术开发', label: '技术开发' },
  { value: '技术转让', label: '技术转让' },
  { value: '技术入股', label: '技术入股' },
  { value: '合办企业', label: '合办企业' },
  { value: '咨询服务', label: '咨询服务' },
  { value: '其他', label: '其他' }
])
function need(val) {
  return val !== null && val !== undefined && val !== ''
}
function needStr(val) {
  return need(val) && (typeof val !== 'string' || val.trim() !== '')
}
// 第二页必填校验：自然项目所有输入框必填，人文项目为最终成果名称、字数、成果摘要报告必填
function validatePage2() {
  const d = formData.value || {}
  if (props.isHumanitiesNature === '自然') {
    const fields = [
      ['education', '学历'],
      ['professionaltitle', '职称'],
      ['peopletotalnumber', '总人数（人）'],
      ['investedcumulativeworkload', '累计投入项目研究的工作量（人月）'],
      ['otherprovincestalent', '吸引省外人才（人）'],
      ['seniorprofessionaltitle', '高级职称'],
      ['intermediateprofessionaltitle', '中级职称'],
      ['juniorprofessionaltitle', '初级职称'],
      ['otherpersonnel', '其他人员'],
      ['doctorate', '博士'],
      ['masters', '硕士'],
      ['bachelor', '学士'],
      ['otherdegree', '其他'],
      ['projectfield', '项目所属领域'],
      ['maincollaboratingunit', '主要合作单位名称'],
      ['collaboratingunitnature', '合作单位性质'],
      ['collaboration', '合作形式'],
      ['totalinvestment', '总投入'],
      ['departmentfunding', '省教育厅拨款'],
      ['supportingunitfunding', '项目承担单位配套资金'],
      ['unitfunding', '单位自筹'],
      ['otherfunding', '其他']
    ]
    for (const [key, label] of fields) {
      if (!needStr(d[key])) {
        proxy.$modal.msgError(`请填写${label}`)
        return false
      }
    }
  } else {
    const fields = [
      ['approvedfunding', '批准经费'],
      ['releasedfunding', '已拨经费'],
      ['expenditure', '支出'],
      ['finaloutcomename', '最终成果名称'],
      ['wordcount', '字数(千字)'],
      ['researchcategory', '研究类别'],
      ['resultssummaryreport', '成果摘要报告']
    ]
    for (const [key, label] of fields) {
      if (!needStr(d[key])) {
        proxy.$modal.msgError(`请填写${label}`)
        return false
      }
    }
  }
  return true
}

const submit = async () => {
  try {
    const { acceptancedate, approvaldate, ...rest } = formData.value || {}
    const data = {
      ...rest,
      appid: history.state.appid
    }
    const res = await saveBasicInfoApi(data)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('暂存成功')
      emit('getData')
    }
  } catch (error) { }
}
const submit2 = async () => {
  try {
    if (!validatePage2()) return
    const { acceptancedate, approvaldate, ...rest } = formData.value || {}
    const data = {
      ...rest,
      appid: history.state.appid
    }
    const res = await saveBasicInfoApi(data)
    if (res.code === 200) {
      proxy.$modal.msgSuccess('保存成功')
      emit('getData')
    }
  } catch (error) { }
}
const setData = (res) => {
  // 1. 解构出表单基础数据
  const acceptancesummary = res.acceptancesummary || {};
  // 2. 定义需要转换为数字的字段列表（一目了然，后续新增/删除字段只需改这里）
  const numberFields = [
    'wordcount', 'approvedfunding', 'releasedfunding', 'expenditure',
    'peopletotalnumber', 'otherprovincestalent', 'totalinvestment',
    'departmentfunding', 'supportingunitfunding', 'unitfunding', 'otherfunding'
  ];

  // 3. 先复制基础数据，再批量处理数字字段的转换
  formData.value = {
    ...acceptancesummary,
    // 遍历字段列表，批量转换（存在值则转数字，否则设为null）
    ...numberFields.reduce((acc, field) => {
      acc[field] = acceptancesummary[field] ? Number(acceptancesummary[field]) : null;
      return acc;
    }, {})
  };
};
watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      setData(newVal)
    }
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}

.vertical-title {
  writing-mode: vertical-lr;
  text-align: center;
  border-right: 1px solid #ebeef5;
  padding: 20px;
  font-weight: 500;
}

.form-body {
  flex: 1;
  padding: 10px;
}

.info-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: 12px;
}

.info-table td {
  border: 1px solid #ebeef5;
  color: #000;
  padding: 6px 8px;
  vertical-align: middle;
}

.label-cell {
  // background: #f5f7fa;
  text-align: center;
  white-space: nowrap;
}

.inline-fields {
  display: flex;
  align-items: center;
  gap: 6px;
}

.inline-fields span {
  white-space: nowrap;
}

.inline-fields :deep(.el-input) {
  width: 70px;
}

:deep(.el-form-item) {
  margin-bottom: 0;

  .el-form-item__label {
    color: #000000;
    font-weight: 500;
  }
}
</style>
