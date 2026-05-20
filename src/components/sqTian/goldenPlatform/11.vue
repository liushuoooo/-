<template>
  <div>
    <h2>十三、附件目录</h2>
    <el-table :data="tableData8" border>
      <el-table-column type="index" width="60" label="序号" align="center" />
      <el-table-column prop="附件类型" label="附件类型" />
      <el-table-column prop="附件" label="附件名称">
        <template #default="scope">
          <div v-if="scope.row.附件">
            {{ scope.row.附件 }}
            <el-button type="primary" link @click="handleView(scope.row)"
              >查看</el-button
            >
            <el-button type="primary" link @click="handleDownload(scope.row)"
              >下载</el-button
            >
            <el-button type="danger" link @click="handleDelete(scope.row)"
              >删除</el-button
            >
          </div>
          <el-upload
            v-else
            :on-change="handleChange"
            :show-file-list="false"
            :auto-upload="false"
          >
            <el-button type="primary">点击上传</el-button>
          </el-upload>
        </template>
      </el-table-column>
    </el-table>
    <div class="dialog-footer" style="text-align: center; margin-top: 10px">
      <el-button type="primary" @click="submit"> 保存 </el-button>
    </div>
  </div>
</template>

<script setup>
import { ElMessage,ElMessageBox } from "element-plus";
const props = defineProps({
  projectData: {
    type: Object,
    default: () => {},
  },
});
let tableData8 = ref([
  {
    id: 1,
    附件类型: "项目负责人主要论著首页及刊物封面扫描件",
    附件: "",
  },
  {
    id: 2,
    附件类型: "省部级以上科研项目批复函扫描件",
    附件: "",
  },
  { id: 3, 附件类型: "获奖或专利证书扫描件", 附件: "" },
  {
    id: 4,
    附件类型: "研究咨询报告采纳证明、领导批示扫描件",
    附件: "",
  },
  {
    id: 5,
    附件类型: "产生经济效益和社会效益证明材料",
    附件: "",
  },
  {
    id: 6,
    附件类型: "横向项目协议书和银行到款单扫描件",
    附件: "",
  },
  {
    id: 7,
    附件类型: "与合作单位签订的合作协议扫描件、合同到账经费证明材料",
    附件: "",
  },
  {
    id: 8,
    附件类型: "合作企业为“专精特新”、 “小巨人”、高新技术企业证明材料",
    附件: "",
  },
  { id: 9, 附件类型: "其他", 附件: "" },
]);
const previewVisible = ref(false);
const previewUrl = ref();
const emit = defineEmits(["setData"]);
const submit = async () => {
  try {
    let obj = {
      BatchId: 0,
      ProjectType: 0,
      FormData: {
        附件目录: tableData8.value.map((item) => ({
          附件类型: item.附件类型,
          附件: item.附件 || [],
        })),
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
const handleChange = (file, fileList) => {
  const isPDF = file.raw.type === "application/pdf";
  if (isPDF) {
    ElMessage.success("上传成功");
    tableData8.value[0].fileUrl = file.raw;
  } else {
    ElMessage.error("只能上传PDF文件！");
  }
};
const handleView = (row) => {
  previewUrl.value = URL.createObjectURL(row.fileUrl);
  previewVisible.value = true;
};

const handleDownload = (row) => {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(row.fileUrl);
  link.download = row.附件名称 + ".pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const handleDelete = (row) => {
  ElMessageBox.confirm("您确定要删除吗？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(() => {
    row.fileUrl = "";
  });
};
const getData = async () => {
  try {
    const res = await getApplication({ BatchId: 0, ProjectType: 0 });
    if (res.Code === 0) {
      setData(res.Data);
    } else {
      ElMessage.error(res.Message);
    }
  } catch (error) {
    console.log(error);
  }
};
const setData = (res) => {
  if (res.附件目录 && Array.isArray(res.附件目录)) {
    tableData8.value = tableData8.value.map((item, index) => {
      const matchingItem = res.附件目录[index];
      return {
        ...item,
        附件: matchingItem?.附件 || [],
      };
    });
  }
};
onMounted(() => {
  setData(props.projectData);
});
</script>

<style lang="scss" scoped></style>
