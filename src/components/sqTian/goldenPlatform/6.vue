<template>
  <div>
    <h2 class="title">六、设岗学科领域的基本情况</h2>
    <div>
      1.学校在设置重点、一般岗位的学科领域和具体研究方向上的学科建设情况。<br />
      2.创新平台和重点科研基地建设情况。<br />
      3.近年来取得的重要科学成果、实验室和仪器设备情况以及现有人员情况。<br />
    </div>
    <el-form :model="formData" ref="formRef">
      <el-form-item prop="学科建设情况" :rules="{ required: true, message: '请输入学科建设情况' }">
        <el-input v-model="formData.学科建设情况" type="textarea"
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
let props = defineProps({
  projectData: {
    type: Object,
    default: () => {},
  },
});
let emit = defineEmits(["setData"]);
let formRef = ref(null);
let formData = ref({});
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
          设岗学科领域的基本情况: formData.value.学科建设情况,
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
  if (res.设岗学科领域的基本情况 !== null) {
    formData.value.学科建设情况 = res.设岗学科领域的基本情况;
  }
};
onMounted(() => {
  setData(props.projectData);
});
</script>
<style lang="scss" scoped></style>
