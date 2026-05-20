<template>
  <div class="page-container">
    <h3 class="pagetitle">项目概述</h3>
    <el-form :model="formData" ref="formRef" label-width="auto" label-position="top">
      <el-form-item v-if="!isReadOnly" prop="implementationcontent" label="实施内容"
        :rules="[{ required: true, message: '请输入实施内容', trigger: 'blur' }]">
        <el-input v-model="formData.implementationcontent" type="textarea" :rows="8"
          placeholder="实施内容(包括主要研究内容、目标以及完成情况，限500字以内)" show-word-limit :maxlength="500" />
      </el-form-item>
      <p v-else>实施内容：{{ formData.implementationcontent }}</p>
      <el-form-item v-if="!isReadOnly" prop="innovation" label="创新性及应用前景简介"
        :rules="[{ required: true, message: '请输入创新性及应用前景简介', trigger: 'blur' }]">
        <el-input v-model="formData.innovation" type="textarea" :rows="6"
          placeholder="创新性及应用前景简介(包括新理论、新方法、新技术、新材料、新工艺、新产品等，限300字以内)" show-word-limit :maxlength="300" />
      </el-form-item>
      <p v-else>创新性及应用前景简介：{{ formData.innovation }}</p>
      <el-form-item v-if="!isReadOnly" prop="technicalprogress" label="项目提升"
        :rules="[{ required: true, message: '请输入项目在提升产业技术进步、推动经济社会发展等方面对我省的促进和带动作用', trigger: 'blur' }]">
        <el-input v-model="formData.technicalprogress" type="textarea" :rows="6"
          placeholder="项目在提升产业技术进步、推动经济社会发展等方面对我省的促进和带动作用(限300字以内)" show-word-limit :maxlength="300" />
      </el-form-item>
      <p v-else>项目提升：{{ formData.technicalprogress }}</p>
      <h3 class="pagetitle">主要技术文件目录及来源</h3>
      <el-form-item v-if="!isReadOnly" prop="documentsource"
        :rules="[{ required: true, message: '请输入主要技术文件目录及来源', trigger: 'blur' }]">
        <el-input v-model="formData.documentsource" type="textarea" :rows="8" show-word-limit :maxlength="1000" />
      </el-form-item>
      <p v-else>{{ formData.documentsource }}</p>
    </el-form>
    <div v-if="!isReadOnly" class="pagefooter">
      <el-button type="primary" size="small" @click="submit('暂存')"> 暂存 </el-button>
      <el-button type="success" size="small" @click="submit()"> 保存 </el-button>
    </div>
  </div>
</template>
<script setup>
import { saveContextApi } from '@/api/platform/checkcert'
const { proxy } = getCurrentInstance()
const props = defineProps({
  projectData: {
    type: Object,
    default: () => { }
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['getData'])
const formData = ref({})
const formRef = ref(null)

async function submit(flag = '保存') {
  try {
    if (flag === '保存') {
      await formRef.value.validate()
    }
    const data = {
      ...formData.value,
      appid: history.state.appid
    }
    const res = await saveContextApi(data)
    if (res.code === 200) {
      proxy.$modal.msgSuccess(flag + '成功')
      emit('getData')
    }
  } catch (error) { }
}
function setData(res) {
  const { implementationcontent, innovation, technicalprogress, documentsource } = res.acceptancesummary
  formData.value = {
    implementationcontent,
    innovation,
    technicalprogress,
    documentsource
  }
}
watch(
  () => props.projectData,
  (newProjectData) => {
    if (Object.keys(newProjectData).length > 0) {
      setData(newProjectData)
    }
  },
  { immediate: true }
)
</script>
<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}
</style>
