import request from '@/utils/request'

export function topicDataApi() {
  return request.post('platform/topic/topicdata')
}

export function importTopicListApi(data) {
  const { file, batchName, batchId, topicId } = data
  const formData = new FormData()
  formData.append('file', file)
  return request({
    url: 'platform/topic/importexcel',
    method: 'post',
    params: {
      batchName,
      batchId,
      topicId
    },
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}
// 科技重大专项Word导入
export function importTopicWordApi(data) {
  return request.post('platform/topic/savewordpage', data)
}
// 提交保存选题列表
export function submitTopicApi(data) {
  return request.post('platform/topic/insertdetails', data)
}
// 下载汇总表模板
export function topicSummaryTemplateApi(data) {
  return request.post('platform/topic/download', data)
}

// 如果id为0，点击填写的时候调用这个方法。
export function insertTopicSummaryApi(data) {
  return request.post('platform/topic/insertsummary', data)
}
// 选题列表查询
export function topicListApi(data) {
  return request.post('platform/topic/show', data)
}

// 更新选题联系人信息
export function updateTopicContactApi(data) {
  return request.post('platform/topic/updatecontact', data)
}

// 提交
export function submitTopicStatusApi(data) {
  return request.post('platform/topic/topicupdatestatus3', data)
}
// 查询盖章页
export function showSealPageApi(data) {
  return request.post('platform/topic/showsealpage', data, { responseType: 'blob' })
}
// 上传盖章页
export function uploadSealPageApi(data) {
  return request.post('platform/topic/savesealpage', data)
}
// 教育厅查询选题列表
export function eduTopicListApi(params) {
  return request.get('platform/topic/listjyt', { params })
}
// 教育厅审核通过
export function eduTopicPassApi(data) {
  return request.post('platform/topic/topicupdatestatus4', data)
}
// 教育厅退回
export function eduTopicBackApi(data) {
  return request.post('platform/topic/topicupdatestatus5', data)
}
