import request from '@/utils/request'



export function listcategory(query) {
  return request({
    url: 'platform/category/list',
    method: 'get',
    params: query
  })
} 


export function addcategory(data) {
  return request({
    url: 'platform/category',
    method: 'post',
    data: data
  })
}

export function updatecategory(data) {
  return request({
    url: 'platform/category',
    method: 'PUT',
    data: data
  })
}


export function getcategory(id) {
  return request({
    url: 'platform/category/' + id,
    method: 'get'
  })
}

export function delcategory(pid) {
  return request({
    url: 'platform/category/' + pid,
    method: 'delete'
  })
}
export function changeSort(data) {
  return request({
    url: 'platform/category/ChangeSort',
    method: 'get',
    params: data
  })
}


