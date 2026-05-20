import request from '@/utils/request'

// 变更申请列表
export function changeListApi() {
  return request.post('platform/changesummary')
}
// 填写查询内容
export function getChangeInfoApi(data) {
  return request.post('platform/changesummary/getchangeinfo', data)
}
// 变更表暂存
export function temporaryStorageChangeInfoApi(data) {
  return request.post('platform/changesummary/temporarystoragechangeinfo', data)
}
// 变更表保存
export function saveChangeInfoApi(data) {
  return request.post('platform/changesummary/savechangeinfo', data)
}
// 获取审核记录
export function getRecordsApi(data) {
  return request.post('platform/changesummary/getrecords', data)
}
// 提交变更申请
export function updateChangeStatusApi(data) {
  return request.post('platform/changesummary/updatechangestatus2', data)
}
// 下载变更申请
export function downloadChangeApi(data) {
  return request.post('platform/changesummary/changedownload ', data)
}
// 上传审批表
export function saveApprovalFormApi(data) {
  return request.post('platform/changesummary/saveapprovalform', data)
}
// 查询附件名称列表
export function getFileListApi(data) {
  return request.post('platform/changesummary/searchapprovalform', data)
}
// 删除附件
export function deleteFileApi(data) {
  return request.post('platform/changesummary/deleteapprovalform', data)
}
// 查看审批表
export function showApprovalFormApi(data) {
  return request.post('platform/changesummary/showapprovalform', data, { responseType: 'blob' })
}
// 内容修改保存
export function saveChangeContentApi(data) {
  return request.post('platform/changesummary/savechangecontent', data)
}
// 查询内容修改
export function getChangeContentApi(data) {
  return request.post('platform/changesummary/showchangecontent', data)
}
// 确认内容修改提交
export function confirmChangeContentApi(data) {
  return request.post('platform/changesummary/affirmchange', data)
}
// 学校变更申请列表
export function listUniChangeApi(data) {
  return request.post('platform/changesummary/listuni', data)
}
// 学校退回
export function returnUniChangeApi(data) {
  return request.post('platform/changesummary/updatechangestatus3', data)
}
// 学校审核
export function auditUniChangeApi(data) {
  return request.post('platform/changesummary/updatechangestatus4', data)
}
// 教育厅列表查询
export function listEduChangeApi(data) {
  return request.post('platform/changesummary/listjyt', data)
}
// 教育厅退回
export function returnEduChangeApi(data) {
  return request.post('platform/changesummary/updatechangestatus6', data)
}
// 教育厅审核
export function auditEduChangeApi(data) {
  return request.post('platform/changesummary/updatechangestatus7', data)
}
// 教育厅强制退回
export function forceReturnEduChangeApi(data) {
  return request.post('platform/changesummary/updatechangestatus6qz', data)
}
// 教育厅打包下载变更材料
export function downloadEduChangeApi(data) {
  return request.post('platform/changesummary/downloadzip', data, { responseType: 'blob' })
}
// 任务书申请表对比
export function getPdfFileApi(data) {
  return request.post('platform/changesummary/getpdffile', data)
}
