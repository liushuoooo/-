import request from '@/utils/request'

export function getAnnualPerformanceBatch(data) {
  return request.post('platform/annualperformance/getbatch', data)
}

export function getAnnualPerformanceShow(data) {
  return request.post('platform/annualperformance/show', data)
}

export function updateAnnualPerformance(data) {
  return request.post('platform/annualperformance/updateplatform', data)
}

export function saveAnnualPerformanceSealPage(data) {
  return request.post('platform/annualperformance/savesealpage', data)
}
// 年度绩效审核查询
export function getAnnualPerformance(params) {
  return request.get('platform/annualperformance/jytlist', { params })
}
export function getAnnualPerformanceSchool(params) {
  return request.get('platform/annualperformance/unilist', { params })
}
export function getAnnualPerformanceShowList(params) {
  return request.get('platform/annualperformance/listshow', { params })
}
// 年度绩效浏览查询
export function getAnnualPerformanceShowJyt(params) {
  return request.get('platform/annualperformance/jytlistshow', { params })
}
export function getAnnualPerformanceShowSchool(params) {
  return request.get('platform/annualperformance/unilistshow', { params })
}
// 年度绩效查看盖章页
export function getAnnualPerformanceSealFile(data) {
  return request.post('platform/annualperformance/getsealfile', data)
}
// 查询附件
export function getAnnualPerformanceAttrs(data) {
  return request.post('platform/annualperformance/getfiles', data)
}
