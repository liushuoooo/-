import { ElMessage, ElMessageBox, ElNotification, ElLoading } from 'element-plus'

let loadingInstance

export default {
  msgc(message, type) {
    ElMessage({
      message,
      type
    })
  },
  // 消息提示
  msg(content) {
    ElMessage.info(content)
  },
  // 错误消息
  msgError(content) {
    ElMessage.error(content)
  },
  // 错误消息2
  msgError2(content) {
    ElMessage({
      message: content.message,
      type: content.type,
      duration: content.duration,
      showClose: content.showClose,
      grouping: content.grouping
    })
  },
  // 成功消息
  msgSuccess(content) {
    ElMessage.success(content)
  },
  // 警告消息
  msgWarning(content) {
    ElMessage.warning(content)
  },
  // 弹出提示
  alert(content) {
    ElMessageBox.alert(content, '系统提示')
  },
  // 错误提示
  alertError(content) {
    ElMessageBox.alert(content, '系统提示', { type: 'error' })
  },
  // 成功提示
  alertSuccess(content) {
    ElMessageBox.alert(content, '系统提示', { type: 'success' })
  },
  // 警告提示
  alertWarning(content) {
    ElMessageBox.alert(content, '系统提示', { type: 'warning' })
  },
  // 通知提示
  notify(content) {
    ElNotification.info(content)
  },
  // 错误通知
  notifyError(content) {
    ElNotification.error(content)
  },
  // 成功通知
  notifySuccess(content) {
    ElNotification.success(content)
  },
  // 警告通知
  notifyWarning(content) {
    ElNotification.warning(content)
  },
  // 确认窗体
  confirm(params) {
    const { content, title = '系统提示', confirmButtonText = '确定', cancelButtonText = '取消', type = 'warning' } = params
    return ElMessageBox.confirm(content, title, {
      confirmButtonText,
      cancelButtonText,
      type
    })
  },
  // 修改密码
  confirmPwd({ content, title = '系统提示' }) {
    return ElMessageBox.confirm(content, title, {
      confirmButtonText: '前往修改',
      type: 'warning',
      showCancelButton: false,
      showClose: false,
      closeOnClickModal: false
    })
  },

  // 提交内容
  prompt(content, inputPattern, inputErrorMessage) {
    return ElMessageBox.prompt(content, '系统提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      inputPattern: inputPattern,
      inputErrorMessage: inputErrorMessage
    })
  },
  // 打开遮罩层
  loading(content) {
    loadingInstance = ElLoading.service({
      lock: true,
      text: content,
      background: 'rgba(0, 0, 0, 0.7)'
    })
  },
  // 关闭遮罩层
  closeLoading() {
    loadingInstance.close()
  }
}
