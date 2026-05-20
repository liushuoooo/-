<template>
  <div class="home">
    <!-- 通知 -->
    <el-row :gutter="15" class="mb10">
      <el-col :span="24">
        <el-card :shadow="userType == '16' ? 'always' : 'hover'">
          <template #header>
            <div class="card-header">
              <span class="card-title">
                <el-icon>
                  <Bell />
                </el-icon>
                最新通知
              </span>
            </div>
          </template>
          <div class="notice-container">
            <!-- 专家账号通知 -->
            <div v-if="userType == '16' && !isEndTimeOfReview" style="font-size: 18px">
              <div style="color: #ff352c; font-weight: 600">
                <el-icon style="margin-right: 12px; color: #e6a23c; font-size: 18px">
                  <Clock />
                </el-icon>
                <span>项目评审结束时间为:2025-11-03 20:00，距离评审结束还有{{ getRemainingTime }}。</span>
              </div>
              <ol>
                <li>{{ reviewContent1 }}</li>
                <li>{{ reviewContent2 }}</li>
                <li>须按规定数量对所有项目完成打分后，才能提交该类项目全部评审结果。</li>
                <li>本批次项目评审启用AI辅助评审模块功能，AI评分仅供专家参考。</li>
                <li>每类项目有不同的评审要求，请仔细阅读评审要求后再进行评审。</li>
                <br /><br />
                <div>技术支持电话：0311-85659521、17631187409。</div>
              </ol>
            </div>
            <div v-else>
              <div v-if="latestNotices.length === 0" class="empty-notice">
                <el-empty description="暂无通知" :image-size="60" />
              </div>
              <div v-else class="notice-list">
                <div v-for="notice in latestNotices" :key="notice.noticeId" class="notice-item"
                  @click="handleViewNotice(notice)">
                  <div class="notice-icon">
                    <el-icon>
                      <Document />
                    </el-icon>
                  </div>
                  <div class="notice-content">
                    <div class="notice-title">{{ notice.noticeTitle }}</div>
                    <div class="notice-meta">
                      <span class="notice-type">
                        <el-tag :type="getNoticeTypeTag(notice.noticeType)" size="small">
                          {{ getNoticeTypeLabel(notice.noticeType) }}
                        </el-tag>
                      </span>
                      <span class="notice-time">{{ formatNoticeTime(notice.createTime) }}</span>
                      <span class="notice-publisher">{{ notice.publisher }}</span>
                    </div>
                  </div>
                  <div class="notice-arrow">
                    <el-icon>
                      <ArrowRight />
                    </el-icon>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <!-- 提醒 -->
    <el-row v-if="userType != '16'" :gutter="15" class="mb10">
      <el-col :span="24">
        <el-card shadow="hover">
          <template #header>
            <div class="card-header">
              <span class="card-title">
                <el-icon>
                  <Warning />
                </el-icon>
                办理提醒
              </span>
            </div>
          </template>
          <div class="reminder-container">
            <div v-if="reminderList.length === 0" class="empty-reminder">
              <el-empty description="暂无提醒" :image-size="60" />
            </div>
            <div v-else class="reminder-list">
              <div v-for="(reminder, index) in reminderList" :key="index" class="reminder-item"
                @click="handleViewReminder(reminder)">
                <div class="reminder-icon">
                  <el-icon>
                    <Clock />
                  </el-icon>
                </div>
                <div class="reminder-content">
                  <div class="reminder-title">
                    <span class="reminder-batch">{{ xaingmuNeirong(reminder) }}</span>
                  </div>
                  <div style="color: #c0c4cc; font-size: 12px">项目申报结束时间为:{{ reminder.endDate }}</div>
                </div>
                <div class="reminder-arrow">
                  <el-icon>
                    <ArrowRight />
                  </el-icon>
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <!-- 底部区域 -->
    <PanelGroup v-if="userType != '16'" />
    <!-- 通知详情弹窗 -->
    <zr-dialog title="通知详情" draggable v-model="noticeDialogVisible" width="900px">
      <div>
        <div class="notice-detail">
          <h3 class="notice-detail-title">{{ currentNotice.noticeTitle }}</h3>
          <div class="notice-detail-meta">
            <el-tag :type="getNoticeTypeTag(currentNotice.noticeType)" size="small">
              {{ getNoticeTypeLabel(currentNotice.noticeType) }}
            </el-tag>
            <span class="notice-detail-time">{{ formatNoticeTime(currentNotice.createTime) }}</span>
          </div>
          <div class="notice-detail-content" v-html="currentNotice.noticeContent"></div>
        </div>
      </div>
      <template #footer>
        <el-button @click="noticeDialogVisible = false">关闭</el-button>
      </template>
    </zr-dialog>
    <!-- 提醒详情弹窗 -->
    <zr-dialog title="办理提醒详情" draggable v-model="reminderDialogVisible" width="900px">
      <div>
        <div class="reminder-detail">
          <h3 class="reminder-detail-title">{{ currentReminder.message }}</h3>
          <div class="reminder-detail-meta">
            <el-tag :type="getReminderTagType(currentReminder.days)" size="small"> 剩余{{ currentReminder.days }}天
            </el-tag>
            <span class="reminder-detail-batch">批次类型：{{ currentReminder.batchType }}</span>
            <span class="reminder-detail-project">项目类型：{{ currentReminder.projectType }}</span>
            <span class="reminder-detail-time">到期时间：{{ formatReminderTime(currentReminder.dueDate) }}</span>
            <span class="reminder-detail-status">状态：{{ currentReminder.status }}</span>
          </div>
          <div class="reminder-detail-content">
            <p>请及时处理相关业务，避免逾期影响项目进度。</p>
            <p>如需延期，请联系管理员进行申请。</p>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="reminderDialogVisible = false">关闭</el-button>
      </template>
    </zr-dialog>
    <!-- 修改密码弹框 -->
    <el-dialog v-model="changePasswordDialogVisible" title="修改密码" width="500px" :close-on-click-modal="false" :close-on-press-escape="false"
      :show-close="false">
      <p>为确保使用安全，您第一次登录系统时，必须更改密码。</p>
      <el-form ref="pwdRef" :model="user" :rules="rules" label-width="100px" label-position="left">
        <el-form-item :label="$t('user.oldPwd')" prop="oldPassword">
          <el-input v-model="user.oldPassword" placeholder="请输入旧密码" type="password" show-password />
        </el-form-item>
        <el-form-item :label="$t('user.newPwd')" prop="newPassword">
          <el-input v-model="user.newPassword" placeholder="请输入新密码" type="password" show-password />
        </el-form-item>
        <el-form-item :label="$t('user.confirmPwd')" prop="confirmPassword">
          <el-input v-model="user.confirmPassword" placeholder="请确认密码" type="password" show-password />
        </el-form-item>
      </el-form>

      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" icon="Check" @click="submit">
            {{ $t('btn.save') }}
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { queryNotice, homeNotice } from '@/api/system/notice'
import { getReviewRequirements } from '@/api/platform/review'
import { getIsExpert } from '@/api/system/login'
import { updateUserPwd } from '@/api/system/user'
import { useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import PanelGroup from './dashboard'
import dayjs from 'dayjs'
// 时间插件
import duration from 'dayjs/plugin/duration'
dayjs.extend(duration)
import useUserStore from '@/store/modules/user'
const { proxy } = getCurrentInstance()
const userStore = useUserStore()
const router = useRouter()
const changePasswordDialogVisible = ref(false)
const isCompleteinfo = ref()
const userType = ref()
const user = reactive({
  oldPassword: undefined,
  newPassword: undefined,
  confirmPassword: undefined
})
const equalToPassword = (rule, value, callback) => {
  if (user.newPassword !== value) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}
// 密码复杂度校验函数
const validatePasswordComplexity = (rule, value, callback) => {
  if (!value) {
    callback()
    return
  }
  // 检查密码长度至少8位
  if (value.length < 8) {
    callback(new Error('密码长度至少8位'))
    return
  }
  // 检查是否包含大写字母
  if (!/[A-Z]/.test(value)) {
    callback(new Error('密码必须包含至少一个大写字母'))
    return
  }
  // 检查是否包含小写字母
  if (!/[a-z]/.test(value)) {
    callback(new Error('密码必须包含至少一个小写字母'))
    return
  }
  // 检查是否包含数字
  if (!/\d/.test(value)) {
    callback(new Error('密码必须包含至少一个数字'))
    return
  }
  // 检查是否包含特殊字符
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value)) {
    callback(new Error('密码必须包含至少一个特殊字符'))
    return
  }
  callback()
}
const rules = ref({
  oldPassword: [{ required: true, message: '旧密码不能为空', trigger: 'blur' }],
  newPassword: [
    { required: true, message: '新密码不能为空', trigger: 'blur' },
    { min: 8, max: 20, message: '长度在 8 到 20 个字符', trigger: 'blur' },
    { validator: validatePasswordComplexity, trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '确认密码不能为空', trigger: 'blur' },
    { required: true, validator: equalToPassword, trigger: 'blur' }
  ]
})
/** 提交按钮 */
function submit() {
  proxy.$refs.pwdRef.validate((valid) => {
    if (valid) {
      updateUserPwd({ oldPassword: user.oldPassword, newPassword: user.newPassword })
        .then((response) => {
          if (response.code == 200) {
            proxy.$modal.msgSuccess('修改成功')
            handleClose()
          }
        })
        .catch(() => {
          return
        })
    }
  })
}
// 通知相关状态
const latestNotices = ref([])
const noticeDialogVisible = ref(false)
const currentNotice = ref()
// 提醒相关状态
const reminderList = ref([])
const reminderDialogVisible = ref(false)
const currentReminder = ref()
const getRemainingTime = computed(() => {
  // return dayjs('2025-11-03').diff(dayjs(), 'day')
  const now = dayjs()
  const end = dayjs('2025-11-03 20:00:00')
  // 如果已经过了截止时间
  if (now.isAfter(end)) {
    return '0 天 0 小时'
  }
  // 总共剩余的小时数（向下取整）
  const diffInHours = end.diff(now, 'hour') // 比如：569 小时
  // 天数 = 总小时数 ÷ 24
  const days = Math.floor(diffInHours / 24)
  // 剩余小时 = 总小时数 % 24
  const hours = diffInHours % 24
  return `${days} 天 ${hours} 小时`
})
// 项目内容
function xaingmuNeirong(reminder) {
  if (reminder.days > 0) {
    return reminder.batchName + '还剩余 ' + reminder.days + ' 天'
  } else if (reminder.days == 0) {
    return reminder.batchName + ' 今天截止'
  } else {
    return reminder.batchName + ' 已结束'
  }
}
// 获取通知类型标签
function getNoticeTypeTag(type) {
  const typeMap = {
    1: 'primary', // 通知
    2: 'success', // 公告
    3: 'warning', // 提醒
    4: 'danger' // 警告
  }
  return typeMap[type] || 'info'
}
// 获取通知类型标签文本
function getNoticeTypeLabel(type) {
  const typeMap = {
    1: '通知',
    2: '公告',
    3: '提醒',
    4: '警告'
  }
  return typeMap[type] || '其他'
}
// 格式化通知时间
function formatNoticeTime(time) {
  if (!time) return ''
  return dayjs(time).format('YYYY-MM-DD HH:mm')
}
// 查看通知详情
function handleViewNotice(notice) {
  currentNotice.value = notice
  const { noticeTitle } = currentNotice.value
  if (noticeTitle.includes('公示')) {
    return router.push('/publicNotice')
  }
  noticeDialogVisible.value = true
}
// 获取最新通知
function getLatestNotices() {
  const { roleId } = userStore.userInfo.roles[0]
  if (roleId == 5 || roleId == 6 || roleId == 7) return
  queryNotice({ pageSize: 5 })
    .then((res) => {
      if (res.data && res.data.length > 0) {
        latestNotices.value = res.data.slice(0, 5) // 只显示前5条
      } else {
        latestNotices.value = []
      }
    })
    .catch((err) => {
      latestNotices.value = []
    })
}
// 获取提醒标签类型
function getReminderTagType(daysLeft) {
  if (daysLeft <= 7) return 'danger'
  if (daysLeft <= 15) return 'warning'
  return 'success'
}
// 格式化提醒时间
function formatReminderTime(time) {
  if (!time) return ''
  return dayjs(time).format('YYYY-MM-DD')
}
// 查看提醒详情
function handleViewReminder(reminder) {
  if (reminder.days < 0) return
  currentReminder.value = reminder
  reminderDialogVisible.value = true
}
// 关闭修改密码弹框
async function handleClose() {
  changePasswordDialogVisible.value = false
  if (!isCompleteinfo.value && userType.value == 4) {
    ElMessageBox.confirm('您的学校信息不完整，您需要进一步完善学校基本信息。', '信息完善提醒', {
      confirmButtonText: '确定',
      type: 'warning',
      showCancelButton: false,
      showClose: false,
      closeOnClickModal: false
    })
      .then(() => {
        router.push('/user/profile')
      })
      .catch(() => {
        return
      })
  } else if (userType.value == 16) {
    const res = await getIsExpert()
    if (res.code == 200 && !res.data) {
      await ElMessageBox.confirm('您的银行信息不完善，请先前往个人中心完善银行信息。', '信息完善提醒', {
        confirmButtonText: '确定',
        type: 'warning',
        showCancelButton: false,
        showClose: false,
        closeOnClickModal: false
      })
      router.push('/user/profile')
    }
  }
}
// 获取提醒列表
function getReminderList() {
  if (userStore.userInfo.userType != '16') {
    homeNotice().then((res) => {
      if (res.code == 200) {
        reminderList.value = res.data.sort((a, b) => a.days - b.days)
      }
    })
  }
}
const isEndTimeOfReview = ref(false)
async function getUserInfo() {
  try {
    const { isChangepwd, isCompleteinfo: isCompleteinfoUser, userType: userTypeUser } = userStore.userInfo
    isCompleteinfo.value = isCompleteinfoUser
    userType.value = userTypeUser
    if (!isChangepwd) {
      changePasswordDialogVisible.value = true
    } else if (!isCompleteinfo.value && userType.value == 4) {
      await ElMessageBox.confirm('您的学校信息不完整，您需要进一步完善学校基本信息。', '信息完善提醒', {
        confirmButtonText: '确定',
        type: 'warning',
        showCancelButton: false,
        showClose: false,
        closeOnClickModal: false
      })
      router.push('/user/profile')
    } else if (userType.value == 16) {
      if (dayjs().isAfter(dayjs('2025-11-3 20:00:00'))) {
        isEndTimeOfReview.value = true
        return
      }
      const res = await getIsExpert()
      if (res.code == 200 && !res.data) {
        await ElMessageBox.confirm('为便于后续为您发放评审专家费，请填写收款银行账户信息。', '信息完善提醒', {
          confirmButtonText: '确定',
          type: 'warning',
          showCancelButton: false,
          showClose: false,
          closeOnClickModal: false
        })
        router.push('/user/profile')
      }
    }
  } catch (error) {
    return
  }
}
const reviewContent1 = ref('')
const reviewContent2 = ref('')
// 获取评审要求
function getReview() {
  getReviewRequirements().then((response) => {
    if (response.code === 200) {
      const { string1, string2 } = response.data
      reviewContent1.value = string1
      reviewContent2.value = string2
    }
  })
}
// 初始化
onMounted(() => {
  getLatestNotices()
  getReminderList()
  getUserInfo()
  if (userStore.userInfo.userType == 16 && !dayjs().isAfter(dayjs('2025-11-3 20:00:00'))) getReview()
})
</script>

<style lang="scss" scoped>
.dialog-footer {
  text-align: center;
}

.home {

  // 通知相关样式
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .card-title {
      display: flex;
      align-items: center;
      font-size: 16px;
      font-weight: 600;

      .el-icon {
        margin-right: 8px;
        color: #409eff;
      }
    }
  }

  .notice-container {
    .empty-notice {
      padding: 40px 0;
      text-align: center;
    }

    .notice-item {
      display: flex;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid #f0f0f0;
      cursor: pointer;
      transition: all 0.3s ease;

      &:last-child {
        border-bottom: none;
      }

      &:hover {
        background-color: #f5f7fa;
        padding-left: 8px;
        padding-right: 8px;
        border-radius: 4px;
      }

      .notice-icon {
        margin-right: 12px;
        color: #409eff;
        font-size: 18px;
      }

      .notice-content {
        flex: 1;

        .notice-title {
          font-size: 14px;
          font-weight: 500;
          color: #303133;
          margin-bottom: 4px;
          line-height: 1.4;
        }

        .notice-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 12px;
          color: #909399;

          .notice-type {
            margin-right: 8px;
          }

          .notice-time {
            color: #c0c4cc;
          }

          .notice-publisher {
            color: #606266;
          }
        }
      }

      .notice-arrow {
        color: #c0c4cc;
        font-size: 14px;
      }
    }
  }

  .notice-detail {
    .notice-detail-title {
      font-size: 18px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 16px;
      text-align: center;
    }

    .notice-detail-meta {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;
      padding-bottom: 12px;
      border-bottom: 1px solid #f0f0f0;

      .notice-detail-time {
        color: #909399;
        font-size: 13px;
      }
    }

    .notice-detail-content {
      line-height: 1.6;
      color: #606266;
      max-height: 400px;
      overflow-y: auto;
    }
  }

  // 提醒相关样式
  .reminder-container {
    .empty-reminder {
      padding: 40px 0;
      text-align: center;
    }

    .reminder-item {
      display: flex;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid #f0f0f0;
      cursor: pointer;
      transition: all 0.3s ease;

      &:last-child {
        border-bottom: none;
      }

      &:hover {
        background-color: #f5f7fa;
        padding-left: 8px;
        padding-right: 8px;
        border-radius: 4px;
      }

      .reminder-icon {
        margin-right: 12px;
        color: #e6a23c;
        font-size: 18px;
      }

      .reminder-content {
        flex: 1;

        .reminder-title {
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 4px;
          line-height: 1.4;

          .reminder-batch {
            color: #ff352c;
            font-weight: 600;
          }

          .reminder-message {
            color: #f56c6c;
            font-weight: 500;
          }
        }

        .reminder-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 12px;
          color: #909399;

          .reminder-days {
            margin-right: 8px;
          }

          .reminder-time {
            color: #c0c4cc;
          }

          .reminder-status {
            color: #606266;
          }
        }
      }

      .reminder-arrow {
        color: #c0c4cc;
        font-size: 14px;
      }
    }
  }

  .reminder-detail {
    .reminder-detail-title {
      font-size: 18px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 16px;
      text-align: center;
    }

    .reminder-detail-meta {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 20px;
      padding-bottom: 12px;
      border-bottom: 1px solid #f0f0f0;

      .reminder-detail-batch,
      .reminder-detail-project,
      .reminder-detail-time,
      .reminder-detail-status {
        color: #606266;
        font-size: 13px;
      }
    }

    .reminder-detail-content {
      line-height: 1.6;
      color: #606266;
      max-height: 400px;
      overflow-y: auto;

      p {
        margin-bottom: 8px;
      }
    }
  }
}
</style>
