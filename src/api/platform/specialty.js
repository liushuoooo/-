import request from '@/utils/request'



export function listspecialty(query) {
  return request({
    url: 'platform/specialty/list',
    method: 'get',
    params: query
  })
} 


export function addspecialty(data) {
  return request({
    url: 'platform/specialty',
    method: 'post',
    data: data
  })
}

export function updatespecialty(data) {
  return request({
    url: 'platform/specialty',
    method: 'PUT',
    data: data
  })
}


export function getspecialty(id) {
  return request({
    url: 'platform/specialty/' + id,
    method: 'get'
  })
}

export function delspecialty(pid) {
  return request({
    url: 'platform/specialty/' + pid,
    method: 'delete'
  })
}
export function changeSort(data) {
  return request({
    url: 'platform/specialty/ChangeSort',
    method: 'get',
    params: data
  })
}


