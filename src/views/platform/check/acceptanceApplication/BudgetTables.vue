<template>
  <table class="budget-table">
    <thead>
      <tr>
        <th class="col-index">序号</th>
        <th v-for="(item, index) in tableConfig" :key="index" :style="{ width: item.width, minWidth: item.minWidth }">
          {{ item.label }}
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(row, rowIndex) in tableData" :key="rowIndex">
        <td class="col-index">{{ rowIndex + 1 }}</td>
        <template v-if="row.预算科目名称 === '结余'">
          <td :style="getCellStyle(flatColumns[0], row)">{{ row.预算科目名称 }}</td>
          <td :colspan="flatColumns.length - 1" style="text-align: center">
            {{ row.预算经费 != null && row.预算经费 !== '' ? Number(row.预算经费).toFixed(2) : '—' }}
          </td>
        </template>
        <template v-else>
          <td v-for="(item, colIndex) in flatColumns" :key="colIndex" :style="getCellStyle(item, row)">
            <template v-if="item.name === '经费决算表'">
              <template v-if="isSummaryRow(row)">
                {{ row[item.prop] != null && row[item.prop] !== '' ? Number(row[item.prop]).toFixed(2) : '—' }}
              </template>
              <div v-else class="budget-cell-wrap" :class="{ 'has-error': getCellError(rowIndex, item.prop) }">
                <el-input-number v-if="!isReadOnly" v-model="row[item.prop]" :min="0" :precision="2" :step="0.1"
                  :disabled="item.readonly" @change="onJuesuanCellChange(rowIndex, item.prop)" />
                <template v-else>
                  {{ row[item.prop] }}
                </template>
                <transition name="el-zoom-in-top">
                  <div v-if="getCellError(rowIndex, item.prop)" class="budget-cell-error">此项为必填项</div>
                </transition>
              </div>
            </template>
            <template v-else>
              {{ row[item.prop] }}
            </template>
          </td>
        </template>
      </tr>
    </tbody>
  </table>
</template>
<script setup>
const props = defineProps({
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
  summarySubjectNames: {
    type: Array,
    default: () => []
  },
  tableValidationErrors: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['dataChanged'])
const flatColumns = computed(() => {
  return props.tableConfig.flatMap((item) => (item.children && item.children.length ? item.children : [item]))
})
const getSubjectIndent = (name) => {
  if (!name || typeof name !== 'string') return 0
  if (/^[一二三四五六七八九十]、/.test(name)) return 0
  if (/^[（(][一二三四五六七八九十一二]+[)）]/.test(name)) return 12
  if (/^\d+\./.test(name)) return 24
  if (/^其中:/.test(name)) return 36
  return 0
}
const getCellStyle = (item, row) => {
  if (item.prop === '预算科目名称') {
    const name = row[item.prop]
    const pl = getSubjectIndent(name)
    return { textAlign: 'left', paddingLeft: pl ? `${8 + pl}px` : '8px' }
  }
  return { textAlign: 'center' }
}
const isSummaryRow = (row) => props.summarySubjectNames.includes(row?.预算科目名称)
const getCellError = (rowIndex, prop) => props.tableValidationErrors[rowIndex]?.[prop] || ''
const onJuesuanCellChange = (rowIndex, prop) => emit('dataChanged', rowIndex, prop)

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
// 初始化所有行的总预算经费（不触发事件）
const initializeTotalBudgets = () => {
  props.tableData.forEach((row) => {
    const total = calculateTotalBudget(row)
    row['总预算经费'] = total
  })
}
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

    td,
    th {
      border-top: 1px solid #dcdfe6;
    }
  }

  .col-index {
    width: 56px;
    min-width: 56px;
    text-align: center !important;
  }
}

.budget-cell-wrap {
  position: relative;
}

.budget-cell-wrap .budget-cell-error {
  color: #f56c6c;
  font-size: 12px;
  line-height: 1;
  padding-top: 4px;
}

.budget-cell-wrap.has-error :deep(.el-input-number .el-input__wrapper) {
  box-shadow: 0 0 0 1px #f56c6c inset;
}
</style>
