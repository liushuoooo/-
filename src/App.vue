<template>
  <el-config-provider :locale="locale" :size="size">
    <router-view />
  </el-config-provider>

</template>
<script setup>
import { ElConfigProvider } from 'element-plus'
import useAppStore from './store/modules/app'
import zhCn from 'element-plus/dist/locale/zh-cn' // 中文语言
import en from 'element-plus/dist/locale/en' // 英文语言
import thTw from 'element-plus/dist/locale/zh-tw' //繁体

const lang = computed(() => {
  return useAppStore().lang
})
const locale = ref(zhCn)
const size = ref(useAppStore().size)

watch(
  lang,
  (val) => {
    if (val == 'en') {
      locale.value = en
    } else if (val == 'zh-tw') {
      locale.value = thTw
    } else {
      locale.value = zhCn
    }
  },
  {
    immediate: true
  }
)
</script>
<style lang="scss">
.custom-message-box {
  width: 650px !important;
  .el-message-box__status {
    display: none;
  }
}
.task-assignment-dialog .el-dialog__headerbtn {
  position: fixed;
  top: 15%;
  right: 4%;
  z-index: 10;
}
</style>
