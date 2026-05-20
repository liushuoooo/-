<script setup>
import { ElMessage } from 'element-plus'
const router = useRouter()
const props = defineProps({
  projectData: {
    type: Object,
    default: () => { }
  },
  type: {
    type: String,
    default: ''
  },
  isReadOnly: {
    type: Boolean,
    default: false
  },
  pageType: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['setData'])
const formData = ref({})
const form = ref({
  kyjf_gx: null,
  kyjf_dw: null,
  gj_num_gx: null,
  gj_num_dw: null,
  gj_fee_gx: null,
  gj_fee_dw: null,
  sb_num_gx: null,
  sb_num_dw: null,
  sb_fee_gx: null,
  sb_fee_dw: null,
  xslw_gx: null,
  xslw_dw: null,
  xszz_gx: null,
  xszz_dw: null,
  fmzjsqinggj_gx: null,
  fmzjsqinggj_dw: null,
  fmzjsqinggn_gx: null,
  fmzjsqinggn_dw: null,
  fmzjsqgj_gx: null,
  fmzjsqgj_dw: null,
  fmzjsqgn_gx: null,
  fmzjsqgn_dw: null,
  bzdzgj_gx: null,
  bzdzgj_dw: null,
  bzdzhy_gx: null,
  bzdzhy_dw: null,
  kyjlgj_gx: null,
  kyjlgj_dw: null,
  kyjlsb_gx: null,
  kyjlsb_dw: null,
  zdll_gx: null,
  zdll_dw: null,
  jdpt_gx: null,
  jdpt_dw: null,
  cxtd_gx: null,
  cxtd_dw: null,
  ssqxk_gx: null,
  ssqxk_dw: null,
  bsqxk_gx: null,
  bsqxk_dw: null,
  jswyh_gx: null,
  jswyh_dw: null,
  xshy_gx: null,
  xshy_dw: null,
  yycg_gx: null,
  yycg_dw: null,
  jjxy_gx: null,
  jjxy_dw: null,
  zkjc_gx: null,
  zkjc_dw: null
})
const formRef1 = ref()
const formRef2 = ref()
const rules1 = ref({
  平台名称: [{ required: true, message: '请输入平台名称' }],
  平台负责人: [{ required: true, message: '请输入平台负责人' }],
  平台负责人电话: [{ required: true, message: '请输入平台负责人电话' }],
  填表人: [{ required: true, message: '请输入填表人' }],
  填表人电话: [{ required: true, message: '请输入填表人电话' }]
})
const rules2 = ref({
  kyjf_gx: [{ required: true, message: '请输入科研经费' }],
  kyjf_dw: [{ required: true, message: '请输入科研经费' }],
  gj_num_gx: [{ required: true, message: '请输入国家级项目数' }],
  gj_num_dw: [{ required: true, message: '请输入国家级项目数' }],
  gj_fee_gx: [{ required: true, message: '请输入国家级经费' }],
  gj_fee_dw: [{ required: true, message: '请输入国家级经费' }],
  sb_num_gx: [{ required: true, message: '请输入省部级项目数' }],
  sb_num_dw: [{ required: true, message: '请输入省部级项目数' }],
  sb_fee_gx: [{ required: true, message: '请输入省部级经费' }],
  sb_fee_dw: [{ required: true, message: '请输入省部级经费' }],
  xslw_gx: [{ required: true, message: '请输入学术论文数量' }],
  xslw_dw: [{ required: true, message: '请输入学术论文数量' }],
  sciei_gx: [{ required: true, message: '请输入SCI、EI收录' }],
  sciei_dw: [{ required: true, message: '请输入SCI、EI收录' }],
  kanfa_gx: [{ required: true, message: '请输入中国社会科学、人民日报、光明日报刊发' }],
  kanfa_dw: [{ required: true, message: '请输入中国社会科学、人民日报、光明日报刊发' }],
  sscci_gx: [{ required: true, message: '请输入SSCI、CSSCI收录' }],
  sscci_dw: [{ required: true, message: '请输入SSCI、CSSCI收录' }],
  xszz_gx: [{ required: true, message: '请输入学术专著（部）' }],
  xszz_dw: [{ required: true, message: '请输入学术专著（部）' }],
  fmzjsqinggj_gx: [{ required: true, message: '请输入发明专利申请（项）' }],
  fmzjsqinggj_dw: [{ required: true, message: '请输入发明专利申请（项）' }],
  fmzjsqinggn_gx: [{ required: true, message: '请输入发明专利申请（项）' }],
  fmzjsqinggn_dw: [{ required: true, message: '请输入发明专利申请（项）' }],
  fmzjsqgj_gx: [{ required: true, message: '请输入发明专利授权（项）' }],
  fmzjsqgj_dw: [{ required: true, message: '请输入发明专利授权（项）' }],
  fmzjsqgn_gx: [{ required: true, message: '请输入发明专利授权（项）' }],
  fmzjsqgn_dw: [{ required: true, message: '请输入发明专利授权（项）' }],
  bzdzgj_gx: [{ required: true, message: '请输入标准制定（项）' }],
  bzdzgj_dw: [{ required: true, message: '请输入标准制定（项）' }],
  bzdzhy_gx: [{ required: true, message: '请输入标准制定（项）' }],
  bzdzhy_dw: [{ required: true, message: '请输入标准制定（项）' }],
  kyjlgj_gx: [{ required: true, message: '请输入科研奖励（项）' }],
  kyjlgj_dw: [{ required: true, message: '请输入科研奖励（项）' }],
  kyjlsb_gx: [{ required: true, message: '请输入科研奖励（项）' }],
  kyjlsb_dw: [{ required: true, message: '请输入科研奖励（项）' }],
  zdll_gx: [{ required: true, message: '请输入突破重大理论、科学问题和关键技术（个）' }],
  zdll_dw: [{ required: true, message: '请输入突破重大理论、科学问题和关键技术（个）' }],
  jdpt_gx: [{ required: true, message: '请输入新增省部级以上基地平台（个）' }],
  jdpt_dw: [{ required: true, message: '请输入新增省部级以上基地平台（个）' }],
  cxtd_gx: [{ required: true, message: '请输入新增省部级以上创新团队（个）' }],
  cxtd_dw: [{ required: true, message: '请输入新增省部级以上创新团队（个）' }],
  rcch_gx: [{ required: true, message: '请输入新增获省级以上人才称号（名）' }],
  rcch_dw: [{ required: true, message: '请输入新增获省级以上人才称号（名）' }],
  ssqxk_gx: [{ required: true, message: '请输入依托中心新增硕士学位授权学科（个）' }],
  ssqxk_dw: [{ required: true, message: '请输入依托中心新增硕士学位授权学科（个）' }],
  bsqxk_gx: [{ required: true, message: '请输入依托中心新增博士学位授权学科（个）' }],
  bsqxk_dw: [{ required: true, message: '请输入依托中心新增博士学位授权学科（个）' }],
  jswyh_gx: [{ required: true, message: '请输入召开学术、技术委员会（次）' }],
  jswyh_dw: [{ required: true, message: '请输入召开学术、技术委员会（次）' }],
  xshy_gx: [{ required: true, message: '请输入主办承办学术会议（次）' }],
  xshy_dw: [{ required: true, message: '请输入主办承办学术会议（次）' }],
  yycg_gx: [{ required: true, message: '请输入转化应用成果（项）' }],
  yycg_dw: [{ required: true, message: '请输入转化应用成果（项）' }],
  jjxy_gx: [{ required: true, message: '请输入产生经济效益（万元）' }],
  jjxy_dw: [{ required: true, message: '请输入产生经济效益（万元）' }],
  zkjc_gx: [{ required: true, message: '请输入被政府采纳智库决策（项）' }],
  zkjc_dw: [{ required: true, message: '请输入被政府采纳智库决策（项）' }]
})
// 暂存本页
async function submit() {
  try {
    const res = await post3({
      PingTaiLieBie: history.state.projectName,
      ResponseName: formData.value.平台负责人,
      PlatformName: formData.value.平台名称,
      FormData: {
        平台负责人: formData.value.平台负责人,
        平台名称: formData.value.平台名称,
        平台名称: formData.value.平台名称,
        平台负责人电话: formData.value.平台负责人电话,
        填表人: formData.value.填表人,
        填表人电话: formData.value.填表人电话,
        科研项目: [
          {
            科研经费: form.value.kyjf_gx,
            国家级项目数: form.value.gj_num_gx,
            国家级经费: form.value.gj_fee_gx,
            省部级项目数: form.value.sb_num_gx,
            省部级经费: form.value.sb_fee_gx,
            学术论文数量: form.value.xslw_gx,
            SCI_EI收录: form.value.sciei_gx,
            中国社会科学人民日报光明日报刊发: form.value.kanfa_gx,
            SSC_ICSSCI收录: form.value.sscci_gx,
            学术专著: form.value.xszz_gx,
            突破重大理论_科学问题和关键技术: form.value.zdll_gx,
            新增省部级以上基地平台: form.value.jdpt_gx,
            新增省部级以上创新团队: form.value.cxtd_gx,
            新增获省级以上人才称号: form.value.rcch_gx,
            依托中心新增硕士学位授权学科: form.value.ssqxk_gx,
            依托中心新增博士学位授权学科: form.value.bsqxk_gx,
            召开学术_技术委员会: form.value.jswyh_gx,
            主办承办学术会议: form.value.xshy_gx,
            转化应用成果: form.value.yycg_gx,
            产生经济效益: form.value.jjxy_gx,
            被政府采纳智库决策: form.value.zkjc_gx
          },
          {
            科研经费: form.value.kyjf_dw,
            国家级项目数: form.value.gj_num_dw,
            国家级经费: form.value.gj_fee_dw,
            省部级项目数: form.value.sb_num_dw,
            省部级经费: form.value.sb_fee_dw,
            学术论文数量: form.value.xslw_dw,
            SCI_EI收录: form.value.sciei_dw,
            中国社会科学人民日报光明日报刊发: form.value.kanfa_dw,
            SSC_ICSSCI收录: form.value.sscci_dw,
            学术专著: form.value.xszz_dw,
            突破重大理论_科学问题和关键技术: form.value.zdll_dw,
            新增省部级以上基地平台: form.value.jdpt_dw,
            新增省部级以上创新团队: form.value.cxtd_dw,
            新增获省级以上人才称号: form.value.rcch_dw,
            依托中心新增硕士学位授权学科: form.value.ssqxk_dw,
            依托中心新增博士学位授权学科: form.value.bsqxk_dw,
            召开学术_技术委员会: form.value.jswyh_dw,
            主办承办学术会议: form.value.xshy_dw,
            转化应用成果: form.value.yycg_dw,
            产生经济效益: form.value.jjxy_dw,
            被政府采纳智库决策: form.value.zkjc_dw
          }
        ],
        发明专利申请: [
          {
            国际: form.value.fmzjsqinggj_gx,
            国内: form.value.fmzjsqinggn_gx
          },
          {
            国际: form.value.fmzjsqinggj_dw,
            国内: form.value.fmzjsqinggn_dw
          }
        ],
        发明专利授权: [
          {
            国际: form.value.fmzjsqgj_gx,
            国内: form.value.fmzjsqgn_gx
          },
          {
            国际: form.value.fmzjsqgj_dw,
            国内: form.value.fmzjsqgn_dw
          }
        ],
        标准制定: [
          {
            国家: form.value.bzdzgj_gx,
            行业: form.value.bzdzhy_gx
          },
          {
            国家: form.value.bzdzgj_dw,
            行业: form.value.bzdzhy_dw
          }
        ],
        科研奖励: [
          {
            国家级: form.value.kyjlgj_gx,
            省部级: form.value.kyjlsb_gx
          },
          {
            国家级: form.value.kyjlgj_dw,
            省部级: form.value.kyjlsb_dw
          }
        ]
      }
    })
    if (res.Code === 0) {
      ElMessage.success('暂存成功')
      getData()
    }
  } catch (error) {
    const firstErrorField = document.querySelector('.el-form-item.is-error')
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }
}
// 保存本页
async function submit2() {
  try {
    const [valid1, valid2] = await Promise.all([formRef1.value.validate(), formRef2.value.validate()])
    if (valid1 && valid2) {
      const res = await post3({
        PingTaiLieBie: history.state.projectName,
        ResponseName: formData.value.平台负责人,
        PlatformName: formData.value.平台名称,
        FormData: {
          平台负责人: formData.value.平台负责人,
          平台名称: formData.value.平台名称,
          平台名称: formData.value.平台名称,
          平台负责人电话: formData.value.平台负责人电话,
          填表人: formData.value.填表人,
          填表人电话: formData.value.填表人电话,
          科研项目: [
            {
              科研经费: form.value.kyjf_gx,
              国家级项目数: form.value.gj_num_gx,
              国家级经费: form.value.gj_fee_gx,
              省部级项目数: form.value.sb_num_gx,
              省部级经费: form.value.sb_fee_gx,
              学术论文数量: form.value.xslw_gx,
              SCI_EI收录: form.value.sciei_gx,
              中国社会科学人民日报光明日报刊发: form.value.kanfa_gx,
              SSC_ICSSCI收录: form.value.sscci_gx,
              学术专著: form.value.xszz_gx,
              突破重大理论_科学问题和关键技术: form.value.zdll_gx,
              新增省部级以上基地平台: form.value.jdpt_gx,
              新增省部级以上创新团队: form.value.cxtd_gx,
              新增获省级以上人才称号: form.value.rcch_gx,
              依托中心新增硕士学位授权学科: form.value.ssqxk_gx,
              依托中心新增博士学位授权学科: form.value.bsqxk_gx,
              召开学术_技术委员会: form.value.jswyh_gx,
              主办承办学术会议: form.value.xshy_gx,
              转化应用成果: form.value.yycg_gx,
              产生经济效益: form.value.jjxy_gx,
              被政府采纳智库决策: form.value.zkjc_gx
            },
            {
              科研经费: form.value.kyjf_dw,
              国家级项目数: form.value.gj_num_dw,
              国家级经费: form.value.gj_fee_dw,
              省部级项目数: form.value.sb_num_dw,
              省部级经费: form.value.sb_fee_dw,
              学术论文数量: form.value.xslw_dw,
              SCI_EI收录: form.value.sciei_dw,
              中国社会科学人民日报光明日报刊发: form.value.kanfa_dw,
              SSC_ICSSCI收录: form.value.sscci_dw,
              学术专著: form.value.xszz_dw,
              突破重大理论_科学问题和关键技术: form.value.zdll_dw,
              新增省部级以上基地平台: form.value.jdpt_dw,
              新增省部级以上创新团队: form.value.cxtd_dw,
              新增获省级以上人才称号: form.value.rcch_dw,
              依托中心新增硕士学位授权学科: form.value.ssqxk_dw,
              依托中心新增博士学位授权学科: form.value.bsqxk_dw,
              召开学术_技术委员会: form.value.jswyh_dw,
              主办承办学术会议: form.value.xshy_dw,
              转化应用成果: form.value.yycg_dw,
              产生经济效益: form.value.jjxy_dw,
              被政府采纳智库决策: form.value.zkjc_dw
            }
          ],
          发明专利申请: [
            {
              国际: form.value.fmzjsqinggj_gx,
              国内: form.value.fmzjsqinggn_gx
            },
            {
              国际: form.value.fmzjsqinggj_dw,
              国内: form.value.fmzjsqinggn_dw
            }
          ],
          发明专利授权: [
            {
              国际: form.value.fmzjsqgj_gx,
              国内: form.value.fmzjsqgn_gx
            },
            {
              国际: form.value.fmzjsqgj_dw,
              国内: form.value.fmzjsqgn_dw
            }
          ],
          标准制定: [
            {
              国家: form.value.bzdzgj_gx,
              行业: form.value.bzdzhy_gx
            },
            {
              国家: form.value.bzdzgj_dw,
              行业: form.value.bzdzhy_dw
            }
          ],
          科研奖励: [
            {
              国家级: form.value.kyjlgj_gx,
              省部级: form.value.kyjlsb_gx
            },
            {
              国家级: form.value.kyjlgj_dw,
              省部级: form.value.kyjlsb_dw
            }
          ]
        }
      })
      if (res.Code === 0) {
        ElMessage.success('保存成功')
        getData()
      }
    }
  } catch (error) {
    const firstErrorField = document.querySelector('.el-form-item.is-error')
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }
}
// 获取数据
async function getData() {
  try {
    const res = await getAnnualPerformanceShow()
    if (res.Code === 0) {
      emit('setData', res.Data)
    }
  } catch (error) {
    return
  }
}
function convertNullableToNumber(value) {
  return value == null ? null : Number(value)
}
// 设置表单数据
function setFormData(data) {
  if (data) {
    formData.value = {
      平台名称: data.平台名称,
      平台负责人: data.平台负责人,
      平台负责人电话: data.平台负责人电话,
      填表人: data.填表人,
      填表人电话: data.填表人电话
    }
  }
  if (data.科研项目?.[0] && data.科研项目?.[1]) {
    const obj = data.科研项目[0]
    const obj2 = data.发明专利申请?.[0]
    const obj3 = data.发明专利授权?.[0]
    const obj4 = data.标准制定?.[0]
    const obj5 = data.科研奖励?.[0]
    const obj2_1 = data.科研项目[1]
    const obj2_2 = data.发明专利申请?.[1]
    const obj2_3 = data.发明专利授权?.[1]
    const obj2_4 = data.标准制定?.[1]
    const obj2_5 = data.科研奖励?.[1]
    form.value = {
      kyjf_gx: convertNullableToNumber(obj.科研经费),
      gj_num_gx: convertNullableToNumber(obj.国家级项目数),
      gj_fee_gx: convertNullableToNumber(obj.国家级经费),
      sb_num_gx: convertNullableToNumber(obj.省部级项目数),
      sb_fee_gx: convertNullableToNumber(obj.省部级经费),
      xslw_gx: convertNullableToNumber(obj.学术论文数量),
      sciei_gx: convertNullableToNumber(obj.SCI_EI收录),
      kanfa_gx: convertNullableToNumber(obj.中国社会科学人民日报光明日报刊发),
      sscci_gx: convertNullableToNumber(obj.SSC_ICSSCI收录),
      xszz_gx: convertNullableToNumber(obj.学术专著),
      zdll_gx: convertNullableToNumber(obj.突破重大理论_科学问题和关键技术),
      jdpt_gx: convertNullableToNumber(obj.新增省部级以上基地平台),
      cxtd_gx: convertNullableToNumber(obj.新增省部级以上创新团队),
      rcch_gx: convertNullableToNumber(obj.新增获省级以上人才称号),
      ssqxk_gx: convertNullableToNumber(obj.依托中心新增硕士学位授权学科),
      bsqxk_gx: convertNullableToNumber(obj.依托中心新增博士学位授权学科),
      jswyh_gx: convertNullableToNumber(obj.召开学术_技术委员会),
      xshy_gx: convertNullableToNumber(obj.主办承办学术会议),
      yycg_gx: convertNullableToNumber(obj.转化应用成果),
      jjxy_gx: convertNullableToNumber(obj.产生经济效益),
      zkjc_gx: convertNullableToNumber(obj.被政府采纳智库决策),
      fmzjsqinggj_gx: convertNullableToNumber(obj2?.国际),
      fmzjsqinggn_gx: convertNullableToNumber(obj2?.国内),
      fmzjsqgj_gx: convertNullableToNumber(obj3?.国际),
      fmzjsqgn_gx: convertNullableToNumber(obj3?.国内),
      bzdzgj_gx: convertNullableToNumber(obj4?.国家),
      bzdzhy_gx: convertNullableToNumber(obj4?.行业),
      kyjlgj_gx: convertNullableToNumber(obj5?.国家级),
      kyjlsb_gx: convertNullableToNumber(obj5?.省部级),
      kyjf_dw: convertNullableToNumber(obj2_1.科研经费),
      gj_num_dw: convertNullableToNumber(obj2_1.国家级项目数),
      gj_fee_dw: convertNullableToNumber(obj2_1.国家级经费),
      sb_num_dw: convertNullableToNumber(obj2_1.省部级项目数),
      sb_fee_dw: convertNullableToNumber(obj2_1.省部级经费),
      xslw_dw: convertNullableToNumber(obj2_1.学术论文数量),
      sciei_dw: convertNullableToNumber(obj2_1.SCI_EI收录),
      kanfa_dw: convertNullableToNumber(obj2_1.中国社会科学人民日报光明日报刊发),
      sscci_dw: convertNullableToNumber(obj2_1.SSC_ICSSCI收录),
      xszz_dw: convertNullableToNumber(obj2_1.学术专著),
      zdll_dw: convertNullableToNumber(obj2_1.突破重大理论_科学问题和关键技术),
      jdpt_dw: convertNullableToNumber(obj2_1.新增省部级以上基地平台),
      cxtd_dw: convertNullableToNumber(obj2_1.新增省部级以上创新团队),
      rcch_dw: convertNullableToNumber(obj2_1.新增获省级以上人才称号),
      ssqxk_dw: convertNullableToNumber(obj2_1.依托中心新增硕士学位授权学科),
      bsqxk_dw: convertNullableToNumber(obj2_1.依托中心新增博士学位授权学科),
      jswyh_dw: convertNullableToNumber(obj2_1.召开学术_技术委员会),
      xshy_dw: convertNullableToNumber(obj2_1.主办承办学术会议),
      yycg_dw: convertNullableToNumber(obj2_1.转化应用成果),
      jjxy_dw: convertNullableToNumber(obj2_1.产生经济效益),
      zkjc_dw: convertNullableToNumber(obj2_1.被政府采纳智库决策),
      fmzjsqinggj_dw: convertNullableToNumber(obj2_2?.国际),
      fmzjsqinggn_dw: convertNullableToNumber(obj2_2?.国内),
      fmzjsqgj_dw: convertNullableToNumber(obj2_3?.国际),
      fmzjsqgn_dw: convertNullableToNumber(obj2_3?.国内),
      bzdzgj_dw: convertNullableToNumber(obj2_4?.国家),
      bzdzhy_dw: convertNullableToNumber(obj2_4?.行业),
      kyjlgj_dw: convertNullableToNumber(obj2_5?.国家级),
      kyjlsb_dw: convertNullableToNumber(obj2_5?.省部级)
    }
  }
}
watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      setFormData(newVal)
    }
  },
  { immediate: true }
)
</script>
<template>
  <div class="page-container">
    <!-- 基本信息 -->
    <div>
      <div v-if="isReadOnly" class="form-containers" style="width: 50%; padding: 10px; margin: 0 auto">
        <el-descriptions size="small" border :column="1" label-width="38%">
          <el-descriptions-item label="平台名称">{{ formData.平台名称 }}</el-descriptions-item>
          <el-descriptions-item label="平台负责人（签字）">{{ formData.平台负责人 }}</el-descriptions-item>
          <el-descriptions-item label="平台负责人电话">{{ formData.平台负责人电话 }}</el-descriptions-item>
          <el-descriptions-item label="填表人（签字）">{{ formData.填表人 }}</el-descriptions-item>
          <el-descriptions-item label="填表人电话">{{ formData.填表人电话 }}</el-descriptions-item>
        </el-descriptions>
      </div>
      <el-form v-else ref="formRef1" :model="formData" :rules="rules1" label-position="left" label-width="auto">
        <el-form-item label="平台名称" prop="平台名称">
          <el-input v-model="formData.平台名称" />
        </el-form-item>
        <el-form-item label="平台负责人（签字）" prop="平台负责人">
          <el-input v-model="formData.平台负责人" />
        </el-form-item>
        <el-form-item label="平台负责人电话" prop="平台负责人电话">
          <el-input v-model="formData.平台负责人电话" />
        </el-form-item>
        <el-form-item label="填表人（签字）" prop="填表人">
          <el-input v-model="formData.填表人" />
        </el-form-item>
        <el-form-item label="填表人电话" prop="填表人电话">
          <el-input v-model="formData.填表人电话" />
        </el-form-item>
      </el-form>
    </div>
    <!-- 项目及成果 -->
    <div>
      <template v-if="isReadOnly">
        <!-- 科研项目 -->
        <h3 class="pagetitle">项目基本信息</h3>
        <div style="">
          <div class="section-title">
            科研项目
          </div>
          <div style="display: flex; justify-content: space-between">
            <div style="width: 50%; padding: 5px 5px 0 0">
              <el-descriptions size="small" border title="牵头高校" :column="5" direction="vertical">
                <el-descriptions-item label="科研经费（万元）">{{ form.kyjf_gx }}</el-descriptions-item>
                <el-descriptions-item label="国家级项目数">{{ form.gj_num_gx }}</el-descriptions-item>
                <el-descriptions-item label="国家级经费">{{ form.gj_fee_gx }}</el-descriptions-item>
                <el-descriptions-item label="省部级项目数">{{ form.sb_num_gx }}</el-descriptions-item>
                <el-descriptions-item label="省部级经费">{{ form.sb_fee_gx }}</el-descriptions-item>
              </el-descriptions>
            </div>
            <div style="width: 50%; padding: 5px 0 0 5px">
              <el-descriptions size="small" border title="协同单位" :column="5" direction="vertical">
                <el-descriptions-item label="科研经费（万元）">{{ form.kyjf_dw }}</el-descriptions-item>
                <el-descriptions-item label="国家级项目数">{{ form.gj_num_dw }}</el-descriptions-item>
                <el-descriptions-item label="国家级经费">{{ form.gj_fee_dw }}</el-descriptions-item>
                <el-descriptions-item label="省部级项目数">{{ form.sb_num_dw }}</el-descriptions-item>
                <el-descriptions-item label="省部级经费">{{ form.sb_fee_dw }}</el-descriptions-item>
              </el-descriptions>
            </div>
          </div>
        </div>
        <!-- 科研成果 -->
        <div class="section-title">科研成果</div>
        <div style="display: flex; justify-content: space-between">
          <!-- 牵头高校 -->
          <div style="width: 50%; padding: 5px 5px 0 0">
            <el-descriptions size="small" border title="牵头高校" :column="1" label-width="38%">
              <el-descriptions-item label="学术论文数量">{{ form.xslw_gx }}</el-descriptions-item>
              <el-descriptions-item label="SCI、EI收录">{{ form.sciei_gx }}</el-descriptions-item>
              <el-descriptions-item label="中国社会科学、人民日报、光明日报刊发">{{ form.kanfa_gx }}</el-descriptions-item>
              <el-descriptions-item label="SSCI、CSSCI收录">{{ form.sscci_gx }}</el-descriptions-item>
              <el-descriptions-item label="学术专著（部）">{{ form.xszz_gx }}</el-descriptions-item>
              <el-descriptions-item label="发明专利申请-国内（项）">{{ form.fmzjsqinggn_gx }}</el-descriptions-item>
              <el-descriptions-item label="发明专利申请-国际（项）">{{ form.fmzjsqinggj_gx }}</el-descriptions-item>
              <el-descriptions-item label="发明专利授权-国内（项）">{{ form.fmzjsqgn_gx }}</el-descriptions-item>
              <el-descriptions-item label="发明专利授权-国际（项）">{{ form.fmzjsqgj_gx }}</el-descriptions-item>
              <el-descriptions-item label="标准制定-行业（项）">{{ form.bzdzhy_gx }}</el-descriptions-item>
              <el-descriptions-item label="标准制定-国家（项）">{{ form.bzdzgj_gx }}</el-descriptions-item>
              <el-descriptions-item label="科研奖励-省部级（项）">{{ form.kyjlsb_gx }}</el-descriptions-item>
              <el-descriptions-item label="科研奖励-国家级（项）">{{ form.kyjlgj_gx }}</el-descriptions-item>
              <el-descriptions-item label="突破重大理论、科学问题和关键技术（个）">{{ form.zdll_gx }}</el-descriptions-item>
              <el-descriptions-item label="新增省部级以上基地平台（个）">{{ form.jdpt_gx }}</el-descriptions-item>
              <el-descriptions-item label="新增省部级以上创新团队（个）">{{ form.cxtd_gx }}</el-descriptions-item>
              <el-descriptions-item label="新增获省级以上人才称号（名）">{{ form.rcch_gx }}</el-descriptions-item>
              <el-descriptions-item label="依托中心新增硕士学位授权学科（个）">{{ form.ssqxk_gx }}</el-descriptions-item>
              <el-descriptions-item label="依托中心新增博士学位授权学科（个）">{{ form.bsqxk_gx }}</el-descriptions-item>
              <el-descriptions-item label="召开学术、技术委员会（次）">{{ form.jswyh_gx }}</el-descriptions-item>
              <el-descriptions-item label="主办承办学术会议（次）">{{ form.xshy_gx }}</el-descriptions-item>
              <el-descriptions-item label="转化应用成果（项）">{{ form.yycg_gx }}</el-descriptions-item>
              <el-descriptions-item label="产生经济效益（万元）">{{ form.jjxy_gx }}</el-descriptions-item>
              <el-descriptions-item label="被政府采纳智库决策（项）">{{ form.zkjc_gx }}</el-descriptions-item>
            </el-descriptions>
          </div>
          <!-- 协同单位 -->
          <div style="width: 50%; padding: 5px 0 0 5px">
            <el-descriptions size="small" border title="协同单位" :column="1" label-width="38%">
              <el-descriptions-item label="学术论文数量">{{ form.xslw_dw }}</el-descriptions-item>
              <el-descriptions-item label="SCI、EI收录">{{ form.sciei_dw }}</el-descriptions-item>
              <el-descriptions-item label="中国社会科学、人民日报、光明日报刊发">{{ form.kanfa_dw }}</el-descriptions-item>
              <el-descriptions-item label="SSCI、CSSCI收录">{{ form.sscci_dw }}</el-descriptions-item>
              <el-descriptions-item label="学术专著（部）">{{ form.xszz_dw }}</el-descriptions-item>
              <el-descriptions-item label="发明专利申请-国内（项）">{{ form.fmzjsqinggn_dw }}</el-descriptions-item>
              <el-descriptions-item label="发明专利申请-国际（项）">{{ form.fmzjsqinggj_dw }}</el-descriptions-item>
              <el-descriptions-item label="发明专利授权-国内（项）">{{ form.fmzjsqgn_dw }}</el-descriptions-item>
              <el-descriptions-item label="发明专利授权-国际（项）">{{ form.fmzjsqgj_dw }}</el-descriptions-item>
              <el-descriptions-item label="标准制定-行业（项）">{{ form.bzdzhy_dw }}</el-descriptions-item>
              <el-descriptions-item label="标准制定-国家（项）">{{ form.bzdzgj_dw }}</el-descriptions-item>
              <el-descriptions-item label="科研奖励-省部级（项）">{{ form.kyjlsb_dw }}</el-descriptions-item>
              <el-descriptions-item label="科研奖励-国家级（项）">{{ form.kyjlgj_dw }}</el-descriptions-item>
              <el-descriptions-item label="突破重大理论、科学问题和关键技术（个）">{{ form.zdll_dw }}</el-descriptions-item>
              <el-descriptions-item label="新增省部级以上基地平台（个）">{{ form.jdpt_dw }}</el-descriptions-item>
              <el-descriptions-item label="新增省部级以上创新团队（个）">{{ form.cxtd_dw }}</el-descriptions-item>
              <el-descriptions-item label="新增获省级以上人才称号（名）">{{ form.rcch_dw }}</el-descriptions-item>
              <el-descriptions-item label="依托中心新增硕士学位授权学科（个）">{{ form.ssqxk_dw }}</el-descriptions-item>
              <el-descriptions-item label="依托中心新增博士学位授权学科（个）">{{ form.bsqxk_dw }}</el-descriptions-item>
              <el-descriptions-item label="召开学术、技术委员会（次）">{{ form.jswyh_dw }}</el-descriptions-item>
              <el-descriptions-item label="主办承办学术会议（次）">{{ form.xshy_dw }}</el-descriptions-item>
              <el-descriptions-item label="转化应用成果（项）">{{ form.yycg_dw }}</el-descriptions-item>
              <el-descriptions-item label="产生经济效益（万元）">{{ form.jjxy_dw }}</el-descriptions-item>
              <el-descriptions-item label="被政府采纳智库决策（项）">{{ form.zkjc_dw }}</el-descriptions-item>
            </el-descriptions>
          </div>
        </div>
      </template>
      <el-form v-else ref="formRef2" :model="form" :rules="rules2" label-position="left" label-width="auto">
        <!-- 科研项目 -->
        <div style="border: 1px solid #9a9a9a; margin-top: 50px">
          <div style="padding: 10px; font-size: 20px; text-align: center; border-bottom: 1px solid #9a9a9a">科研项目</div>
          <div style="display: flex; justify-content: space-between">
            <div
              style="width: 50%; text-align: center; border-right: 1px solid #9a9a9a; padding: 10px; font-size: 16px">
              牵头高校
            </div>
            <div style="width: 50%; text-align: center; padding: 10px; font-size: 16px">协同单位</div>
          </div>
          <div style="display: flex">
            <div style="border-right: 1px solid #9a9a9a; border-top: 1px solid #9a9a9a; width: 50%; padding: 10px">
              <el-form-item label="科研经费（万元）" prop="kyjf_gx">
                <el-input-number v-model="form.kyjf_gx" :precision="2" :min="0" />
              </el-form-item>
              <hr />
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item label="国家级项目数" prop="gj_num_gx">
                    <el-input-number v-model="form.gj_num_gx" :min="0" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="国家级经费" prop="gj_fee_gx">
                    <el-input-number v-model="form.gj_fee_gx" :precision="2" :min="0" />
                  </el-form-item>
                </el-col>
              </el-row>
              <hr />
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item label="省部级项目数" prop="sb_num_gx">
                    <el-input-number v-model="form.sb_num_gx" :min="0" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="省部级经费" prop="sb_fee_gx">
                    <el-input-number v-model="form.sb_fee_gx" :precision="2" :min="0" />
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
            <div style="width: 50%; padding: 10px; border-top: 1px solid #9a9a9a">
              <el-form-item label="科研经费（万元）" prop="kyjf_dw">
                <el-input-number v-model="form.kyjf_dw" :precision="2" :min="0" />
              </el-form-item>
              <hr />
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item label="国家级项目数" prop="gj_num_dw">
                    <el-input-number v-model="form.gj_num_dw" :min="0" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="国家级经费" prop="gj_fee_dw">
                    <el-input-number v-model="form.gj_fee_dw" :precision="2" :min="0" />
                  </el-form-item>
                </el-col>
              </el-row>
              <hr />
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item label="省部级项目数" prop="sb_num_dw">
                    <el-input-number v-model="form.sb_num_dw" :min="0" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="省部级经费" prop="sb_fee_dw">
                    <el-input-number v-model="form.sb_fee_dw" :precision="2" :min="0" />
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
          </div>
        </div>
        <!-- 科研成果 -->
        <div style="border: 1px solid #9a9a9a; margin-top: 50px">
          <div style="padding: 10px; font-size: 20px; text-align: center; border-bottom: 1px solid #9a9a9a">科研成果</div>
          <div style="display: flex; justify-content: space-between">
            <div
              style="width: 50%; text-align: center; border-right: 1px solid #9a9a9a; padding: 10px; font-size: 16px">
              牵头高校
            </div>
            <div style="width: 50%; text-align: center; padding: 10px; font-size: 16px">协同单位</div>
          </div>
          <div style="display: flex">
            <div style="border-right: 1px solid #9a9a9a; border-top: 1px solid #9a9a9a; width: 50%; padding: 10px">
              <el-form-item label="学术论文数量" prop="xslw_gx">
                <el-input-number v-model="form.xslw_gx" :min="0" />
              </el-form-item>
              <el-form-item label="SCI、EI收录" prop="sciei_gx">
                <el-input-number v-model="form.sciei_gx" :min="0" />
              </el-form-item>
              <el-form-item label="中国社会科学、人民日报、光明日报刊发" prop="kanfa_gx">
                <el-input-number v-model="form.kanfa_gx" :min="0" />
              </el-form-item>
              <el-form-item label="SSCI、CSSCI收录" prop="sscci_gx">
                <el-input-number v-model="form.sscci_gx" :min="0" />
              </el-form-item>
              <el-form-item label="学术专著（部）" prop="xszz_gx">
                <el-input-number v-model="form.xszz_gx" :min="0" />
              </el-form-item>
              <hr />
              <div>
                <div style="text-align: center; margin-bottom: 10px">发明专利申请（项）</div>
                <el-row :gutter="20">
                  <el-col :span="12">
                    <el-form-item label="国际" align="top" prop="fmzjsqinggj_gx">
                      <el-input-number v-model="form.fmzjsqinggj_gx" :min="0" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="国内" align="top" prop="fmzjsqinggn_gx">
                      <el-input-number v-model="form.fmzjsqinggn_gx" :min="0" />
                    </el-form-item>
                  </el-col>
                </el-row>
                <hr />
                <div style="text-align: center; margin-bottom: 10px">发明专利授权（项）</div>
                <el-row :gutter="20">
                  <el-col :span="12">
                    <el-form-item label="国际" prop="fmzjsqgj_gx">
                      <el-input-number v-model="form.fmzjsqgj_gx" :min="0" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="国内" prop="fmzjsqgn_gx">
                      <el-input-number v-model="form.fmzjsqgn_gx" :min="0" />
                    </el-form-item>
                  </el-col>
                </el-row>
                <hr />
              </div>
              <div>
                <div style="text-align: center; margin-bottom: 10px">标准制定（项）</div>
                <el-row :gutter="20">
                  <el-col :span="12">
                    <el-form-item label="国家" align="top" prop="bzdzgj_gx">
                      <el-input-number v-model="form.bzdzgj_gx" :min="0" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="行业" align="top" prop="bzdzhy_gx">
                      <el-input-number v-model="form.bzdzhy_gx" :min="0" />
                    </el-form-item>
                  </el-col>
                </el-row>
                <hr />
              </div>
              <div>
                <div style="text-align: center; margin-bottom: 10px">科研奖励（项）</div>
                <el-row :gutter="20">
                  <el-col :span="12">
                    <el-form-item label="国家级" align="top" prop="kyjlgj_gx">
                      <el-input-number v-model="form.kyjlgj_gx" :min="0" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="省部级" align="top" prop="kyjlsb_gx">
                      <el-input-number v-model="form.kyjlsb_gx" :min="0" />
                    </el-form-item>
                  </el-col>
                </el-row>
                <hr />
              </div>
              <el-form-item label="突破重大理论、科学问题和关键技术（个）" prop="zdll_gx">
                <el-input-number v-model="form.zdll_gx" :min="0" />
              </el-form-item>
              <el-form-item label="新增省部级以上基地平台（个）" prop="jdpt_gx">
                <el-input-number v-model="form.jdpt_gx" :min="0" />
              </el-form-item>
              <el-form-item label="新增省部级以上创新团队（个）" prop="cxtd_gx">
                <el-input-number v-model="form.cxtd_gx" :min="0" />
              </el-form-item>
              <el-form-item label="新增获省级以上人才称号（名）" prop="rcch_gx">
                <el-input-number v-model="form.rcch_gx" :min="0" />
              </el-form-item>
              <el-form-item label="依托中心新增硕士学位授权学科（个）" prop="ssqxk_gx">
                <el-input-number v-model="form.ssqxk_gx" :min="0" />
              </el-form-item>
              <el-form-item label="依托中心新增博士学位授权学科（个）" prop="bsqxk_gx">
                <el-input-number v-model="form.bsqxk_gx" :min="0" />
              </el-form-item>
              <el-form-item label="召开学术、技术委员会（次）" prop="jswyh_gx">
                <el-input-number v-model="form.jswyh_gx" :min="0" />
              </el-form-item>
              <el-form-item label="主办承办学术会议（次）" prop="xshy_gx">
                <el-input-number v-model="form.xshy_gx" :min="0" />
              </el-form-item>
              <el-form-item label="转化应用成果（项）" prop="yycg_gx">
                <el-input-number v-model="form.yycg_gx" :min="0" />
              </el-form-item>
              <el-form-item label="产生经济效益（万元）" prop="jjxy_gx">
                <el-input-number v-model="form.jjxy_gx" :precision="2" :min="0" />
              </el-form-item>
              <el-form-item label="被政府采纳智库决策（项）" prop="zkjc_gx">
                <el-input-number v-model="form.zkjc_gx" :min="0" />
              </el-form-item>
            </div>
            <div style="border-top: 1px solid #9a9a9a; width: 50%; padding: 10px">
              <el-form-item label="学术论文数量" prop="xslw_dw">
                <el-input-number v-model="form.xslw_dw" :min="0" />
              </el-form-item>
              <el-form-item label="SCI、EI收录" prop="sciei_dw">
                <el-input-number v-model="form.sciei_dw" :min="0" />
              </el-form-item>
              <el-form-item label="中国社会科学、人民日报、光明日报刊发" prop="kanfa_dw">
                <el-input-number v-model="form.kanfa_dw" :min="0" />
              </el-form-item>
              <el-form-item label="SSCI、CSSCI收录" prop="sscci_dw">
                <el-input-number v-model="form.sscci_dw" :min="0" />
              </el-form-item>
              <el-form-item label="学术专著（部）" prop="xszz_dw">
                <el-input-number v-model="form.xszz_dw" :min="0" />
              </el-form-item>
              <hr />
              <div>
                <div style="text-align: center; margin-bottom: 10px">发明专利申请（项）</div>
                <el-row :gutter="20">
                  <el-col :span="12">
                    <el-form-item label="国际" prop="fmzjsqinggj_dw">
                      <el-input-number v-model="form.fmzjsqinggj_dw" :min="0" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="国内" prop="fmzjsqinggn_dw">
                      <el-input-number v-model="form.fmzjsqinggn_dw" :min="0" />
                    </el-form-item>
                  </el-col>
                </el-row>
                <hr />
                <div style="text-align: center; margin-bottom: 10px">发明专利授权（项）</div>
                <el-row :gutter="20">
                  <el-col :span="12">
                    <el-form-item label="国际" prop="fmzjsqgj_dw">
                      <el-input-number v-model="form.fmzjsqgj_dw" :min="0" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="国内" prop="fmzjsqgn_dw">
                      <el-input-number v-model="form.fmzjsqgn_dw" :min="0" />
                    </el-form-item>
                  </el-col>
                </el-row>
                <hr />
              </div>
              <div>
                <div style="text-align: center; margin-bottom: 10px">标准制定（项）</div>
                <el-row :gutter="20">
                  <el-col :span="12">
                    <el-form-item label="国家" prop="bzdzgj_dw">
                      <el-input-number v-model="form.bzdzgj_dw" :min="0" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="行业" prop="bzdzhy_dw">
                      <el-input-number v-model="form.bzdzhy_dw" :min="0" />
                    </el-form-item>
                  </el-col>
                </el-row>
                <hr />
              </div>
              <div>
                <div style="text-align: center; margin-bottom: 10px">科研奖励（项）</div>
                <el-row :gutter="20">
                  <el-col :span="12">
                    <el-form-item label="国家级" prop="kyjlgj_dw">
                      <el-input-number v-model="form.kyjlgj_dw" :min="0" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="省部级" prop="kyjlsb_dw">
                      <el-input-number v-model="form.kyjlsb_dw" :min="0" />
                    </el-form-item>
                  </el-col>
                </el-row>
                <hr />
              </div>
              <el-form-item label="突破重大理论、科学问题和关键技术（个）" prop="zdll_dw">
                <el-input-number v-model="form.zdll_dw" :min="0" />
              </el-form-item>
              <el-form-item label="新增省部级以上基地平台（个）" prop="jdpt_dw">
                <el-input-number v-model="form.jdpt_dw" :min="0" />
              </el-form-item>
              <el-form-item label="新增省部级以上创新团队（个）" prop="cxtd_dw">
                <el-input-number v-model="form.cxtd_dw" :min="0" />
              </el-form-item>
              <el-form-item label="新增获省级以上人才称号（名）" prop="rcch_dw">
                <el-input-number v-model="form.rcch_dw" :min="0" />
              </el-form-item>
              <el-form-item label="依托中心新增硕士学位授权学科（个）" prop="ssqxk_dw">
                <el-input-number v-model="form.ssqxk_dw" :min="0" />
              </el-form-item>
              <el-form-item label="依托中心新增博士学位授权学科（个）" prop="bsqxk_dw">
                <el-input-number v-model="form.bsqxk_dw" :min="0" />
              </el-form-item>
              <el-form-item label="召开学术、技术委员会（次）" prop="jswyh_dw">
                <el-input-number v-model="form.jswyh_dw" :min="0" />
              </el-form-item>
              <el-form-item label="主办承办学术会议（次）" prop="xshy_dw">
                <el-input-number v-model="form.xshy_dw" :min="0" />
              </el-form-item>
              <el-form-item label="转化应用成果（项）" prop="yycg_dw">
                <el-input-number v-model="form.yycg_dw" :min="0" />
              </el-form-item>
              <el-form-item label="产生经济效益（万元）" prop="jjxy_dw">
                <el-input-number v-model="form.jjxy_dw" :precision="2" :min="0" />
              </el-form-item>
              <el-form-item label="被政府采纳智库决策（项）" prop="zkjc_dw">
                <el-input-number v-model="form.zkjc_dw" :min="0" />
              </el-form-item>
            </div>
          </div>
        </div>
      </el-form>
    </div>
    <!-- 底部按钮 -->
    <div>
      <div v-if="!isReadOnly" class="pagefooter">
        <el-button type="primary" size="small" @click="submit"> 暂存本页 </el-button>
        <el-button type="success" size="small" @click="submit2"> 提交本页 </el-button>
        <el-button plain size="small" @click="router.back()"> 关闭 </el-button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-form-item) {

  .el-form-item__label {
    padding-left: 4px;
    margin-bottom: 0;
  }

  .el-form-item__content {
    padding-left: 4px;
  }
}

.el-input-number {
  width: 100%;
}

.form-container {
  max-width: 50%;
  margin: 0 auto;

  &>div {
    display: flex;

    .label {
      background-color: #f5f7fa;
      border: 1px solid #ebeef5;
      color: rgba(0, 0, 0, 0.7);
      padding: 10px;
      font-size: 12px;
      font-weight: 600;
      min-width: 130px;
      display: flex;
      align-items: center;
      justify-content: center;

      &:not(.onlabel) {
        border-top: none;
      }
    }

    .value {
      display: flex;
      flex: 1;
      align-items: center;
      padding: 5px;
      font-size: 12px;
      color: #303133;
      border: 1px solid #ebeef5;

      &:not(.onevalue) {
        border-left: none;
        border-top: none;
      }
    }

    .onevalue {
      border-left: none;
    }
  }
}

:deep(.el-descriptions) {
  .el-descriptions__title {
    margin: 0 auto;
  }
}
</style>
