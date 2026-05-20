<template>
  <div class="app-container">
    <el-row :gutter="20">
      <el-col :span="6" :xs="24">
        <el-card class="box-card" style="height: 100%">
          <template v-slot:header>
            <div class="clearfix">
              <span>{{ $t('user.personalInfo') }}</span>
            </div>
          </template>
          <div>
            <div class="text-center">
              <userAvatar />
            </div>
            <ul class="list-group list-group-striped">
              <li v-if="state.user.declarerinfo?.relyingunit" class="list-group-item">
                <el-icon>
                  <House />
                </el-icon>
                归属单位
                <div class="pull-right">{{ state.user.declarerinfo.relyingunit }}</div>
              </li>
              <li v-if="state.user.declarerinfo?.nickName" class="list-group-item">
                <el-icon>
                  <Notification />
                </el-icon>
                姓名
                <div class="pull-right">{{ state.user.nickName }}</div>
              </li>
              <li v-if="state.user.declarerinfo?.idnumber" class="list-group-item">
                <el-icon>
                  <CreditCard />
                </el-icon>
                身份证号
                <div class="pull-right">{{ state.user.declarerinfo.idnumber }}</div>
              </li>
              <li v-if="state.user.declarerinfo?.email" class="list-group-item">
                <el-icon>
                  <message />
                </el-icon>
                电子邮件
                <div class="pull-right">{{ state.user.declarerinfo.email }}</div>
              </li>
              <li v-if="state.user.declarerinfo?.tel" class="list-group-item">
                <el-icon>
                  <Iphone />
                </el-icon>
                手机号
                <div class="pull-right">{{ state.user.declarerinfo.tel }}</div>
              </li>
              <li v-if="state.user.declarerinfo?.officenumber" class="list-group-item">
                <el-icon>
                  <Cellphone />
                </el-icon>
                办公电话
                <div class="pull-right">{{ state.user.declarerinfo.officenumber }}</div>
              </li>
            </ul>
            <div v-if="state.user?.userType == 2" style="margin-top: 10px; font-weight: 700">以上基本信息修改请联系校级管理员</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="18" :xs="24">
        <el-card style="height: 100%">
          <template v-slot:header>
            <div class="clearfix">
              <span>{{ $t('user.basicInfo') }}</span>
            </div>
          </template>
          <el-tabs v-model="activeTab">
            <el-tab-pane v-if="!isShow && isJibenShow" :label="$t('user.basicInfo')" name="userinfo">
              <userInfo :user="state.user" :protitleOptions="protitleOptions" />
            </el-tab-pane>
            <el-tab-pane v-if="isShow" label="基础信息" name="log">
              <operLog :form="form" :obj="obj" :protitleOptions="protitleOptions"></operLog>
            </el-tab-pane>
            <el-tab-pane v-if="isShow" label="专业信息" name="loginlog">
              <loginLog :form="form" :obj="obj"></loginLog>
            </el-tab-pane>
            <el-tab-pane v-if="isShow" label="学术成就" name="accountBind">
              <accountBind :form="form" :obj="obj"></accountBind>
            </el-tab-pane>
            <el-tab-pane v-if="isShow" label="参评确认" name="financialinfo">
              <reviewExpertsConfirm :form="form" :obj="obj"></reviewExpertsConfirm>
            </el-tab-pane>
            <el-tab-pane :label="$t('user.changePwd')" name="resetPwd">
              <resetPwd />
            </el-tab-pane>
            <el-tab-pane v-if="isSchoolShow" label="学校信息" name="schoolinfo">
              <schoolInfo :form="form" />
            </el-tab-pane>
            <!-- <el-tab-pane :label="$t('menu.operLog')" name="log">
              <operLog></operLog>
            </el-tab-pane>
            <el-tab-pane :label="$t('menu.loginLog')" name="loginlog">
              <loginLog></loginLog>
            </el-tab-pane>
            <el-tab-pane label="账号绑定" name="accountBind">
              <accountBind></accountBind>
            </el-tab-pane> -->
          </el-tabs>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup name="Profile">
import userAvatar from './userAvatar'
import userInfo from './userInfo'
import resetPwd from './resetPwd'
import operLog from './operLog.vue'
import loginLog from './loginLog.vue'
import accountBind from './accountBind.vue'
import schoolInfo from './schoolInfo.vue'
import reviewExpertsConfirm from './reviewExpertsConfirm.vue'
import useUserStore from '@/store/modules/user'
import { getPersonalCenterApi } from '@/api/system/user'
import { useRoute } from 'vue-router'
import { api13 } from '@/api/sqs_tian'

import dayjs from 'dayjs'
const route = useRoute()
const activeTab = ref('userinfo')
const userStore = useUserStore()
const state = reactive({
  user: {},
  roles: [],
  roleGroup: {},
  postGroup: {},
  form: {}
})
const { form, user } = toRefs(state)
const isJibenShow = ref(true)
const isShow = ref(false)
const isSchoolShow = ref(false)
const protitleOptions = ref([])
const obj = reactive({
  id: '',
  userid: ''
})
const getUserInfo = async () => {
  try {
    const { roleId } = userStore.userInfo.roles[0]
    const res = await getPersonalCenterApi({ userType: roleId == 2 || roleId == 10 ? 2 : roleId == 3 ? 4 : 16 })
    if (res.code === 200) {
      user.value = res.data
      const { roleId } = userStore.userInfo.roles[0]
      const { userType } = user.value
      if (roleId == 5 || roleId == 6 || roleId == 7) {
        isShow.value = true
        activeTab.value = 'log'
        obj.id = res.data.reviewExpertsDetail.id
        obj.userid = res.data.reviewExpertsDetail.userid
        form.value = res.data.reviewExpertsDetail
        form.value.reviewExpertsprojects = res.data.reviewExpertsDetail.reviewExpertsprojects?.map((item) => {
          item.approvaldate = dayjs(item.approvaldate).format('YYYY-MM-DD')
          return item
        })
        form.value.reviewExpertsachiawards = res.data.reviewExpertsDetail.reviewExpertsachiawards?.map((item) => {
          item.awardingdate = dayjs(item.awardingdate).format('YYYY-MM-DD')
          return item
        })
        form.value.reviewExpertsappointments = res.data.reviewExpertsDetail.reviewExpertsappointments?.map((item) => {
          item.approvaldate = dayjs(item.approvaldate).format('YYYY-MM-DD')
          return item
        })
      } else if (userType == 4) {
        activeTab.value = 'schoolinfo'
        form.value = res.data
        isSchoolShow.value = true
      } else if (userType == 32) {
        activeTab.value = 'resetPwd'
        isJibenShow.value = false
      }
    }
  } catch (error) {
    return
  }
}
const getJobTitleData = async () => {
  try {
    const res = await api13()
    if (res.code === 200) {
      protitleOptions.value = res.data.map((item) => ({
        value: item.name,
        label: item.name
      }))
    }
  } catch (error) {
    return
  }
}
watch(
  () => route.query,
  (newVal) => {
    if (newVal.tab) {
      activeTab.value = 'resetPwd'
    }
  },
  { immediate: true }
)
onMounted(() => {
  getUserInfo()
  getJobTitleData()
})
</script>

<style scoped>
.list-group-striped>.list-group-item {
  border-left: 0;
  border-right: 0;
  border-radius: 0;
  padding-left: 0;
  padding-right: 0;
}

.list-group {
  padding-left: 0px;
  list-style: none;
}

.list-group-item {
  border-bottom: 1px solid #e7eaec;
  margin-bottom: -1px;
  padding: 11px 0px;
  font-size: 13px;
}

.pull-right {
  float: right !important;
}
</style>
