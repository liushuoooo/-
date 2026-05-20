import request from '@/utils/request'



export function listbatch(query) {
  return request({
    url: 'platform/batch/list',
    method: 'get',
    params: query
  })
} 

export function allbatch(query) {
  return request({
    url: 'platform/batch/all',
    method: 'get',
    params: query
  })
} 


export function listenablebatch(query) {
  return request({
    url: 'platform/batch/listenable',
    method: 'get',
    params: query
  })
} 

export function addbatch(data) {
  return request({
    url: 'platform/batch',
    method: 'post',
    data: data
  })
}

export function updatebatch(data) {
  return request({
    url: 'platform/batch',
    method: 'PUT',
    data: data
  })
}


export function getbatch(id) {
  return request({
    url: 'platform/batch/' + id,
    method: 'get'
  })
}

export function delbatch(pid) {
  return request({
    url: 'platform/batch/' + pid,
    method: 'delete'
  })
}
export function changeSort(data) {
  return request({
    url: 'platform/batch/ChangeSort',
    method: 'get',
    params: data
  })
}
export function api1(data) {
  return request({
    url: 'platform/indicator/GetIndicatorsList',
    method: 'post',
    data
  })
}
export function api2(data) {
  return request({
    url: 'platform/indicator/UpdateIndicatorsList',
    method: 'post',
    data
  })
}
// 导入
export function importbatch(data) {
  return request({
    url: 'platform/indicator/ImportIndicatorsList',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}
// 导出
export function exportbatch(data) {
  return request({
    url: 'platform/indicator/ExportIndicatorsList',
    method: 'post',
    data,
    responseType: 'blob'
  })
}
// 禁用发布
export function disablepublish(data) {
  return request({
    url: 'platform/batch/updatebatchstatus',
    method: 'post',
    data
  })
}
// 全部学校信息
export function alluniversity() {
  return request({
    url: 'platform/university/all',
    method: 'get',
  })
}