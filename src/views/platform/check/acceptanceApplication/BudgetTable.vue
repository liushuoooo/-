<template>
  <table class="budget-table">
    <thead>
      <!-- 双行表头：有 children 时第一行为「合计/专项/自筹」，第二行为「预算/决算」 -->
      <tr>
        <th v-if="showIndex" rowspan="2" class="col-index">序号</th>
        <th v-for="(item, index) in tableConfig" :key="'h1-' + index"
          :colspan="item.children ? item.children.length : 1" :rowspan="item.children ? 1 : 2">
          {{ item.label }}
        </th>
      </tr>
      <tr>
        <template v-for="(item, index) in tableConfig" :key="'h2-' + index">
          <th v-for="(child, ci) in (item.children || [])" :key="'h2-' + index + '-' + ci" class="col-value">{{
            child.label }}</th>
        </template>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(row, rowIndex) in tableData" :key="rowIndex">
        <td v-if="showIndex" class="col-index">{{ rowIndex + 1 }}</td>
        <td v-for="(item, colIndex) in flatColumns" :key="colIndex" :style="getCellStyle(item, row)">
          <template v-if="item.prop === '预算科目名称'">
            {{ row[item.prop] }}
          </template>
          <template v-else-if="item.name === '经费预算表' && isTotalOnlyRow(row) && isNonTotalProp(item.prop)">
            /
          </template>
          <template v-else-if="item.name === '经费预算表'">
            <el-input-number v-if="!isReadOnly" v-model="row[item.prop]" :min="0" :precision="2" :step="0.1"
              :disabled="item.readonly" @change="handleInputChange(row)" />
            <template v-else>
              {{ row[item.prop] }}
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
        <th v-if="showIndex" class="col-index">合计</th>
        <td v-for="(item, index) in flatColumns" :key="index" class="col-value">
          {{ getSummary(item.prop) }}
        </td>
      </tr>
    </tfoot>
  </table>
</template>
<script setup>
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
  // 仅合计列可编辑的行，其他列显示 /
  totalOnlySubjectNames: {
    type: Array,
    default: () => []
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
const isTotalOnlyRow = (row) => {
  return props.totalOnlySubjectNames.includes(row?.预算科目名称)
}
const isNonTotalProp = (prop) => {
  return ['专项预算', '专项决算', '自筹预算', '自筹决算'].includes(prop)
}
const getCellStyle = (item, row) => {
  if (item.prop === '预算科目名称') {
    const name = row[item.prop]
    const pl = getSubjectIndent(name)
    return { textAlign: 'left', paddingLeft: pl ? `${8 + pl}px` : '8px' }
  }
  return { textAlign: 'center' }
}

// 辅助函数：根据简化名称查找表格行，支持完整格式的科目名称
const findItemBySubjectName = (simpleName) => {
  // 科目名称映射：完整格式 -> 简化格式
  const subjectMapping = {
    '一、经费支出': '经费支出',
    '(一) 直接经费': '直接经费',
    '1.设备费': '设备费',
    '其中: 购置设备费': '购置设备费',
    '2.业务费': '业务费',
    '3.劳务费': '劳务费',
    '(二) 间接费用': '间接费用',
    '其中: 绩效支出': '绩效支出',
    '二、经费来源': '经费来源',
    '1.省教育厅拨款': '省教育厅拨款',
    '2.自筹经费': '自筹经费来源'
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
const handleInputChange = (row) => {
  emit('dataChanged')
}
const budgetProps = ['合计预算', '合计决算', '专项预算', '专项决算', '自筹预算', '自筹决算']
const getSummary = (prop) => {
  if (!prop || !budgetProps.includes(prop)) return ''
  const direct = Number(findItemBySubjectName('直接经费')?.[prop] ?? 0)
  const indirect = Number(findItemBySubjectName('间接费用')?.[prop] ?? 0)
  const total = direct + indirect
  return total === 0 ? 0 : total.toFixed(2)
}

defineExpose({
  getSummary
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

  .col-value {
    text-align: center !important;
  }
}
</style>
