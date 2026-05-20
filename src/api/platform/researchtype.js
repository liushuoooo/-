import request from '@/utils/request'



export function listresearchtype(query) {
  return request({
    url: 'platform/researchtype/list',
    method: 'get',
    params: query
  })
} 


export function addresearchtype(data) {
  return request({
    url: 'platform/researchtype',
    method: 'post',
    data: data
  })
}

export function updateresearchtype(data) {
  return request({
    url: 'platform/researchtype',
    method: 'PUT',
    data: data
  })
}


export function getresearchtype(id) {
  return request({
    url: 'platform/researchtype/' + id,
    method: 'get'
  })
}

export function delresearchtype(pid) {
  return request({
    url: 'platform/researchtype/' + pid,
    method: 'delete'
  })
}
export function changeSort(data) {
  return request({
    url: 'platform/researchtype/ChangeSort',
    method: 'get',
    params: data
  })
}


