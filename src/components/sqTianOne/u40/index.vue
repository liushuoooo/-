<template>
  <A1 :project-data="projectData" :xiangmuMing="props.xiangmuMing" :userid="props.userid" />
  <A2 :project-data="projectData" :userid="props.userid" />
  <A3 :project-data="projectData" />
  <A4 :project-data="projectData" />
</template>

<script setup>
import { api31 } from '@/api/sqs_tian'
import { ElMessage } from 'element-plus'
import A1 from './1.vue'
import A2 from './2.vue'
import A3 from './3.vue'
import A4 from './4.vue'
const props = defineProps({
  appid: {
    type: Number,
    default: null
  },
  batchid: {
    type: Number,
    default: null
  },
  xiangmuMing: {
    type: String,
    default: ''
  },
  userid: {
    type: Number,
    default: null
  }
})
const projectData = ref({})
const getData = async () => {
  try {
    const res = await api31({ appid: props.appid })
    if (res.code === 200) {
      projectData.value = res.data
    } else {
      ElMessage.error(res.Message)
    }
  } catch (error) {
    ElMessage.error('获取数据失败')
  }
}

onMounted(() => {
  getData()
})
</script>

<style lang="scss" scoped>
:deep(.el-tabs__header) {
  margin-top: 0;
  padding: 0;
  position: fixed;
  left: 0;
  top: 5px;
  height: 40px;
  z-index: 9999;
  width: 100%;
}

:deep(.el-tabs__content) {
  top: 10px;
}

.main-content {
  box-sizing: border-box;

  :deep(.demo-tabs .el-tabs__content) {
    overflow-y: auto;
  }

  :deep(.el-tabs__nav-wrap) {
    background-color: #ecf0f1;
    padding: 6px;

    .el-tabs__nav-scroll {
      background-color: #f8f8f8;
    }
  }

  :deep(.el-tabs__nav) {
    .el-tabs__item:nth-child(2) {
      padding-left: 20px;
    }

    .el-tabs__item:last-child {
      padding-right: 20px;
    }

    .el-tabs__item.is-active {
      color: #fff;
      background-color: #3ca2e0;
    }
  }
}
</style>
