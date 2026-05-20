import request from '@/utils/request'

export function listunitnature(params) {
  return request.get('platform/unitnature/list', { params })
}


export function addunitnature(data) {
  return request.post('platform/unitnature', data)
}

export function updateunitnature(data) {
  return request.put('platform/unitnature', data)
}


export function getunitnature(id) {
  return request.get('platform/unitnature/' + id)
}

export function delunitnature(pid) {
  return request.delete('platform/unitnature/' + pid)
}
export function changeSort(params) {
  return request.get('platform/unitnature/ChangeSort', { params })
}


