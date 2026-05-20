import request from '@/utils/request'



export function listsummary(query) {
  return request({
    url: 'platform/summary/list',
    method: 'get',
    params: query
  })
} 


export function addsummary(data) {
  return request({
    url: 'platform/summary',
    method: 'post',
    data: data
  })
}

export function updatesummary(data) {
  return request({
    url: 'platform/summary',
    method: 'PUT',
    data: data
  })
}


export function getsummary(id) {
  return request({
    url: 'platform/summary/' + id,
    method: 'get'
  })
}

export function delsummary(pid) {
  return request({
    url: 'platform/summary/' + pid,
    method: 'delete'
  })
}
export function changeSort(data) {
  return request({
    url: 'platform/summary/ChangeSort',
    method: 'get',
    params: data
  })
}


