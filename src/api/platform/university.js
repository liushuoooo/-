import request from '@/utils/request'

export function listuniversity(params) {
  return request.get('platform/university/list', { params })
}

export function adduniversity(data) {
  return request.post('platform/university', data)
}

export function updateuniversity(data) {
  return request.put('platform/university', data)
}

export function getuniversity(id) {
  return request.get('platform/university/' + id)
}


export function changeSort(params) {
  return request.get('platform/university/ChangeSort', { params })
}

