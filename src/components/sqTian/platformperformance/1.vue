<template>
  <div class="page-container">
    <!-- 基本信息 -->
    <!-- <h3 class="pagetitle">项目基本信息</h3> -->
    <div>
      <div v-if="isReadOnly" class="form-containers" style="width: 80%; padding: 10px; margin: 0 auto">
        <el-descriptions size="small" border :column="1" label-width="30%">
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
        <div>
          <div class="section-title">科研项目</div>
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
<script setup>
import { updateAnnualPerformance, getAnnualPerformanceShow } from '@/api/platform/annualperformance'
const { proxy } = getCurrentInstance()
const router = useRouter()
const props = defineProps({
  projectData: {
    type: Object,
    default: () => { }
  },
  isReadOnly: {
    type: Boolean,
    default: false
  },
  appid: {
    type: Number,
    default: null
  }
})
const emit = defineEmits(['setData'])

// 科研项目字段配置：[表单key, 后端字段名, 验证提示文本]
const projectFields = [
  ['kyjf', '科研经费', '请输入科研经费'],
  ['gj_num', '国家级项目数', '请输入国家级项目数'],
  ['gj_fee', '国家级经费', '请输入国家级经费'],
  ['sb_num', '省部级项目数', '请输入省部级项目数'],
  ['sb_fee', '省部级经费', '请输入省部级经费'],
  ['xslw', '学术论文数量', '请输入学术论文数量'],
  ['sciei', 'scI_EI收录', '请输入SCI、EI收录'],
  ['kanfa', '中国社会科学人民日报光明日报刊发', '请输入中国社会科学、人民日报、光明日报刊发'],
  ['sscci', 'ssC_ICSSCI收录', '请输入SSCI、CSSCI收录'],
  ['xszz', '学术专著', '请输入学术专著（部）'],
  ['zdll', '突破重大理论_科学问题和关键技术', '请输入突破重大理论、科学问题和关键技术（个）'],
  ['jdpt', '新增省部级以上基地平台', '请输入新增省部级以上基地平台（个）'],
  ['cxtd', '新增省部级以上创新团队', '请输入新增省部级以上创新团队（个）'],
  ['rcch', '新增获省级以上人才称号', '请输入新增获省级以上人才称号（名）'],
  ['ssqxk', '依托中心新增硕士学位授权学科', '请输入依托中心新增硕士学位授权学科（个）'],
  ['bsqxk', '依托中心新增博士学位授权学科', '请输入依托中心新增博士学位授权学科（个）'],
  ['jswyh', '召开学术_技术委员会', '请输入召开学术、技术委员会（次）'],
  ['xshy', '主办承办学术会议', '请输入主办承办学术会议（次）'],
  ['yycg', '转化应用成果', '请输入转化应用成果（项）'],
  ['jjxy', '产生经济效益', '请输入产生经济效益（万元）'],
  ['zkjc', '被政府采纳智库决策', '请输入被政府采纳智库决策（项）']
]

// 生成 form 初始值
function createEmptyForm() {
  const obj = {}
  projectFields.forEach(([key]) => {
    obj[`${key}_gx`] = null
    obj[`${key}_dw`] = null
  })
  return obj
}

// 生成 rules2
function createRules2() {
  const rules = {}
  projectFields.forEach(([key, , msg]) => {
    rules[`${key}_gx`] = [{ required: true, message: msg }]
    rules[`${key}_dw`] = [{ required: true, message: msg }]
  })
  return rules
}

const formData = ref({})
const form = ref(createEmptyForm())
const formRef1 = ref()
const formRef2 = ref()
const rules1 = ref({
  平台名称: [{ required: true, message: '请输入平台名称' }],
  平台负责人: [{ required: true, message: '请输入平台负责人' }],
  平台负责人电话: [{ required: true, message: '请输入平台负责人电话' }],
  填表人: [{ required: true, message: '请输入填表人' }],
  填表人电话: [{ required: true, message: '请输入填表人电话' }]
})
const rules2 = ref(createRules2())

// 带空值安全的 Number 转换
function toNum(v) {
  return v == null ? null : Number(v)
}

// 构建提交数据（暂存和保存共用）
function buildSubmitData() {
  const f = form.value
  const d = formData.value
  return {
    appid: props.appid,
    formData: {
      平台负责人: d.平台负责人,
      平台名称: d.平台名称,
      平台负责人电话: d.平台负责人电话,
      填表人: d.填表人,
      填表人电话: d.填表人电话,
      科研项目: [
        // 牵头高校
        Object.fromEntries(projectFields.map(([key, cn]) => [cn, f[`${key}_gx`]])),
        // 协同单位
        Object.fromEntries(projectFields.map(([key, cn]) => [cn, f[`${key}_dw`]]))
      ],
      发明专利申请: [
        { 国际: f.fmzjsqinggj_gx, 国内: f.fmzjsqinggn_gx },
        { 国际: f.fmzjsqinggj_dw, 国内: f.fmzjsqinggn_dw }
      ],
      发明专利授权: [
        { 国际: f.fmzjsqgj_gx, 国内: f.fmzjsqgn_gx },
        { 国际: f.fmzjsqgj_dw, 国内: f.fmzjsqgn_dw }
      ],
      标准制定: [
        { 国家: f.bzdzgj_gx, 行业: f.bzdzhy_gx },
        { 国家: f.bzdzgj_dw, 行业: f.bzdzhy_dw }
      ],
      科研奖励: [
        { 国家级: f.kyjlgj_gx, 省部级: f.kyjlsb_gx },
        { 国家级: f.kyjlgj_dw, 省部级: f.kyjlsb_dw }
      ]
    }
  }
}

// 暂存本页
async function submit() {
  try {
    const res = await updateAnnualPerformance(buildSubmitData())
    if (res.code === 200) {
      proxy.$modal.msgSuccess('暂存成功')
      getData()
    }
  } catch (error) { }
}

// 保存本页
async function submit2() {
  try {
    const [valid1, valid2] = await Promise.all([formRef1.value.validate(), formRef2.value.validate()])
    if (valid1 && valid2) {
      const res = await updateAnnualPerformance(buildSubmitData())
      if (res.code === 200) {
        proxy.$modal.msgSuccess('保存成功')
        getData()
      }
    }
  } catch (error) {
    const el = document.querySelector('.el-form-item.is-error')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
}

// 获取数据
async function getData() {
  try {
    const res = await getAnnualPerformanceShow({ appid: history.state.appid, batchid: history.state.batchid, businessid: history.state.businessId })
    if (res.code === 200) {
      emit('setData', res.data.data)
    }
  } catch (error) {
    return
  }
}

// 从后端数据映射到 form 表单
function setFormData(data) {
  if (data) {
    formData.value = {
      平台名称: data.平台名称 || '',
      平台负责人: data.平台负责人 || '',
      平台负责人电话: data.平台负责人电话 || '',
      填表人: data.填表人 || '',
      填表人电话: data.填表人电话 || ''
    }
  }
  if (data.科研项目?.[0] && data.科研项目?.[1]) {
    const proj0 = data.科研项目[0]
    const proj1 = data.科研项目[1]
    const patentApply0 = data.发明专利申请?.[0]
    const patentGrant0 = data.发明专利授权?.[0]
    const standard0 = data.标准制定?.[0]
    const award0 = data.科研奖励?.[0]
    const patentApply1 = data.发明专利申请?.[1]
    const patentGrant1 = data.发明专利授权?.[1]
    const standard1 = data.标准制定?.[1]
    const award1 = data.科研奖励?.[1]

    const result = {}
    projectFields.forEach(([key, backendKey]) => {
      result[`${key}_gx`] = toNum(proj0[backendKey])
      result[`${key}_dw`] = toNum(proj1[backendKey])
    })
    // 发明专利
    result.fmzjsqinggj_gx = toNum(patentApply0?.国际)
    result.fmzjsqinggn_gx = toNum(patentApply0?.国内)
    result.fmzjsqgj_gx = toNum(patentGrant0?.国际)
    result.fmzjsqgn_gx = toNum(patentGrant0?.国内)
    result.bzdzgj_gx = toNum(standard0?.国家)
    result.bzdzhy_gx = toNum(standard0?.行业)
    result.kyjlgj_gx = toNum(award0?.国家级)
    result.kyjlsb_gx = toNum(award0?.省部级)
    result.fmzjsqinggj_dw = toNum(patentApply1?.国际)
    result.fmzjsqinggn_dw = toNum(patentApply1?.国内)
    result.fmzjsqgj_dw = toNum(patentGrant1?.国际)
    result.fmzjsqgn_dw = toNum(patentGrant1?.国内)
    result.bzdzgj_dw = toNum(standard1?.国家)
    result.bzdzhy_dw = toNum(standard1?.行业)
    result.kyjlgj_dw = toNum(award1?.国家级)
    result.kyjlsb_dw = toNum(award1?.省部级)
    form.value = result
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

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}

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
