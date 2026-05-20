<template>
  <div class="page-container">
    <h3 class="pagetitle">绩效指标</h3>
    <div class="section-title">总体目标</div>

    <!-- 总体目标表单 - 竖向排列 -->
    <el-form ref="formRef1" :model="tableData7[0]" label-width="120px" class="goal-form">
      <el-form-item
        label="实施期目标"
        prop="实施期目标"
        style="width: 100%"
        :rules="[{ required: true, message: '请输入实施期目标', trigger: 'blur' }]">
        <el-input
          v-model="tableData7[0].实施期目标"
          type="textarea"
          :rows="3"
          placeholder="请输入实施期目标"
          :disabled="props.isReadOnly"
          @input="handleDataChange" />
      </el-form-item>

      <el-form-item label="第一年度目标" prop="第一年度目标">
        <el-input
          v-model="tableData7[0].第一年度目标"
          type="textarea"
          :rows="3"
          placeholder="请输入第一年度目标"
          :disabled="props.isReadOnly"
          @input="handleDataChange" />
      </el-form-item>

      <el-form-item label="第二年度目标" prop="第二年度目标">
        <el-input
          v-model="tableData7[0].第二年度目标"
          type="textarea"
          :rows="3"
          placeholder="请输入第二年度目标"
          :disabled="props.isReadOnly"
          @input="handleDataChange" />
      </el-form-item>

      <el-form-item label="第三年度目标" prop="第三年度目标">
        <el-input
          v-model="tableData7[0].第三年度目标"
          type="textarea"
          :rows="3"
          placeholder="请输入第三年度目标"
          :disabled="props.isReadOnly"
          @input="handleDataChange" />
      </el-form-item>
    </el-form>

    <div class="section-title">绩效指标</div>
    <div style="font-size: 13px; padding: 10px; font-weight: 600">
      {{ biaozhu }}
    </div>
    <el-table :data="tableData3" :header-cell-style="{ color: 'rgba(0, 0, 0, 0.7)' }" border>
      <el-table-column
        v-for="(item, index) in tableConfig4"
        :key="index"
        :label="item.label"
        :prop="item.prop"
        :width="item.width"
        :min-width="item.minWidth"
        align="center">
        <template #default="scope">
          <template v-if="item.prop === '指标名称'">
            <el-input
              v-if="isCustomIndicator(scope.row) && item.customizable"
              v-model="scope.row[item.prop]"
              :placeholder="'请输入指标名称'"
              @input="handleDataChange"
              :disabled="props.isReadOnly" />
            <span v-else>{{ scope.row[item.prop] }}</span>
          </template>
          <template v-else-if="item.type === 'input'">
            <el-input v-model="scope.row[item.prop]" :placeholder="`请输入${item.label}`" @input="handleDataChange" :disabled="props.isReadOnly" />
          </template>
          <template v-else-if="item.type === 'inputNumber'">
            <el-input-number
              v-model="scope.row[item.prop]"
              :min="0"
              :precision="0"
              :step="1"
              style="width: 100%"
              @input="handleDataChange"
              :disabled="props.isReadOnly" />
          </template>
          <template v-else>
            {{ scope.row[item.prop] }}
          </template>
        </template>
      </el-table-column>
    </el-table>
    <div class="add-custom-indicator" style="margin-top: 10px; display: flex; justify-content: flex-end; gap: 8px">
      <el-button type="primary" size="small" @click="addCustomIndicator" :disabled="customIndicatorCount >= 5 || props.isReadOnly">
        新增指标
      </el-button>
      <el-button type="danger" size="small" @click="deleteLastCustomIndicator" :disabled="customIndicatorCount <= 0 || props.isReadOnly">
        删除
      </el-button>
    </div>
    <div v-if="!props.isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit"> 暂存本页 </el-button>
      <el-button type="success" size="small" @click="submit2"> 提交本页 </el-button>
      <el-button plain size="small" @click="close"> 关闭 </el-button>
    </div>
    <div v-if="props.isReadOnly" class="pagefooter">
      <el-button size="small" @click="close"> 关闭 </el-button>
    </div>
  </div>
</template>
<script setup>
import { api3, api14 } from '@/api/sqs_tian'
import { ElMessage, ElMessageBox } from 'element-plus'
import { nextTick } from 'vue'

// 基础字段映射
const fieldMapping = {
  '发表学术论文(篇)': {
    具体指标说明: 'fabiaolunwendescription',
    指标数量: 'fabiaolunwenquantity',
    第一年度目标: 'fabiaolunwenfirstgoal',
    第二年度目标: 'fabiaolunwensecondgoal',
    第三年度目标: 'fabiaolunwenthirdgoal'
  },
  '出版著作(本)': {
    具体指标说明: 'chubanzhuzuodescription',
    指标数量: 'chubanzhuzuoquantity',
    第一年度目标: 'chubanzhuzuofirstgoal',
    第二年度目标: 'chubanzhuzuosecondgoal',
    第三年度目标: 'chubanzhuzuothirdgoal'
  },
  '成果转化数量(个)': {
    具体指标说明: 'chengguozhuanhuandescription',
    指标数量: 'chengguozhuanhuanquantity',
    第一年度目标: 'chengguozhuanhuanfirstgoal',
    第二年度目标: 'chengguozhuanhuansecondgoal',
    第三年度目标: 'chengguozhuanhuanthirdgoal'
  },
  '横向到账经费(万元)': {
    具体指标说明: 'hengxiangdaozhangdescription',
    指标数量: 'hengxiangdaozhangquantity',
    第一年度目标: 'hengxiangdaozhangfirstgoal',
    第二年度目标: 'hengxiangdaozhangsecondgoal',
    第三年度目标: 'hengxiangdaozhangthirdgoal'
  },
  '培养研究生(人)': {
    具体指标说明: 'peiyangyanjiushengdescription',
    指标数量: 'peiyangyanjiushengquantity',
    第一年度目标: 'peiyangyanjiushengfirstgoal',
    第二年度目标: 'peiyangyanjiushengsecondgoal',
    第三年度目标: 'peiyangyanjiushengthirdgoal'
  },
  '立项省级以上项目(项)': {
    具体指标说明: 'lixiangshengjidescription',
    指标数量: 'lixiangshengjiquantity',
    第一年度目标: 'lixiangshengjifirstgoal',
    第二年度目标: 'lixiangshengjisecondgoal',
    第三年度目标: 'lixiangshengjithirdgoal'
  },
  '获省级以上奖励(项)': {
    具体指标说明: 'huoshengjiyishangdescription',
    指标数量: 'huoshengjiyishangquantity',
    第一年度目标: 'huoshengjiyishangfirstgoal',
    第二年度目标: 'huoshengjiyishangsecondgoal',
    第三年度目标: 'huoshengjiyishangthirdgoal'
  },
  '制定企业/地方/行业/国家/国际标准(项)': {
    具体指标说明: 'zhidingbiaozhundescription',
    指标数量: 'zhidingbiaozhunquantity',
    第一年度目标: 'zhidingbiaozhunfirstgoal',
    第二年度目标: 'zhidingbiaozhunsecondgoal',
    第三年度目标: 'zhidingbiaozhunthirdgoal'
  },
  '用户使用报告/采纳证明(个)': {
    具体指标说明: 'yonghubaogaodescription',
    指标数量: 'yonghubaogaoquantity',
    第一年度目标: 'yonghubaogaofirstgoal',
    第二年度目标: 'yonghubaogaosecondgoal',
    第三年度目标: 'yonghubaogaothirdgoal'
  },
  '(申请/授权)知识产权(件)': {
    具体指标说明: 'zhishichanquandescription',
    指标数量: 'zhishichanquanquantity',
    第一年度目标: 'zhishichanquanfirstgoal',
    第二年度目标: 'zhishichanquansecondgoal',
    第三年度目标: 'zhishichanquanthirdgoal'
  },
  '撰写决策参考/调研/研究报告(件)': {
    具体指标说明: 'zuanxiebaogaodescription',
    指标数量: 'zuanxiebaogaoquantity',
    第一年度目标: 'zuanxiebaogaofirstgoal',
    第二年度目标: 'zuanxiebaogaosecondgoal',
    第三年度目标: 'zuanxiebaogaothirdgoal'
  },
  '获领导批示(件)': {
    具体指标说明: 'huolingdaopishidescription',
    指标数量: 'huolingdaopishiquantity',
    第一年度目标: 'huolingdaopishifirstgoal',
    第二年度目标: 'huolingdaopishisecondgoal',
    第三年度目标: 'huolingdaopishithirdgoal'
  },
  '形成相关新产品(件)': {
    具体指标说明: 'xingchengxinchanpindescription',
    指标数量: 'xingchengxinchanpinquantity',
    第一年度目标: 'xingchengxinchanpinfirstgoal',
    第二年度目标: 'xingchengxinchanpinsecondgoal',
    第三年度目标: 'xingchengxinchanpinthirdgoal'
  },
  '企业研发投入增加额(万元)': {
    具体指标说明: 'qiyeyanfadescription',
    指标数量: 'qiyeyanfaquantity',
    第一年度目标: 'qiyeyanfafirstgoal',
    第二年度目标: 'qiyeyanfasecondgoal',
    第三年度目标: 'qiyeyanfathirdgoal'
  },
  '软件著作权(个)': {
    具体指标说明: 'ruanjianzhuzuodescription',
    指标数量: 'ruanjianzhuzuoquantity',
    第一年度目标: 'ruanjianzhuzuofirstgoal',
    第二年度目标: 'ruanjianzhuzuosecondgoal',
    第三年度目标: 'ruanjianzhuzuothirdgoal'
  },
  '植物新品种(个)': {
    具体指标说明: 'zhiwuxinwuzhongdescription',
    指标数量: 'zhiwuxinwuzhongquantity',
    第一年度目标: 'zhiwuxinwuzhongfirstgoal',
    第二年度目标: 'zhiwuxinwuzhongsecondgoal',
    第三年度目标: 'zhiwuxinwuzhongthirdgoal'
  },
  '新技术/新产品/新工艺(个)': {
    具体指标说明: 'sanxindescription',
    指标数量: 'sanxinquantity',
    第一年度目标: 'sanxinfirstgoal',
    第二年度目标: 'sanxinsecondgoal',
    第三年度目标: 'sanxinthirdgoal'
  },
  '突破卡脖子技术难题(个)': {
    具体指标说明: 'kabozidescription',
    指标数量: 'kaboziquantity',
    第一年度目标: 'kabozifirstgoal',
    第二年度目标: 'kabozisecondgoal',
    第三年度目标: 'kabozithirdgoal'
  },
  '落地成果转化项目(项)': {
    具体指标说明: 'luandichengguodescription',
    指标数量: 'luandichengguoquantity',
    第一年度目标: 'luandichengguofirstgoal',
    第二年度目标: 'luandichengguosecondgoal',
    第三年度目标: 'luandichengguothirdgoal'
  },
  '打造创新应用场景(个)': {
    具体指标说明: 'chaunxinyingyongdescription',
    指标数量: 'chaunxinyingyongquantity',
    第一年度目标: 'chaunxinyingyongfirstgoal',
    第二年度目标: 'chaunxinyingyongsecondgoal',
    第三年度目标: 'chaunxinyingyongthirdgoal'
  }
}

// 预定义指标名称列表
const subjectNames = Object.keys(fieldMapping)

const props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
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
const biaozhu = computed(() => {
  return JSON.parse(localStorage.getItem('biaozhu'))
})

// 自定义指标计数
const customIndicatorCount = ref(0)
const tableData7 = ref([
  {
    实施期目标: '',
    第一年度目标: '',
    第二年度目标: '',
    第三年度目标: ''
  }
])
const tableData3 = ref([
  {
    指标名称: '发表学术论文(篇)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '出版著作（本）',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '成果转化数量(个)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '横向到账经费(万元)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '培养研究生(人)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '立项省级以上项目(项)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '获省级以上奖励(项)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '制定企业/地方/行业/国家/国际标准(项)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '用户使用报告/采纳证明(个)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '(申请/授权)知识产权(件)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '撰写决策参考/调研/研究报告(件)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '获领导批示(件)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '形成相关新产品(件)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '企业研发投入增加额(万元)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '软件著作权(个)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '植物新品种(个)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '新技术/新产品/新工艺(个)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '突破卡脖子技术难题(个)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '落地成果转化项目(项)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  },
  {
    指标名称: '打造创新应用场景(个)',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null
  }
])

const tableConfig4 = [
  {
    prop: '指标名称',
    label: '指标名称',
    type: 'input',
    customizable: true // 用于标识是否允许编辑指标名称
  },
  {
    prop: '具体指标说明',
    label: '具体指标说明',
    type: 'input'
  },
  {
    prop: '指标数量',
    label: '指标数量',
    type: 'inputNumber'
  },
  {
    prop: '第一年度目标',
    label: '第一年度目标',
    type: 'inputNumber'
  },
  {
    prop: '第二年度目标',
    label: '第二年度目标',
    type: 'inputNumber'
  },
  {
    prop: '第三年度目标',
    label: '第三年度目标',
    type: 'inputNumber'
  }
]

const emit = defineEmits(['setData', 'close', 'dataChanged', 'dataSaved'])
const formRef1 = ref(null)

const close = () => {
  emit('close')
}

// 判断是否为自定义指标
const isCustomIndicator = (row) => {
  return row.isCustom === true
}

// 新增自定义指标
const addCustomIndicator = () => {
  if (customIndicatorCount.value >= 5) {
    ElMessage.warning('最多只能新增5项自定义指标')
    return
  }

  const newIndicator = {
    指标名称: '',
    具体指标说明: '',
    指标数量: null,
    第一年度目标: null,
    第二年度目标: null,
    第三年度目标: null,
    isCustom: true // 标记为自定义指标
  }

  tableData3.value.push(newIndicator)
  customIndicatorCount.value++
}

// 删除最后一个自定义指标
const deleteLastCustomIndicator = async () => {
  try {
    await ElMessageBox.confirm(`确定要删除最后添加的自定义指标吗?`, '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    tableData3.value.splice(tableData3.value.length - 1, 1)
    customIndicatorCount.value--
  } catch {
    // 用户取消删除，不做任何操作
  }
}

// 更新自定义指标计数
const updateCustomIndicatorCount = () => {
  customIndicatorCount.value = tableData3.value.filter((item) => isCustomIndicator(item)).length
}

const convertCellDataToTableData1 = (cellData) => {
  // 如果没有数据或者数据不是对象，则返回默认表格数据
  if (!cellData || typeof cellData !== 'object') {
    return [{}]
  }
  // 创建单行表格数据
  const result = [
    {
      实施期目标: cellData.shishiqigoal || '',
      第一年度目标: cellData.zongtifirstgoal || '',
      第二年度目标: cellData.zongtisecondgoal || '',
      第三年度目标: cellData.zongtiThirdrgoal || ''
    }
  ]
  return result
}

const convertCellDataToTableData2 = (cellData) => {
  if (!cellData || typeof cellData !== 'object') {
    return tableData3.value
  }

  // 先获取预定义指标的结果
  const result = subjectNames.map((subjectName) => {
    const row = {
      指标名称: subjectName,
      具体指标说明: '',
      指标数量: null,
      第一年度目标: null,
      第二年度目标: null,
      第三年度目标: null,
      isCustom: false // 标记为非自定义指标
    }
    // 为每一列填充数据
    if (fieldMapping[subjectName]) {
      row['具体指标说明'] = cellData[fieldMapping[subjectName]['具体指标说明']] || ''
      // 对于数值字段，null时设置为undefined，这样el-input-number会显示为空而不是0
      const quantity = cellData[fieldMapping[subjectName]['指标数量']]
      const firstGoal = cellData[fieldMapping[subjectName]['第一年度目标']]
      const secondGoal = cellData[fieldMapping[subjectName]['第二年度目标']]
      const thirdGoal = cellData[fieldMapping[subjectName]['第三年度目标']]

      row['指标数量'] = quantity !== null && quantity !== undefined ? quantity : null
      row['第一年度目标'] = firstGoal !== null && firstGoal !== undefined ? firstGoal : null
      row['第二年度目标'] = secondGoal !== null && secondGoal !== undefined ? secondGoal : null
      row['第三年度目标'] = thirdGoal !== null && thirdGoal !== undefined ? thirdGoal : null
    }

    return row
  })

  // 处理自定义指标
  if (cellData.morepi) {
    for (let i = 1; i <= 5; i++) {
      const customPrefix = `custom_indicator_${i}_`
      if (cellData.morepi[customPrefix + 'name']) {
        result.push({
          指标名称: cellData.morepi[customPrefix + 'name'],
          具体指标说明: cellData.morepi[customPrefix + 'description'] || '',
          指标数量:
            cellData.morepi[customPrefix + 'quantity'] !== null && cellData.morepi[customPrefix + 'quantity'] !== undefined
              ? Number(cellData.morepi[customPrefix + 'quantity'])
              : null,
          第一年度目标:
            cellData.morepi[customPrefix + 'firstgoal'] !== null && cellData.morepi[customPrefix + 'firstgoal'] !== undefined
              ? Number(cellData.morepi[customPrefix + 'firstgoal'])
              : null,
          第二年度目标:
            cellData.morepi[customPrefix + 'secondgoal'] !== null && cellData.morepi[customPrefix + 'secondgoal'] !== undefined
              ? Number(cellData.morepi[customPrefix + 'secondgoal'])
              : null,
          第三年度目标:
            cellData.morepi[customPrefix + 'thirdgoal'] !== null && cellData.morepi[customPrefix + 'thirdgoal'] !== undefined
              ? Number(cellData.morepi[customPrefix + 'thirdgoal'])
              : null,
          isCustom: true // 标记为自定义指标
        })
      }
    }
  }

  return result
}

const convertTableDataToCellData1 = (tableData) => {
  const result = {}
  tableData.forEach((row) => {
    result.shishiqigoal = row.实施期目标 || ''
    result.zongtifirstgoal = row.第一年度目标 || ''
    result.zongtisecondgoal = row.第二年度目标 || ''
    result.zongtiThirdrgoal = row.第三年度目标 || ''
  })
  return result
}

const convertTableDataToCellData2 = (tableData) => {
  // 首先初始化所有必需的字段为默认值
  const result = {
    morepi: {
      // 自定义指标字段初始化
      custom_indicator_1_name: '',
      custom_indicator_1_description: '',
      custom_indicator_1_quantity: null,
      custom_indicator_1_firstgoal: null,
      custom_indicator_1_secondgoal: null,
      custom_indicator_1_thirdgoal: null,
      custom_indicator_2_name: '',
      custom_indicator_2_description: '',
      custom_indicator_2_quantity: null,
      custom_indicator_2_firstgoal: null,
      custom_indicator_2_secondgoal: null,
      custom_indicator_2_thirdgoal: null,
      custom_indicator_3_name: '',
      custom_indicator_3_description: '',
      custom_indicator_3_quantity: null,
      custom_indicator_3_firstgoal: null,
      custom_indicator_3_secondgoal: null,
      custom_indicator_3_thirdgoal: null,
      custom_indicator_4_name: '',
      custom_indicator_4_description: '',
      custom_indicator_4_quantity: null,
      custom_indicator_4_firstgoal: null,
      custom_indicator_4_secondgoal: null,
      custom_indicator_4_thirdgoal: null,
      custom_indicator_5_name: '',
      custom_indicator_5_description: '',
      custom_indicator_5_quantity: null,
      custom_indicator_5_firstgoal: null,
      custom_indicator_5_secondgoal: null,
      custom_indicator_5_thirdgoal: null
    }
  }

  tableData.forEach((row) => {
    if (isCustomIndicator(row)) {
      // 处理自定义指标
      const customIndicators = tableData.filter((item) => isCustomIndicator(item))
      customIndicators.forEach((indicator, index) => {
        if (index < 5) {
          const prefix = `custom_indicator_${index + 1}_`
          result.morepi[prefix + 'name'] = indicator.指标名称
          result.morepi[prefix + 'description'] = indicator.具体指标说明 || ''
          result.morepi[prefix + 'quantity'] = indicator.指标数量 === undefined || indicator.指标数量 === '' ? null : Number(indicator.指标数量)
          result.morepi[prefix + 'firstgoal'] =
            indicator.第一年度目标 === undefined || indicator.第一年度目标 === '' ? null : Number(indicator.第一年度目标)
          result.morepi[prefix + 'secondgoal'] =
            indicator.第二年度目标 === undefined || indicator.第二年度目标 === '' ? null : Number(indicator.第二年度目标)
          result.morepi[prefix + 'thirdgoal'] =
            indicator.第三年度目标 === undefined || indicator.第三年度目标 === '' ? null : Number(indicator.第三年度目标)
        }
      })
    } else if (fieldMapping[row.指标名称]) {
      // 处理预定义指标
      Object.keys(fieldMapping[row.指标名称]).forEach((columnProp) => {
        const backendField = fieldMapping[row.指标名称][columnProp]
        if (columnProp === '指标数量' || columnProp === '第一年度目标' || columnProp === '第二年度目标' || columnProp === '第三年度目标') {
          // 对于数值字段，如果是undefined或空字符串，传null给后端
          const value = row[columnProp]
          if (value === undefined || value === '' || value === null) {
            result[backendField] = null
          } else {
            result[backendField] = Number(value)
          }
        } else {
          result[backendField] = row[columnProp] || ''
        }
      })
    }
  })
  return result
}

// 处理数据变化
const handleDataChange = () => {
  if (!isInitializing.value) {
    emit('dataChanged')
  }
}

// 初始化标志
const isInitializing = ref(true)

const submit = async () => {
  if (props.isReadOnly) return
  try {
    let obj = {
      appid: props.appid,
      batchid: props.batchid,
      ...convertTableDataToCellData1(tableData7.value),
      ...convertTableDataToCellData2(tableData3.value)
    }
    const res = await api14(obj)
    if (res.code === 200) {
      ElMessage.success('暂存成功')
      emit('dataSaved', 10) // 指定tab10清除状态
      getData()
    } else {
      ElMessage.error('暂存失败')
    }
  } catch (error) {
    return
  }
}

const submit2 = async () => {
  if (props.isReadOnly) return
  try {
    // 校验总体目标表单
    await formRef1.value?.validate()

    let obj = {
      appid: props.appid,
      batchid: props.batchid,
      ...convertTableDataToCellData1(tableData7.value),
      ...convertTableDataToCellData2(tableData3.value)
    }
    const res = await api14(obj)
    if (res.code === 200) {
      ElMessage.success('保存成功')
      emit('dataSaved', 10) // 指定tab10清除状态
      getData()
    } else {
      ElMessage.error('保存失败')
    }
  } catch (error) {
    console.error('表单验证失败:', error)
    ElMessage.error('请填写必填项')
  }
}

const getData = async () => {
  try {
    const res = await api3({ appid: props.appid })
    if (res.code === 200) {
      emit('setData', res.data)
    } else {
      ElMessage.error(res.Message)
    }
  } catch (error) {
    ElMessage.error('获取申请书数据失败')
  }
}

const setData = (res) => {
  isInitializing.value = true
  const { appPi, applicationArrayDto } = res
  if (appPi) {
    tableData7.value = convertCellDataToTableData1(appPi)

    // 处理自定义指标数据
    const dataWithMorepi = { ...appPi }

    // 如果applicationArrayDto中有morepi数据，合并到dataWithMorepi中
    if (applicationArrayDto && applicationArrayDto.morepi) {
      dataWithMorepi.morepi = applicationArrayDto.morepi
    }
    tableData3.value = convertCellDataToTableData2(dataWithMorepi)

    // 计算自定义指标数量
    updateCustomIndicatorCount()
  }

  // 数据设置完成后，延迟设置初始化标志为false
  nextTick(() => {
    setTimeout(() => {
      isInitializing.value = false
    }, 100)
  })
}

const clearValidate = () => {
  nextTick(() => {
    // 清除表单校验
    formRef1.value?.clearValidate()

    // 兜底清除DOM中的错误状态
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
  clearValidate,
  submit
})

watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      setData(newVal)
    }
  }
)

onMounted(() => {
  setData(props.projectData)
})
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}

.goal-form {
  margin-bottom: 30px;

  :deep(.el-form-item__label) {
    font-weight: 500;
    color: #303133;
  }

  :deep(.el-textarea__inner) {
    resize: vertical;
  }
}

.section-title {
  margin: 20px 0 15px 0;
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}
</style>
