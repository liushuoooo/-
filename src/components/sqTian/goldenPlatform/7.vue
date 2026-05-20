<template>
  <div>
    <h2>七、7.1工作思路及预期目标</h2>
    <div>
      1.获资助后拟开展的主要研究内容、拟解决的关键问题、预期成果及绩效目标。<br />
      2.拟获得的科学研究价值或社会经济意义。<br />
      3.拟对创新团队建设、学科发展的预期目标。
    </div>
    <el-form :model="form" ref="formRef">
      <el-form-item
        prop="年度研究计划及目标"
        :rules="{ required: true, message: '请输入年度研究计划及目标' }"
      >
        <el-input
          v-model="form.年度研究计划及目标"
          type="textarea"
          maxlength="1000"
          show-word-limit
          :autosize="{ minRows: 6, maxRows: 6 }"
        />
      </el-form-item>
    </el-form>

    <h2>7.2绩效指标</h2>
    <div
      style="
        text-align: center;
        font-size: 18px;
        background-color: #f2f2f2;
        padding: 10px;
      "
    >
      总体目标
    </div>
    <Table :tableData="tableData" :tableConfig="tableConfig"></Table>
    <div
      style="
        text-align: center;
        font-size: 18px;
        background-color: #f2f2f2;
        padding: 10px;
      "
    >
      绩效指标
    </div>
    <Table :tableData="tableData2" :tableConfig="tableConfig2"></Table>

    <div class="dialog-footer" style="text-align: center; margin-top: 10px">
      <el-button type="primary" @click="submit"> 保存 </el-button>
    </div>
  </div>
</template>
<script setup>
import { ElMessage } from "element-plus";
import Table from "@/components/CustomTable/index.vue";
let emit = defineEmits(["setData"]);
let props = defineProps({
  projectData: {
    type: Object,
    default: () => {},
  },
});
let formRef = ref(null);
let form = ref({});
let tableData = ref([{}]);
let tableConfig = ref([
  {
    prop: "实施期目标",
    label: "实施期目标",
    type: "input",
  },
  {
    prop: "第一年度总体目标",
    label: "第一年度目标",
    type: "input",
  },
  {
    prop: "第二年度总体目标",
    label: "第二年度目标",
    type: "input",
  },
  {
    prop: "第三年度总体目标",
    label: "第三年度目标",
    type: "input",
  },
]);
let tableData2 = ref([
  {
    指标名称: "发表学术论文(篇)",
  },
  {
    指标名称: "出版著作（本）",
  },
  {
    指标名称: "成果转化数量（个）",
  },
  {
    指标名称: "横向到账经费(万元)",
  },
  {
    指标名称: "培养研究生(人)",
  },
  {
    指标名称: "立项省级以上项目（项）",
  },
  {
    指标名称: "获省级以上奖励(项)",
  },
  {
    指标名称: "制定企业/地方/行业/国家/国际标准(项)",
  },
  {
    指标名称: "用户使用报告/采纳证明(个)",
  },
  {
    指标名称: "（申请/授权）知识产权（件）",
  },
  {
    指标名称: "撰写决策参考/调研/研究报告(件)",
  },
  {
    指标名称: "获领导批示(件)",
  },
  {
    指标名称: "形成相关新产品(件)",
  },
  {
    指标名称: "企业研发投入增加额(万元)",
  },
  {
    指标名称: "软件著作权（个）",
  },
  {
    指标名称: "植物新品种（个）",
  },
  {
    指标名称: "新技术/新产品/新工艺（个）",
  },
  {
    指标名称: "突破卡脖子技术难题（个）",
  },
  {
    指标名称: "落地成果转化项目（项）",
  },
  {
    指标名称: "打造创新应用场景（个）",
  },
  {
    指标名称: "",
  },
]);
let tableConfig2 = ref([
  {
    prop: "指标名称",
    label: "指标名称",
    lastLength: true,
  },
  {
    prop: "具体指标说明",
    label: "具体指标说明",
    type: "input",
  },
  {
    prop: "指标数量",
    label: "指标数量",
    type: "inputNumber",
  },
  {
    prop: "第一年度目标",
    label: "第一年度目标",
    type: "inputNumber",
  },
  {
    prop: "第二年度目标",
    label: "第二年度目标",
    type: "inputNumber",
  },
  {
    prop: "第三年度目标",
    label: "第三年度目标",
    type: "inputNumber",
  },
]);
const submit = async () => {
  try {
    await formRef.value?.validate();
    let obj = {
      BatchId: 0,
      ProjectType: 0,
      FormData: {
        工作思路及预期目标: form.value.年度研究计划及目标,
        绩效指标:{
          总体目标:tableData.value,
          绩效指标:tableData2.value
        }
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
  if (res.工作思路及预期目标 !== null) {
    form.value.年度研究计划及目标 = res.工作思路及预期目标;
  }
  if (res.绩效指标 != null) {
    const { 总体目标, 绩效指标 } = res.绩效指标;
    tableData.value = 总体目标 || [];
    tableData2.value = 绩效指标.map((item) => ({
      ...item,
      指标数量: Number(item.指标数量),
      第一年度目标: Number(item.第一年度目标),
      第二年度目标: Number(item.第二年度目标),
      第三年度目标: Number(item.第三年度目标),
    })) || [];
  }
};

onMounted(() => {
  setData(props.projectData);
});
</script>
<style lang="scss" scoped></style>
