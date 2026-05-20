import request from '@/utils/request'

export function listbusiness(query) {
  return request({
    url: 'platform/business/list',
    method: 'get',
    params: query
  })
}


export function allbusiness(query) {
  return request({
    url: 'platform/business/all',
    method: 'get',
    params: query
  })
}

export function addbusiness(data) {
  return request({
    url: 'platform/business',
    method: 'post',
    data: data
  })
}

export function updatebusiness(data) {
  return request({
    url: 'platform/business',
    method: 'PUT',
    data: data
  })
}

export function getbusiness(id) {
  return request({
    url: 'platform/business/' + id,
    method: 'get'
  })
}

export function delbusiness(pid) {
  return request({
    url: 'platform/business/' + pid,
    method: 'delete'
  })
}
export function changeSort(data) {
  return request({
    url: 'platform/business/ChangeSort',
    method: 'get',
    params: data
  })
}
export function getListJyt(query) {
  return request({
    url: 'platform/summary/listjyt',
    method: 'get',
    params: query
  })
}

