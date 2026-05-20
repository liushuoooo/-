import request from '@/utils/request'
import { praseStrZero } from '@/utils/ruoyi'
import { downFile } from '@/utils/request'

// 查询用户列表
export function listUser(params) {
  return request.get('platform/user/listuni', { params })
}

// 查询用户详细
export function getUser(userId) {
  return request.get('platform/user/' + praseStrZero(userId))
}

// 新增用户
export function addUser(data) {
  return request.post('platform/user/adduniuser', data)
}

// 修改用户
export function updateUser(data) {
  return request.post('platform/user/updateuniuser', data)
}

// 删除用户
export function delUser(data) {
  return request.post('platform/user/deleteuniuser', data)
}

// 导出用户
export async function exportUser(query) {
  await downFile('/platform/user/export', { ...query })
}

// 用户密码重置
export function resetUserPwd(userId, password) {
  const data = {
    userId,
    password
  }
  return request.put('platform/user/resetPwd', data)
}

// 用户状态修改
export function changeUserStatus(userId, status) {
  const data = {
    userId,
    status
  }
  return request.put('platform/user/changeStatus', data)
}

// 查询用户个人信息
export function getUserProfile() {
  return request.get('platform/user/profile')
}

// 修改用户个人信息
export function updateUserProfile(data) {
  return request.put('platform/user/profile', data)
}

// 用户密码重置
export function updateUserPwd(oldPassword, newPassword) {
  const data = {
    oldPassword,
    newPassword
  }
  return request.put('platform/user/profile/updatePwd', data)
}

// 用户头像上传
export function uploadAvatar(data) {
  return request.post('platform/user/profile/avatar', data, { headers: { 'Content-Type': 'multipart/form-data' } })
}

// 下载用户导入模板
export function importTemplate() {
  return request.get('platform/user/importTemplate', { responseType: 'blob' })
}
// 修改用户信息
export function updateUserInfoApi(data) {
  return request.post('platform/declarerinfo', data)
}
// 专业领域
export function getSpecialtyApi() {
  return request.get('platform/specialty/all')
}
