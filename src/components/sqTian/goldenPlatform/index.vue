<template>
  <div class="main-content">
    <el-tabs v-model="activeTab" tab-position="top" class="demo-tabs" @tab-click="handleTabClick">
      <el-tab-pane v-for="tab in tabList" :key="tab.name" :label="tab.label" :name="tab.name">
        <component :is="tab.component" :project-data="projectData" :subject="subject" :subject-arr="subjectArr" @setData="setData" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import A1 from './1.vue'
import A2 from './2.vue'
import A3 from './3.vue'
import A4 from './4.vue'
import A5 from './5.vue'
import A6 from './6.vue'
import A7 from './7.vue'
import A8 from './8.vue'
import A9 from './9.vue'
import A10 from './10.vue'
import A11 from './11.vue'
const projectData = ref({});
const subject = ref([]);
const subjectArr = ref([]);
// 当前激活的标签页
const activeTab = ref('tab1')
// 组件列表 - 更简洁的配置方式
const components = [A1, A2, A3, A4, A5, A6, A7, A8, A9, A10, A11]
// 动态生成标签页配置列表
const tabList = computed(() => {
  return components.map((component, index) => ({
    name: `tab${index + 1}`,
    label: `第${['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一'][index]}页`,
    component
  }))
})
// 标签页点击事件
const handleTabClick = (tab) => {}
const getData = async () => {
  try {
    const obj = { BatchId: 2, ProjectType: 2 };
    const res = await getApplication(obj);
    if (res.Code === 0) {
      projectData.value = res.Data;
    } else {
      ElMessage.error(res.Message);
    }
  } catch (error) {
    ElMessage.error("获取数据失败");
  }
};
const getSubject = async () => {
  const res = await getSubjectsComponetFriendly();
  subject.value = res.map((item) => {
    return {
      ...item,
      children: item.children.map((item2) => {
        if (item2.children && item2.children.length === 0) {
          const { children, ...rest } = item2;
          return rest;
        }
        return item2;
      }),
    };
  });
  subjectArr.value = subject.value.map((item) => {
    return {
      label: item.label,
      value: item.value,
    };
  });
};
const setData = (data) => {
  projectData.value = data;
};

onMounted(() => {
  getSubject();
  getData();
});
</script>

<style lang="scss" scoped>
.main-content {
  padding: 0 20px;
  box-sizing: border-box;
  :deep(.demo-tabs .el-tabs__content) {
    max-height: 760px;
    overflow-y: auto;
  }
}
</style>
