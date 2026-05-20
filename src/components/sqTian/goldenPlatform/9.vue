<template>
  <div>
    <h3>九、</h3>
    <el-form :model="formData" label-position="top">
      <el-form-item prop="是否涉及动物实验" label="是否涉及动物实验">
        <el-radio-group v-model="formData['是否涉及动物实验']">
          <el-radio :value="true" label="是"></el-radio>
          <el-radio :value="false" label="否"></el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item
        prop="是否涉及以人为研究参与者和涉及人的生物医学科技活动"
        label="是否涉及以人为研究参与者和涉及人的生物医学科技活动"
      >
        <el-radio-group
          v-model="
            formData['是否涉及以人为研究参与者和涉及人的生物医学科技活动']
          "
        >
          <el-radio label="是" :value="true"></el-radio>
          <el-radio label="否" :value="false"></el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item prop="是否涉及人类遗传资源" label="是否涉及人类遗传资源">
        <el-radio-group
          v-model="formData['是否涉及人类遗传资源']"
          @change="handleRadioChange"
        >
          <el-radio label="是" :value="true"></el-radio>
          <el-radio label="否" :value="false"></el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <h3>人类遗传资源情况表</h3>
    <el-form ref="formRef" :model="tableData5" v-show="isTable">
      <el-table :data="tableData5" :header-cell-style="{ color: 'rgba(0, 0, 0, 0.7)' }" border>
        <el-table-column type="index" width="60" label="序号" align="center" />
        <el-table-column
          v-for="item in tableConfig5"
          :key="item.prop"
          :label="item.label"
          :prop="item.prop"
          :width="item.width"
          align="center"
        >
          <template #default="scope">
            <div
              v-if="item.prop === '涉及内容' && scope.row.活动种类 == '采集'"
            >
              <el-form-item
                :prop="`${scope.$index}.涉及内容.checkbox`"
                label="拟采集信息 ( 请至少选择一项 )"
                label-position="top"
                :rules="[
                  {
                    type: 'array',
                    required: true,
                    message: '请至少选择一项',
                    trigger: 'change',
                  },
                ]"
              >
                <el-checkbox-group v-model="scope.row[item.prop].checkbox">
                  <div
                    v-for="option in item.options"
                    :key="option"
                    class="checkbox-item"
                  >
                    <el-checkbox :label="option" :value="option">{{
                      option
                    }}</el-checkbox>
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
                    trigger: 'blur',
                  },
                ]"
              >
                <el-input
                  v-model="scope.row[item.prop].拟采集种类"
                  placeholder="请输入拟采集种类"
                />
              </el-form-item>
              <el-form-item
                :prop="`${scope.$index}.涉及内容.拟采集数量`"
                label="拟采集数量"
                label-position="top"
                :rules="[
                  {
                    required: true,
                    message: '请输入拟采集数量',
                    trigger: 'change',
                  },
                ]"
              >
                <el-input-number
                  v-model="scope.row[item.prop].拟采集数量"
                  :min="0"
                  :precision="0"
                  :step="1"
                />
              </el-form-item>
            </div>
            <div
              v-if="
                item.prop === '涉及内容' &&
                (scope.row.活动种类 == '保藏' ||
                  scope.row.活动种类 == '出境' ||
                  scope.row.活动种类 == '信息对外提供或开放使用')
              "
            >
              <template v-if="scope.row.活动种类 == '保藏'">
                <el-form-item
                  :prop="scope.$index + '.涉及内容.材料保藏地点'"
                  label="材料保藏地点"
                  label-position="top"
                  :rules="[
                    {
                      required: true,
                      message: '请输入材料保藏地点',
                      trigger: 'blur',
                    },
                  ]"
                >
                  <el-input
                    v-model="scope.row.涉及内容.材料保藏地点"
                    placeholder="请输入材料保藏地点"
                  />
                </el-form-item>
                <el-form-item
                  :prop="scope.$index + '.涉及内容.材料保藏设施（设备）'"
                  label="材料保藏设施（设备）"
                  label-position="top"
                  :rules="[
                    {
                      required: true,
                      message: '请输入材料保藏设施（设备）',
                      trigger: 'blur',
                    },
                  ]"
                >
                  <el-input
                    v-model="scope.row.涉及内容['材料保藏设施（设备）']"
                    placeholder="请输入材料保藏设施（设备）"
                  />
                </el-form-item>
                <el-form-item
                  :prop="scope.$index + '.涉及内容.信息保藏平台'"
                  label="信息保藏平台"
                  label-position="top"
                  :rules="[
                    {
                      required: true,
                      message: '请输入信息保藏平台',
                      trigger: 'blur',
                    },
                  ]"
                >
                  <el-input
                    v-model="scope.row.涉及内容.信息保藏平台"
                    placeholder="请输入信息保藏平台"
                  />
                </el-form-item>
                <el-form-item
                  :prop="scope.$index + '.涉及内容.拟保藏种类'"
                  label="拟保藏种类"
                  label-position="top"
                  :rules="[
                    {
                      required: true,
                      message: '请输入拟保藏种类',
                      trigger: 'blur',
                    },
                  ]"
                >
                  <el-input
                    v-model="scope.row.涉及内容.拟保藏种类"
                    placeholder="请输入拟保藏种类"
                  />
                </el-form-item>
                <el-form-item
                  :prop="scope.$index + '.涉及内容.拟保藏数量'"
                  label="拟保藏数量"
                  label-position="top"
                  :rules="[
                    {
                      required: true,
                      message: '请输入拟保藏数量',
                      trigger: 'change',
                    },
                  ]"
                >
                  <el-input-number
                    v-model="scope.row.涉及内容.拟保藏数量"
                    :min="0"
                    :precision="0"
                    :step="1"
                  />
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
                      trigger: 'blur',
                    },
                  ]"
                >
                  <el-input
                    v-model="scope.row.涉及内容.境外合作方"
                    placeholder="请输入境外合作方"
                  />
                </el-form-item>
                <el-form-item
                  :prop="scope.$index + '.涉及内容.出境用途'"
                  label="出境用途"
                  label-position="top"
                  :rules="[
                    {
                      required: true,
                      message: '请输入出境用途',
                      trigger: 'blur',
                    },
                  ]"
                >
                  <el-input
                    v-model="scope.row.涉及内容.出境用途"
                    placeholder="请输入出境用途"
                  />
                </el-form-item>
                <el-form-item
                  :prop="scope.$index + '.涉及内容.拟使用种类'"
                  label="拟使用种类"
                  label-position="top"
                  :rules="[
                    {
                      required: true,
                      message: '请输入拟使用种类',
                      trigger: 'blur',
                    },
                  ]"
                >
                  <el-input
                    v-model="scope.row.涉及内容.拟使用种类"
                    placeholder="请输入拟使用种类"
                  />
                </el-form-item>
                <el-form-item
                  :prop="scope.$index + '.涉及内容.拟使用数量'"
                  label="拟使用数量"
                  label-position="top"
                  :rules="[
                    {
                      required: true,
                      message: '请输入拟使用数量',
                      trigger: 'change',
                    },
                  ]"
                >
                  <el-input-number
                    v-model="scope.row.涉及内容.拟使用数量"
                    :min="0"
                    :step="1"
                  />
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
                      trigger: 'blur',
                    },
                  ]"
                >
                  <el-input
                    v-model="scope.row.涉及内容.外方单位名称"
                    placeholder="请输入外方单位名称"
                  />
                </el-form-item>
                <el-form-item
                  :prop="scope.$index + '.涉及内容.合作研究目的'"
                  label="合作研究目的"
                  label-position="top"
                  :rules="[
                    {
                      required: true,
                      message: '请输入合作研究目的',
                      trigger: 'blur',
                    },
                  ]"
                >
                  <el-input
                    v-model="scope.row.涉及内容.合作研究目的"
                    placeholder="请输入合作研究目的"
                  />
                </el-form-item>
                <el-form-item
                  :prop="scope.$index + '.涉及内容.来源'"
                  label="来源"
                  label-position="top"
                  :rules="[
                    { required: true, message: '请输入来源', trigger: 'blur' },
                  ]"
                >
                  <el-input
                    v-model="scope.row.涉及内容.来源"
                    placeholder="请输入来源"
                  />
                </el-form-item>
                <el-form-item
                  :prop="scope.$index + '.涉及内容.拟使用种类'"
                  label="拟使用种类"
                  label-position="top"
                  :rules="[
                    {
                      required: true,
                      message: '请输入拟使用种类',
                      trigger: 'blur',
                    },
                  ]"
                >
                  <el-input
                    v-model="scope.row.涉及内容.拟使用种类"
                    placeholder="请输入拟使用种类"
                  />
                </el-form-item>
                <el-form-item
                  :prop="scope.$index + '.涉及内容.拟使用数量'"
                  label="拟使用数量"
                  label-position="top"
                  :rules="[
                    {
                      required: true,
                      message: '请输入拟使用数量',
                      trigger: 'change',
                    },
                  ]"
                >
                  <el-input-number
                    v-model="scope.row.涉及内容.拟使用数量"
                    :min="0"
                    :precision="0"
                    :step="1"
                  />
                </el-form-item>
              </template>
            </div>
            <div
              v-if="
                item.prop === '涉及内容' &&
                (scope.row.活动种类 == '国际合作(行政许可)' ||
                  scope.row.活动种类 == '国际合作(备案)' ||
                  scope.row.活动种类 == '利用')
              "
            >
              <el-form-item
                :prop="`${scope.$index}.涉及内容.checkbox`"
                label="拟使用信息 ( 请至少选择一项 )"
                label-position="top"
                :rules="[
                  {
                    type: 'array',
                    required: true,
                    message: '请至少选择一项',
                    trigger: 'change',
                  },
                ]"
              >
                <el-checkbox-group v-model="scope.row[item.prop].checkbox">
                  <div
                    v-for="option in item.options2"
                    :key="option"
                    class="checkbox-item"
                  >
                    <el-checkbox :label="option" :value="option">{{
                      option
                    }}</el-checkbox>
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
                    trigger: 'blur',
                  },
                ]"
              >
                <el-input
                  v-model="scope.row[item.prop].拟使用种类"
                  placeholder="请输入拟使用种类"
                />
              </el-form-item>
              <el-form-item
                :prop="`${scope.$index}.涉及内容.拟使用数量`"
                label="拟使用数量"
                label-position="top"
                :rules="[
                  {
                    required: true,
                    message: '请输入拟使用数量',
                    trigger: 'change',
                  },
                ]"
              >
                <el-input-number
                  v-model="scope.row[item.prop].拟使用数量"
                  :min="0"
                  :precision="0"
                  :step="1"
                />
              </el-form-item>
            </div>
            <div v-if="item.input && item.prop !== '备注'">
              <el-form-item
                :prop="`${scope.$index}.${item.prop}`"
                :rules="[
                  {
                    required: true,
                    message: `请输入${item.label}`,
                    trigger: 'blur',
                  },
                ]"
              >
                <el-input
                  v-model="scope.row[item.prop]"
                  :placeholder="`请输入${item.label}`"
                />
              </el-form-item>
            </div>
            <div v-if="item.prop === '备注'">
              <el-input
                v-model="scope.row[item.prop]"
                :placeholder="`请输入${item.label}`"
              />
            </div>
            <div v-if="item.prop == '批准备案时间'">
              <el-form-item
                :prop="`${scope.$index}.批准备案时间`"
                :rules="[
                  { required: true, message: '请选择日期', trigger: 'change' },
                ]"
              >
                <el-date-picker
                  v-model="scope.row['批准备案时间']"
                  type="date"
                  placeholder="请选择日期"
                />
              </el-form-item>
              <el-form-item
                :prop="`${scope.$index}.批准备案时间_pic`"
                :rules="[
                  {
                    type: 'array',
                    required: true,
                    message: '请上传文件',
                    trigger: 'change',
                  },
                ]"
              >
                <Base64Uploader
                  v-model="scope.row['批准备案时间_pic']"
                  :max-count="1"
                />
              </el-form-item>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-form>
    <div style="margin-top: 10px; font-size: 16px; color: black">
      注：1.本表格所涉及人类遗传资源包括人类遗传资源材料和人类遗传资源信息。<br />
      2.如涉及审批或备案，请将审批（备案）通知书扫描上传。<br />
      3.项目实施过程中如涉及采集、保藏、国际合作、出境、数据对外提供或开放使用，须按照《人类遗传资源管理条例》报中国人类遗传资源管理办公室审批或备案。
    </div>

    <div class="dialog-footer" style="text-align: center; margin-top: 10px">
      <el-button type="primary" @click="submit"> 保存 </el-button>
    </div>
  </div>
</template>

<script setup>
import { ElMessage } from "element-plus";
import Base64Uploader from "@/components/Base64Uploader.vue";
const props = defineProps({
  projectData: {
    type: Object,
    default: () => {},
  },
});
const tableConfig5 = [
  {
    prop: "活动种类",
    label: "活动种类",
  },
  {
    prop: "涉及内容",
    label: "涉及内容",
    options: [
      "重要遗传家系",
      "特定地区人类遗传资源",
      "科技部规定数量的人类遗传资源（累积500人以上）",
      "罕见病",
      "具有显著性差异的特殊体质或生理特征的人群",
    ],
    options2: ["生物技术研究开发活动", "开展临床试验"],
    width: "380px",
    align: "left",
  },
  {
    prop: "具体项目名称",
    label: "具体项目名称",
    input: true,
  },
  {
    prop: "申请单位",
    label: "申请单位",
    input: true,
  },
  {
    prop: "批准备案时间",
    label: "批准/备案时间（取得批件或已备案，请上传附件，并填写时间）",
    width: "300px",
  },
  {
    prop: "来源机构",
    label: "人类遗传资源来源机构",
    input: true,
  },
  {
    prop: "备注",
    label: "备注",
    input: true,
  },
];
const tableData5 = ref([
  {
    活动种类: "采集",
    涉及内容: { checkbox: [], 拟采集种类: "", 拟采集数量: null },
    具体项目名称: "",
    申请单位: "",
    批准备案时间: "",
    批准备案时间_pic: [],
    人类遗传资源来源机构: "",
    备注: "",
  },
  {
    活动种类: "保藏",
    涉及内容: {
      材料保藏地点: "",
      "材料保藏设施（设备）": "",
      信息保藏平台: "",
      拟保藏种类: "",
      拟保藏数量: null,
    },
    具体项目名称: "",
    申请单位: "",
    批准备案时间: "",
    批准备案时间_pic: [],
    人类遗传资源来源机构: "",
    备注: "",
  },
  {
    活动种类: "利用",
    涉及内容: { checkbox: [], 拟使用种类: "", 拟使用数量: null },
    具体项目名称: "",
    申请单位: "",
    批准备案时间: "",
    批准备案时间_pic: [],
    人类遗传资源来源机构: "",
    备注: "",
  },
  {
    活动种类: "国际合作(行政许可)",
    涉及内容: { checkbox: [], 拟使用种类: "", 拟使用数量: null },
    具体项目名称: "",
    申请单位: "",
    批准备案时间: "",
    批准备案时间_pic: [],
    人类遗传资源来源机构: "",
    备注: "",
  },
  {
    活动种类: "国际合作(备案)",
    涉及内容: { checkbox: [], 拟使用种类: "", 拟使用数量: null },
    具体项目名称: "",
    申请单位: "",
    批准备案时间: "",
    批准备案时间_pic: [],
    人类遗传资源来源机构: "",
    备注: "",
  },
  {
    活动种类: "出境",
    涉及内容: {
      境外合作方: "",
      出境用途: "",
      拟使用种类: "",
      拟使用数量: null,
    },
    具体项目名称: "",
    申请单位: "",
    批准备案时间: "",
    批准备案时间_pic: [],
    人类遗传资源来源机构: "",
    备注: "",
  },
  {
    活动种类: "信息对外提供或开放使用",
    涉及内容: {
      外方单位名称: "",
      合作研究目的: "",
      来源: "",
      拟使用种类: "",
      拟使用数量: null,
    },
    具体项目名称: "",
    申请单位: "",
    批准备案时间: "",
    批准备案时间_pic: [],
    人类遗传资源来源机构: "",
    备注: "",
  },
]);
const emit = defineEmits(["setData"]);
const isTable = ref(true);
const formRef = ref(null);
const formData = ref({});
async function submit() {
  if (!formRef.value) return;
  if (isTable.value) {
    try {
      const [valid1] = await Promise.all([formRef.value?.validate()]);
      if (!valid1) return;
      let obj = {
        BatchId: 0,
        ProjectType: 0,
        FormData: {
          是否涉及动物实验: formData.value["是否涉及动物实验"],
          是否涉及以人为研究参与者和涉及人的生物医学科技活动:
            formData.value[
              "是否涉及以人为研究参与者和涉及人的生物医学科技活动"
            ],
          是否涉及人类遗传资源: formData.value["是否涉及人类遗传资源"],
          人类遗传资源情况表: tableData5.value,
        },
      };
      const res = await saveApplication(obj);
      if (res.Code === 0) {
        ElMessage.success("保存成功");
        getData();
      } else {
        ElMessage.error("保存失败");
      }
    } catch (error) {
      console.error("表单验证失败:", error);
      const firstErrorField = document.querySelector(".el-form-item.is-error");
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  } else {
    let obj = {
      BatchId: 3,
      ProjectType: 3,
      FormData: {
        是否涉及动物实验: formData.value["是否涉及动物实验"],
        是否涉及以人为研究参与者和涉及人的生物医学科技活动:
          formData.value["是否涉及以人为研究参与者和涉及人的生物医学科技活动"],
        是否涉及人类遗传资源: formData.value["是否涉及人类遗传资源"],
      },
    };
    const res = await saveApplication(obj);
    if (res.Code === 0) {
      ElMessage.success("保存成功");
      getData();
      } else {
        ElMessage.error("保存失败");
    }
  }
};
function handleRadioChange(v) {
  isTable.value = v;
};
// 获取申请书数据
async function getData() {
  try {
    const res = await getApplication({ BatchId: 0, ProjectType: 0 });
    if (res.Code === 0) {
      emit("setData", res.Data);
    } else {
      ElMessage.error(res.Message);
    }
  } catch (error) {
    console.log(error);
  }
};
// 设置申请书数据
function setData(res) {
  formData.value["是否涉及动物实验"] = res.是否涉及动物实验 || false;
  formData.value["是否涉及以人为研究参与者和涉及人的生物医学科技活动"] =
    res.是否涉及以人为研究参与者和涉及人的生物医学科技活动 || false;
  formData.value["是否涉及人类遗传资源"] = true;
  isTable.value = true;
  tableData5.value = res.人类遗传资源情况表 || tableData5.value;
};
onMounted(() => {
  setData(props.projectData);
});
</script>

<style lang="scss" scoped>
:deep(.el-form-item) {
  margin-bottom: 16px;
  .el-form-item__content > div {
    width: 100%;
    .el-upload-list__item:hover {
      cursor: pointer;
    }
  }
}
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
}
</style>
