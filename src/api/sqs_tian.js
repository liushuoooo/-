import request from '@/utils/request'
export function api1() {
  return request({
    url: 'platform/subjects/treelist',
    method: 'get'
  })
}
export function api2(data) {
  return request({
    url: '/platform/application/appSavePage1',
    method: 'post',
    data
  })
}
export function api3(data) {
  return request({
    url: '/platform/application/appGetPage',
    method: 'post',
    data
  })
}
export function api3ps(data) {
  return request({
    url: '/platform/application/appGetPageByExper',
    method: 'post',
    data
  })
}
// 批次列表查询
export function api4() {
  return request({
    url: '/platform/batch/list',
    method: 'get'
  })
}
// 获取研究类型列表
export function api5() {
  return request({
    url: '/platform/researchtype/all',
    method: 'get'
  })
}
// 获取预期成果形式列表
export function api6() {
  return request({
    url: '/platform/expectedoutcome/all',
    method: 'get'
  })
}
export function api7(data) {
  return request({
    url: '/platform/application/appSavePage2',
    method: 'post',
    data
  })
}
export function api8(data) {
  return request({
    url: '/platform/application/appSavePage4',
    method: 'post',
    data
  })
}
export function api9(data) {
  return request({
    url: '/platform/application/appSavePage8',
    method: 'post',
    data
  })
}
export function api10(data) {
  return request({
    url: '/platform/application/appSavePage9',
    method: 'post',
    data
  })
}
export function api11(data) {
  return request({
    url: '/platform/application/appSavePage10',
    method: 'post',
    data
  })
}
export function api12(data) {
  return request({
    url: '/platform/application/appSavePage3',
    method: 'post',
    data
  })
}
// 职称列表
export function api13() {
  return request({
    url: '/platform/protitle/all',
    method: 'get'
  })
}
export function api14(data) {
  return request({
    url: '/platform/application/appSavePage9',
    method: 'post',
    data
  })
}
export function api15(data) {
  return request({
    url: '/platform/application/appSavePage7',
    method: 'post',
    data
  })
}
export function api16(data) {
  return request({
    url: '/platform/application/IsCreatedApp',
    method: 'post',
    data
  })
}
export function api17(data) {
  return request({
    url: '/platform/application/appSavePage5',
    method: 'post',
    data
  })
}
export function api18(data) {
  return request({
    url: '/platform/application/appSavePage13',
    method: 'post',
    data
  })
}
export function api19(query) {
  return request({
    url: 'platform/batch/listenable',
    method: 'get',
    params: query
  })
}
export function api20(data) {
  return request({
    url: '/platform/application/appSavePage12',
    method: 'post',
    data
  })
}
// 获取可用批次列表
export function api21() {
  return request({
    url: '/platform/batch/listenable',
    method: 'get'
  })
}

// 获取可用业务列表
export function api22() {
  return request({
    url: '/platform/business/listenable ',
    method: 'get'
  })
}
// 新增批次
export function api23(data) {
  return request({
    url: '/platform/batch',
    method: 'post',
    data
  })
}
// 修改批次
export function api24(data) {
  return request({
    url: '/platform/batch',
    method: 'put',
    data
  })
}
// 删除批次
export function api25(ids) {
  return request({
    url: `/platform/batch/delete/${ids}`,
    method: 'post'
  })
}
// 项目编码
export function api26() {
  return request({
    url: '/platform/business/businesscode',
    method: 'get'
  })
}
// 获取项目
export function api27(id) {
  return request({
    url: `/platform/business/batch/${id}`,
    method: 'get'
  })
}
// 获取项目
export function api28(data) {
  return request({
    url: 'platform/applicationKYXM/appGetKYXMPage',
    method: 'post',
    data
  })
}
export function api28ps(data) {
  return request({
    url: 'platform/applicationKYXM/appGetKYXMPageByExpert',
    method: 'post',
    data
  })
}
export function api29(data) {
  return request({
    url: 'platform/applicationU40/appSavePageU402',
    method: 'post',
    data
  })
}
export function api30(data) {
  return request({
    url: 'platform/applicationU40/appSavePageU403',
    method: 'post',
    data
  })
}
export function api31(data) {
  return request({
    url: 'platform/applicationU40/appGetU40Page',
    method: 'post',
    data
  })
}
// 单位性质
export function api32() {
  return request({
    url: 'platform/unitnature/all',
    method: 'get'
  })
}
// 完整性检查提交
export function api33(data) {
  return request({
    url: 'platform/application/appupdatestatus1',
    method: 'post',
    data
  })
}
// 下载承诺书
export const api34 = () => {
  return request({
    url: 'platform/application/downloadCYZDFile',
    method: 'get'
  })
}
// 下载学校意见
export const api35 = () => {
  return request({
    url: 'platform/applicationU40/downloadU40File',
    method: 'get'
  })
}
export function api36(data) {
  return request({
    url: '/platform/application/appSavePage4RW',
    method: 'post',
    data
  })
}
export function api37() {
  return request({
    url: '/platform/declarerinfo/IsCompleted',
    method: 'get'
  })
}
// platform/applicationU40/download
export function api38(data) {
  return request({
    url: 'platform/applicationU40/download',
    method: 'post',
    data
  })
}
