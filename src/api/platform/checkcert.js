import request from '@/utils/request'
/**
 * 验收证书
 */

// 申报人查询验收列表
export function acceptanceListApi() {
  return request.post('platform/acceptancecertsummary')
}
// 查询验收证书内容
export function getAcceptanceInfoApi(data) {
  return request.post('platform/acceptancecertsummary/getacceptanceinfo', data)
}
// 保存验收专家信息
export function saveExpertsApi(data) {
  return request.post('platform/acceptancecertsummary/saveexperts', data)
}
// 保存项目组成员信息
export function saveResearchersApi(data) {
  return request.post('platform/acceptancecertsummary/saveresearchers', data)
}
// 保存基本信息
export function saveBasicInfoApi(data) {
  return request.post('platform/acceptancecertsummary/savebaseinfo', data)
}
// 保存项目概述（自然）
export function saveContextApi(data) {
  return request.post('platform/acceptancecertsummary/savecontext', data)
}
// 查询验收材料
export function getApprovalFormApi(data) {
  return request.post('platform/acceptancecertsummary/showapprovalform', data, { responseType: 'blob' })
}
// 保存验收材料
export function saveApprovalFormApi(data) {
  return request.post('platform/acceptancecertsummary/saveapprovalform', data)
}
// 删除验收材料
export function deleteApprovalFormApi(data) {
  return request.post('platform/acceptancecertsummary/deleteapprovalform', data)
}
// 验收证书填写完成
export function completionAcceptanceCertApi(data) {
  return request.post('platform/acceptancecertsummary/updateacceptancestatus1', data)
}
// 验收证书提交
export function submitAcceptanceCertApi(data) {
  return request.post('platform/acceptancecertsummary/updateacceptancestatus2', data)
}
// 保存主要成果
export function saveAchievementApi(data) {
  return request.post('platform/acceptancecertsummary/saveachievement', data)
}
// 获取审核记录
export function getRecordsApi(data) {
  return request.post('platform/acceptancecertsummary/getrecords', data)
}
// 下载验收证书
export function downloadAcceptanceCertApi(data) {
  return request.post('platform/acceptancecertsummary/acceptancecertDownload', data, { responseType: 'blob' })
}
export function uploadAcceptanceCertApi(data) {
  return request.post('platform/acceptancecertsummary/saveacceptancecert', data)
}

// 高校查询
export function listUniAcceptanceCertApi(data) {
  return request.post('platform/acceptancecertsummary/listuni', data)
}
// 教育厅查询
export function listJytAcceptanceCertApi(data) {
  return request.post('platform/acceptancecertsummary/listjyt', data)
}
// 高校退回
export function uniReturnAcceptanceCertApi(data) {
  return request.post('platform/acceptancecertsummary/updateacceptancestatus3', data)
}
// 高校审核通过
export function uniReviewAcceptanceCertApi(data) {
  return request.post('platform/acceptancecertsummary/updateacceptancestatus4', data)
}
// 教育厅退回
export function jytReturnAcceptanceCertApi(data) {
  return request.post('platform/acceptancecertsummary/updateacceptancestatus6', data)
}
// 教育厅强制退回
export function jytForceReturnAcceptanceCertApi(data) {
  return request.post('platform/acceptancecertsummary/updateacceptancestatus6qz', data)
}
// 教育厅通过
export function jytPassAcceptanceCertApi(data) {
  return request.post('platform/acceptancecertsummary/updateacceptancestatus7', data)
}
// 验收证书和验收申请表pdf对比
export function getPdfFileApiCert(data) {
  return request.post('platform/acceptancecertsummary/getpdffile', data)
}
// 教育厅打包下载附件
export function downloadZipApi(data) {
  return request.post('platform/acceptancecertsummary/downloadzip', data, { responseType: 'blob' })
}
