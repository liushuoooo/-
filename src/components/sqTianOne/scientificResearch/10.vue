<template>
  <div class="page-container">
    <h3 class="pagetitle">人类遗传资源情况</h3>
    <el-descriptions size="small" border label-width="320px">
      <el-descriptions-item label="是否涉及动物实验">{{ formData.involvesanimalexperiment ? '是' : '否' }}</el-descriptions-item>
      <el-descriptions-item label="是否涉及以人为研究参与者和涉及人的生物医学科技活动">{{
        formData.involveshumansubjects ? '是' : '否'
      }}</el-descriptions-item>
      <el-descriptions-item label="是否涉及人类遗传资源">{{ formData.involvesgeneticresources ? '是' : '否' }}</el-descriptions-item>
    </el-descriptions>
    <div v-if="showTable">
      <h3 class="section-title">人类遗传资源情况表</h3>
      <el-table :data="tableData5" :header-cell-style="{ color: 'rgba(0, 0, 0, 0.7)' }" border>
        <el-table-column type="index" width="60" label="序号" align="center" />
        <el-table-column v-for="item in tableConfig5" :key="item.prop" :label="item.label" :prop="item.prop" :min-width="item.minWidth">
          <template #default="scope">
            <div v-if="item.prop === '涉及内容' && scope.row.活动种类 == '采集'">
              <span style="font-weight: bold; font-size: 14px">拟采集信息: </span>
              <span>{{ scope.row[item.prop].checkbox?.join(', ') }}</span>
              <br />
              <span style="font-weight: bold; font-size: 14px">拟采集种类: </span>
              <span>{{ scope.row[item.prop].拟采集种类 }}</span>
              <br />
              <span style="font-weight: bold; font-size: 14px">拟采集数量: </span>
              <span>{{ scope.row[item.prop].拟采集数量 }}</span>
            </div>
            <div
              v-if="
                item.prop === '涉及内容' &&
                (scope.row.活动种类 == '保藏' || scope.row.活动种类 == '出境' || scope.row.活动种类 == '信息对外提供或开放使用')
              ">
              <template v-if="scope.row.活动种类 == '保藏'">
                <span style="font-weight: bold; font-size: 14px">材料保藏地点: </span>
                <span>{{ scope.row.涉及内容.材料保藏地点 }}</span>
                <br />
                <span style="font-weight: bold; font-size: 14px">材料保藏设施（设备）: </span>
                <span>{{ scope.row.涉及内容['材料保藏设施（设备）'] }}</span>
                <br />
                <span style="font-weight: bold; font-size: 14px">信息保藏平台: </span>
                <span>{{ scope.row.涉及内容.信息保藏平台 }}</span>
                <br />
                <span style="font-weight: bold; font-size: 14px">拟保藏种类: </span>
                <br />
                <span style="font-weight: bold; font-size: 14px">拟保藏数量: </span>
                <span>{{ scope.row.涉及内容.拟保藏数量 }}</span>
                <br />
              </template>
              <template v-if="scope.row.活动种类 == '出境'">
                <span style="font-weight: bold; font-size: 14px">境外合作方: </span>
                <span>{{ scope.row.涉及内容.境外合作方 }}</span>
                <br />
                <span style="font-weight: bold; font-size: 14px">出境用途: </span>
                <span>{{ scope.row.涉及内容.出境用途 }}</span>
                <br />
                <span style="font-weight: bold; font-size: 14px">拟使用种类: </span>
                <span>{{ scope.row.涉及内容.拟使用种类 }}</span>
                <br />
                <span style="font-weight: bold; font-size: 14px">拟使用数量: </span>
                <span>{{ scope.row.涉及内容.拟使用数量 }}</span>
              </template>
              <template v-if="scope.row.活动种类 == '信息对外提供或开放使用'">
                <span style="font-weight: bold; font-size: 14px">外方单位名称: </span>
                <span>{{ scope.row.涉及内容.外方单位名称 }}</span>
                <br />
                <span style="font-weight: bold; font-size: 14px">合作研究目的: </span>
                <span>{{ scope.row.涉及内容.合作研究目的 }}</span>
                <br />
                <span style="font-weight: bold; font-size: 14px">来源: </span>
                <span>{{ scope.row.涉及内容.来源 }}</span>
                <br />
                <span style="font-weight: bold; font-size: 14px">拟使用种类: </span>
                <span>{{ scope.row.涉及内容.拟使用种类 }}</span>
                <br />
                <span style="font-weight: bold; font-size: 14px">拟使用数量: </span>
                <span>{{ scope.row.涉及内容.拟使用数量 }}</span>
              </template>
            </div>
            <div
              v-if="
                item.prop === '涉及内容' &&
                (scope.row.活动种类 == '国际合作(行政许可)' || scope.row.活动种类 == '国际合作(备案)' || scope.row.活动种类 == '利用')
              ">
              <span style="font-weight: bold; font-size: 14px">拟使用信息: </span>
              <span>{{ scope.row[item.prop].checkbox?.join(', ') }}</span>
              <br />
              <span style="font-weight: bold; font-size: 14px">拟使用种类: </span>
              <span>{{ scope.row[item.prop].拟使用种类 }}</span>
              <br />
              <span style="font-weight: bold; font-size: 14px">拟使用数量: </span>
              <span>{{ scope.row[item.prop].拟使用数量 }}</span>
            </div>
            <div v-if="item.input && item.prop !== '备注'">
              <p>{{ scope.row[item.prop] }}</p>
            </div>
            <div v-if="item.prop === '备注'">
              <p>{{ scope.row[item.prop] }}</p>
            </div>
            <div v-if="item.prop == '批准备案时间'">
              <p>{{ scope.row['批准备案时间'] }}</p>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup>
let props = defineProps({
  projectData: {
    type: Object,
    default: () => {}
  },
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

const updateShowTable = () => {
  showTable.value = formData.value.involveshumansubjects || formData.value.involvesgeneticresources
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
watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      setData(newVal)
    }
  }
)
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
}
.form-container {
  display: flex;
  flex-wrap: wrap;
  & > div {
    display: flex;
    &:not(:last-child) {
      min-width: 25%;
    }
    &:last-child {
      flex: 1;
    }
    .label {
      background-color: #f5f7fa;
      border: 1px solid #ebeef5;
      color: rgba(0, 0, 0, 0.7);
      padding: 10px;
      font-size: 12px;
      font-weight: 600;
      width: 100px;
      display: flex;
      align-items: center;
      justify-content: center;
      &:not(.onlabel) {
        border-top: none;
        border-left: none;
      }
    }
    .value {
      display: flex;
      align-items: center;
      flex: 1;
      padding: 5px;
      font-size: 12px;
      color: #303133;
      border: 1px solid #ebeef5;
      &:not(.onevalue) {
        border-left: none;
        border-top: none;
      }
    }
    .onevalue {
      border-left: none;
    }
  }
}
</style>
