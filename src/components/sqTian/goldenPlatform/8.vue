<template>
  <div>
    <h2>八、项目经费预算（单位：万元）</h2>
    <div style="display: flex; border: 1px solid #000">
      <div style="
          width: 200px;
          border-right: 1px solid #000;
          text-align: center;
          line-height: 220px;
        ">
        申请经费
      </div>
      <Form ref="formRef1" :formData="formData" :formConfig="projectBudget_config" :rules="projectBudget_rules"
        labelPosition="right" style="flex: 1; padding: 10px"></Form>
    </div>
    <div style="
        text-align: center;
        font-size: 18px;
        background-color: #f2f2f2;
        padding: 10px;
      ">
      经费预算表
    </div>
    <BudgetTable :tableData="tableData" :tableConfig="projectBudgetTable" :showIndex="true" :showSummary="true">
    </BudgetTable>
    <h3>
      项目预算基本测算说明（只测算直接费用，单价50万以上的设备须详细说明）
    </h3>
    <el-input v-model="text" maxlength="1000" placeholder="" show-word-limit type="textarea"
      :autosize="{ minRows: 6, maxRows: 6 }" />

    <h3>单价50万以上的设备详细说明（无相关情况本栏填"无"）</h3>
    <el-input v-model="text2" maxlength="1000" placeholder="" show-word-limit type="textarea"
      :autosize="{ minRows: 6, maxRows: 6 }" />
    <div style="
        text-align: center;
        font-size: 18px;
        background-color: #f2f2f2;
        padding: 10px;
      ">
      申报单位、合作单位经费预算明细表（无此类情况可不填）
    </div>
    <Table :tableData="tableData2" :tableConfig="tableConfig" :showIndex="true"></Table>
    <div class="dialog-footer" style="text-align: center; margin-top: 10px">
      <el-button type="primary" @click="submit"> 保存 </el-button>
    </div>
  </div>
</template>
<script setup>
import { ElMessage } from "element-plus";
import { validateBudget } from "@/utils/budgetValidation";
import Form from "@/components/CustomForms/index.vue";
import Table from "@/components/CustomTable/index.vue";
import BudgetTable from "@/components/BudgetTable/index.vue";
const props = defineProps({
  projectData: {
    type: Object,
    default: () => { },
  },
});
const { proxy } = getCurrentInstance()
const projectBudget_config = [
  {
    type: "inputNumber",
    label: "申请省教育厅经费",
    key: "申请省教育厅经费",
  },
  {
    type: "inputNumber",
    label: "依托单位支持经费",
    key: "依托单位支持经费",
  },
  {
    type: "inputNumber",
    label: "承担人自筹经费",
    key: "承担人自筹经费",
  },
  {
    type: "inputNumber",
    label: "总经费",
    key: "总经费",
  },
];
const projectBudget_rules = {
  申请省教育厅经费: [
    { required: true, message: "请输入申请省教育厅经费", trigger: "change" },
  ],
  依托单位支持经费: [
    { required: true, message: "请输入依托单位支持经费", trigger: "change" },
  ],
  承担人自筹经费: [
    { required: true, message: "请输入承担人自筹经费", trigger: "change" },
  ],
  总经费: [{ required: true, message: "请输入总经费", trigger: "change" }],
};
const projectBudgetTable = [
  {
    prop: "预算科目名称",
    label: "预算科目名称",
  },
  {
    prop: "总预算经费",
    label: "总预算经费",
    name: "经费预算表",
  },
  {
    prop: "其中拟申请省教育厅资助",
    label: "其中拟申请省教育厅资助",
    name: "经费预算表",
  },
  {
    prop: "其他",
    label: "其他",
    name: "经费预算表",
  },
];
const emit = defineEmits(["setData"]);
const formRef1 = ref(null);
const formData = ref({});
const text = ref("");
const text2 = ref("");
const tableData = ref([
  {
    预算科目名称: "直接经费",
    总预算经费: 0,
    其中拟申请省教育厅资助: 0,
    其他: 0,
  },
  {
    预算科目名称: "设备费",
    总预算经费: 0,
    其中拟申请省教育厅资助: 0,
    其他: 0,
  },
  {
    预算科目名称: "购置设备费",
    总预算经费: 0,
    其中拟申请省教育厅资助: 0,
    其他: 0,
  },
  {
    预算科目名称: "业务费",
    总预算经费: 0,
    其中拟申请省教育厅资助: 0,
    其他: 0,
  },
  {
    预算科目名称: "劳务费",
    总预算经费: 0,
    其中拟申请省教育厅资助: 0,
    其他: 0,
  },
  {
    预算科目名称: "间接费用",
    总预算经费: 0,
    其中拟申请省教育厅资助: 0,
    其他: 0,
  },
  {
    预算科目名称: "绩效支出",
    总预算经费: 0,
    其中拟申请省教育厅资助: 0,
    其他: 0,
  },
]);
const tableData2 = ref([
  {
    单位名称: "",
    单位类型: "",
    任务分工: "",
    研究任务负责人: "",
    合计: null,
    专项经费: null,
    间接经费: null,
    自筹经费: null,
  },
]);
const tableConfig = ref([
  {
    label: "单位名称",
    prop: "单位名称",
    type: "input",
  },
  {
    label: "单位类型",
    prop: "单位类型",
    type: "select",
    options: [
      {
        label: "合作单位",
        value: "合作单位",
      },
      {
        label: "协作单位",
        value: "协作单位",
      },
      {
        label: "申报单位",
        value: "申报单位",
      },
    ],
  },
  {
    label: "任务分工",
    prop: "任务分工",
    type: "input",
  },
  {
    label: "研究任务负责人",
    prop: "研究任务负责人",
    type: "input",
  },
  {
    label: "合计",
    prop: "合计",
    type: "inputNumber",
  },
  {
    label: "专项经费：小计",
    prop: "专项经费",
    type: "inputNumber",
  },
  {
    label: "专项经费：间接经费",
    prop: "间接经费",
    type: "inputNumber",
  },
  {
    label: "自筹经费",
    prop: "自筹经费",
    type: "inputNumber",
  },
]);
const submit = async () => {
  try {
    // 验证所有表单
    const [valid1] = await Promise.all([formRef1.value?.validate()]);
    const education = Number(formData.value.申请省教育厅经费 || 0);
    const support = Number(formData.value.依托单位支持经费 || 0);
    const self = Number(formData.value.承担人自筹经费 || 0);
    const total = Number(formData.value.总经费 || 0);
    const sum = education + support + self;
    const { isValid, errors } = validateBudget(tableData.value);
    // 验证三项经费之和是否等于总经费
    if (Math.abs(sum - total) > 0.01) {
      proxy.$modal.msgError("申请省教育厅经费、依托单位支持经费和承担人自筹经费之和必须等于总经费")
      return;
    }
    // 验证经费预算表
    else if (!isValid) {
      ElMessage({
        message: "经费预算表存在以下问题：\n" + errors.join("\n"),
        type: "error",
        duration: 5000,
        showClose: true,
        grouping: true,
      });
      return;
    }
    // 只有当所有表单都验证通过时才提交
    if (valid1) {
      const obj = {
        BatchId: 0,
        ProjectType: 0,
        FormData: {
          项目经费预算: {
            ...formData.value,
            经费预算: tableData.value,
          },
          项目预算基本测算说明: text.value,
          单价50万以上的设备详细说明: text2.value,
          申报单位合作单位经费预算明细表: tableData2.value,
        },
      };
      const res = await saveApplication(obj);
      if (res.Code === 0) {
        proxy.$modal.msgSuccess("保存成功")
        getData();
      }
    }
  } catch (error) {
    const firstErrorField = document.querySelector(".el-form-item.is-error");
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
};
// 获取申请书数据
const getData = async () => {
  try {
    const res = await getApplication({ BatchId: 0, ProjectType: 0 });
    if (res.Code === 0) {
      emit("setData", res.Data);
    }
  } catch (error) { }
};
// 设置申请书数据
const setData = (res) => {
  if (res.项目经费预算 !== null) {
    formData.value.申请省教育厅经费 = res.项目经费预算.申请省教育厅经费;
    formData.value.依托单位支持经费 = res.项目经费预算.依托单位支持经费;
    formData.value.承担人自筹经费 = res.项目经费预算.承担人自筹经费;
    formData.value.总经费 = res.项目经费预算.总经费;
    tableData.value = res.项目经费预算.经费预算;
  }
  if (res.项目预算基本测算说明 !== null) {
    text.value = res.项目预算基本测算说明;
  }
  if (res.单价50万以上的设备详细说明 !== null) {
    text2.value = res.单价50万以上的设备详细说明;
  }
  tableData2.value = res.申报单位合作单位经费预算明细表 || tableData2.value;
};
watch(
  () => [
    formData.value.申请省教育厅经费,
    formData.value.依托单位支持经费,
    formData.value.承担人自筹经费,
    formData.value.总经费,
  ],
  ([education, support, self, total]) => {
    if (education && support && self && total) {
      const sum = Number(education) + Number(support) + Number(self);
      if (Math.abs(sum - Number(total)) > 0.01) {
        proxy.$modal.msgWarning(
          "申请省教育厅经费、依托单位支持经费和承担人自筹经费之和必须等于总经费")
      }
    }
  });
onMounted(() => {
  setData(props.projectData);
});
</script>
<style lang="scss" scoped>
.section-title {
  text-align: center;
  font-size: 18px;
  background-color: #f2f2f2;
  padding: 10px;
}
</style>
