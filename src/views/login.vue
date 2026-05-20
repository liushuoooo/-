<template>
  <div class="login-container">
    <div class="login-header">
      <div style="font-size: 38px; font-weight: bold; padding: 30px 0 10px 100px; color: #006699; display: flex; align-items: center">
        <img :src="logo" alt="" style="width: 100px; height: 100px; margin-right: 10px" />
        <div>河北省高等学校科研业务综合服务平台3.0</div>
      </div>
      <el-divider style="margin: 0" />
    </div>
    <div class="login-content">
      <div style="display: flex; position: absolute; top: 38%; left: 40%; width: 58%">
        <div class="login-left" style="width: 46%; background-color: #fff; margin-right: 30px">
          <div class="header" style="background-color: #f1f9f2; padding: 10px; font-size: 16px; font-weight: bold">提示信息</div>
          <div class="content" style="padding: 10px">
            <!-- <div style="font-size: 14px">友情提示:</div>
            <div style="font-size: 14px">
              需要继续填报平台年度绩效和基本科研业务费的高校用户，可以点击 <a href="https://kygl3.hdvtc.edu.cn" style="color: #3a78ef" target="_blank">此处</a> 进行填报。
            </div> -->
          </div>
        </div>
        <div class="login-right" style="width: 40%; min-width: 286px">
          <div style="padding: 10px; background-color: #f1f9f2; font-size: 16px; font-weight: bold">登录</div>
          <span style="color: #ff0000; font-size: 12px; text-align: center; letter-spacing: -1px; display: block; padding: 4px 0"
            >本平台为互联网非涉密平台，严禁处理、传输国家秘密！</span
          >
          <el-form ref="loginRef" :model="loginForm" :rules="loginRules" class="login-form" v-if="loginType == 1">
            <el-form-item prop="tenantId" v-show="defaultSettings.showTenant">
              <el-select v-model="loginForm.tenantId" size="default" placeholder="请选择租户" style="width: 100%" @change="handleTenantId">
                <el-option value="tenant0" label="默认租户"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item prop="username">
              <el-input v-model="loginForm.username" type="text" auto-complete="off" :placeholder="$t('login.account')">
                <template #prefix>
                  <svg-icon name="user" class="input-icon" />
                </template>
              </el-input>
            </el-form-item>
            <el-form-item prop="password">
              <el-input
                v-model="loginForm.password"
                show-password
                type="password"
                auto-complete="off"
                :placeholder="$t('login.password')"
                @keyup.enter="handleLogin">
                <template #prefix>
                  <svg-icon name="password" class="input-icon" />
                </template>
              </el-input>
            </el-form-item>
            <el-form-item v-if="captchaOnOff != 'off'" prop="code">
              <div style="display: flex; align-items: center; width: 100%; height: 100%;justify-content: space-between;">
                <el-input style="width: 66%;" v-model="loginForm.code" auto-complete="off" :placeholder="$t('login.captcha')" @keyup.enter="handleLogin">
                  <template #prefix>
                    <svg-icon name="validCode" class="input-icon" />
                  </template>
                </el-input>
                <el-image style="width: 30%;height: 90%" :src="codeUrl" @click="getCode" class="login-code-img" />
              </div>
            </el-form-item>
            <el-form-item class="login-select flex" prop="userType">
              <el-select v-model="loginForm.userType" placeholder="请选择用户类型" style="width: 100%">
                <el-option v-for="item in userList" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
            <el-form-item style="width: 100%" :style="{ 'margin-top': captchaOnOff == 'off' ? '20px' : '' }">
              <el-button :loading="loading" size="default" round type="primary" style="width: 100%" @click.prevent="handleLogin">
                <span v-if="!loading">{{ $t('login.btnLogin') }}</span>
                <span v-else>登 录 中...</span>
              </el-button>
            </el-form-item>
          </el-form>
        </div>
      </div>
    </div>
    <div class="login-footer">©2025 河北省教育数字环境实验室 &nbsp; 技术支持电话: 0311-85659521 17631187409</div>
  </div>
</template>

<script setup>
import { decrypt } from '@/utils/jsencrypt'
import { getCodeImg } from '@/api/system/login'
import Cookies from 'js-cookie'
import defaultSettings from '@/settings'
import useUserStore from '@/store/modules/user'
import logo from '@/assets/images/jytlogo.jpg'
const userStore = useUserStore()
watch(
  () => userStore.loginType,
  (val) => {
    if (val == 3) {
      handleShowQrLogin()
    }
  },
  {
    immediate: true
  }
)
const router = useRouter()
const route = useRoute()
const redirect = ref()
watch(
  () => route.query.redirect,
  (newRoute) => {
    redirect.value = newRoute
  },
  { immediate: true }
)
const { proxy } = getCurrentInstance()
const loginForm = ref({
  username: '',
  password: '',
  rememberMe: false,
  code: '',
  uuid: '',
  tenantId: userStore.tenantId,
  userType: null
})
const codeUrl = ref('')
// 验证码开关
const captchaOnOff = ref('')
const loginRules = {
  username: [{ required: true, trigger: 'blur', message: '请输入您的账号' }],
  password: [{ required: true, trigger: 'blur', message: '请输入您的密码' }],
  code: [{ required: true, trigger: 'change', message: '请输入验证码' }],
  userType: [{ required: true, trigger: 'change', message: '请选择用户类型' }]
}
const userList = [
  {
    value: 2,
    label: '申报人'
  },
  {
    value: 4,
    label: '高校管理员'
  },
  {
    value: 16,
    label: '专家用户'
  },
  {
    value: 32,
    label: '教育厅管理员'
  },
  {
    value: 1,
    label: '平台负责人'
  }
]
const loginType = computed({
  get: () => userStore.loginType,
  set: (val) => {
    userStore.loginType = val
  }
})
const loading = ref(false)
function getCode() {
  getCodeImg().then((res) => {
    codeUrl.value = 'data:image/gif;base64,' + res.data.img
    loginForm.value.uuid = res.data.uuid
    captchaOnOff.value = res.data.captchaOff
  })
}
function handleLogin() {
  proxy.$refs.loginRef.validate((valid) => {
    if (valid) {
      loading.value = true
      // 勾选了需要记住密码设置在cookie中设置记住用户名和密码
      // if (loginForm.value.rememberMe) {
      //   Cookies.set('username', loginForm.value.username, { expires: 7 })
      //   Cookies.set('password', encrypt(loginForm.value.password), { expires: 7 })
      //   Cookies.set('rememberMe', loginForm.value.rememberMe, { expires: 7 })
      // } else {
      //   // 否则移除
      //   Cookies.remove('username')
      //   Cookies.remove('password')
      //   Cookies.remove('rememberMe')
      // }
      // 调用action的登录方法
      userStore
        .login(loginForm.value)
        .then(() => {
          proxy.$modal.msgSuccess(proxy.$t('login.loginSuccess'))
          const query = route.query
          const otherQueryParams = Object.keys(query).reduce((acc, cur) => {
            if (cur !== 'redirect') {
              acc[cur] = query[cur]
            }
            return acc
          }, {})
          router.push({ path: redirect.value || '/', query: otherQueryParams })
        })
        .catch((error) => {
          proxy.$modal.msgError(error.msg)
          loading.value = false
          if (captchaOnOff.value) {
            getCode()
          }
        })
    }
  })
}
function getCookie() {
  const username = Cookies.get('username')
  const password = Cookies.get('password')

  if (username !== undefined) {
    loginForm.value.username = username
  }

  if (password !== undefined) {
    try {
      loginForm.value.password = decrypt(password)
    } catch (error) {
      console.error('Failed to decrypt saved password:', error)
      loginForm.value.password = ''
    }
  }

  // loginForm.value.rememberMe = rememberMe === undefined ? false : Boolean(rememberMe)
}
function handleShowQrLogin() {
  nextTick(() => {
    proxy.$refs.qrLoginRef.generateCode()
  })
}
function handleTenantId() {
  userStore.tenantId = loginForm.value.tenantId
  getCode()
}
onMounted(() => {
  getCode()
  getCookie()
})
</script>

<style lang="scss" scoped>
.login-container {
  width: 100%;
  height: 100%;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  .login-content {
    flex: 1;
    display: flex;
    background: url('@/assets/images/bgjyt.jpg') no-repeat 0 50% / 100% 80%;
    .login-right {
      background-color: #e9f2f9;
      padding: 0 0 0px;
      .login-form {
        padding: 0 30px;
        .el-input {
          height: 40px;
        }
        :deep(.el-select .el-select__wrapper) {
          height: 40px;
        }
        .el-button {
          margin: 0 auto;
        }
      }
    }
  }
  .login-footer {
    text-align: center;
    font-size: 12px;
  }
}
.forget-pwd {
  color: #ccc;
  margin-left: 10px;
  cursor: pointer;
  border-left: 1px solid;
  padding-left: 10px;
}
.qrCode {
  width: 160px;
  height: 160px;
  line-height: 160px;
}
</style>
