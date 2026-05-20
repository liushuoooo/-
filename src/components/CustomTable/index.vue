<template>
  <el-table :data="tableData" :border="border" :style="style" :stripe="stripe" :show-summary="showSummary">
    <el-table-column v-if="showIndex" type="index" width="60" label="序号" :align="align" />
    <el-table-column
      v-for="(item, index) in tableConfig"
      :key="index"
      :label="item.label"
      :prop="item.prop"
      :width="item.width"
      :min-width="item.minWidth"
      :align="align"
      :fixed="item.fixed">
      <template #default="scope">
        <div v-if="item.slot == 'selectBatch'">
          <el-button type="primary" @click="handleAction('selectBatch')">选择批次</el-button>
        </div>
        <div v-else-if="item.slot == 'projectChangeRequest_projectChange'">
          <el-button size="small" @click="handleAction('tianxie', scope.row)">填写</el-button>
          <el-button size="small" @click="handleAction('chakan', scope.row)">查看</el-button>
          <el-button size="small" @click="handleAction('xiazai')">下载</el-button>
        </div>
        <div v-else-if="item.slot == 'projectChangeRequest_PDF'">
          <el-button size="small" @click="handleAction('pdftijiao')">PDF提交</el-button>
        </div>
        <div v-else-if="item.slot == 'projectChangeRequest_goBack'">
          <el-button size="small" @click="handleAction('tuihuiyuanyin', scope.row)">查看</el-button>
        </div>
        <div v-else-if="item.slot == 'checkAndAccept_book'">
          <el-button size="small" @click="handleAction('tianxie')">填写</el-button>
          <el-button size="small" @click="handleAction('chakan')">查看</el-button>
          <el-button size="small" @click="handleAction('xiazai', 'zhengshu')">下载</el-button>
        </div>
        <div v-else-if="item.slot == 'checkAndAccept_outline'">
          <el-button size="small" @click="handleAction('xiazai', 'dagang')">下载</el-button>
        </div>
        <div v-else-if="item.slot == 'checkAndAccept_fund'">
          <el-button size="small" @click="handleAction('zjtianxie')">填写</el-button>
          <el-button size="small" @click="handleAction('xiazai', 'zj')">下载</el-button>
        </div>
        <div v-else-if="item.slot == 'checkAndAccept_attachment'">
          <el-button size="small" @click="handleAction('xiazai', 'xjzq')">下载专区</el-button>
          <el-button size="small" @click="handleAction('shangchuan')">附件上传</el-button>
        </div>
        <div v-else-if="item.slot == 'checkAndAccept_operate'">
          <el-button size="small" @click="handleAction('tijiao')">提交</el-button>
        </div>
        <div v-else-if="item.slot == 'checkAndAccept_reason'">
          <el-button size="small" @click="handleAction('tuihuiyuanyin', scope.row)">查看</el-button>
        </div>
        <div v-else-if="item.slot == 'certificate_book'">
          <el-button size="small" @click="handleAction('tianxie')">填写</el-button>
          <el-button size="small" @click="handleAction('chakan')">查看</el-button>
          <el-button size="small" @click="handleAction('tijiao')">提交</el-button>
          <el-button size="small" @click="handleAction('xiazai', 'zhengshu')">下载</el-button>
        </div>
        <div v-else-if="item.slot == 'certificate_upload'">
          <el-button size="small" @click="handleAction('shangchuan', 'zhengshu')">证书上传</el-button>
        </div>
        <div v-else-if="item.slot == 'certificate_attachment'">
          <el-button size="small" @click="handleAction('shangchuan', 'fujian')">PDF文件上传</el-button>
          <el-button size="small" @click="handleAction('xiazai', 'fujian')">下载专区</el-button>
        </div>
        <div v-else-if="item.slot == 'certificate_goBack'">
          <el-button size="small" @click="handleAction('tuihuiyuanyin', scope.row)">查看</el-button>
        </div>
        <div v-else-if="item.slot == 'cz'">
          <el-button type="primary" link size="small" icon="edit" @click="handleAction('modify', scope.row, scope.$index)" :disabled="isReadOnly"
            >修改</el-button
          >
          <el-button type="danger" link size="small" icon="delete" @click="handleAction('sc', scope.row, scope.$index)" :disabled="isReadOnly"
            >删除</el-button
          >
        </div>
        <div v-else-if="item.slot == 'task_book_budget_breakdown_table'">
          <el-button type="primary" link size="small" icon="edit" @click="handleAction('modify', scope.row, scope.$index)" :disabled="isReadOnly"
            >修改</el-button
          >
        </div>
        <div v-else-if="item.slot == 'modify-only'">
          <el-button type="primary" link size="small" icon="edit" @click="handleAction('modify', scope.row, scope.$index)" :disabled="isReadOnly"
            >修改</el-button
          >
        </div>
        <div v-else-if="item.slot == 'applicationForMajorIndustrialProjects_2-cz'">
          <el-button size="small" @click="handleAction('applicationForMajorIndustrialProjects_2_xg', scope.row, 1)">修改</el-button>
        </div>
        <div v-else-if="item.slot == 'applicationForMajorIndustrialProjects_2_2-cz'">
          <el-button size="small" @click="handleAction('applicationForMajorIndustrialProjects_2_xg', scope.row, 2)">修改</el-button>
        </div>
        <div v-else-if="item.type == 'date'">
          <template v-if="pageType == 'platformperformance'">
            {{ scope.row[item.prop] }}
          </template>
          <template v-else>
            <el-date-picker v-model="scope.row[item.prop]" type="date" placeholder="选择日期" :disabled-date="pickerOptions" :disabled="!isInput" />
          </template>
        </div>
        <div v-else-if="item.type == 'select'">
          <el-select v-model="scope.row[item.prop]" placeholder="请选择">
            <el-option v-for="option in item.options" :key="option.value" :label="option.label" :value="option.value"></el-option>
          </el-select>
        </div>
        <div v-else-if="item.type == 'upload'">
          <Base64Uploader v-model="scope.row[item.prop]" :max-count="1" />
        </div>
        <template v-else-if="item.type == 'img'">
          <el-image
            v-for="(imgItem, index) in scope.row[item.prop]"
            :key="index"
            class="preview-image"
            style="width: 50px; height: 50px; cursor: pointer"
            fit="cover"
            :src="typeof imgItem === 'string' ? imgItem : imgItem.filedata"
            :preview-src-list="[typeof imgItem === 'string' ? imgItem : imgItem.filedata]"
            :preview-teleported="true"
            :hide-on-click-modal="true" />
        </template>
        <div v-else-if="item.type == 'input'">
          <template v-if="pageType == 'platformperformance'">
            <div>{{ scope.row[item.prop] }}</div>
          </template>
          <el-input v-else v-model="scope.row[item.prop]" :disabled="item.disabled || !isInput"></el-input>
        </div>
        <div v-else-if="item.type == 'inputNumber'">
          <template v-if="pageType == 'platformperformance'">
            {{ scope.row[item.prop] }}
          </template>
          <el-input-number
            v-else
            v-model="scope.row[item.prop]"
            :min="0"
            :precision="precisionFun(scope.row, item.prop)"
            :step="stepFun(scope.row, item.prop)"
            :disabled="item.disabled || !isInput"></el-input-number>
        </div>
        <div v-else-if="item.name == '经费预算表'">
          <el-input-number v-model="scope.row[item.prop]" :min="0" :precision="2" :step="0.1"></el-input-number>
        </div>
        <div v-else-if="item.formatter">
          {{ item.formatter(scope.row[item.prop]) }}
        </div>
        <div v-else-if="item.prop == '用户状态'">
          {{ scope.row.用户状态 }}
        </div>
        <div v-else-if="item.prop == '注册时间'">
          {{ scope.row.注册时间 }}
        </div>
        <div v-else>{{ scope.row[item.prop] }}</div>
      </template>
    </el-table-column>
  </el-table>
</template>
<script setup>
import { onMounted } from 'vue'
import Base64Uploader from '@/components/Base64Uploader.vue'

const prop = defineProps({
  border: {
    Type: Boolean,
    default: false
  },
  showSummary: {
    Type: Boolean,
    default: false
  },
  stripe: {
    Type: Boolean,
    default: false
  },
  align: {
    Type: String,
    default: 'center'
  },
  style: {
    Type: String
  },
  tableConfig: {
    Type: Array,
    required: true
  },
  tableData: {
    Type: Array,
    default: () => []
  },
  selection: {
    Type: Boolean,
    default: false
  },
  showIndex: {
    Type: Boolean,
    default: false
  },
  maxHeight: {
    Type: String,
    default: '500'
  },
  isInput: {
    Type: Boolean,
    default: true
  },
  isReadOnly: {
    Type: Boolean,
    default: false
  },
  pageType: {
    Type: String,
    default: ''
  }
})
const emit = defineEmits([
  'getUserData',
  'selectBatch',
  'modify',
  'tianxie',
  'zjtianxie',
  'chakan',
  'tijiao',
  'xiazai',
  'pdftijiao',
  'tuihuiyuanyin',
  'shangchuan',
  'sc'
])
const pickerOptions = (time) => {
  // const currentDate = new Date();
  // currentDate.setDate(currentDate.getDate() - 1);
  // return time.getTime() > currentDate;
  return time.getTime() > Date.now() - 8.64e7
}
const stepFun = (row, prop) => {
  return row.指标名称 === '横向到账经费(万元)' ||
    row.指标名称 === '企业研发投入增加额(万元)' ||
    prop == '合计' ||
    prop == '专项经费' ||
    prop == '间接经费' ||
    prop == '自筹经费'
    ? 0.1
    : 1
}
const precisionFun = (row, prop) => {
  return row.指标名称 === '横向到账经费(万元)' || row.指标名称 === '企业研发投入增加额(万元)' || prop == '项目经费' || prop == '合同金额'
    ? 2
    : prop == '合计' || prop == '专项经费' || prop == '间接经费' || prop == '自筹经费'
    ? 1
    : 0
}
const handleAction = (action, ...args) => {
  const actions = {
    selectBatch: () => {
      emit('selectBatch')
    },
    modify: () => {
      emit('modify', ...args)
    },
    tianxie: () => {
      emit('tianxie', ...args)
    },
    zjtianxie: () => {
      emit('zjtianxie', ...args)
    },
    chakan: () => {
      emit('chakan', ...args)
    },
    tijiao: () => {
      emit('tijiao', ...args)
    },
    xiazai: () => {
      emit('xiazai', ...args)
    },
    pdftijiao: () => {
      emit('pdftijiao', ...args)
    },
    sc: () => {
      emit('sc', ...args)
    },
    tuihuiyuanyin: () => {
      emit('tuihuiyuanyin', ...args)
    },
    shangchuan: () => {
      emit('shangchuan', ...args)
    }
  }
  const fn = actions[action]
  fn?.apply(null, fn.length > 0 ? args : [])
}
onMounted(() => {})
</script>

<style lang="scss" scoped></style>
