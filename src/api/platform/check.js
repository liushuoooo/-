import request from '@/utils/request'

// 申报人查询验收列表
export function acceptanceListApi() {
  return request.post('platform/acceptancesummary')
}
// 高校管理员查询验收列表
export function listUniAcceptanceApi(data) {
  return request.post('platform/acceptancesummary/listuni', data)
}
// 查询验收详情 appid
export function getAcceptanceInfoApi(data) {
  return request.post('platform/acceptancesummary/getacceptanceinfo', data)
}
// 查询审核记录 acceptanceid
export function getRecordsApi(data) {
  return request.post('platform/acceptancesummary/getrecords', data)
}
// 任务书申请表对比
export function getPdfFileApi(data) {
  return request.post('platform/acceptancesummary/getpdffile', data)
}
// 打包下载 传入acceptanceid
export function downloadAcceptanceZipApi(data) {
  return request.post('platform/acceptancesummary/downloadzip', data, { responseType: 'blob' })
}
// 下载专区 传入文件名称  filetype
export function downloadAcceptanceApi(data) {
  return request.post('platform/acceptancesummary/download', data, { responseType: 'blob' })
}
// 验收申请提交 传入acceptanceid
export function submitAcceptanceApi(data) {
  return request.post('platform/acceptancesummary/updateacceptancestatus2', data)
}
// 验收申请第二页保存
export function submitAcceptanceApi2(data) {
  return request.post('platform/acceptancesummary/savepagesummary', data)
}
// 验收申请第三页保存
export function submitAcceptanceApi3(data) {
  return request.post('platform/acceptancesummary/savepi', data)
}
// 验收申请第四页保存
export function submitAcceptanceApi4(data) {
  return request.post('platform/acceptancesummary/savepagebudget', data)
}
// 验收申请第五页保存
export function submitAcceptanceApi5(data) {
  return request.post('platform/acceptancesummary/savepagefinal', data)
}
// 验收申请第六页保存
export function submitAcceptanceApi6(data) {
  return request.post('platform/acceptancesummary/saveexperts', data)
}
// 验收申请第七页保存
export function submitAcceptanceApi7(data) {
  return request.post('platform/acceptancesummary/saveapprovalform', data)
}
// 附件查看
export function showApprovalFormApi(data) {
  return request.post('platform/acceptancesummary/showapprovalform', data, { responseType: 'blob' })
}
// 删除附件
export function deleteFileApi(data) {
  return request.post('platform/acceptancesummary/deleteapprovalform', data)
}
// 填写完成
export function fillInCompleteApi(data) {
  return request.post('platform/acceptancesummary/updateacceptancestatus1', data)
}
// 提交
export function submitApi(data) {
  return request.post('platform/acceptancesummary/updateacceptancestatus2', data)
}
// 高校退回
export function uniReturnApi(data) {
  return request.post('platform/acceptancesummary/updateacceptancestatus3', data)
}
// 高校审核
export function uniReviewApi(data) {
  return request.post('platform/acceptancesummary/updateacceptancestatus4', data)
}
// 验收大纲下载，传入appid
export function outlineDownloadApi(data) {
  return request.post('platform/acceptancesummary/outlineDownload', data, { responseType: 'blob' })
}
// 经费决算表下载
export function actualBudgetDownloadApi(data) {
  return request.post('platform/acceptancesummary/actualBudgetDownload', data, { responseType: 'blob' })
}
// 验收申请表下载
export function acceptanceDownloadApi(data) {
  return request.post('platform/acceptancesummary/acceptanceDownload', data, { responseType: 'blob' })
}

// 教育厅查询
export function listJytAcceptanceApi(data) {
  return request.post('platform/acceptancesummary/listjyt', data)
}
// 教育厅退回
export function updateAcceptanceStatus6Api(data) {
  return request.post('platform/acceptancesummary/updateacceptancestatus6', data)
}
// 教育厅强制退回
export function updateAcceptanceStatus6qzApi(data) {
  return request.post('platform/acceptancesummary/updateacceptancestatus6qz', data)
}
// 教育厅审核通过
export function updateAcceptanceStatus7Api(data) {
  return request.post('platform/acceptancesummary/updateacceptancestatus7', data)
}
