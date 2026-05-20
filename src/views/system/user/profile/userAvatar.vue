<template>
  <div class="user-info-head">
    <el-avatar shape="circle" :size="120" :src="avatarSrc" />
  </div>
</template>

<script>
import userLogo from '@/assets/images/userLogo.png'

export default {
  setup() {
    // 使用固定的userLogo.png图片
    const avatarSrc = ref(userLogo)

    return {
      avatarSrc
    }
  }
}
</script>

<style lang="scss" scoped>
.user-info-head {
  position: relative;
  display: inline-block;
  width: 120px;
  height: 120px;

  img {
    width: 100%;
  }
}
</style>
