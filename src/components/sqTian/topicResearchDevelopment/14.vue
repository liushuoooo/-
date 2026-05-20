<script setup>
import { api3, api33 } from '@/api/sqs_tian'
import { ElMessage } from 'element-plus'

const props = defineProps({
  id: {
    type: Number,
    default: 0
  },
  appid: {
    type: Number,
    default: null
  },
  batchid: {
    type: Number,
    default: null
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['close', 'setReadOnly'])

const page1Result = ref([])
const page2Result = ref([])
const page3Result = ref([])
const page4Result = ref([])
const page5Result = ref([])
const page6Result = ref([])
const page7Result = ref([])
const page8Result = ref([])
const page9Result = ref([])
const page10Result = ref([])
const page11Result = ref([])
const page12Result = ref([])
const isShow1 = ref(false)
const isShow3 = ref(false)

// 各页面必填字段定义
// 第一页：项目基本信息（appSummary中的字段）
const page1Fields = ['name', 'leader', 'zipcode', 'relyuniversity', 'applicationdate']
// 第二页：项目情况（分为appBaseinfo和appDeclarerinfo两部分）
const page2BaseFields = ['expectedresults', 'plannedcompdate', 'keyword', 'subjectstype']
const page2ArrayFields = ['researchtype', 'expectedoutcome', 'relatedsubjects']
const page2DeclarerFields = [
  'nickName',
  'gender',
  'birthdate',
  'idnumber',
  'specialty',
  'degree',
  'educational',
  'protitle',
  'degreedate',
  'educationaldate',
  'curradminposition',
  'tel',
  'email',
  'relyplatform'
]
// 第三页和第四页不做必填校验
// 第五页：项目论证
const page5Fields = ['projectoverview', 'researchmeaning', 'homeabroadoverview', 'mainreferences']
// 第六页：项目论证-研究内容
const page6Fields = ['researchcontents', 'overallframework', 'researchobjective', 'expectedvalue', 'solvedproblems']
// 第七页：项目论证-研究基础和方案
const page7Fields = ['subtopics', 'workaccumulation', 'qualified', 'ideasmethods', 'innovationpoints']

// 第一页校验函数 - 检查appSummary和belongsubjects
const checkPage1Fields = (data) => {
  const missingFields = []
  const summaryData = data.appSummary || {}
  const belongsubjects = data.belongsubjects || []

  // 检查所属学科
  if (!belongsubjects || belongsubjects.length === 0) {
    missingFields.push('第一页项目情况:所属学科')
  }

  // 检查appSummary中的基本字段
  page1Fields.forEach((field) => {
    if (!summaryData[field] || summaryData[field] === '') {
      const fieldNameMap = {
        name: '项目名称',
        leader: '首席专家',
        zipcode: '邮政编码',
        relyuniversity: '依托学校',
        applicationdate: '申请日期'
      }
      missingFields.push(`第一页项目情况:${fieldNameMap[field]}`)
    }
  })

  return { isValid: missingFields.length === 0, missingFields }
}

// 第二页校验函数 - 检查appBaseinfo和appDeclarerinfo
const checkPage2Fields = (data) => {
  const missingFields = []
  const baseInfoData = data.appBaseinfo || {}
  const declarerData = data.appDeclarerinfo?.declarerinfo || {}
  const declarerInfo = data.appDeclarerinfo || {}
  const arrayData = data.applicationArrayDto || {}

  // 检查基本信息字段（appBaseinfo）
  page2BaseFields.forEach((field) => {
    const fieldValue = baseInfoData[field]
    if (!fieldValue || fieldValue === '') {
      const fieldNameMap = {
        expectedresults: '预期成果应用行业及领域',
        plannedcompdate: '计划完成时间',
        keyword: '关键词',
        subjectstype: '学科分类'
      }
      missingFields.push(`第二页项目情况:${fieldNameMap[field]}`)
    }
  })

  // 检查数组字段（applicationArrayDto）
  page2ArrayFields.forEach((field) => {
    const fieldValue = arrayData[field]
    if (field === 'researchtype' || field === 'expectedoutcome') {
      if (!fieldValue || (Array.isArray(fieldValue) && fieldValue.length === 0)) {
        const fieldNameMap = {
          researchtype: '研究类型',
          expectedoutcome: '预期成果形式'
        }
        missingFields.push(`第二页项目情况:${fieldNameMap[field]}`)
      }
    } else if (field === 'relatedsubjects') {
      if (!fieldValue || (Array.isArray(fieldValue) && fieldValue.length === 0)) {
        missingFields.push(`第二页项目情况:相关学科`)
      }
    }
  })

  // 检查申报人信息字段
  page2DeclarerFields.forEach((field) => {
    let fieldValue = null

    // 姓名字段特殊处理，从appDeclarerinfo.nickName获取
    if (field === 'nickName') {
      fieldValue = declarerInfo.nickName
    } else {
      // 其他字段从appDeclarerinfo.declarerinfo获取
      fieldValue = declarerData[field]
    }

    if (!fieldValue || fieldValue === '') {
      const fieldNameMap = {
        nickName: '姓名',
        gender: '性别',
        birthdate: '出生年月',
        idnumber: '证件号码',
        specialty: '专业领域',
        degree: '学位',
        educational: '学历',
        protitle: '职称',
        degreedate: '学位授予时间',
        educationaldate: '获得学历时间',
        curradminposition: '行政职务',
        tel: '联系电话',
        email: 'E-mail',
        relyplatform: '所依托的科研平台、重点学科名称'
      }
      missingFields.push(`第二页项目情况:${fieldNameMap[field] || field}`)
    }
  })

  return { isValid: missingFields.length === 0, missingFields }
}

// 第五页校验函数
const checkPage5Fields = (data) => {
  const missingFields = []
  const reasoningData = data.appReasoning || {}

  page5Fields.forEach((field) => {
    if (!reasoningData[field] || reasoningData[field] === '') {
      const fieldNameMap = {
        projectoverview: '项目概述',
        researchmeaning: '选题研究意义',
        homeabroadoverview: '国内外研究现状概述',
        mainreferences: '主要参考文献目录'
      }
      missingFields.push(`第五页:项目论证:${fieldNameMap[field]}`)
    }
  })

  return { isValid: missingFields.length === 0, missingFields }
}

// 第六页校验函数
const checkPage6Fields = (data) => {
  const missingFields = []
  const reasoningData = data.appReasoning || {}

  page6Fields.forEach((field) => {
    if (!reasoningData[field] || reasoningData[field] === '') {
      const fieldNameMap = {
        researchcontents: '研究主要内容',
        overallframework: '总体框架',
        researchobjective: '研究目标',
        expectedvalue: '预期价值',
        solvedproblems: '拟解决的关键问题及拟突破的重点难点'
      }
      missingFields.push(`第六页:研究内容:${fieldNameMap[field]}`)
    }
  })

  return { isValid: missingFields.length === 0, missingFields }
}

// 第七页校验函数
const checkPage7Fields = (data) => {
  const missingFields = []
  const reasoningData = data.appReasoning || {}

  page7Fields.forEach((field) => {
    if (!reasoningData[field] || reasoningData[field] === '') {
      const fieldNameMap = {
        subtopics: '子课题结构和主要内容',
        workaccumulation: '相关研究工作积累',
        qualified: '研究文献资料、数据准备情况及已具备的实验条件',
        ideasmethods: '研究思路和研究方法',
        innovationpoints: '项目创新点'
      }
      missingFields.push(`第七页:研究基础和方案:${fieldNameMap[field]}`)
    }
  })

  return { isValid: missingFields.length === 0, missingFields }
}

// 第八页校验函数 - 检查appReasoning中的年度研究计划字段
const checkPage8Fields = (data) => {
  const missingFields = []
  const reasoningData = data.appReasoning || {}

  // 检查年度研究计划的三个基本字段
  if (!reasoningData.expectedresults || reasoningData.expectedresults === '') {
    missingFields.push('预期研究成果及考核指标')
  }
  if (!reasoningData.undertakingunits || reasoningData.undertakingunits === '') {
    missingFields.push('承担单位合作单位任务分工')
  }
  if (!reasoningData.intellectual || reasoningData.intellectual === '') {
    missingFields.push('知识产权归属')
  }

  // 检查年度研究计划内容 - 从applicationArrayDto.yearplanobjectives获取
  const yearPlanData = data.applicationArrayDto?.yearplanobjectives || []
  if (yearPlanData.length > 0) {
    yearPlanData.forEach((subtopicPlans, index) => {
      if (Array.isArray(subtopicPlans)) {
        // 检查第一年度计划
        if (!subtopicPlans[0] || subtopicPlans[0] === '') {
          missingFields.push(`第${index + 1}个子课题:第一年度研究计划及目标`)
        }
        // 检查第二年度计划
        if (!subtopicPlans[1] || subtopicPlans[1] === '') {
          missingFields.push(`第${index + 1}个子课题:第二年度研究计划及目标`)
        }
        // 检查第三年度计划
        if (!subtopicPlans[2] || subtopicPlans[2] === '') {
          missingFields.push(`第${index + 1}个子课题:第三年度研究计划及目标`)
        }
      }
    })
  } else {
    // 如果有子课题但没有年度计划数据，检查是否有子课题
    const subtopics = data.appSubtopics || []
    if (subtopics.length > 0) {
      subtopics.forEach((_, index) => {
        missingFields.push(`第${index + 1}个子课题:第一年度研究计划及目标`)
        missingFields.push(`第${index + 1}个子课题:第二年度研究计划及目标`)
        missingFields.push(`第${index + 1}个子课题:第三年度研究计划及目标`)
      })
    }
  }

  return { isValid: missingFields.length === 0, missingFields }
}

// 第九页校验函数 - 检查appBudget中的经费字段和说明
const checkPage9Fields = (data) => {
  const missingFields = []
  const budgetData = data.appBudget || {}

  // 检查经费字段
  // if (!budgetData.departmentfunding || budgetData.departmentfunding === 0) {
  //   missingFields.push('申请省教育厅经费')
  // }
  if (budgetData.relyingunitsfunding === null || budgetData.relyingunitsfunding === undefined) {
    missingFields.push('依托单位支持经费')
  }
  if (budgetData.selffunding === null || budgetData.selffunding === undefined) {
    missingFields.push('承担人自筹经费')
  }
  // if (!budgetData.totalfunding || budgetData.totalfunding === 0) {
  //   missingFields.push('总经费')
  // }

  // 检查经费预算表 - 检查关键预算科目是否有数据
  // const hasAnyBudgetData = [
  //   'zhijiejingfeiall',
  //   'zhijiejingfeidepartment',
  //   'zhijiejingfeiother',
  //   'shebeifeiall',
  //   'shebeifeidepartment',
  //   'shebeifeiother',
  //   'yewufeiall',
  //   'yewufeidepartment',
  //   'yewufeiother',
  //   'laowufeiall',
  //   'laowufeidepartment',
  //   'laowufeiother'
  // ].some((field) => budgetData[field] >= 0 && budgetData[field] != null)

  // if (!hasAnyBudgetData) {
  //   missingFields.push('经费预算表至少需要填写一行数据')
  // }

  return { isValid: missingFields.length === 0, missingFields }
}

// 第十页校验函数 - 检查appPi
const checkPage10Fields = (data) => {
  const missingFields = []

  // 检查总体目标中的实施期目标
  const piData = data.appPi || {}
  if (!piData.shishiqigoal || piData.shishiqigoal === '') {
    missingFields.push('实施期目标')
  }

  // 根据用户要求，三个单选框不需要判断，移除相关校验

  return { isValid: missingFields.length === 0, missingFields }
}

// 第十一页校验函数 - 检查人类遗传资源情况表
const checkPage11Fields = (data) => {
  const missingFields = []
  const humanGeneticsData = data.appHumangenetics?.人类遗传资源情况表 || data.appHumangenetics || {}

  // 检查是否需要显示表格（任意一个单选框为true时需要填写表格）
  const shouldShowTable = humanGeneticsData.involvesgeneticresources

  if (shouldShowTable) {
    // 如果需要显示表格，检查表格数据的完整性
    // 检查每种活动类型的数据完整性
    const activityTypes = [
      {
        name: '采集',
        requiredFields: ['xiangmuming1', 'shenqingdanwei1', 'baoanshijian1', 'laiyuanjigou1'],
        optionalFields: [
          'ycjiaxi1',
          'tediyichuan1',
          'guidingshuliang1',
          'hanjianbing1',
          'teshutezheng1',
          'caijilei1',
          'caijishuliang1',
          'beizhu1',
          'fujian1'
        ],
        checkBoxes: ['ycjiaxi1', 'tediyichuan1', 'guidingshuliang1', 'hanjianbing1', 'teshutezheng1']
      },
      {
        name: '保藏',
        requiredFields: ['xiangmuming2', 'shenqingdanwei2', 'baoanshijian2', 'laiyuanjigou2'],
        optionalFields: ['baocangdidian2', 'baocangshebei2', 'baocangpingtai2', 'baocanglei2', 'baocangshuliang2', 'beizhu2', 'fujian2']
      },
      {
        name: '利用',
        requiredFields: ['xiangmuming3', 'shenqingdanwei3', 'baoanshijian3', 'laiyuanjigou3'],
        optionalFields: ['shengwujishu3', 'linchuangshiyan3', 'shiyonglei3', 'shiyongshuliang3', 'beizhu3', 'fujian3'],
        checkBoxes: ['shengwujishu3', 'linchuangshiyan3']
      },
      {
        name: '国际合作(行政许可)',
        requiredFields: ['xiangmuming4', 'shenqingdanwei4', 'baoanshijian4', 'laiyuanjigou4'],
        optionalFields: ['shengwujishu4', 'linchuangshiyan4', 'shiyonglei4', 'shiyongshuliang4', 'beizhu4', 'fujian4'],
        checkBoxes: ['shengwujishu4', 'linchuangshiyan4']
      },
      {
        name: '国际合作(备案)',
        requiredFields: ['xiangmuming5', 'shenqingdanwei5', 'baoanshijian5', 'laiyuanjigou5'],
        optionalFields: ['shengwujishu5', 'linchuangshiyan5', 'shiyonglei5', 'shiyongshuliang5', 'beizhu5', 'fujian5'],
        checkBoxes: ['shengwujishu5', 'linchuangshiyan5']
      },
      {
        name: '出境',
        requiredFields: ['xiangmuming6', 'shenqingdanwei6', 'baoanshijian6', 'laiyuanjigou6'],
        optionalFields: ['jingwaihezuo6', 'chujingyongtu6', 'shiyonglei6', 'shiyongshuliang6', 'beizhu6', 'fujian6']
      },
      {
        name: '信息对外提供或开放使用',
        requiredFields: ['xiangmuming7', 'shenqingdanwei7', 'baoanshijian7', 'laiyuanjigou7'],
        optionalFields: ['danweimingcheng7', 'yanjiumudi7', 'laiyuan7', 'shiyonglei7', 'shiyongshuliang7', 'beizhu7', 'fujian7']
      }
    ]

    let hasValidTableData = false
    let hasIncompleteData = false

    activityTypes.forEach((activity) => {
      // 检查该活动类型是否有任何数据
      const allFields = [...activity.requiredFields, ...activity.optionalFields]
      const hasAnyData = allFields.some((field) => {
        const value = humanGeneticsData[field]
        return value !== undefined && value !== null && value !== '' && value !== false
      })

      if (hasAnyData) {
        hasValidTableData = true

        // 如果有数据，检查必填字段是否完整
        const missingRequiredFields = activity.requiredFields.filter((field) => {
          const value = humanGeneticsData[field]
          return !value || value === ''
        })

        if (missingRequiredFields.length > 0) {
          hasIncompleteData = true
        }

        // 对于有复选框的活动类型，检查是否至少选择了一项
        if (activity.checkBoxes) {
          const hasCheckedBox = activity.checkBoxes.some((field) => humanGeneticsData[field] === true)
          if (!hasCheckedBox) {
            hasIncompleteData = true
          }
        }

        // 检查对应的附件是否上传（如果填写了批准/备案时间，就需要上传附件）
        const activityIndex = activityTypes.indexOf(activity) + 1
        const fujianField = `fujian${activityIndex}`
        const baoanshijianField = activity.requiredFields.find((field) => field.includes('baoanshijian'))

        if (baoanshijianField && humanGeneticsData[baoanshijianField]) {
          // 如果填写了批准/备案时间，检查是否上传了附件
          const fujianValue = humanGeneticsData[fujianField]
          if (!fujianValue || fujianValue === '') {
            hasIncompleteData = true
          }
        }
      }
    })

    if (!hasValidTableData) {
      missingFields.push('人类遗传资源情况表（至少需要填写一行数据）')
    } else if (hasIncompleteData) {
      missingFields.push('人类遗传资源情况表填写不完整')
    }
  }

  return { isValid: missingFields.length === 0, missingFields }
}

// 第十二页校验函数 - 检查项目承诺书PDF附件
const checkPage12Fields = (data) => {
  const missingFields = []
  const appAttrs = data.appAttrs || {}

  // 检查第12页的PDF附件（索引为13）
  if (!appAttrs[13] || !Array.isArray(appAttrs[13]) || appAttrs[13].length === 0) {
    missingFields.push('第十二页:项目承诺书PDF文件')
  }

  return { isValid: missingFields.length === 0, missingFields }
}

// 完整性检查
const submit = async () => {
  if (props.isReadOnly) return
  try {
    const res = await api3({ appid: props.appid })
    if (res.code !== 200) {
      ElMessage.error(res.message)
      return
    }
    const data = res.data
    const allMissingFields = []

    // 执行各页面校验（去掉第三页和第四页）
    const page1Check = checkPage1Fields(data)
    const page2Check = checkPage2Fields(data)
    // 第三页和第四页不做必填校验
    const page5Check = checkPage5Fields(data)
    const page6Check = checkPage6Fields(data)
    const page7Check = checkPage7Fields(data)
    const page8Check = checkPage8Fields(data)
    const page9Check = checkPage9Fields(data)
    const page10Check = checkPage10Fields(data)
    const page11Check = checkPage11Fields(data)
    const page12Check = checkPage12Fields(data)

    // 保存各页面校验结果
    page1Result.value = page1Check.missingFields
    page2Result.value = page2Check.missingFields
    page3Result.value = [] // 第三页不校验
    page4Result.value = [] // 第四页不校验
    page5Result.value = page5Check.missingFields
    page6Result.value = page6Check.missingFields
    page7Result.value = page7Check.missingFields
    page8Result.value = page8Check.missingFields
    page9Result.value = page9Check.missingFields
    page10Result.value = page10Check.missingFields
    page11Result.value = page11Check.missingFields
    page12Result.value = page12Check.missingFields

    allMissingFields.push(
      ...page1Check.missingFields,
      ...page2Check.missingFields,
      // 不包含第三页和第四页
      ...page5Check.missingFields,
      ...page6Check.missingFields,
      ...page7Check.missingFields,
      ...page8Check.missingFields,
      ...page9Check.missingFields,
      ...page10Check.missingFields,
      ...page11Check.missingFields,
      ...page12Check.missingFields
    )

    if (allMissingFields.length === 0) {
      ElMessage.success('全部填写完成')
      isShow1.value = true
      // 启用提交按钮
      const submitBtn = document.querySelector('el-button[type="success"]')
      if (submitBtn) {
        submitBtn.disabled = false
      }
    }
    // else {
    //   isShow.value = true
    //   ElMessage.warning(`发现 ${allMissingFields.length} 个必填项未填写，请完善后再提交`)
    // }
  } catch (error) {
    console.error(error)
    ElMessage.error('检查失败，请重试')
  }
}

const submit1 = async () => {
  try {
    const res = await api33({ appid: props.appid })
    if (res.code === 200) {
      ElMessage.success('您已经完成信息填写确认')
      isShow1.value = false
      isShow3.value = true
      // 触发全局只读状态
      emit('setReadOnly', true)
    } else {
      ElMessage.error('提交失败')
    }
  } catch (error) {
    console.error(error)
    ElMessage.error('提交失败，请重试')
  }
}

const close = () => {
  emit('close')
}

const clearValidate = () => {
  nextTick(() => {
    const errorFields = document.querySelectorAll('.el-form-item.is-error')
    errorFields.forEach((field) => {
      field.classList.remove('is-error')
    })
    const errorMessages = document.querySelectorAll('.el-form-item__error')
    errorMessages.forEach((message) => {
      message.remove()
    })
  })
}

defineExpose({
  clearValidate
})
</script>
<style lang="scss" scoped>
.page-container {
  padding-bottom: 80px;
  /* 为底部悬浮按钮预留空间 */
}

.scroll-container {
  display: flex;
  flex-wrap: wrap;
  margin: 10px 0;
  padding: 10px;
  font-size: 12px;
  width: 100%;
  min-height: 60vh;
  height: 100%;
  overflow-y: auto;
  display: flex;
  border: 2px solid #ebeef5;
  > div:not(:last-child) {
    margin-right: 20px;
  }
}
</style>

<template>
  <div class="page-container">
    <h3 class="pagetitle">校验并提交申报</h3>
    <div v-if="!isShow3">
      <el-button type="primary" size="small" class="text-align: center" @click="submit" :disabled="props.isReadOnly">开始完整性检查</el-button>
      <el-button type="danger" size="small" class="text-align: center" @click="submit1" :disabled="!isShow1 || props.isReadOnly"
        >确认信息完整</el-button
      >
    </div>
    <div v-if="!isShow3" :class="[isReadOnly ? 'scroll-container-readonly' : 'scroll-container']">
      <!-- 第一页项目情况缺失项 -->
      <div v-if="page1Result.length > 0">
        <h3 style="color: #e6a23c; text-align: left; margin: 10px 0 5px 0">第一页项目情况缺失项：</h3>
        <div v-for="(value, key) in page1Result" :key="value">
          <div style="color: #333; text-align: left; margin-left: 20px; margin: 3px 0">
            {{ value.replace(/^第.*?页.*?:/, '') }}
          </div>
        </div>
      </div>

      <!-- 第二页项目情况缺失项 -->
      <div v-if="page2Result.length > 0">
        <h3 style="color: #e6a23c; text-align: left; margin: 10px 0 5px 0">第二页项目情况缺失项：</h3>
        <div v-for="(value, key) in page2Result" :key="value">
          <div style="color: #333; text-align: left; margin-left: 20px; margin: 3px 0">
            {{ value.replace(/^第.*?页.*?:/, '') }}
          </div>
        </div>
      </div>

      <!-- 第五页项目论证缺失项 -->
      <div v-if="page5Result.length > 0">
        <h3 style="color: #e6a23c; text-align: left; margin: 10px 0 5px 0">第五页项目论证缺失项：</h3>
        <div v-for="(value, key) in page5Result" :key="value">
          <div style="color: #333; text-align: left; margin-left: 20px; margin: 3px 0">
            {{ value.replace(/^第.*?页.*?:/, '') }}
          </div>
        </div>
      </div>

      <!-- 第六页研究内容缺失项 -->
      <div v-if="page6Result.length > 0">
        <h3 style="color: #e6a23c; text-align: left; margin: 10px 0 5px 0">第六页研究内容缺失项：</h3>
        <div v-for="(value, key) in page6Result" :key="value">
          <div style="color: #333; text-align: left; margin-left: 20px; margin: 3px 0">
            {{ value.replace(/^第.*?页.*?:/, '') }}
          </div>
        </div>
      </div>

      <!-- 第七页研究基础和方案缺失项 -->
      <div v-if="page7Result.length > 0">
        <h3 style="color: #e6a23c; text-align: left; margin: 10px 0 5px 0">第七页研究基础和方案缺失项：</h3>
        <div v-for="(value, key) in page7Result" :key="value">
          <div style="color: #333; text-align: left; margin-left: 20px; margin: 3px 0">
            {{ value.replace(/^第.*?页.*?:/, '') }}
          </div>
        </div>
      </div>

      <!-- 第八页申请经费缺失项 -->
      <div v-if="page8Result.length > 0">
        <h3 style="color: #e6a23c; text-align: left; margin: 10px 0 5px 0">第八页申请经费缺失项：</h3>
        <div v-for="(value, key) in page8Result" :key="value">
          <div style="color: #333; text-align: left; margin-left: 20px; margin: 3px 0">
            {{ value.replace(/^第.*?页.*?:/, '') }}
          </div>
        </div>
      </div>

      <!-- 第九页项目经费预算缺失项 -->
      <div v-if="page9Result.length > 0">
        <h3 style="color: #e6a23c; text-align: left; margin: 10px 0 5px 0">第九页项目经费预算缺失项：</h3>
        <div v-for="(value, key) in page9Result" :key="value">
          <div style="color: #333; text-align: left; margin-left: 20px; margin: 3px 0">
            {{ value.replace(/^第.*?页.*?:/, '') }}
          </div>
        </div>
      </div>

      <!-- 第十页缺失项 -->
      <div v-if="page10Result.length > 0">
        <h3 style="color: #e6a23c; text-align: left; margin: 10px 0 5px 0">第十页缺失项：</h3>
        <div v-for="(value, key) in page10Result" :key="value">
          <div style="color: #333; text-align: left; margin-left: 20px; margin: 3px 0">
            {{ value.replace(/^第.*?页.*?:/, '') }}
          </div>
        </div>
      </div>

      <!-- 第十一页人类遗传资源情况缺失项 -->
      <div v-if="page11Result.length > 0">
        <h3 style="color: #e6a23c; text-align: left; margin: 10px 0 5px 0">第十一页人类遗传资源情况缺失项：</h3>
        <div v-for="(value, key) in page11Result" :key="value">
          <div style="color: #333; text-align: left; margin-left: 20px; margin: 3px 0">
            {{ value.replace(/^第.*?页.*?:/, '') }}
          </div>
        </div>
      </div>

      <!-- 第十二页项目承诺书缺失项 -->
      <div v-if="page12Result.length > 0">
        <h3 style="color: #e6a23c; text-align: left; margin: 10px 0 5px 0">第十二页项目承诺书缺失项：</h3>
        <div v-for="(value, key) in page12Result" :key="value">
          <div style="color: #333; text-align: left; margin-left: 20px; margin: 3px 0">
            {{ value.replace(/^第.*?页.*?:/, '') }}
          </div>
        </div>
      </div>

      <!-- 完成状态提示 -->
      <div
        v-if="
          isShow1 &&
          !page1Result.length &&
          !page2Result.length &&
          !page5Result.length &&
          !page6Result.length &&
          !page7Result.length &&
          !page8Result.length &&
          !page9Result.length &&
          !page10Result.length &&
          !page11Result.length &&
          !page12Result.length
        ">
        <div style="text-align: center; color: #67c23a; font-size: 18px; font-weight: bold; margin: 20px 0">
          ✅ 所有必填项已填写完成，可以提交申报！
        </div>
      </div>
    </div>
    <div class="pagefooter">
      <el-button plain size="small" @click="close"> 关闭 </el-button>
    </div>
    <div v-if="isShow3" style="text-align: center; font-size: 20px; font-weight: bold">
      <el-result icon="success" title="填写确认" sub-title="您已经完成所有必填项的填写确认，请前往列表页进行提交"></el-result>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.page-container {
  padding-bottom: 80px;
  /* 为底部悬浮按钮预留空间 */
}

.scroll-container {
  display: flex;
  flex-wrap: wrap;
  margin: 10px 0;
  padding: 10px;
  font-size: 12px;
  width: 100%;
  min-height: 60vh;
  height: 100%;
  overflow-y: auto;
  display: flex;
  border: 2px solid #ebeef5;
  > div:not(:last-child) {
    margin-right: 20px;
  }
}
.scroll-container-readonly {
  margin: 10px 0;
  padding: 10px;
  font-size: 12px;
  width: 100%;
  min-height: 60vh;
  height: 100%;
  overflow-y: auto;
  display: flex;
  > div:not(:last-child) {
    margin-right: 20px;
  }
}
</style>
