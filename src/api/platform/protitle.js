import request from '@/utils/request'



export function listprotitle(query) {
  return request({
    url: 'platform/protitle/list',
    method: 'get',
    params: query
  })
} 


export function addprotitle(data) {
  return request({
    url: 'platform/protitle',
    method: 'post',
    data: data
  })
}

export function updateprotitle(data) {
  return request({
    url: 'platform/protitle',
    method: 'PUT',
    data: data
  })
}


export function getprotitle(id) {
  return request({
    url: 'platform/protitle/' + id,
    method: 'get'
  })
}

export function delprotitle(pid) {
  return request({
    url: 'platform/protitle/' + pid,
    method: 'delete'
  })
}
export function changeSort(data) {
  return request({
    url: 'platform/protitle/ChangeSort',
    method: 'get',
    params: data
  })
}


