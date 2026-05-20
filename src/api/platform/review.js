import request from '@/utils/request'
// 形式审查列表
export function getListXssc(params) {
  return request.get('platform/summary/listxssc', { params })
}
// 自动形式审查
export function autoFormalReview() {
  return request.get('platform/reviewformal')
}
// 通过
export function passFormalReview(data) {
  return request.post('platform/reviewformal/approve', data)
}
// 不通过
export function failFormalReview(data) {
  return request.post('platform/reviewformal/disapprove', data)
}
// 形式审查导出
export function exportFormalReview(params) {
  return request.get('platform/reviewformal/exportlist', { params, responseType: 'blob' })
}
// 会评jyt不通过
export function failFormalReviewJytHp(data) {
  return request.post('platform/reviewmeeting/jytdisagree', data)
}
// 网评专家打分列表
export function listreviewexpertsnetalloc(params) {
  return request.get('platform/reviewnet/list', { params })
}
// 会评专家打分列表
export function listreviewexpertsnetallochp(params) {
  return request.get('platform/reviewmeeting/list', { params })
}
// 网评专家打分提交
export function reviewexpertsnetscore(data) {
  return request.post('platform/reviewnet/expertnet', data)
}
// 会评专家打分提交
export function reviewexpertsnetscorehp(data) {
  return request.post('platform/reviewmeeting/expertmeeting', data)
}
// 网评提交
export function reviewexpertsnetsubmit(data) {
  return request.post('platform/reviewnet/expertsubmit', data)
}
// 会评提交
export function reviewexpertsnetsubmithp(data) {
  return request.post('platform/reviewmeeting/expertsubmit', data)
}
// 网评确认默认通过
export function passFormalReviewJytNet(data) {
  return request.post('platform/reviewnet/jytagreeapplication', data)
}
// 会评确认默认通过
export function passFormalReviewJytNethp(data) {
  return request.post('platform/reviewmeeting/jytagreeapplication', data)
}
// 网评确认默认不通过
export function failFormalReviewJytNet(data) {
  return request.post('platform/reviewnet/jytdisagreeapplication', data)
}
// 会评确认默认不通过
export function failFormalReviewJytNethp(data) {
  return request.post('platform/reviewmeeting/jytdisagreeapplication', data)
}
// 会评自动补全
export function autoCompletehp(data) {
  return request.post('platform/reviewmeeting/autoassignexpertsscore', data)
}
// 网评确认列表
export function listreviewexpertsnetallocjyt(params) {
  return request.get('platform/reviewnet/jytlist', { params })
}
// 会评确认列表
export function listreviewexpertsnetallocjythp(params) {
  return request.get('platform/reviewmeeting/jytlist', { params })
}
// 项目评审情况列表
export function listreviewexpertsnetallocjytresult(params) {
  return request.get('platform/reviewnet/jytlistresult', { params })
}
// 网评确认详情退回
export function reviewexpertsnetjytback(data) {
  return request.post('platform/reviewnet/jytback', data)
}
// 会评确认详情退回
export function reviewexpertsnetjytbackhp(data) {
  return request.post('platform/reviewmeeting/jytback', data)
}
// 网评确认详情通过
export function passFormalReviewJyt(data) {
  return request.post('platform/reviewnet/jytagree', data)
}
// 会评确认详情通过
export function passFormalReviewJythp(data) {
  return request.post('platform/reviewmeeting/jytagree', data)
}
// 网评确认详情不通过
export function failFormalReviewJyt(data) {
  return request.post('platform/reviewnet/jytdisagree', data)
}
// 会评确认详情不通过
export function failFormalReviewJythp(data) {
  return request.post('platform/reviewmeeting/jytdisagree', data)
}
// 评审结果列表
export function listreviewexpertsnetallocresult(params) {
  return request.get('platform/reviewresult/listresult', { params })
}
// 评审结果提交
export function updatereviewresult(data) {
  return request.post('platform/reviewresult', data)
}
// 网评确认分析数据
export function reviewexpertsnetconfirmdata(data) {
  return request.post('platform/reviewnet/jytanalyse', data)
}
// 会评确认分析数据
export function reviewexpertsnetconfirmdatahp(data) {
  return request.post('platform/reviewmeeting/jytanalyse', data)
}
// 网评获专家项目分配类别
export function getCurrentExpertProjectCategory() {
  return request.get('platform/reviewnet/listbusiness')
}
// 会评获专家项目分配类别
export function getCurrentExpertProjectCategoryhp() {
  return request.get('platform/reviewmeeting/listbusiness')
}
// 网评专家打分项目数量
export function getCount(data) {
  return request.post('platform/reviewnet/businessinfo', data)
}
// 网评专家打分项目数量
export function getCounthp(data) {
  return request.post('platform/reviewmeeting/businessinfo', data)
}
// 获取网络评审要求
export function getReviewRequirements(params) {
  return request.get('platform/reviewnet/businessnotice', { params })
}
// 获取会评评审要求
export function getReviewRequirementshp(params) {
  return request.get('platform/reviewmeeting/businessnotice', { params })
}
// 最终评审页面批量导入
export function reviewresultImport(data) {
  return request.post('platform/reviewresult/importallocationexpert', data, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}
// 最终评审页面发布
export function reviewresultPublish(data) {
  return request.post('platform/reviewresult/publish', data)
}
