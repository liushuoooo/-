import request from '@/utils/request'

export const queryTasks = (params) => request.get('/system/tasks/list', { params })
export const getTasks = (id) => request.get(`/system/tasks/get?id=${id}`)
export const getAllTasks = () => request.get('/system/tasks/getAll')
export const createTasks = (data) => request.post('/system/tasks/create', data)
export const updateTasks = (data) => request.post('/system/tasks/update', data)
export function deleteTasks(id) {
  return request({
    url: '/system/tasks/delete?id=' + id,
    method: 'delete'
  })
}
export function startTasks(id) {
  return request({
    url: '/system/tasks/start?id=' + id,
    method: 'get'
  })
}

/**
 * 停止任务
 * @param {*} id
 * @returns
 */
export function stopTasks(id) {
  return request({
    url: '/system/tasks/stop?id=' + id,
    method: 'get'
  })
}

/**
 * 运行一次
 * @param {*} id
 * @returns
 */
export function runTasks(id) {
  return request({
    url: '/system/tasks/run?id=' + id,
    method: 'get'
  })
}
/**
 * 导出
 * @returns
 */
export function exportTasks() {
  return request({
    url: '/system/tasks/export',
    method: 'get'
  })
}

export default { queryTasks, getTasks, getAllTasks, createTasks, updateTasks, deleteTasks, startTasks, stopTasks, runTasks, exportTasks }
