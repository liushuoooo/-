<template>
  <table class="budget-table" v-if="!ps">
    <thead>
      <tr>
        <th v-if="showIndex" style="width: 60px">序号</th>
        <th v-for="(item, index) in tableConfig" :key="index" :style="{ width: item.width, minWidth: item.minWidth, fontSize: '12px' }">
          {{ item.label }}
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(row, rowIndex) in tableData" :key="rowIndex">
        <td v-if="showIndex" style="text-align: center">{{ rowIndex + 1 }}</td>
        <td v-for="(item, colIndex) in tableConfig" :key="colIndex" :style="{ textAlign: 'center' }">
          <template v-if="item.name === '经费预算表'">
            <!-- 总预算经费列为只读，显示后两列的和 -->
            <template v-if="item.prop === '总预算经费'">
              <el-input-number :model-value="calculateTotalBudget(row)" :min="0" :precision="2" disabled></el-input-number>
            </template>
            <!-- 其他列保持可编辑 -->
            <template v-else>
              <el-input-number
                v-model="row[item.prop]"
                :min="0"
                :precision="2"
                :step="0.1"
                :disabled="isReadOnly"
                @change="handleInputChange(row)"></el-input-number>
            </template>
          </template>
          <template v-else>
            {{ row[item.prop] }}
          </template>
        </td>
      </tr>
    </tbody>
    <tfoot v-if="showSummary">
      <tr>
        <th v-if="showIndex">合计</th>
        <td v-for="(item, index) in tableConfig" :key="index" :style="{ textAlign: 'center' }">
          {{ getSummary(item.prop) }}
        </td>
      </tr>
    </tfoot>
  </table>
  <table class="budget-table" v-else>
    <thead>
      <tr>
        <th v-if="showIndex" style="width: 60px">序号</th>
        <th v-for="(item, index) in tableConfig" :key="index" :style="{ width: item.width, minWidth: item.minWidth, fontSize: '12px' }">
          {{ item.label }}
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(row, rowIndex) in tableData" :key="rowIndex">
        <td v-if="showIndex" style="text-align: center">{{ rowIndex + 1 }}</td>
        <td v-for="(item, colIndex) in tableConfig" :key="colIndex" :style="{ textAlign: 'center' }">
          <template v-if="item.name === '经费预算表'">
            <!-- 总预算经费列为只读，显示后两列的和 -->
            <!-- <template v-if="item.prop === '总预算经费'">
              {{ calculateTotalBudget(row) }}
            </template> -->
            <!-- 其他列保持可编辑 -->
            <!-- <template > -->
            {{ row[item.prop] }}
            <!-- </template> -->
          </template>
          <template v-else>
            {{ row[item.prop] }}
          </template>
        </td>
      </tr>
    </tbody>
    <tfoot v-if="showSummary">
      <tr>
        <td v-if="showIndex">合计</td>
        <td v-for="(item, index) in tableConfig" :key="index" :style="{ textAlign: 'center' }">
          {{ getSummary(item.prop) }}
        </td>
      </tr>
    </tfoot>
  </table>
</template>
<script setup>
import { onMounted, watch } from 'vue'

const props = defineProps({
  showIndex: {
    type: Boolean,
    default: false
  },
  showSummary: {
    type: Boolean,
    default: false
  },
  tableConfig: {
    type: Array,
    required: true
  },
  tableData: {
    type: Array,
    default: () => []
  },
  isReadOnly: {
    type: Boolean,
    default: false
  },
  ps: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['dataChanged'])

// 辅助函数：根据简化名称查找表格行，支持完整格式的科目名称
const findItemBySubjectName = (simpleName) => {
  // 科目名称映射：完整格式 -> 简化格式
  const subjectMapping = {
    '(一) 直接经费': '直接经费',
    '1.设备费': '设备费',
    '其中: 购置设备费': '购置设备费',
    '2.业务费': '业务费',
    '3.劳务费': '劳务费',
    '(二) 间接费用': '间接费用',
    '其中: 绩效支出': '绩效支出'
  }

  // 先尝试直接匹配简化名称
  let item = props.tableData.find((item) => item.预算科目名称 === simpleName)

  // 如果没找到，尝试匹配完整格式
  if (!item) {
    for (const [fullName, shortName] of Object.entries(subjectMapping)) {
      if (shortName === simpleName) {
        item = props.tableData.find((item) => item.预算科目名称 === fullName)
        break
      }
    }
  }

  return item
}
function addFloat(a, b) {
  // 计算两个数的小数位数
  const decimalA = (a.toString().split('.')[1] || '').length
  const decimalB = (b.toString().split('.')[1] || '').length
  // 取最大小数位数，计算10的幂次
  const pow = Math.pow(10, Math.max(decimalA, decimalB))
  // 转整数相加，再转回小数
  return (a * pow + b * pow) / pow
}
// 计算单行的总预算经费（后两列的和）
const calculateTotalBudget = (row) => {
  const provincial = row['其中拟申请省教育厅资助']
  const other = row['其他']
  // 如果两个字段都为空或null，返回null
  if ((provincial === null || provincial === undefined || provincial === '') && (other === null || other === undefined || other === '')) {
    return null
  }
  const provincialNum = Number(provincial || 0)
  const otherNum = Number(other || 0)
  const total = addFloat(provincialNum, otherNum)
  return total
}

// 更新总预算经费
const updateTotalBudget = (row) => {
  const total = calculateTotalBudget(row)
  row['总预算经费'] = total
}

// 处理输入变化
const handleInputChange = (row) => {
  updateTotalBudget(row)
  // 触发数据变化事件
  emit('dataChanged')
}
const getSummary = (prop) => {
  if (!prop) return ''
  if (prop === '总预算经费') {
    // 只计算直接经费和间接经费的和
    const directCost = Number(findItemBySubjectName('直接经费')?.总预算经费 || 0)
    const indirectCost = Number(findItemBySubjectName('间接费用')?.总预算经费 || 0)
    const total = directCost + indirectCost
    return total === 0 ? 0 : total.toFixed(2)
  }
  if (prop === '其中拟申请省教育厅资助') {
    // 只计算直接经费和间接经费的和
    const directCost = Number(findItemBySubjectName('直接经费')?.[prop] || 0)
    const indirectCost = Number(findItemBySubjectName('间接费用')?.[prop] || 0)
    const total = directCost + indirectCost
    return total === 0 ? 0 : total.toFixed(2)
  }
  if (prop === '其他') {
    // 只计算直接经费和间接经费的和
    const directCost = Number(findItemBySubjectName('直接经费')?.[prop] || 0)
    const indirectCost = Number(findItemBySubjectName('间接费用')?.[prop] || 0)
    const total = directCost + indirectCost
    return total === 0 ? 0 : total.toFixed(2)
  }
  return ''
}
// 初始化所有行的总预算经费（不触发事件）
const initializeTotalBudgets = () => {
  props.tableData.forEach((row) => {
    const total = calculateTotalBudget(row)
    row['总预算经费'] = total
  })
}
defineExpose({
  getSummary
})
// 监听表格数据变化，自动更新总预算经费
watch(
  () => props.tableData,
  () => {
    initializeTotalBudgets()
  },
  { immediate: true }
)

onMounted(() => {
  initializeTotalBudgets()
})
</script>
<style lang="scss" scoped>
.budget-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;

  th,
  td {
    border: 1px solid #ebeef5;
    padding: 6px;
    font-size: 12px;
    color: #606266;
  }
  tbody td {
    color: black;
  }
  th {
    // background-color: #f5f7fa;
    font-weight: bold;
    text-align: center;
  }

  tbody tr:hover {
    background-color: #f5f7fa;
  }

  tfoot {
    background-color: #f5f7fa;
    font-weight: bold;

    td {
      border-top: 1px solid #dcdfe6;
    }
  }
}
</style>
