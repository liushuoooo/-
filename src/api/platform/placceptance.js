import request from '@/utils/request'
// 验收简报填写状态
export function completionStatusOfAcceptanceReportApi() {
  return request.post('platform/placceptancesummary/listenable')
}
// 简报查询数据
export function briefingDataQueryApi(data) {
  return request.post('platform/placceptancesummary', data)
}
// 第一页保存
export function saveTheFirstPageApi(data) {
  return request.post('platform/placceptancesummary/savepage1', data)
}
// 第二页保存
export function saveTheSecondPageApi(data) {
  return request.post('platform/placceptancesummary/savepage2', data)
}
// 第三页保存
export function saveTheThirdPageApi(data) {
  return request.post('platform/placceptancesummary/savepage3', data)
}
// 第四页保存
export function saveTheFourthPageApi(data) {
  return request.post('platform/placceptancesummary/savepage4', data)
}
// 查看附件
export function previewFileApi(params) {
  return request.get('platform/placceptancesummary/PreviewFile', { params, responseType: 'blob' })
}
// 获取附件名
export function getFileNameApi(data) {
  return request.post('platform/placceptancesummary/getfile', data, { responseType: 'blob' })
}
// 平台验收列表查询
export function platformAcceptanceListApi(params) {
  return request.get('platform/placceptancesummary/list', { params })
}
// 确认填写完成
export function confirmCompleteApi(data) {
  return request.post('platform/placceptancesummary/updateplacceptancestatus1', data)
}
// 提价
export function submitApi(data) {
  return request.post('platform/placceptancesummary/updateplacceptancestatus3', data)
}
// 高校验收申请列表
export function listUniApi(params) {
  return request.get('platform/placceptancesummary/listuni', { params })
}
// 教育厅验收申请列表
export function listJytApi(params) {
  return request.get('platform/placceptancesummary/listjyt', { params })
}
// 学校通过
export function passApi(data) {
  return request.post('platform/placceptancesummary/updateplacceptancestatus4', data)
}
// 学校退回修改
export function returnApi(data) {
  return request.post('platform/placceptancesummary/updateplacceptancestatus5', data)
}
// 学校不通过
export function rejectApi(data) {
  return request.post('platform/placceptancesummary/updateplacceptancestatus8', data)
}
// 教育厅通过
export function passJytApi(data) {
  return request.post('platform/placceptancesummary/updateplacceptancestatus6', data)
}
// 教育厅退回修改
export function returnJytApi(data) {
  return request.post('platform/placceptancesummary/updateplacceptancestatus7', data)
}
// 教育厅不通过
export function rejectJytApi(data) {
  return request.post('platform/placceptancesummary/updateplacceptancestatus9', data)
}
// 教育厅审核
export function auditJytApi(data) {
  return request.post('platform/placceptancesummary/audit', data)
}
// 教育厅审核
export function downloadTemplateApi(data) {
  return request.post('platform/placceptancesummary/download', data)
}
// 下载附件zip
export function downloadZipApi(data) {
  return request.post('platform/placceptancesummary/createzippackage', data, { responseType: 'blob' })
}
