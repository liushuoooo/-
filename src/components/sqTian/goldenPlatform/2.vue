<template>
  <div>
    <template v-for="(section, indexs) in sections" :key="section">
      <div class="section-title">{{ section.title }}</div>
      <Table :tableData="section.tableData" :tableConfig="section.tableConfig">
      </Table>
      <el-button type="primary" @click="handleAdd(indexs)">+</el-button>
      <el-button type="warning" @click="handleDelete(indexs)">-</el-button>
    </template>
    <div class="dialog-footer" style="text-align: center; margin-top: 10px">
      <el-button type="primary" @click="submit"> 保存 </el-button>
    </div>
  </div>
</template>
<script setup>
import { onMounted, ref } from "vue";
import Table from "@/components/CustomTable/index.vue";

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
let emit = defineEmits(["setData"]);
let formRef1 = ref(null);
let tableData = ref([
  {
    开始时间: "2020-01-01",
    结束时间: "2020-01-01",
    学习工作经历: "学习工作经历",
  },
]);
let tableConfig1 = ref([
  {
    label: "开始时间",
    prop: "开始时间",
    type: "date",
  },
  {
    label: "结束时间",
    prop: "结束时间",
    type: "date",
  },
  {
    label: "学习工作经历",
    prop: "学习工作经历",
    type: "input",
  },
]);
let tableData2 = ref([
  {
    时间: "2020-01-01",
    学术组织担任的职务: "学术组织担任的职务",
    批准单位: "批准单位",
  },
]);
let tableConfig2 = ref([
  {
    label: "时间",
    prop: "时间",
    type: "date",
  },
  {
    label: "学术组织担任的职务",
    prop: "学术组织担任的职务",
    type: "input",
  },
  {
    label: "批准单位",
    prop: "批准单位",
    type: "input",
  },
]);
const sections = ref([
  {
    title: "一、学习工作经历（自大学填起）",
    tableData: tableData.value,
    tableConfig: tableConfig1.value,
  },
  {
    title: "二、当前主要学术组织任职情况",
    tableData: tableData2.value,
    tableConfig: tableConfig2.value,
  },
]);
const handleAdd = (indexs) => {
  sections.value[indexs].tableData.push({});
};
const handleDelete = (indexs) => {
  if (sections.value[indexs].tableData.length > 1) {
    sections.value[indexs].tableData.pop();
  }
};
const submit = async () => {
  try {
    await formRef1.value?.validate();
    let data = {
      BatchId: 0,
      ProjectType: 0,
      FormData: {
        学习工作经历: tableData.value,
        当前主要学术组织任职情况: tableData2.value,
      },
    };
    const res = await saveApplication(data);
    if (res.Code === 0) {
      ElMessage.success("保存成功");
      getData();
    } else {
      ElMessage.error("保存失败");
    }
  } catch (error) {
    const firstErrorField = document.querySelector(".el-form-item.is-error");
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
};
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
const setData = (res) => {
  tableData.value = res.学习工作经历 || [];
  tableData2.value = res.当前主要学术组织任职情况 || [];
};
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
