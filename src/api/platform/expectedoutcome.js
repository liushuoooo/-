import request from '@/utils/request'



export function listexpectedoutcome(query) {
  return request({
    url: 'platform/expectedoutcome/list',
    method: 'get',
    params: query
  })
} 


export function addexpectedoutcome(data) {
  return request({
    url: 'platform/expectedoutcome',
    method: 'post',
    data: data
  })
}

export function updateexpectedoutcome(data) {
  return request({
    url: 'platform/expectedoutcome',
    method: 'PUT',
    data: data
  })
}


export function getexpectedoutcome(id) {
  return request({
    url: 'platform/expectedoutcome/' + id,
    method: 'get'
  })
}

export function delexpectedoutcome(pid) {
  return request({
    url: 'platform/expectedoutcome/' + pid,
    method: 'delete'
  })
}
export function changeSort(data) {
  return request({
    url: 'platform/expectedoutcome/ChangeSort',
    method: 'get',
    params: data
  })
}


