<template>
  <div class="container">
    <div style="padding: 0 12%">
      <div style="text-align: center; line-height: 30px; font-family: 方正小标宋_GBK; font-size: 22px">
        <div>河北省教育厅</div>
        <div>关于2026年度河北省高等学校科研项目</div>
        <div>评审结果的公示</div>
      </div>
      <div style="font-family: 仿宋; font-size: 18px">
        <p style="text-indent: 40px; line-height: 24px">
          2026年度河北省高等学校科研项目审核、评审工作已经结束。按照《河北省教育厅关于申报2026年度河北省高等学校科学研究项目的通知》（冀教科〔2025〕8号）要求，在学校择优推荐的基础上，省教育厅组织相关专家开展了项目评审工作。
        </p>
        <p style="text-indent: 40px; line-height: 24px">
          现将评审结果进行公示，公示期自2025年11月13日起至2025年11月17日。在公示期内，任何单位或个人如有异议，请以书面形式将提出异议的理由和事实依据等相关材料寄（送）至河北省教育厅科学技术处。以单位名义提出异议的，应当加盖本单位公章。个人提出异议的，应当签署真实姓名及联系方式。公示期满无异议或异议处理完毕，省教育厅将正式下达立项计划。
        </p>
        <p>联系电话：0311-66005159;0311-66005153</p>
        <p><span>地&nbsp;&nbsp;&nbsp;址</span>：石家庄市中山西路449号，邮编：050051</p>
        <p>附件：项目评审通过名单</p>
        <div style="padding-left: 76%">
          <p>河北省教育厅</p>
          <p>2025年11月13日</p>
        </div>
      </div>
    </div>
    <!-- 图片轮播 -->
    <el-carousel ref="carouselRef" :autoplay="false" trigger="click" arrow="never" indicator-position="none"
      height="80vh" style="margin-top: 0vh">
      <el-carousel-item>
        <!-- <el-image v-if="currentImageSrc" :src="currentImageSrc" fit="cover" style="width: 100%; height: 100%" /> -->
        <el-watermark content="河北省教育厅" :font="{ fontSize: 20 }" :rotate="-40"
          style="width: 80%; height: 100%; display: flex; justify-content: center" :z-index="1000">
          <img v-if="currentImageSrc" :src="currentImageSrc" @contextmenu.prevent style="width: 80%; height: 100%;" />
          <div v-else style="display: flex; align-items: center; justify-content: center">加载中...</div>
        </el-watermark>
      </el-carousel-item>
    </el-carousel>
    <div style="display: flex; justify-content: center">
      <el-button size="small" type="primary" @click="prevImage">上一张</el-button>
      <el-button size="small" type="primary" @click="nextImage">下一张</el-button>
    </div>
  </div>
</template>
<script setup>
import { ElMessage } from 'element-plus'
import { getPublicNoticeNum, getPublicNoticeBase64 } from '@/api/platform/summary'
const carouselRef = ref(null)
const currentImageSrc = ref('')
const currentId = ref(1) // 当前图片ID，从1开始
const maxId = ref(1) // 最大ID（图片总数）
const imageCache = ref({}) // 图片缓存，避免重复请求
// 加载指定ID的图片
async function loadImage(id) {
  // 如果ID超出范围，不加载
  if (id < 1 || id > maxId.value) {
    return
  }
  // 如果缓存中有，直接使用
  if (imageCache.value[id]) {
    currentImageSrc.value = imageCache.value[id]
    return
  }
  try {
    const result = await getPublicNoticeBase64({ id })
    if (result.code == 200) {
      imageCache.value[id] = result.data
      currentImageSrc.value = result.data
    }
  } catch (error) {
    return
  }
}
// 初始化：获取图片总数并加载第一张
async function init() {
  try {
    const res = await getPublicNoticeNum()
    if (res.code == 200) {
      maxId.value = res.data || 1
      currentId.value = 1
      await loadImage(1)
    }
  } catch (error) {
    return
  }
}
// 切换到上一张（左切换，ID减1）
function prevImage() {
  if (currentId.value > 1) {
    currentId.value--
    loadImage(currentId.value)
  } else {
    ElMessage.warning('已经是第一张图片了')
  }
}
// 切换到下一张（右切换，ID加1）
function nextImage() {
  if (currentId.value < maxId.value) {
    currentId.value++
    loadImage(currentId.value)
  } else {
    ElMessage.warning('已经是最后一张图片了')
  }
}
onMounted(() => {
  init()
})
</script>
<style lang="scss" scoped>
.container {
  .el-carousel__item {
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
