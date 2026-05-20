<template>
  <div>
    <Form
      ref="formRef1"
      :formData="majorIndustrialProjects_formData"
      :formConfig="majorIndustrialProjects_config.slice(0, 2)"
      :inline="true"
      :rules="majorIndustrialProjects_config_rules"
      labelWidth="none"
      labelPosition="right"
      @changeCascader="changeCascader"
    ></Form>
    <div style="text-align: center">
      <p style="font-weight: bold; font-size: 25px">
        河北省燕赵黄金台聚才计划骨干人才<br />
        项目（教育平台）申请书
      </p>
      <Form
        ref="formRef2"
        :formData="majorIndustrialProjects_formData"
        :formConfig="majorIndustrialProjects_config.slice(2)"
        style="width: 400px; margin: 0 auto"
        labelPosition="right"
        :rules="majorIndustrialProjects_config_rules"
      ></Form>
      <p style="font-weight: 100">河北省教育厅制 <br />{{ currentYearText }}</p>
    </div>
    <div class="dialog-footer" style="text-align: center; margin-top: 10px">
      <el-button type="primary" @click="submit"> 保存 </el-button>
    </div>
  </div>
</template>
<script setup>
import { ElMessage } from "element-plus";
import Form from "@/components/CustomForms/index.vue";

const props = defineProps({
  projectData: {
    type: Object,
    default: () => ({}),
  },
  subject: {
    type: Array,
    default: () => [],
  },
});
let majorIndustrialProjects_formData = ref({});
let majorIndustrialProjects_config_rules = {
  所属学科: [{ required: true, message: "请选择所属学科", trigger: "change" }],
  学科代码: [{ required: true, message: "请输入学科代码", trigger: "blur" }],
  科学技术类: [
    { required: true, message: "请输入科学技术类", trigger: "change" },
  ],
  项目类别: [{ required: true, message: "请选择项目类别", trigger: "change" }],
  项目名称: [{ required: true, message: "请输入项目名称", trigger: "blur" }],
  项目负责人: [
    { required: true, message: "请输入项目负责人", trigger: "blur" },
  ],
  联系电话: [
    { required: true, message: "请输入联系电话", trigger: "blur" },
    {
      pattern: /^1[3-9]\d{9}$/,
      message: "请输入正确的手机号码",
      trigger: "blur",
    },
  ],
  申请者: [{ required: true, message: "请输入申请者", trigger: "blur" }],
  通信地址: [{ required: true, message: "请输入通信地址", trigger: "blur" }],
  通讯地址: [{ required: true, message: "请输入通讯地址", trigger: "blur" }],
  邮政编码: [{ required: true, message: "请输入邮政编码", trigger: "blur" }],
  依托学校: [{ required: true, message: "请输入依托学校", trigger: "blur" }],
  所在学校: [{ required: true, message: "请输入所在学校", trigger: "blur" }],
  合作单位: [{ required: true, message: "请输入合作单位", trigger: "blur" }],
  申请岗位: [{ required: true, message: "请选择申请岗位", trigger: "change" }],
  申请日期: [{ required: true, message: "请选择申请日期", trigger: "change" }],
};
const emit = defineEmits(["setData"]);
const formRef1 = ref(null);
const formRef2 = ref(null);
const majorIndustrialProjects_config = ref([
  {
    type: "cascader",
    label: "所属学科",
    key: "所属学科",
    options: [],
  },
  {
    type: "input",
    label: "学科代码",
    key: "学科代码",
    disabled: true,
  },
  {
    type: "input",
    label: "申请者",
    key: "申请者",
    disabled: true,
  },
  {
    type: "select",
    label: "申请岗位",
    key: "申请岗位",
    options: [
      {
        value: "人文社会科学类重点岗位",
        label: "人文社会科学类重点岗位",
      },
      {
        value: "人文社会科学类一般岗位",
        label: "人文社会科学类一般岗位",
      },
      {
        value: "科学技术类重点岗位",
        label: "科学技术类重点岗位",
      },
      {
        value: "科学技术类一般岗位",
        label: "科学技术类一般岗位",
      },
    ],
  },
  {
    type: "input",
    label: "所在学校",
    key: "所在学校",
  },
  {
    type: "input",
    label: "通讯地址",
    key: "通讯地址",
  },
  {
    type: "input",
    label: "联系电话",
    key: "联系电话",
    // disabled: true,
  },
  {
    type: "time",
    label: "申请日期",
    key: "申请日期",
  },
]);
const currentYearText = computed(() => {
  const currentYear = new Date().getFullYear()
  const yearMap = {
    2020: '二〇二〇',
    2021: '二〇二一',
    2022: '二〇二二',
    2023: '二〇二三',
    2024: '二〇二四',
    2025: '二〇二五',
    2026: '二〇二六',
    2027: '二〇二七',
    2028: '二〇二八',
    2029: '二〇二九',
    2030: '二〇三〇'
  }
  return yearMap[currentYear] || currentYear.toString()
})
const submit = async () => {
  try {
    // 验证所有表单
    const [valid1, valid2] = await Promise.all([
      formRef1.value?.validate(),
      formRef2.value?.validate(),
    ]);
    // 只有当所有表单都验证通过时才关闭对话框
    if (valid1 && valid2) {
      let data = {
        BatchId: 0,
        ProjectType: 0,
        FormData: {
          ...majorIndustrialProjects_formData.value,
        },
      };
      const res = await saveApplication(data);
      if (res.Code === 0) {
        ElMessage.success("保存成功");
        getData();
      } else {
        ElMessage.error("保存失败");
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
    } else {
      ElMessage.error(res.Message);
    }
  } catch (error) {
    console.log(error);
  }
};
// 设置申请书数据
const setData = (res) => {
  majorIndustrialProjects_formData.value.所属学科 = res.所属学科;
  majorIndustrialProjects_formData.value.学科代码 = res.所属学科
    ? [res.所属学科.length - 1]
    : "";
  majorIndustrialProjects_formData.value.申请者 = useUserStore().user.Name;
  majorIndustrialProjects_formData.value.申请岗位 = res.申请岗位;
  majorIndustrialProjects_formData.value.所在学校 = res.所在学校;
  majorIndustrialProjects_formData.value.通讯地址 = res.通讯地址;
  majorIndustrialProjects_formData.value.联系电话 = res.联系电话;
  majorIndustrialProjects_formData.value.申请日期 = res.申请日期;
};
const changeCascader = (v) => {
  majorIndustrialProjects_formData.value.学科代码 = v[v.length - 1];
};
watch(
  () => props.projectData,
  (newVal) => {
    setData(newVal);
  },
  { immediate: true }
);
watch(
  () => props.subject,
  (newVal) => {
    let obj = majorIndustrialProjects_config.value.find(
      (item) => item.key === "所属学科"
    );
    obj.options = newVal;
  },
  { immediate: true }
);
onMounted(() => {});
</script>

<style lang="scss" scoped></style>
