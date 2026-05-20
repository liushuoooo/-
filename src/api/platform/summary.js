import request from '@/utils/request'

export function listsummary(params) {
  return request.get('platform/summary/list', { params })
}
export function listaiApi(params) {
  return request.get('platform/reviewairesult/list', { params })
}
export function aiTongbu(data) {
  return request.post('platform/reviewairesult/aiscore', data)
}
// ai导出
export function aiExport(params) {
  return request.get('platform/reviewairesult/exportlist', { params, responseType: 'blob' })
}
export function aiShanch(data) {
  return request.post('platform/reviewairesult/aiupload', data)
}
export function aiListTongbu(data) {
  return request.post('platform/reviewairesult/aiscorelist', data)
}
export function aiListShanch(data) {
  return request.post('platform/reviewairesult/aiuploadlist', data)
}
export function aiListTongbuAll(data) {
  return request.post('platform/reviewairesult/aiscoreall', data)
}
export function aiListShanchAll(data) {
  return request.post('platform/reviewairesult/aiuploadall', data)
}
export function listsummary2(params) {
  return request.get('platform/indicator/listuni', { params })
}
export function listsummaryuni(params) {
  return request.get('platform/summary/listuni', { params })
}
export function addsummary(data) {
  return request.post('platform/summary', data)
}
export function updatesummary(data) {
  return request.put('platform/summary', data)
}
export function getsummary(id) {
  return request.get('platform/summary/' + id)
}
export function delsummary(pid) {
  return request.delete('platform/summary/' + pid)
}
export function changeSort(params) {
  return request.get('platform/summary/ChangeSort', { params })
}
export function api1(data) {
  return request.post('platform/application/appupdatestatus3', data)
}
export function api2(data) {
  return request.post('platform/application/appdelete', data)
}
// 取消推荐
export function api4(data) {
  return request.post('platform/application/appupdatestatus4qx', data)
}
// 学校退回
export function schoolBack(data) {
  return request.post('platform/application/appupdatestatus5', data)
}
// 学校审核通过
export function schoolPass(data) {
  return request.post('platform/application/appupdatestatus4', data)
}
// 批次二级下拉框
export function api6() {
  return request.get('platform/batch/listbatchandbusiness')
}
/* 年度绩效 */
// 导出PDF
export function downloadPDF(data) {
  return request.post('platform/application/appDC', data)
}

/* 基本科研业务费 */
// 基本科研业务费审核查询教育厅
export function getBasicResearchBusinessFee(params) {
  return request.get('platform/researchexpenses/jytlist', { params })
}
// 基本科研业务费浏览查询教育厅
export function getBasicResearchBusinessFeeShow(params) {
  return request.get('platform/researchexpenses/jytlistshow', { params })
}
// 基本科研业务费查询学校列表,表单内容
export function getBasicResearchBusinessFeeShowSchool() {
  return request.post('platform/researchexpenses/getbatch')
}
// 基本科研业务费退回
export function backBasicResearchBusinessFee(data) {
  return request.post('platform/application/appupdatestatus7researchexpenses', data)
}
// 基本科研业务费查看盖章页
export function getBasicResearchBusinessFeeSealFile(data) {
  return request.post('platform/researchexpenses/getsealfile', data)
}
// 点击填写调用接口
export function getBasicResearchBusinessFeeUnishow(data) {
  return request.post('platform/researchexpenses/unishow', data)
}
// 基本科研业务费 保存填写
export function saveBasicResearchBusinessFeeForm(data) {
  return request.post('platform/researchexpenses/submit', data)
}
// 暂存填写
export function stageBasicResearchBusinessFeeForm(data) {
  return request.post('platform/researchexpenses/stage', data)
}
// 基本科研业务费 提交
export function submitBasicResearchBusinessFeeTijiao(data) {
  return request.post('platform/researchexpenses/tijiao', data)
}
// 基本科研业务费 上传盖章页
export function saveBasicResearchBusinessFeeSealPage(data) {
  return request.post('platform/researchexpenses/savesealpage', data)
}
// 基本科研业务费 删除
export function deleteBasicResearchBusinessFee(data) {
  return request.post('platform/researchexpenses/del', data)
}

// 教育厅退回
export function jytBack(data) {
  return request.post('platform/application/appupdatestatus7', data)
}
// 教育厅审核通过
export function jytPass(data) {
  return request.post('platform/application/appupdatestatus6', data)
}
// 教育厅审核不通过
export function jytFail(data) {
  return request.post('platform/application/appupdatestatus10', data)
}
// jyt批量审核通过
export function jytBatchPass(data) {
  return request.post('platform/application/appupdatestatus6list', data)
}
// jyt批量审核不通过
export function jytBatchFail(data) {
  return request.post('platform/application/appupdatestatus10list', data)
}
// 专家列表
export function api14(params) {
  return request.get('platform/reviewexperts/list', { params })
}
// 审核
export function api15(data) {
  return request.post('platform/reviewexperts/agree', data)
}
// 查看专家信息
export function api16(data) {
  return request.post('platform/reviewexperts', data)
}
// 修改专家基本信息
export function api17(data) {
  return request.post('platform/reviewexperts/jbxx', data)
}
// 下载信誉承诺书
export function exportDownload(params) {
  return request.get('platform/reviewexperts/download', { params, responseType: 'blob' })
}
// 保存参评确认
export function saveParticipationConfirmation(data) {
  return request.post('platform/reviewexperts/cpqr', data)
}
// 修改专家专业信息
export function api18(data) {
  return request.post('platform/reviewexperts/zyxx', data)
}
// 修改学术成就
export function api19(data) {
  return request.post('platform/reviewexperts/xscj', data)
}
// 导出申报项目
export function api20(params) {
  return request.get('platform/summary/exportlistuni', { params, responseType: 'blob' })
}
// 指标使用统计
export function api21(params) {
  return request.get('platform/indicator/listjyt', { params })
}
// school不通过
export function schoolButongguo(data) {
  return request.post('platform/application/appupdatestatus9', data)
}
// 获取公示图片数量
export function getPublicNoticeNum() {
  return request.post('platform/reviewresult/getimgcount')
}
// 获取公示图片base64
export function getPublicNoticeBase64(data) {
  return request.post('platform/reviewresult/getimg', data)
}
// 任务书列表
export function getTaskAssignmentList() {
  return request.post('platform/reviewresult/ispublishtaskbook')
}
// 任务书填报查询表单内容(科学研究)
export function getTaskAssignmentDataScience(data) {
  return request.post('platform/taskbook/gettaskbookscientificpage', data)
}
// 任务书预算经费提交
export function fundSubmissionApi(data) {
  return request.post('platform/taskbook/savetaskbookbudget', data)
}
// 任务书年度研究计划及目标提交(科学研究)
export function annualResearchSubmissApi(data) {
  return request.post('platform/taskbook/savetaskbookannualplan', data)
}
// 任务书填报查询表单内容(产业重大)
export function getTaskAssignmentDatacyMajorIndustry(data) {
  return request.post('platform/taskbook/gettaskbookmajorspecialpage', data)
}
// 任务书年度研究计划及目标提交(产业重大)
export function annualResearchSubmissMajorIndustryApi(data) {
  return request.post('platform/taskbook/savetaskbookmajorspecialannualplan', data)
}
// 任务书确认填写完整
export function confirmCompleteApi(data) {
  return request.post('platform/taskbook/updatetaskbookstatus1', data)
}
// 任务书完整性检查
export function taskbookVerifyApi(data) {
  return request.post('platform/taskbook/taskbookverify', data)
}
// 任务书提交
export function submitTaskBookApi(data) {
  return request.post('platform/taskbook/updatetaskbookstatus2', data)
}
// 任务书附件上传
export function uploadTaskBookAttrsApi(data) {
  return request.post('platform/taskbook/savetaskbookattrs', data)
}
// 任务书导出PDF
export function taskbookDCPdfApi(data) {
  return request.post('platform/taskbook/taskbookDC', data)
}
// 任务书盖章页上传
export function uploadTaskBookStampPageApi(data) {
  return request.post('platform/taskbook/savetaskbookstamppage', data)
}
// 高校查询任务书盖章页
export function getTaskBookStampPageApi(data) {
  return request.post('platform/taskbook/gettaskbookstamppage', data)
}
// 任务书学校审核列表
export function taskbookSchoolListApi(params) {
  return request.get('platform/taskbook/listuni', { params })
}
// 任务书学校审核通过
export function taskbookSchoolPassApi(data) {
  return request.post('platform/taskbook/updatetaskbookstatus4', data)
}
// 任务书学校审核不通过
export function taskbookSchoolFailApi(data) {
  return request.post('platform/taskbook/updatetaskbookstatus5', data)
}
// 任务书学校退回
export function taskbookSchoolBackApi(data) {
  return request.post('platform/taskbook/updatetaskbookstatus3', data)
}
// 任务书教育厅审核列表
export function taskbookDepartmentOfEducationListApi(params) {
  return request.get('platform/taskbook/listjyt', { params })
}
// 任务书教育厅审核通过
export function taskbookDepartmentOfEducationPassApi(data) {
  return request.post('platform/taskbook/updatetaskbookstatus7', data)
}
// 任务书教育厅审核不通过
export function taskbookDepartmentOfEducationFailApi(data) {
  return request.post('platform/taskbook/updatetaskbookstatus5', data)
}
// 任务书教育厅退回
export function taskbookDepartmentOfEducationBackApi(data) {
  return request.post('platform/taskbook/updatetaskbookstatus6', data)
}
// 教育厅经费提示
export function financesuggestApi(data) {
  return request.post('platform/taskbook/financesuggest', data)
}
// 执行期即将到期项目
export function listToEndApi(data) {
  return request.post('platform/acceptancesummary/listtoend', data)
}
// 近六个月到期项目
export function listExpiredApi(data) {
  return request.post('platform/acceptancesummary/listexpired', data)
}
// 导出
export function exportToEndExpertApi(params) {
  return request.get('platform/acceptancesummary/toendexpert', { params, responseType: 'blob' })
}
// 更新备选状态
export function updateIsSpareApi(data) {
  return request.post('platform/applicationU40/updateisspare', data)
}
