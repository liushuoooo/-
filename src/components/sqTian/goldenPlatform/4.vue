<template>
  <div class="sub-project-container">
    <h2 class="title">四、近五年代表性学术成果</h2>
    <template v-for="(section, indexs) in sections" :key="section">
      <div style="background-color: #f2f2f2; padding: 10px">
        {{ section.title }}
      </div>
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
import { ElMessage } from "element-plus";
import Table from "@/components/CustomTable/index.vue";
let props = defineProps({
  projectData: {
    type: Object,
    default: () => {},
  },
});
let emit = defineEmits(["setData"]);
const sections = ref([
  {
    title: "1.承担和完成的国家级、省部级科研项目（限5项）",
    tableData: [],
    tableConfig: [
      {
        label: "项目类别",
        prop: "项目类别",
        type: "input",
      },
      {
        label: "项目名称",
        prop: "项目名称",
        type: "input",
      },
      {
        label: "起始时间",
        prop: "起始时间",
        type: "date",
      },
      {
        label: "截止时间",
        prop: "截止时间",
        type: "date",
      },
      {
        label: "项目来源",
        prop: "项目来源",
        type: "input",
      },
      {
        label: "项目经费（万元）",
        prop: "项目经费（万元）",
        type: "input",
      },
      {
        label: "排名",
        prop: "排名",
        type: "inputNumber",
      },
    ],
  },
  {
    title: "2.获奖情况（限填国家级及省部级科研奖励）",
    tableData: [],
    tableConfig: [
      {
        label: "奖励来源",
        prop: "奖励来源",
        type: "input",
      },
      {
        label: "获奖等级",
        prop: "获奖等级",
        type: "input",
      },
      {
        label: "获奖项目名称",
        prop: "获奖项目名称",
        type: "input",
      },
      {
        label: "年度",
        prop: "年度",
        type: "input",
      },
      {
        label: "排名",
        prop: "排名",
        type: "inputNumber",
      },
    ],
  },
  {
    title: "3.著作、论文、作品等（限主要代表性成果5篇）",
    tableData: [],
    tableConfig: [
      {
        label: "论著题目",
        prop: "论著题目",
        type: "input",
      },
      {
        label: "出版发行时间",
        prop: "出版发行时间",
        type: "date",
      },
      {
        label: "出版社或刊物名称及影响因子",
        prop: "出版社或刊物名称及影响因子",
        type: "input",
      },
      {
        label: "作（著）者名次",
        prop: "作（著）者名次",
        type: "inputNumber",
      },
      {
        label: "索引收录",
        prop: "索引收录",
        type: "input",
      },
    ],
  },
  {
    title: "4.授权专利情况（限主持）",
    tableData: [
      {
        专利种类: "专利种类",
        专利号及专利名称: "专利号及专利名称",
        日期: "日期",
        "专利转化形式、金额等": "专利转化形式、金额等",
      },
    ],
    tableConfig: [
      {
        label: "专利种类",
        prop: "专利种类",
        type: "input",
      },
      {
        label: "专利号及专利名称",
        prop: "专利号及专利名称",
        type: "input",
      },
      {
        label: "日期",
        prop: "日期",
        type: "date",
      },
      {
        label: "专利转化形式、金额等",
        prop: "专利转化形式、金额等",
        type: "input",
      },
    ],
  },
  {
    title: "5.成果转化情况",
    tableData: [],
    tableConfig: [
      {
        label: "项目名称",
        prop: "项目名称",
        type: "input",
      },
      {
        label: "取得的经济社会效益",
        prop: "取得的经济社会效益",
        type: "input",
      },
      {
        label: "转化时间",
        prop: "转化时间",
        type: "date",
      },
      {
        label: "是否有领导肯定性批示",
        prop: "是否有领导肯定性批示",
        type: "input",
      },
    ],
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
    let obj = {
      BatchId: 0,
      ProjectType: 0,
      FormData: {
        近五年代表性学术成果_承担和完成的国家级省部级科研项目: sections.value[0].tableData,
        近五年代表性学术成果_获奖情况: sections.value[1].tableData,
        近五年代表性学术成果_著作论文作品: sections.value[2].tableData,
        近五年代表性学术成果_授权专利情况: sections.value[3].tableData,
        近五年代表性学术成果_成果转化情况: sections.value[4].tableData,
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
    const firstErrorField = document.querySelector(".el-form-item.is-error");
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
};
// // 获取申请书数据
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
// // 设置申请书数据
const setData = (res) => {
  sections.value[0].tableData = res.近五年代表性学术成果_承担和完成的国家级省部级科研项目 || [];
  sections.value[1].tableData = res.近五年代表性学术成果_获奖情况 || [];
  sections.value[2].tableData = res.近五年代表性学术成果_著作论文作品 || [];
  sections.value[3].tableData = res.近五年代表性学术成果_授权专利情况 || [];
  sections.value[4].tableData = res.近五年代表性学术成果_成果转化情况 || [];
};
onMounted(() => {
  setData(props.projectData);
});
</script>

<style lang="scss" scoped></style>
