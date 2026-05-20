<template>
  <div>
    <h2>十、学校计划为申请人提供的科研条件</h2>
    学校准备为申请人提供的工作条件，科研支持经费，仪器设备等。
    <el-form :model="formData" ref="formRef">
      <el-form-item
        prop="科研条件"
        :rules="[
          { required: true, message: '请输入科研条件' },
        ]"
      >
        <el-input
          v-model="formData.科研条件"
          type="textarea"
          :autosize="{ minRows: 6, maxRows: 6 }"
          :maxlength="1000"
          show-word-limit
        />
      </el-form-item>
    </el-form>
    <h2>十一、申请人承诺</h2>
    <el-input
      :value="text"
      disabled
      type="textarea"
      :autosize="{ minRows: 6, maxRows: 6 }"
      :maxlength="1000"
      show-word-limit
    />
    <h2>十二、学校审核意见</h2>
    <el-input
      :value="text2"
      disabled
      type="textarea"
      :autosize="{ minRows: 6, maxRows: 6 }"
      :maxlength="1000"
    />
    <el-button @click="download"> 下载承诺书 </el-button>
    <AppAttrsUploader v-model="singleImg" :max-count="1" file-format="pdf" button-text="上传PDF" />
    <div class="dialog-footer" style="text-align: center; margin-top: 10px">
      <el-button type="primary" @click="submit"> 保存 </el-button>
    </div>
  </div>
</template>

<script setup>
import { ElMessage } from "element-plus";
import AppAttrsUploader from '@/components/AppAttrsUploader.vue'

let props = defineProps({
  projectData: {
    type: Object,
    default: () => {},
  },
});
let emit = defineEmits(["setData"]);
let singleImg = ref([]);
const formData = ref({});
let formRef = ref(null);
let text =
  "本人郑重承诺： 所提供的所有个人信息和申报材料（包括学历证书、职称证书、获奖证书及论文、业绩证明等）均真实、准确、有效， 且不存在任何知识产权问题和学术诚信问题。 本人不存在政治立场、科研诚信、师德师风、品行、廉洁及违规违纪等问题。 如有伪造、剽窃等弄虚作假行为，自愿按有关规定接受处理。";
let text2 =
  "（ 对是否同意申报，对申请者资助经费及所需人力、物力条件保障等签署具体意见。）";

const submit = async () => {
  try {
    await formRef.value?.validate();
    let obj = {
      BatchId: 0,
      ProjectType: 0,
      FormData: {
        学校计划为申请人提供的科研条件: formData.value.科研条件,
        申请承诺学校推荐意见_pic: singleImg.value,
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
  if (res.学校计划为申请人提供的科研条件 !== null) {
    formData.value.科研条件 = res.学校计划为申请人提供的科研条件;
  }
  singleImg.value = res.申请承诺学校推荐意见_pic ? res.申请承诺学校推荐意见_pic : [];
};
const download = () => {
  window.open("/v1/api/download/chengnuo", "_blank");
};
onMounted(() => {
  setData(props.projectData);
});
</script>
<style lang="scss" scoped>
.preview-image {
  :deep(.el-image-viewer__wrapper) {
    .el-image-viewer__img {
      background: none;
      border: none;
    }
  }
}
</style>
