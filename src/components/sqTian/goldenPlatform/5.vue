<template>
  <div class="sub-project-container">
    <h2 class="title">五、近五年教学与人才培养情况</h2>
    <div style="background-color: #f2f2f2; padding: 10px">1.授课情况</div>
    <Table :tableData="tableData" :tableConfig="tableConfig" />
    <div style="background-color: #f2f2f2; padding: 10px">2.指导研究生情况</div>
    <div style="display: flex">
      <div style="display: flex; border: 1px solid #ccc; width: 50%">
        <div
          style="
            display: flex;
            align-items: center;
            text-align: center;
            border-right: 1px solid #ccc;
            padding: 20px;
          "
        >
          指导博士生情况
        </div>
        <Form
          style="display: flex; align-items: center; width: 100%"
          :formData="formData"
          :formConfig="formConfig.slice(0, 2)"
        />
      </div>
      <div style="display: flex; border: 1px solid #ccc; width: 50%">
        <div
          style="
            display: flex;
            align-items: center;
            text-align: center;
            border-right: 1px solid #ccc;
            padding: 20px;
          "
        >
          指导硕士生情况
        </div>
        <Form
          style="display: flex; align-items: center; width: 100%"
          :formData="formData"
          :formConfig="formConfig.slice(2, 4)"
        />
      </div>
    </div>
    <div style="background-color: #f2f2f2; padding: 10px">
      3.获省级及以上教学成果奖情况
    </div>
    <Table :tableData="tableData2" :tableConfig="tableConfig2" />
    <el-button type="primary" @click="addTableData">+</el-button>
    <el-button type="danger" @click="deleteTableData">-</el-button>
    <div style="background-color: #f2f2f2; padding: 10px">
      4.创新团队、建设学术梯队、培养青年人才情况
    </div>
    <el-form :model="formData" ref="formRef">
      <el-form-item
        prop="创新团队情况"
        :rules="{ required: true, message: '请输入创新团队情况' }"
      >
        <el-input
          v-model="formData.创新团队情况"
          type="textarea"
          maxlength="1000"
          show-word-limit
          :autosize="{ minRows: 6, maxRows: 6 }"
        />
      </el-form-item>
    </el-form>
    <div class="dialog-footer" style="text-align: center; margin-top: 10px">
      <el-button type="primary" @click="submit"> 保存 </el-button>
    </div>
  </div>
</template>

<script setup>
import { ElMessage } from "element-plus";
import Table from "@/components/CustomTable/index.vue";
import Form from "@/components/CustomForms/index.vue";
let props = defineProps({
  projectData: {
    type: Object,
    default: () => {},
  },
});
let emit = defineEmits(["setData"]);
let formRef = ref(null);
let tableData = ref([{}]);
let tableConfig = ref([
  {
    label: "课程名称",
    prop: "课程名称",
    type: "input",
  },
  {
    label: "授课对象",
    prop: "授课对象",
    type: "input",
  },
  {
    label: "总课时数",
    prop: "总课时数",
    type: "inputNumber",
  },
]);
let tableData2 = ref([
  {
    获奖项目名称: "获奖项目名称",
    奖励等级: "奖励等级",
    奖励年度: "奖励年度",
    排序: 1,
  },
]);
let tableConfig2 = ref([
  {
    label: "获奖项目名称",
    prop: "获奖项目名称",
    type: "input",
  },
  {
    label: "奖励等级",
    prop: "奖励等级",
    type: "input",
  },
  {
    label: "奖励年度",
    prop: "奖励年度",
    type: "input",
  },
  {
    label: "排序",
    prop: "排序",
    type: "inputNumber",
  },
]);
let formData = ref({});
let formConfig = ref([
  {
    label: "毕业人数1",
    key: "毕业人数1",
    type: "inputNumber",
  },
  {
    label: "在读人数1",
    key: "在读人数1",
    type: "inputNumber",
  },
  {
    label: "毕业人数2",
    key: "毕业人数2",
    type: "inputNumber",
  },
  {
    label: "在读人数2",
    key: "在读人数2",
    type: "inputNumber",
  },
]);
const addTableData = () => {
  tableData2.value.push({});
};
const deleteTableData = () => {
  if (tableData2.value.length > 1) {
    tableData2.value.pop();
  } else {
    ElMessage.warning("至少保留一条数据");
  }
};
const submit = async () => {
  try {
    // 验证所有表单
    const [valid1] = await Promise.all([formRef.value?.validate()]);
    // 只有当所有表单都验证通过时才关闭对话框
    if (valid1) {
      let obj = {
        BatchId: 0,
        ProjectType: 0,
        FormData: {
          近五年教学与人才培养情况_课程名称: tableData.value[0].课程名称,
          近五年教学与人才培养情况_授课对象: tableData.value[0].授课对象,
          近五年教学与人才培养情况_总课时数: tableData.value[0].总课时数,
          近五年教学与人才培养情况_指导博士生_毕业人数: formData.value.毕业人数1,
          近五年教学与人才培养情况_指导博士生_在读人数: formData.value.在读人数1,
          近五年教学与人才培养情况_指导硕士生_毕业人数: formData.value.毕业人数2,
          近五年教学与人才培养情况_指导硕士生_在读人数: formData.value.在读人数2,
          近五年教学与人才培养情况_获省级及以上教学成果奖情况: tableData2.value,
          近五年教学与人才培养情况_创新团队建设学术梯队培养青年人才情况: formData.value.创新团队情况,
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
  tableData.value[0].课程名称 = res.近五年教学与人才培养情况_课程名称;
  tableData.value[0].授课对象 = res.近五年教学与人才培养情况_授课对象;
  tableData.value[0].总课时数 = Number(res.近五年教学与人才培养情况_总课时数);
  formData.value.毕业人数1 = Number(res.近五年教学与人才培养情况_指导博士生_毕业人数);
  formData.value.在读人数1 = Number(res.近五年教学与人才培养情况_指导博士生_在读人数);
  formData.value.毕业人数2 = Number(res.近五年教学与人才培养情况_指导硕士生_毕业人数);
  formData.value.在读人数2 = Number(res.近五年教学与人才培养情况_指导硕士生_在读人数);
  tableData2.value = res.近五年教学与人才培养情况_获省级及以上教学成果奖情况 || [];
  if (res.近五年教学与人才培养情况_创新团队建设学术梯队培养青年人才情况 !== null) {
    formData.value.创新团队情况 = res.近五年教学与人才培养情况_创新团队建设学术梯队培养青年人才情况;
  }
};
onMounted(() => {
  setData(props.projectData);
});
</script>

<style lang="scss" scoped></style>
