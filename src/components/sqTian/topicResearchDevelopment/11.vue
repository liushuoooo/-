<template>
  <div class="page-container">
    <h3 class="pagetitle">人类遗传资源情况</h3>
    <el-form :model="formData" label-position="top">
      <el-row>
        <el-col :span="8">
          <div class="grid-content ep-bg-purple">
            <el-form-item prop="involvesanimalexperiment" label="是否涉及动物实验">
              <el-radio-group v-model="formData.involvesanimalexperiment" @change="handleAnyRadioChange" :disabled="props.isReadOnly">
                <el-radio :value="true" label="是"></el-radio>
                <el-radio :value="false" label="否"></el-radio>
              </el-radio-group>
            </el-form-item>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="grid-content ep-bg-purple-light">
            <el-form-item prop="involveshumansubjects" label="是否涉及以人为研究参与者和涉及人的生物医学科技活动">
              <el-radio-group v-model="formData.involveshumansubjects" @change="handleAnyRadioChange" :disabled="props.isReadOnly">
                <el-radio label="是" :value="true"></el-radio>
                <el-radio label="否" :value="false"></el-radio>
              </el-radio-group>
            </el-form-item>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="grid-content ep-bg-purple">
            <el-form-item prop="involvesgeneticresources" label="是否涉及人类遗传资源">
              <el-radio-group v-model="formData.involvesgeneticresources" @change="handleAnyRadioChange" :disabled="props.isReadOnly">
                <el-radio label="是" :value="true"></el-radio>
                <el-radio label="否" :value="false"></el-radio>
              </el-radio-group>
            </el-form-item>
          </div>
        </el-col>
      </el-row>
    </el-form>
    <div v-if="showTable">
      <h3 class="section-title">人类遗传资源情况表</h3>
      <el-form ref="formRef" :model="tableData5">
        <el-table :data="tableData5" :header-cell-style="{ color: 'rgba(0, 0, 0, 0.7)' }" border>
          <el-table-column type="index" width="60" label="序号" align="center" />
          <el-table-column
            v-for="item in tableConfig5"
            :key="item.prop"
            :label="item.label"
            :prop="item.prop"
            :min-width="item.minWidth"
            align="center">
            <template #default="scope">
              <div v-if="item.prop === '涉及内容' && scope.row.活动种类 == '采集'">
                <el-form-item
                  class="cj-sj"
                  :prop="`${scope.$index}.涉及内容.checkbox`"
                  label="拟采集信息 ( 请至少选择一项 )"
                  label-position="top"
                  :rules="[
                    {
                      type: 'array',
                      required: true,
                      message: '请至少选择一项',
                      trigger: 'change'
                    }
                  ]">
                  <el-checkbox-group v-model="scope.row[item.prop].checkbox" :disabled="props.isReadOnly">
                    <div v-for="option in item.options" :key="option" class="checkbox-item">
                      <el-checkbox :label="option" :value="option" :disabled="props.isReadOnly">{{ option }}</el-checkbox>
                    </div>
                  </el-checkbox-group>
                </el-form-item>
                <el-form-item
                  :prop="`${scope.$index}.涉及内容.拟采集种类`"
                  label="拟采集种类"
                  label-position="top"
                  :rules="[
                    {
                      required: true,
                      message: '请输入拟采集种类',
                      trigger: 'blur'
                    }
                  ]">
                  <el-input v-model="scope.row[item.prop].拟采集种类" placeholder="请输入拟采集种类" :disabled="props.isReadOnly" />
                </el-form-item>
                <el-form-item
                  :prop="`${scope.$index}.涉及内容.拟采集数量`"
                  label="拟采集数量"
                  label-position="top"
                  :rules="[
                    {
                      required: true,
                      message: '请输入拟采集数量',
                      trigger: 'change'
                    }
                  ]">
                  <el-input-number v-model="scope.row[item.prop].拟采集数量" :min="0" :precision="0" :step="1" :disabled="props.isReadOnly" />
                </el-form-item>
              </div>
              <div
                v-if="
                  item.prop === '涉及内容' &&
                  (scope.row.活动种类 == '保藏' || scope.row.活动种类 == '出境' || scope.row.活动种类 == '信息对外提供或开放使用')
                ">
                <template v-if="scope.row.活动种类 == '保藏'">
                  <el-form-item
                    :prop="scope.$index + '.涉及内容.材料保藏地点'"
                    label="材料保藏地点"
                    label-position="top"
                    :rules="[
                      {
                        required: true,
                        message: '请输入材料保藏地点',
                        trigger: 'blur'
                      }
                    ]">
                    <el-input v-model="scope.row.涉及内容.材料保藏地点" placeholder="请输入材料保藏地点" :disabled="props.isReadOnly" />
                  </el-form-item>
                  <el-form-item
                    :prop="scope.$index + '.涉及内容.材料保藏设施（设备）'"
                    label="材料保藏设施（设备）"
                    label-position="top"
                    :rules="[
                      {
                        required: true,
                        message: '请输入材料保藏设施（设备）',
                        trigger: 'blur'
                      }
                    ]">
                    <el-input v-model="scope.row.涉及内容['材料保藏设施（设备）']" placeholder="请输入材料保藏设施（设备）" :disabled="props.isReadOnly" />
                  </el-form-item>
                  <el-form-item
                    :prop="scope.$index + '.涉及内容.信息保藏平台'"
                    label="信息保藏平台"
                    label-position="top"
                    :rules="[
                      {
                        required: true,
                        message: '请输入信息保藏平台',
                        trigger: 'blur'
                      }
                    ]">
                    <el-input v-model="scope.row.涉及内容.信息保藏平台" placeholder="请输入信息保藏平台" :disabled="props.isReadOnly" />
                  </el-form-item>
                  <el-form-item
                    :prop="scope.$index + '.涉及内容.拟保藏种类'"
                    label="拟保藏种类"
                    label-position="top"
                    :rules="[
                      {
                        required: true,
                        message: '请输入拟保藏种类',
                        trigger: 'blur'
                      }
                    ]">
                    <el-input v-model="scope.row.涉及内容.拟保藏种类" placeholder="请输入拟保藏种类" :disabled="props.isReadOnly" />
                  </el-form-item>
                  <el-form-item
                    :prop="scope.$index + '.涉及内容.拟保藏数量'"
                    label="拟保藏数量"
                    label-position="top"
                    :rules="[
                      {
                        required: true,
                        message: '请输入拟保藏数量',
                        trigger: 'change'
                      }
                    ]">
                    <el-input-number v-model="scope.row.涉及内容.拟保藏数量" :min="0" :precision="0" :step="1" :disabled="props.isReadOnly" />
                  </el-form-item>
                </template>
                <template v-if="scope.row.活动种类 == '出境'">
                  <el-form-item
                    :prop="scope.$index + '.涉及内容.境外合作方'"
                    label="境外合作方"
                    label-position="top"
                    :rules="[
                      {
                        required: true,
                        message: '请输入境外合作方',
                        trigger: 'blur'
                      }
                    ]">
                    <el-input v-model="scope.row.涉及内容.境外合作方" placeholder="请输入境外合作方" :disabled="props.isReadOnly" />
                  </el-form-item>
                  <el-form-item
                    :prop="scope.$index + '.涉及内容.出境用途'"
                    label="出境用途"
                    label-position="top"
                    :rules="[
                      {
                        required: true,
                        message: '请输入出境用途',
                        trigger: 'blur'
                      }
                    ]">
                    <el-input v-model="scope.row.涉及内容.出境用途" placeholder="请输入出境用途" :disabled="props.isReadOnly" />
                  </el-form-item>
                  <el-form-item
                    :prop="scope.$index + '.涉及内容.拟使用种类'"
                    label="拟使用种类"
                    label-position="top"
                    :rules="[
                      {
                        required: true,
                        message: '请输入拟使用种类',
                        trigger: 'blur'
                      }
                    ]">
                    <el-input v-model="scope.row.涉及内容.拟使用种类" placeholder="请输入拟使用种类" :disabled="props.isReadOnly" />
                  </el-form-item>
                  <el-form-item
                    :prop="scope.$index + '.涉及内容.拟使用数量'"
                    label="拟使用数量"
                    label-position="top"
                    :rules="[
                      {
                        required: true,
                        message: '请输入拟使用数量',
                        trigger: 'change'
                      }
                    ]">
                    <el-input-number v-model="scope.row.涉及内容.拟使用数量" :min="0" :step="1" :disabled="props.isReadOnly" />
                  </el-form-item>
                </template>
                <template v-if="scope.row.活动种类 == '信息对外提供或开放使用'">
                  <el-form-item
                    :prop="scope.$index + '.涉及内容.外方单位名称'"
                    label="外方单位名称"
                    label-position="top"
                    :rules="[
                      {
                        required: true,
                        message: '请输入外方单位名称',
                        trigger: 'blur'
                      }
                    ]">
                    <el-input v-model="scope.row.涉及内容.外方单位名称" placeholder="请输入外方单位名称" :disabled="props.isReadOnly" />
                  </el-form-item>
                  <el-form-item
                    :prop="scope.$index + '.涉及内容.合作研究目的'"
                    label="合作研究目的"
                    label-position="top"
                    :rules="[
                      {
                        required: true,
                        message: '请输入合作研究目的',
                        trigger: 'blur'
                      }
                    ]">
                    <el-input v-model="scope.row.涉及内容.合作研究目的" placeholder="请输入合作研究目的" :disabled="props.isReadOnly" />
                  </el-form-item>
                  <el-form-item
                    :prop="scope.$index + '.涉及内容.来源'"
                    label="来源"
                    label-position="top"
                    :rules="[{ required: true, message: '请输入来源', trigger: 'blur' }]">
                    <el-input v-model="scope.row.涉及内容.来源" placeholder="请输入来源" :disabled="props.isReadOnly" />
                  </el-form-item>
                  <el-form-item
                    :prop="scope.$index + '.涉及内容.拟使用种类'"
                    label="拟使用种类"
                    label-position="top"
                    :rules="[
                      {
                        required: true,
                        message: '请输入拟使用种类',
                        trigger: 'blur'
                      }
                    ]">
                    <el-input v-model="scope.row.涉及内容.拟使用种类" placeholder="请输入拟使用种类" :disabled="props.isReadOnly" />
                  </el-form-item>
                  <el-form-item
                    :prop="scope.$index + '.涉及内容.拟使用数量'"
                    label="拟使用数量"
                    label-position="top"
                    :rules="[
                      {
                        required: true,
                        message: '请输入拟使用数量',
                        trigger: 'change'
                      }
                    ]">
                    <el-input-number v-model="scope.row.涉及内容.拟使用数量" :min="0" :precision="0" :step="1" :disabled="props.isReadOnly" />
                  </el-form-item>
                </template>
              </div>
              <div
                v-if="
                  item.prop === '涉及内容' &&
                  (scope.row.活动种类 == '国际合作(行政许可)' || scope.row.活动种类 == '国际合作(备案)' || scope.row.活动种类 == '利用')
                ">
                <el-form-item
                  class="qita-sj"
                  :prop="`${scope.$index}.涉及内容.checkbox`"
                  label="拟使用信息 ( 请至少选择一项 )"
                  label-position="top"
                  :rules="[
                    {
                      type: 'array',
                      required: true,
                      message: '请至少选择一项',
                      trigger: 'change'
                    }
                  ]">
                  <el-checkbox-group v-model="scope.row[item.prop].checkbox" :disabled="props.isReadOnly">
                    <div v-for="option in item.options2" :key="option" class="checkbox-item">
                      <el-checkbox :label="option" :value="option" :disabled="props.isReadOnly">{{ option }}</el-checkbox>
                    </div>
                  </el-checkbox-group>
                </el-form-item>
                <el-form-item
                  :prop="`${scope.$index}.涉及内容.拟使用种类`"
                  label="拟使用种类"
                  label-position="top"
                  :rules="[
                    {
                      required: true,
                      message: '请输入拟使用种类',
                      trigger: 'blur'
                    }
                  ]">
                  <el-input v-model="scope.row[item.prop].拟使用种类" placeholder="请输入拟使用种类" :disabled="props.isReadOnly" />
                </el-form-item>
                <el-form-item
                  :prop="`${scope.$index}.涉及内容.拟使用数量`"
                  label="拟使用数量"
                  label-position="top"
                  :rules="[
                    {
                      required: true,
                      message: '请输入拟使用数量',
                      trigger: 'change'
                    }
                  ]">
                  <el-input-number v-model="scope.row[item.prop].拟使用数量" :min="0" :precision="0" :step="1" :disabled="props.isReadOnly" />
                </el-form-item>
              </div>
              <div v-if="item.input && item.prop !== '备注'">
                <el-form-item
                  :prop="`${scope.$index}.${item.prop}`"
                  :rules="[
                    {
                      required: true,
                      message: `请输入${item.label}`,
                      trigger: 'blur'
                    }
                  ]">
                  <el-input v-model="scope.row[item.prop]" :placeholder="`请输入${item.label}`" :disabled="props.isReadOnly" />
                </el-form-item>
              </div>
              <div v-if="item.prop === '备注'">
                <el-input v-model="scope.row[item.prop]" :placeholder="`请输入${item.label}`" :disabled="props.isReadOnly" />
              </div>
              <div v-if="item.prop == '批准备案时间'">
                <el-form-item :prop="`${scope.$index}.批准备案时间`" :rules="[{ required: true, message: '请选择日期', trigger: 'change' }]">
                  <el-date-picker
                    v-model="scope.row['批准备案时间']"
                    :disabled-date="pickerOptions"
                    type="date"
                    placeholder="请选择日期"
                    value-format="YYYY-MM-DD"
                    :disabled="props.isReadOnly" />
                </el-form-item>
                <el-form-item
                  :prop="`${scope.$index}.批准备案时间_pic`"
                  :rules="[
                    {
                      type: 'array',
                      required: true,
                      message: '请上传文件',
                      trigger: 'change'
                    }
                  ]">
                  <AppAttrsUploader
                    v-model="scope.row['批准备案时间_pic']"
                    :max-count="1"
                    file-format="pdf"
                    button-text="上传PDF"
                    :isRenLei="true"
                    :filetype="getFileTypeByActivity(scope.row.活动种类)"
                    :disabled="props.isReadOnly"
                    @change="() => handleFileUploadChange(scope.$index)"
                  />
                </el-form-item>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div style="margin-top: 10px; font-size: 14px; color: black">
        注：1.本表格所涉及人类遗传资源包括人类遗传资源材料和人类遗传资源信息。<br />
        2.如涉及审批或备案，请将审批（备案）通知书扫描上传。<br />
        3.项目实施过程中如涉及采集、保藏、国际合作、出境、数据对外提供或开放使用，须按照《人类遗传资源管理条例》报中国人类遗传资源管理办公室审批或备案。
      </div>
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
import { ElMessage } from 'element-plus'
import AppAttrsUploader from '@/components/AppAttrsUploader.vue'
import { api3, api11 } from '@/api/sqs_tian'
let props = defineProps({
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
const formData = ref({
  involvesanimalexperiment: false,
  involveshumansubjects: false,
  involvesgeneticresources: false
})
const tableConfig5 = [
  {
    prop: '活动种类',
    label: '活动种类',
    minWidth: '60'
  },
  {
    prop: '涉及内容',
    label: '涉及内容',
    options: [
      '重要遗传家系',
      '特定地区人类遗传资源',
      '科技部规定数量的人类遗传资源（累积500人以上）',
      '罕见病',
      '具有显著性差异的特殊体质或生理特征的人群'
    ],
    options2: ['生物技术研究开发活动', '开展临床试验'],
    minWidth: '240'
  },
  {
    prop: '具体项目名称',
    label: '具体项目名称',
    input: true,
    minWidth: '120'
  },
  {
    prop: '申请单位',
    label: '申请单位',
    input: true,
    minWidth: '100'
  },
  {
    prop: '批准备案时间',
    label: '批准/备案时间',
    minWidth: '140'
  },
  {
    prop: '人类遗传资源来源机构',
    label: '人类遗传资源来源机构',
    input: true,
    minWidth: '160'
  },
  {
    prop: '备注',
    label: '备注',
    input: true,
    minWidth: '100'
  }
]
const tableData5 = ref([
  {
    活动种类: '采集',
    涉及内容: { checkbox: [], 拟采集种类: '', 拟采集数量: null },
    具体项目名称: '',
    申请单位: '',
    批准备案时间: '',
    批准备案时间_pic: [],
    人类遗传资源来源机构: '',
    备注: ''
  },
  {
    活动种类: '保藏',
    涉及内容: {
      材料保藏地点: '',
      '材料保藏设施（设备）': '',
      信息保藏平台: '',
      拟保藏种类: '',
      拟保藏数量: null
    },
    具体项目名称: '',
    申请单位: '',
    批准备案时间: '',
    批准备案时间_pic: [],
    人类遗传资源来源机构: '',
    备注: ''
  },
  {
    活动种类: '利用',
    涉及内容: { checkbox: [], 拟使用种类: '', 拟使用数量: null },
    具体项目名称: '',
    申请单位: '',
    批准备案时间: '',
    批准备案时间_pic: [],
    人类遗传资源来源机构: '',
    备注: ''
  },
  {
    活动种类: '国际合作(行政许可)',
    涉及内容: { checkbox: [], 拟使用种类: '', 拟使用数量: null },
    具体项目名称: '',
    申请单位: '',
    批准备案时间: '',
    批准备案时间_pic: [],
    人类遗传资源来源机构: '',
    备注: ''
  },
  {
    活动种类: '国际合作(备案)',
    涉及内容: { checkbox: [], 拟使用种类: '', 拟使用数量: null },
    具体项目名称: '',
    申请单位: '',
    批准备案时间: '',
    批准备案时间_pic: [],
    人类遗传资源来源机构: '',
    备注: ''
  },
  {
    活动种类: '出境',
    涉及内容: {
      境外合作方: '',
      出境用途: '',
      拟使用种类: '',
      拟使用数量: null
    },
    具体项目名称: '',
    申请单位: '',
    批准备案时间: '',
    批准备案时间_pic: [],
    人类遗传资源来源机构: '',
    备注: ''
  },
  {
    活动种类: '信息对外提供或开放使用',
    涉及内容: {
      外方单位名称: '',
      合作研究目的: '',
      来源: '',
      拟使用种类: '',
      拟使用数量: null
    },
    具体项目名称: '',
    申请单位: '',
    批准备案时间: '',
    批准备案时间_pic: [],
    人类遗传资源来源机构: '',
    备注: ''
  }
])
let emit = defineEmits(['setData', 'close', 'dataChanged', 'dataSaved'])
let isTable = ref(true)
let formRef = ref(null)
const showTable = ref(false)

const formatDateFromBackend = (dateStr) => {
  if (!dateStr) return ''

  if (dateStr.includes('/')) {
    const datePart = dateStr.split(' ')[0]
    const [year, month, day] = datePart.split('/')
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
  }

  if (dateStr.match(/^\d{4}-\d{2}-\d{2}$/)) {
    return dateStr
  }

  try {
    const date = new Date(dateStr)
    if (!isNaN(date.getTime())) {
      return date.toISOString().split('T')[0]
    }
  } catch (e) {
    console.error('日期格式转换失败:', dateStr, e)
  }

  return dateStr
}
const close = () => {
  emit('close')
}
const convertCellDataToTableData = (cellData) => {
  if (!cellData || typeof cellData !== 'object') {
    return tableData5.value
  }
  const activityTypes = ['采集', '保藏', '利用', '国际合作(行政许可)', '国际合作(备案)', '出境', '信息对外提供或开放使用']

  const result = activityTypes.map((activityType, index) => {
    const row = {
      活动种类: activityType
    }

    // 处理附件数据 - 从fujian1到fujian7获取对应的附件
    const fujianFieldName = `fujian${index + 1}`
    const fujianMingchengFieldName = `fujianmingcheng${index + 1}`
    const fujianData = cellData[fujianFieldName] || ''
    const fujianMingcheng = cellData[fujianMingchengFieldName] || ''

    // 确保数据格式符合 AppAttrsUploader 的期望
    if (fujianData) {
      // 如果fujianData已经是正确格式的数组，直接使用
      if (Array.isArray(fujianData)) {
        row['批准备案时间_pic'] = fujianData
      } else {
        // 如果是字符串，转换为AppAttrsUploader期望的格式
        row['批准备案时间_pic'] = [
          {
            filename: fujianMingcheng || 'file.pdf',
            filedata: fujianData
          }
        ]
      }
    } else {
      row['批准备案时间_pic'] = []
    }

    if (activityType === '采集') {
      const checkboxOptions = [
        { label: '重要遗传家系', field: 'ycjiaxi1' },
        { label: '特定地区人类遗传资源', field: 'tediyichuan1' },
        { label: '科技部规定数量的人类遗传资源（累积500人以上）', field: 'guidingshuliang1' },
        { label: '罕见病', field: 'hanjianbing1' },
        { label: '具有显著性差异的特殊体质或生理特征的人群', field: 'teshutezheng1' }
      ]

      const checkbox = []
      checkboxOptions.forEach((option) => {
        if (cellData[option.field]) {
          checkbox.push(option.label)
        }
      })

      row['涉及内容'] = {
        checkbox: checkbox,
        拟采集种类: cellData['caijilei1'] || '',
        拟采集数量: cellData['caijishuliang1'] || null
      }
      row['具体项目名称'] = cellData['xiangmuming1'] || ''
      row['申请单位'] = cellData['shenqingdanwei1'] || ''
      row['批准备案时间'] = formatDateFromBackend(cellData['baoanshijian1'])
      row['人类遗传资源来源机构'] = cellData['laiyuanjigou1'] || ''
      row['备注'] = cellData['beizhu1'] || ''
    } else if (activityType === '保藏') {
      row['涉及内容'] = {
        材料保藏地点: cellData['baocangdidian2'] || '',
        '材料保藏设施（设备）': cellData['baocangshebei2'] || '',
        信息保藏平台: cellData['baocangpingtai2'] || '',
        拟保藏种类: cellData['baocanglei2'] || '',
        拟保藏数量: cellData['baocangshuliang2'] || null
      }
      row['具体项目名称'] = cellData['xiangmuming2'] || ''
      row['申请单位'] = cellData['shenqingdanwei2'] || ''
      row['批准备案时间'] = formatDateFromBackend(cellData['baoanshijian2'])
      row['人类遗传资源来源机构'] = cellData['laiyuanjigou2'] || ''
      row['备注'] = cellData['beizhu2'] || ''
    } else if (activityType === '利用') {
      const checkboxOptions = [
        { label: '生物技术研究开发活动', field: 'shengwujishu3' },
        { label: '开展临床试验', field: 'linchuangshiyan3' }
      ]

      const checkbox = []
      checkboxOptions.forEach((option) => {
        if (cellData[option.field]) {
          checkbox.push(option.label)
        }
      })

      row['涉及内容'] = {
        checkbox: checkbox,
        拟使用种类: cellData['shiyonglei3'] || '',
        拟使用数量: cellData['shiyongshuliang3'] || null
      }
      row['具体项目名称'] = cellData['xiangmuming3'] || ''
      row['申请单位'] = cellData['shenqingdanwei3'] || ''
      row['批准备案时间'] = formatDateFromBackend(cellData['baoanshijian3'])
      row['人类遗传资源来源机构'] = cellData['laiyuanjigou3'] || ''
      row['备注'] = cellData['beizhu3'] || ''
    } else if (activityType === '国际合作(行政许可)') {
      const checkboxOptions = [
        { label: '生物技术研究开发活动', field: 'shengwujishu4' },
        { label: '开展临床试验', field: 'linchuangshiyan4' }
      ]

      const checkbox = []
      checkboxOptions.forEach((option) => {
        if (cellData[option.field]) {
          checkbox.push(option.label)
        }
      })

      row['涉及内容'] = {
        checkbox: checkbox,
        拟使用种类: cellData['shiyonglei4'] || '',
        拟使用数量: cellData['shiyongshuliang4'] || null
      }
      row['具体项目名称'] = cellData['xiangmuming4'] || ''
      row['申请单位'] = cellData['shenqingdanwei4'] || ''
      row['批准备案时间'] = formatDateFromBackend(cellData['baoanshijian4'])
      row['人类遗传资源来源机构'] = cellData['laiyuanjigou4'] || ''
      row['备注'] = cellData['beizhu4'] || ''
    } else if (activityType === '国际合作(备案)') {
      const checkboxOptions = [
        { label: '生物技术研究开发活动', field: 'shengwujishu5' },
        { label: '开展临床试验', field: 'linchuangshiyan5' }
      ]

      const checkbox = []
      checkboxOptions.forEach((option) => {
        if (cellData[option.field]) {
          checkbox.push(option.label)
        }
      })

      row['涉及内容'] = {
        checkbox: checkbox,
        拟使用种类: cellData['shiyonglei5'] || '',
        拟使用数量: cellData['shiyongshuliang5'] || null
      }
      row['具体项目名称'] = cellData['xiangmuming5'] || ''
      row['申请单位'] = cellData['shenqingdanwei5'] || ''
      row['批准备案时间'] = formatDateFromBackend(cellData['baoanshijian5'])
      row['人类遗传资源来源机构'] = cellData['laiyuanjigou5'] || ''
      row['备注'] = cellData['beizhu5'] || ''
    } else if (activityType === '出境') {
      row['涉及内容'] = {
        境外合作方: cellData['jingwaihezuo6'] || '',
        出境用途: cellData['chujingyongtu6'] || '',
        拟使用种类: cellData['shiyonglei6'] || '',
        拟使用数量: cellData['shiyongshuliang6'] || null
      }
      row['具体项目名称'] = cellData['xiangmuming6'] || ''
      row['申请单位'] = cellData['shenqingdanwei6'] || ''
      row['批准备案时间'] = formatDateFromBackend(cellData['baoanshijian6'])
      row['人类遗传资源来源机构'] = cellData['laiyuanjigou6'] || ''
      row['备注'] = cellData['beizhu6'] || ''
    } else if (activityType === '信息对外提供或开放使用') {
      row['涉及内容'] = {
        外方单位名称: cellData['danweimingcheng7'] || '',
        合作研究目的: cellData['yanjiumudi7'] || '',
        来源: cellData['laiyuan7'] || '',
        拟使用种类: cellData['shiyonglei7'] || '',
        拟使用数量: cellData['shiyongshuliang7'] || null
      }
      row['具体项目名称'] = cellData['xiangmuming7'] || ''
      row['申请单位'] = cellData['shenqingdanwei7'] || ''
      row['批准备案时间'] = formatDateFromBackend(cellData['baoanshijian7'])
      row['人类遗传资源来源机构'] = cellData['laiyuanjigou7'] || ''
      row['备注'] = cellData['beizhu7'] || ''
    }

    return row
  })

  return result
}
const convertTableDataToCellData = (tableData) => {
  const result = {}

  tableData.forEach((row, index) => {
    const activityType = row['活动种类']
    const fujianFieldName = `fujian${index + 1}`

    if (activityType === '采集') {
      const checkboxOptions = [
        { label: '重要遗传家系', field: 'ycjiaxi1' },
        { label: '特定地区人类遗传资源', field: 'tediyichuan1' },
        { label: '科技部规定数量的人类遗传资源（累积500人以上）', field: 'guidingshuliang1' },
        { label: '罕见病', field: 'hanjianbing1' },
        { label: '具有显著性差异的特殊体质或生理特征的人群', field: 'teshutezheng1' }
      ]

      const selectedOptions = (row['涉及内容'] && row['涉及内容'].checkbox) || []
      checkboxOptions.forEach((option) => {
        result[option.field] = selectedOptions.includes(option.label)
      })

      result['caijilei1'] = (row['涉及内容'] && row['涉及内容'].拟采集种类) || ''
      result['caijishuliang1'] = (row['涉及内容'] && row['涉及内容'].拟采集数量) || null
      result['xiangmuming1'] = row['具体项目名称'] || ''
      result['shenqingdanwei1'] = row['申请单位'] || ''
      result['baoanshijian1'] = row['批准备案时间'] || ''
      result['laiyuanjigou1'] = row['人类遗传资源来源机构'] || ''
      result['beizhu1'] = row['备注'] || ''
    } else if (activityType === '保藏') {
      result['baocangdidian2'] = (row['涉及内容'] && row['涉及内容'].材料保藏地点) || ''
      result['baocangshebei2'] = (row['涉及内容'] && row['涉及内容']['材料保藏设施（设备）']) || ''
      result['baocangpingtai2'] = (row['涉及内容'] && row['涉及内容'].信息保藏平台) || ''
      result['baocanglei2'] = (row['涉及内容'] && row['涉及内容'].拟保藏种类) || ''
      result['baocangshuliang2'] = (row['涉及内容'] && row['涉及内容'].拟保藏数量) || null
      result['xiangmuming2'] = row['具体项目名称'] || ''
      result['shenqingdanwei2'] = row['申请单位'] || ''
      result['baoanshijian2'] = row['批准备案时间'] || ''
      result['laiyuanjigou2'] = row['人类遗传资源来源机构'] || ''
      result['beizhu2'] = row['备注'] || ''
    } else if (activityType === '出境') {
      result['jingwaihezuo6'] = (row['涉及内容'] && row['涉及内容'].境外合作方) || ''
      result['chujingyongtu6'] = (row['涉及内容'] && row['涉及内容'].出境用途) || ''
      result['shiyonglei6'] = (row['涉及内容'] && row['涉及内容'].拟使用种类) || ''
      result['shiyongshuliang6'] = (row['涉及内容'] && row['涉及内容'].拟使用数量) || null
      result['xiangmuming6'] = row['具体项目名称'] || ''
      result['shenqingdanwei6'] = row['申请单位'] || ''
      result['baoanshijian6'] = row['批准备案时间'] || ''
      result['laiyuanjigou6'] = row['人类遗传资源来源机构'] || ''
      result['beizhu6'] = row['备注'] || ''
    } else if (activityType === '信息对外提供或开放使用') {
      result['danweimingcheng7'] = (row['涉及内容'] && row['涉及内容'].外方单位名称) || ''
      result['yanjiumudi7'] = (row['涉及内容'] && row['涉及内容'].合作研究目的) || ''
      result['laiyuan7'] = (row['涉及内容'] && row['涉及内容'].来源) || ''
      result['shiyonglei7'] = (row['涉及内容'] && row['涉及内容'].拟使用种类) || ''
      result['shiyongshuliang7'] = (row['涉及内容'] && row['涉及内容'].拟使用数量) || null
      result['xiangmuming7'] = row['具体项目名称'] || ''
      result['shenqingdanwei7'] = row['申请单位'] || ''
      result['baoanshijian7'] = row['批准备案时间'] || ''
      result['laiyuanjigou7'] = row['人类遗传资源来源机构'] || ''
      result['beizhu7'] = row['备注'] || ''
    } else if (activityType === '利用') {
      const checkboxOptions = [
        { label: '生物技术研究开发活动', field: 'shengwujishu3' },
        { label: '开展临床试验', field: 'linchuangshiyan3' }
      ]

      const selectedOptions = (row['涉及内容'] && row['涉及内容'].checkbox) || []
      checkboxOptions.forEach((option) => {
        result[option.field] = selectedOptions.includes(option.label)
      })

      result['shiyonglei3'] = (row['涉及内容'] && row['涉及内容'].拟使用种类) || ''
      result['shiyongshuliang3'] = (row['涉及内容'] && row['涉及内容'].拟使用数量) || null
      result['xiangmuming3'] = row['具体项目名称'] || ''
      result['shenqingdanwei3'] = row['申请单位'] || ''
      result['baoanshijian3'] = row['批准备案时间'] || ''
      result['laiyuanjigou3'] = row['人类遗传资源来源机构'] || ''
      result['beizhu3'] = row['备注'] || ''
    } else if (activityType === '国际合作(行政许可)') {
      const checkboxOptions = [
        { label: '生物技术研究开发活动', field: 'shengwujishu4' },
        { label: '开展临床试验', field: 'linchuangshiyan4' }
      ]

      const selectedOptions = (row['涉及内容'] && row['涉及内容'].checkbox) || []
      checkboxOptions.forEach((option) => {
        result[option.field] = selectedOptions.includes(option.label)
      })

      result['shiyonglei4'] = (row['涉及内容'] && row['涉及内容'].拟使用种类) || ''
      result['shiyongshuliang4'] = (row['涉及内容'] && row['涉及内容'].拟使用数量) || null
      result['xiangmuming4'] = row['具体项目名称'] || ''
      result['shenqingdanwei4'] = row['申请单位'] || ''
      result['baoanshijian4'] = row['批准备案时间'] || ''
      result['laiyuanjigou4'] = row['人类遗传资源来源机构'] || ''
      result['beizhu4'] = row['备注'] || ''
    } else if (activityType === '国际合作(备案)') {
      const checkboxOptions = [
        { label: '生物技术研究开发活动', field: 'shengwujishu5' },
        { label: '开展临床试验', field: 'linchuangshiyan5' }
      ]

      const selectedOptions = (row['涉及内容'] && row['涉及内容'].checkbox) || []
      checkboxOptions.forEach((option) => {
        result[option.field] = selectedOptions.includes(option.label)
      })

      result['shiyonglei5'] = (row['涉及内容'] && row['涉及内容'].拟使用种类) || ''
      result['shiyongshuliang5'] = (row['涉及内容'] && row['涉及内容'].拟使用数量) || null
      result['xiangmuming5'] = row['具体项目名称'] || ''
      result['shenqingdanwei5'] = row['申请单位'] || ''
      result['baoanshijian5'] = row['批准备案时间'] || ''
      result['laiyuanjigou5'] = row['人类遗传资源来源机构'] || ''
      result['beizhu5'] = row['备注'] || ''
    }

    // 处理附件数据 - 使用fujian1到fujian7
    const fujianMingchengFieldName = `fujianmingcheng${index + 1}`
    if (row['批准备案时间_pic'] && row['批准备案时间_pic'].length > 0) {
      const fileData = row['批准备案时间_pic'][0]
      // 提取base64字符串，优先从filedata获取，其次从url获取
      result[fujianFieldName] = fileData.filedata || fileData.url || ''
      // 保存文件名
      result[fujianMingchengFieldName] = fileData.filename || ''
    } else {
      result[fujianFieldName] = ''
      result[fujianMingchengFieldName] = ''
    }
  })

  return { result }
}
const submit = async () => {
  if (props.isReadOnly) return
  try {
    // 如果三个单选框都是false，则不需要验证表单和传递表格数据
    if (!showTable.value) {
      let obj = {
        appid: props.appid,
        batchid: props.batchid,
        人类遗传资源情况表: {
          involvesanimalexperiment: formData.value.involvesanimalexperiment,
          involveshumansubjects: formData.value.involveshumansubjects,
          involvesgeneticresources: formData.value.involvesgeneticresources
        }
      }
      const res = await api11(obj)
      if (res.code === 200) {
        ElMessage.success('暂存成功')
        getData()
      } else {
        ElMessage.error('暂存失败')
      }
      return
    }

    const { result } = convertTableDataToCellData(tableData5.value)
    let obj = {
      appid: props.appid,
      batchid: props.batchid,
      人类遗传资源情况表: {
        involvesanimalexperiment: formData.value.involvesanimalexperiment,
        involveshumansubjects: formData.value.involveshumansubjects,
        involvesgeneticresources: formData.value.involvesgeneticresources,
        ...result
      }
    }
    const res = await api11(obj)
    if (res.code === 200) {
      ElMessage.success('暂存成功')
      getData()
    } else {
      ElMessage.error('暂存失败')
    }
  } catch (error) {
    console.error('表单验证失败:', error)
    return false
  }
}
const submit2 = async () => {
  if (props.isReadOnly) return
  try {
    // 如果三个单选框都是false，则不需要验证表单和传递表格数据
    if (!showTable.value) {
      let obj = {
        appid: props.appid,
        batchid: props.batchid,
        人类遗传资源情况表: {
          involvesanimalexperiment: formData.value.involvesanimalexperiment,
          involveshumansubjects: formData.value.involveshumansubjects,
          involvesgeneticresources: formData.value.involvesgeneticresources
        }
      }
      const res = await api11(obj)
      if (res.code === 200) {
        ElMessage.success('保存成功')
        getData()
      } else {
        ElMessage.error('保存失败')
      }
      return
    }

    await formRef.value.validate()
    const { result } = convertTableDataToCellData(tableData5.value)

    let obj = {
      appid: props.appid,
      batchid: props.batchid,
      人类遗传资源情况表: {
        involvesanimalexperiment: formData.value.involvesanimalexperiment,
        involveshumansubjects: formData.value.involveshumansubjects,
        involvesgeneticresources: formData.value.involvesgeneticresources,
        ...result
      }
    }
    const res = await api11(obj)
    if (res.code === 200) {
      ElMessage.success('保存成功')
      getData()
    } else {
      ElMessage.error('保存失败')
    }
  } catch (error) {
    const firstErrorField = document.querySelector('.el-form-item.is-error')
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }
}
const pickerOptions = (time) => {
  return time.getTime() > Date.now()
  // return
}

const handleAnyRadioChange = () => {
  if (props.isReadOnly) return
  updateShowTable()
}

const updateShowTable = () => {
  showTable.value = formData.value.involvesgeneticresources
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
  const { appHumangenetics } = res
  if (appHumangenetics) {
    const humanGeneticsData = appHumangenetics.人类遗传资源情况表 || appHumangenetics

    formData.value.involvesanimalexperiment = humanGeneticsData.involvesanimalexperiment || false
    formData.value.involveshumansubjects = humanGeneticsData.involveshumansubjects || false
    formData.value.involvesgeneticresources = humanGeneticsData.involvesgeneticresources || false
    isTable.value = humanGeneticsData.involvesgeneticresources
    updateShowTable()
    tableData5.value = convertCellDataToTableData(humanGeneticsData)
  }
}

const clearValidate = () => {
  if (formRef.value) {
    formRef.value.clearValidate()
  }
}

// 根据活动种类获取对应的 filetype 值
const getFileTypeByActivity = (activityType) => {
  const fileTypeMap = {
    采集: 7,
    保藏: 8,
    利用: 9,
    '国际合作(行政许可)': 10,
    '国际合作(备案)': 11,
    出境: 12,
    信息对外提供或开放使用: 13
  }
  return fileTypeMap[activityType] || 1
}

// 处理文件上传变化
const handleFileUploadChange = (rowIndex) => {
  // 文件上传后立即清除该字段的校验错误
  if (formRef.value) {
    formRef.value.clearValidate(`${rowIndex}.批准备案时间_pic`)
  }
}

defineExpose({
  clearValidate,
  submit
})
onMounted(() => {
  setData(props.projectData)

})
</script>

<style lang="scss" scoped>
:deep(.el-table) {
  .el-form-item__error {
    position: static;
  }

  .el-upload-list__item {
    width: 140px;
    height: 70px;
  }

  .el-upload--picture-card {
    width: 120px;
    height: 70px;

    .el-button {
      width: 100%;
    }
  }

  .el-form-item {
    margin-bottom: 16px;

    .el-form-item__content > div {
      width: 100%;

      .el-upload-list__item:hover {
        cursor: pointer;
      }
    }
  }

  .cj-sj .checkbox-item {
    text-align: left;
  }

  .qita-sj .el-checkbox-group {
    display: flex;
    justify-content: space-evenly;
  }

  // 确保上传组件居中显示
  // .el-form-item__content {
  //   display: flex;
  //   justify-content: center;
  //   align-items: center;
  //   flex-direction: column;

  //   > div {
  //     display: flex;
  //     justify-content: center;
  //     align-items: center;
  //     flex-direction: column;
  //   }

  //   .el-upload {
  //     display: flex;
  //     flex-direction: column;
  //     align-items: center;
  //   }

  //   .el-upload-list {
  //     display: flex;
  //     justify-content: center;
  //     align-items: center;
  //   }
  // }
}

.page-container {
  padding-bottom: 60px;
}
</style>
