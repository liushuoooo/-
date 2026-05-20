import request from '@/utils/request'

/**
 * 文章目录分页查询
 * @param {查询条件} data
 */
export function listSubjects(query) {
  return request({
    url: 'platform/subjects/list',
    method: 'get',
    params: query
  })
}

/**
 * 文章目录tree查询
 * @param {查询条件} data
 */
export function treelistSubjects(query) {
  return request({
    url: 'platform/subjects/treelist',
    method: 'get',
    params: query
  })
}

/**
 * 新增文章目录
 * @param data
 */
export function addSubjects(data) {
  return request({
    url: 'platform/subjects',
    method: 'post',
    data: data
  })
}

/**
 * 修改文章目录
 * @param data
 */
export function updateSubjects(data) {
  return request({
    url: 'platform/subjects',
    method: 'PUT',
    data: data
  })
}
 
export function getSubjects(id) {
  return request({
    url: 'platform/subjects/' + id,
    method: 'get'
  })
}
 
export function delSubjects(pid) {
  return request({
    url: 'platform/subjects/' + pid,
    method: 'delete'
  })
}  
export function changeSort(data) {
  return request({
    url: 'platform/subjects/ChangeSort',
    method: 'get',
    params: data
  })
}
