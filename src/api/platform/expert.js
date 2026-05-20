import request from '@/utils/request'
// 删除专家
export function deluniversity(pid) {
  return request.delete('platform/university/' + pid)
}
// 导入专家
export function importexperts(data) {
  return request.post('platform/exportlist/reviewimport', data)
}
// 导出专家
export function exportexperts(params) {
  return request.get('platform/reviewexperts/exportlist', { params, responseType: 'blob' })
}
// 审核专家
export function reviewexpertsagree(data) {
  return request.post('platform/reviewexperts/agree', data)
}
// 网评专家分配列表
export function listallocationexpert(params) {
  return request.get('platform/reviewnet/listallocationexpert', { params })
}
// 会评专家分配列表
export function listallocationhpexpert(params) {
  return request.get('platform/reviewmeeting/listallocationhpexpert', { params })
}
// 网评专家分配确认
export function reviewexpertsnetalloc(data) {
  return request.post('platform/reviewnet/agree', data)
}
// 会评专家分配确认
export function reviewexpertsnetaloc(data) {
  return request.post('platform/reviewmeeting/agree', data)
}
// 网评专家分配确认修改
export function updateallocationexpert(data) {
  return request.post('platform/reviewnet/update', data)
}
// 会评专家分配确认修改
export function updateallocationexperthp(data) {
  return request.post('platform/reviewmeeting/update', data)
}
// 网评专家下拉列表
export function listreviewexperts() {
  return request.post('platform/reviewexperts/search')
}
// 会评专家下拉列表
export function listreviewexpertshp() {
  return request.post('platform/reviewexperts/searchhp')
}
// 财务专家下拉列表
export function listfinancialexpert() {
  return request.post('platform/reviewexperts/searchcw')
}
// 网评专家批量确认
export function batchConfirm(data) {
  return request.post('platform/reviewnet/agreelist', data)
}
// 会评专家批量确认
export function reviewexpertsnetalocagreelist(data) {
  return request.post('platform/reviewmeeting/agreelist', data)
}
// 网评专家批量取消
export function batchCancel(data) {
  return request.post('platform/reviewnet/cancelagree', data)
}
// 会评专家批量取消
export function batchCancelhp(data) {
  return request.post('platform/reviewmeeting/cancelagree', data)
}
// 网评自动分配专家列表
export function listbusinessnet(params) {
  return request.get('platform/business/autolist', { params })
}
// 会评自动分配专家列表
export function listbusinessnethp(params) {
  return request.get('platform/business/autolistmeeting', { params })
}
// 网评专家自动分配修改
export function autoAssignExperts(data) {
  return request.post('platform/reviewnet/autoassignexperts', data)
}
// 会评专家自动分配修改
export function autoAssignExpertshp(data) {
  return request.post('platform/reviewmeeting/autoassignexperts', data)
}
// 网评专家导入
export function importexpert(data) {
  return request.post('platform/reviewnet/importallocationexpert', data, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}
// 会评专家导入
export function importexperthp(data) {
  return request.post('platform/reviewmeeting/importallocationexpert', data, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}
// 网评专家导出
export function exportexpert(params) {
  return request.get('platform/reviewnet/exportallocationexpert', { params, responseType: 'blob' })
}
// 会评专家导出
export function exportexperthp(params) {
  return request.get('platform/reviewmeeting/exportallocationexpert', { params, responseType: 'blob' })
}
