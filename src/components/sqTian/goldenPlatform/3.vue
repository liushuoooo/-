<template>
  <div class="sub-project-container">
    <h2 class="title">三、科学研究业绩综述</h2>
    <div class="title">
      1.取得的国内外同行公认的重要学术成就和创新性成果。<br />
      2.成果的科学价值或社会经济意义。<br />
    </div>
    <el-form ref="formRef" :model="formData">
      <el-form-item
        prop="科学研究业绩综述"
        :rules="{ required: true, message: '请输入科学研究业绩综述' }"
      >
        <el-input
          type="textarea"
          v-model="formData.科学研究业绩综述"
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
    await formRef.value.validate();
    let data = {
      BatchId: 0,
      ProjectType: 0,
      FormData: {
        科学研究业绩综述: formData.value.科学研究业绩综述,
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
    console.log(error);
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
  formData.value.科学研究业绩综述 = res.科学研究业绩综述 || "";
};
onMounted(() => {
  setData(props.projectData);
});
</script>

<style lang="scss" scoped>
.sub-project-container {
  .section-title {
    text-align: center;
    font-size: 18px;
    background-color: #f2f2f2;
    padding: 10px;
  }
}
</style>
