<template>
  <div style="padding: 0 10px">
    <div class="page-container">
      <el-form v-if="!isReadOnly" :model="formData" :rules="rules" ref="formRef" label-position="left">
        <h3 class="pagetitle" style="margin: 0 0 10px">中心建设成效</h3>
        <div>
          <div class="section-title">1.知识产权情况(申请)</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="知识产权情况(申请)(件)" prop="intellectualPropertySituation">
                <el-input-number v-model="formData.intellectualPropertySituation" :min="0" @input="handleInput()"
                  @change="handleChange('intellectualPropertySituation')" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="授权知识产权(件)" prop="authorizeIntellectualPropertyRights">
                <el-input-number v-model="formData.authorizeIntellectualPropertyRights" :min="0" @input="handleInput()"
                  @change="handleChange('authorizeIntellectualPropertyRights')" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-divider />
          <el-row :gutter="20" style="margin-bottom: 20px;">
            <el-col :span="8">
              <el-form-item label="(1) 发明专利授权(件)" prop="inventionPatentAuthorization">
                <el-input-number v-model="formData.inventionPatentAuthorization" :min="0" @input="handleInput()"
                  @change="handleChange('inventionPatentAuthorization')" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="(2) 实用新型授权(件)" prop="utilityModelAuthorization">
                <el-input-number v-model="formData.utilityModelAuthorization" :min="0" @input="handleInput()"
                  @change="handleChange('utilityModelAuthorization')" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="(3) 外观设计授权(件)" prop="designAuthorizationForAppearance">
                <el-input-number v-model="formData.designAuthorizationForAppearance" :min="0" @input="handleInput()"
                  @change="handleChange('designAuthorizationForAppearance')" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="(4) 软件登记授权(件)" prop="softwareRegistrationAuthorization">
                <el-input-number v-model="formData.softwareRegistrationAuthorization" :min="0" @input="handleInput()"
                  @change="handleChange('softwareRegistrationAuthorization')" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="(5) 著作版权授权(件)" prop="copyrightAuthorization">
                <el-input-number v-model="formData.copyrightAuthorization" :min="0" @input="handleInput()"
                  @change="handleChange('copyrightAuthorization')" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="(6) 其他授权(件)" prop="otherAuthorizations">
                <el-input-number v-model="formData.otherAuthorizations" :min="0" @input="handleInput()"
                  @change="handleChange('otherAuthorizations')" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div>
          <div class="section-title">2.标准(标准草案和形成技术标准水平)</div>
          <el-row :gutter="20" style="margin-bottom: 20px;">
            <el-col :span="4">
              <el-form-item label="标准总数(件)" prop="totalNumberOfStandards">
                <el-input-number v-model="formData.totalNumberOfStandards" :min="0" @input="handleInput()"
                  @change="handleChange('totalNumberOfStandards')" />
              </el-form-item>
            </el-col></el-row>
          <el-row :gutter="20" style="margin-bottom: 20px;">
            <el-col :span="4">
              <el-form-item label="(1) 国际标准(件)" prop="internationalStandard">
                <el-input-number v-model="formData.internationalStandard" :min="0" @input="handleInput()"
                  @change="handleChange('internationalStandard')" />
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="(2) 国内标准(件)" prop="domesticStandard">
                <el-input-number v-model="formData.domesticStandard" :min="0" @input="handleInput()"
                  @change="handleChange('domesticStandard')" />
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="(3) 行业标准(件)" prop="industryStandard">
                <el-input-number v-model="formData.industryStandard" :min="0" @input="handleInput()"
                  @change="handleChange('industryStandard')" />
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="(4) 地方标准(件)" prop="localStandard">
                <el-input-number v-model="formData.localStandard" :min="0" @input="handleInput()"
                  @change="handleChange('localStandard')" />
              </el-form-item>
            </el-col>
            <el-col :span="4">
              <el-form-item label="(5) 企业标准(件)" prop="enterpriseStandard">
                <el-input-number v-model="formData.enterpriseStandard" :min="0" @input="handleInput()"
                  @change="handleChange('enterpriseStandard')" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div>
          <div class="section-title">3.新产品(含农业新品种)、新装置(装备)、新工艺、新材料、基地建设等(项)</div>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item prop="newProducts_newDevices">
                <el-input-number v-model="formData.newProducts_newDevices" :min="0" @input="handleInput()"
                  @change="handleChange('newProducts_newDevices')" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div>
          <div class="section-title">4.发表科技论文(篇)</div>
          <el-row>
            <el-col :span="24">
              <el-form-item prop="publishScientificPapers">
                <el-input-number v-model="formData.publishScientificPapers" :min="0" @input="handleInput()"
                  @change="handleChange('publishScientificPapers')" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div>
          <div class="section-title">5.经济预期指标完成情况</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="(1) 新增产值(万元)" prop="newOutputValue">
                <el-input-number v-model="formData.newOutputValue" :min="0" @input="handleInput()"
                  @change="handleChange('newOutputValue')" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="(2) 净利润(万元)" prop="netProfit">
                <el-input-number v-model="formData.netProfit" :min="0" @input="handleInput()"
                  @change="handleChange('netProfit')" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="(3) 税金总额(万元)" prop="totalTax">
                <el-input-number v-model="formData.totalTax" :min="0" @input="handleInput()"
                  @change="handleChange('totalTax')" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div>
          <div class="section-title">6.人才引进、培养情况(人)</div>
          <el-row :gutter="20" style="margin-bottom: 20px;">
            <el-col :span="4">
              <el-form-item label="人才引进" prop="talentIntroduction">
                <el-input-number v-model="formData.talentIntroduction" :min="0" @input="handleInput()"
                  @change="handleChange('talentIntroduction')" />
              </el-form-item>
            </el-col> </el-row>
          <el-row :gutter="20" style="margin-bottom: 20px;">
            <el-col :span="4">
              <el-form-item label="博士后" prop="talentIntroduction_postdoctoral">
                <el-input-number v-model="formData.talentIntroduction_postdoctoral" :min="0" @input="handleInput()"
                  @change="handleChange('talentIntroduction_postdoctoral')" />
              </el-form-item>
            </el-col>
            <el-col :span="4">
              <el-form-item label="博士" prop="talentIntroduction_doctor">
                <el-input-number v-model="formData.talentIntroduction_doctor" :min="0" @input="handleInput()"
                  @change="handleChange('talentIntroduction_doctor')" />
              </el-form-item>
            </el-col>
            <el-col :span="4">
              <el-form-item label="硕士" prop="talentIntroduction_master">
                <el-input-number v-model="formData.talentIntroduction_master" :min="0" @input="handleInput()"
                  @change="handleChange('talentIntroduction_master')" />
              </el-form-item>
            </el-col>
            <el-col :span="4">
              <el-form-item label="技术人员" prop="talentIntroduction_technician">
                <el-input-number v-model="formData.talentIntroduction_technician" :min="0" @input="handleInput()"
                  @change="handleChange('talentIntroduction_technician')" />
              </el-form-item>
            </el-col>
            <el-col :span="4">
              <el-form-item label="高级" prop="talentIntroduction_senior">
                <el-input-number v-model="formData.talentIntroduction_senior" :min="0" @input="handleInput()"
                  @change="handleChange('talentIntroduction_senior')" />
              </el-form-item>
            </el-col>
            <el-col :span="4">
              <el-form-item label="中级" prop="talentIntroduction_intermediate">
                <el-input-number v-model="formData.talentIntroduction_intermediate" :min="0" @input="handleInput()"
                  @change="handleChange('talentIntroduction_intermediate')" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-divider />
          <el-row :gutter="20" style="margin-bottom: 20px;">
            <el-col :span="5">
              <el-form-item label="人才培养" prop="talentCultivation">
                <el-input-number v-model="formData.talentCultivation" :min="0" @input="handleInput()"
                  @change="handleChange('talentCultivation')" />
              </el-form-item>
            </el-col></el-row>
          <el-row :gutter="20" style="margin-bottom: 20px;">
            <el-col :span="5">
              <el-form-item label="博士生" prop="talentCultivation_doctor">
                <el-input-number v-model="formData.talentCultivation_doctor" :min="0" @input="handleInput()"
                  @change="handleChange('talentCultivation_doctor')" />
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="硕士生" prop="talentCultivation_master">
                <el-input-number v-model="formData.talentCultivation_master" :min="0" @input="handleInput()"
                  @change="handleChange('talentCultivation_master')" />
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="高级" prop="talentCultivation_senior">
                <el-input-number v-model="formData.talentCultivation_senior" :min="0" @input="handleInput()"
                  @change="handleChange('talentCultivation_senior')" />
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="中级" prop="talentCultivation_intermediate">
                <el-input-number v-model="formData.talentCultivation_intermediate" :min="0" @input="handleInput()"
                  @change="handleChange('talentCultivation_intermediate')" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div>
          <div class="section-title">7.技术推广和转让情况</div>
          <el-row :gutter="20">
            <el-col :span="6">
              <el-form-item label="技术推广和转让情况(项)" prop="technicalPromotionAndTransfer">
                <el-input-number v-model="formData.technicalPromotionAndTransfer" :min="0" @input="handleInput()"
                  @change="handleChange('technicalPromotionAndTransfer')" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="主要推广转让技术名称1" prop="mainPromotedAndTransferredTechnologies">
                <el-input v-model="formData.mainPromotedAndTransferredTechnologies" :min="0" @input="handleInput()" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="主要推广转让技术名称2" prop="mainPromotedAndTransferredTechnologies1">
                <el-input v-model="formData.mainPromotedAndTransferredTechnologies1" :min="0" @input="handleInput()" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="主要推广转让技术名称3" prop="mainPromotedAndTransferredTechnologies2">
                <el-input v-model="formData.mainPromotedAndTransferredTechnologies2" :min="0" @input="handleInput()" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div>
          <div class="section-title">8.获国家、省部级项目情况</div>
          <el-row :gutter="20" style="margin-bottom: 20px;">
            <el-col :span="6">
              <el-form-item label="获国家项目数(项)" prop="nationalProjectNumber">
                <el-input-number v-model="formData.nationalProjectNumber" :min="0" @input="handleInput()"
                  @change="handleChange('nationalProjectNumber')" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="获国家项目经费(万元)" prop="nationalProjectFund">
                <el-input-number v-model="formData.nationalProjectFund" :min="0" @input="handleInput()"
                  @change="handleChange('nationalProjectFund')" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="获省部级项目数(项)" prop="provincialProjectNumber">
                <el-input-number v-model="formData.provincialProjectNumber" :min="0" @input="handleInput()"
                  @change="handleChange('provincialProjectNumber')" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="获省部级项目经费(万元)" prop="provincialProjectFund">
                <el-input-number v-model="formData.provincialProjectFund" :min="0" @input="handleInput()"
                  @change="handleChange('provincialProjectFund')" />
              </el-form-item>
            </el-col></el-row>
          <el-row :gutter="20" style="margin-bottom: 20px;">
            <el-col :span="6">
              <el-form-item label="获横向项目数(项)" prop="horizontalProjectNumber">
                <el-input-number v-model="formData.horizontalProjectNumber" :min="0" @input="handleInput()"
                  @change="handleChange('horizontalProjectNumber')" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="获横向项目经费(万元)" prop="horizontalProjectFund">
                <el-input-number v-model="formData.horizontalProjectFund" :min="0" @input="handleInput()"
                  @change="handleChange('horizontalProjectFund')" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div>
          <div class="section-title">9.获国家、省部级奖励情况</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="获国家奖励数(项)" prop="nationalAwardNumber">
                <el-input-number v-model="formData.nationalAwardNumber" :min="0" @input="handleInput()"
                  @change="handleChange('nationalAwardNumber')" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="获省部级奖励数(项)" prop="provincialAwardNumber">
                <el-input-number v-model="formData.provincialAwardNumber" :min="0" @input="handleInput()"
                  @change="handleChange('provincialAwardNumber')" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div>
          <div class="section-title">10.转化应用</div>
          <el-row :gutter="20">
            <el-col :span="6">
              <el-form-item label="新产品销售总收入(万元)" prop="newProductSalesTotalIncome">
                <el-input-number v-model="formData.newProductSalesTotalIncome" :min="0" @input="handleInput()"
                  @change="handleChange('newProductSalesTotalIncome')" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="新技术新工艺应用总效益(万元)" prop="newTechnologyAndProcessApplicationTotalBenefit">
                <el-input-number v-model="formData.newTechnologyAndProcessApplicationTotalBenefit" :min="0"
                  @input="handleInput()" @change="handleChange('newTechnologyAndProcessApplicationTotalBenefit')" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="新产品、新技术、新工艺转化(项)" prop="newProduct_newTechnology_newProcessConversion">
                <el-input-number v-model="formData.newProduct_newTechnology_newProcessConversion" :min="0"
                  @input="handleInput()" @change="handleChange('newProduct_newTechnology_newProcessConversion')" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="专有技术转让(项)" prop="exclusiveTechnologyTransfer">
                <el-input-number v-model="formData.exclusiveTechnologyTransfer" :min="0" @input="handleInput()"
                  @change="handleChange('exclusiveTechnologyTransfer')" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div>
          <div class="section-title">11.开放协作</div>
          <el-row :gutter="20">
            <el-col :span="6">
              <el-form-item label="合作研发经费(万元)" prop="cooperativeResearchFund">
                <el-input-number v-model="formData.cooperativeResearchFund" :min="0" @input="handleInput()"
                  @change="handleChange('cooperativeResearchFund')" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="对外服务收入(万元)" prop="externalServiceIncome">
                <el-input-number v-model="formData.externalServiceIncome" :min="0" @input="handleInput()"
                  @change="handleChange('externalServiceIncome')" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="委托研发项目(项)" prop="commissionedResearchProject">
                <el-input-number v-model="formData.commissionedResearchProject" :min="0" @input="handleInput()"
                  @change="handleChange('commissionedResearchProject')" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="技术培训人数(人)" prop="technicalTrainingPersonnel">
                <el-input-number v-model="formData.technicalTrainingPersonnel" :min="0" @input="handleInput()"
                  @change="handleChange('technicalTrainingPersonnel')" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
      </el-form>
      <!-- 查看 -->
      <div v-else>
        <div class="section-title" style="margin-bottom: 10px">知识产权情况(申请)</div>
        <el-descriptions border size="small" label-width="180">
          <el-descriptions-item label="知识产权情况(申请)(件)">{{ formData.intellectualPropertySituation }}
          </el-descriptions-item>
          <el-descriptions-item label="授权知识产权(件)"> {{ formData.authorizeIntellectualPropertyRights
          }}</el-descriptions-item>
        </el-descriptions>
        <el-divider />
        <el-descriptions border size="small" label-width="150" :column="6">
          <el-descriptions-item label="发明专利授权(件)">{{ formData.inventionPatentAuthorization }} </el-descriptions-item>
          <el-descriptions-item label="实用新型授权(件)"> {{ formData.utilityModelAuthorization }}</el-descriptions-item>
          <el-descriptions-item label="外观设计授权(件)"> {{ formData.designAuthorizationForAppearance
          }}</el-descriptions-item>
          <el-descriptions-item label="软件登记授权(件)"> {{ formData.softwareRegistrationAuthorization
          }}</el-descriptions-item>
          <el-descriptions-item label="著作版权授权(件)"> {{ formData.copyrightAuthorization }}</el-descriptions-item>
          <el-descriptions-item label="其他授权(件)"> {{ formData.otherAuthorizations }}</el-descriptions-item>
        </el-descriptions>
        <div class="section-title">标准(标准草案和形成技术标准水平)</div>
        <el-descriptions border size="small" label-width="150" :column="2">
          <el-descriptions-item label="标准总数(件)">{{ formData.totalNumberOfStandards }} </el-descriptions-item>
        </el-descriptions>
        <el-descriptions border size="small" label-width="150" :column="6">
          <el-descriptions-item label="国际标准(件)"> {{ formData.internationalStandard }}</el-descriptions-item>
          <el-descriptions-item label="国内标准(件)"> {{ formData.domesticStandard }}</el-descriptions-item>
          <el-descriptions-item label="行业标准(件)"> {{ formData.industryStandard }}</el-descriptions-item>
          <el-descriptions-item label="地方标准(件)"> {{ formData.localStandard }}</el-descriptions-item>
          <el-descriptions-item label="企业标准(件)"> {{ formData.enterpriseStandard }}</el-descriptions-item>
        </el-descriptions>
        <div class="section-title">新产品(含农业新品种)、新装置(装备)、新工艺、新材料、基地建设等(项)</div>
        <el-descriptions border size="small" label-width="550">
          <el-descriptions-item label="新产品(含农业新品种)、新装置(装备)、新工艺、新材料、基地建设等(项)">{{ formData.newProducts_newDevices }}
          </el-descriptions-item>
        </el-descriptions>
        <div class="section-title">发表科技论文(篇)</div>
        <el-descriptions border size="small" label-width="250">
          <el-descriptions-item label="发表科技论文(篇)">{{ formData.publishScientificPapers }} </el-descriptions-item>
        </el-descriptions>
        <div class="section-title">经济预期指标完成情况</div>
        <el-descriptions border size="small" label-width="150" :column="3">
          <el-descriptions-item label="新增产值(万元)">{{ formData.newOutputValue }} </el-descriptions-item>
          <el-descriptions-item label="净利润(万元)"> {{ formData.netProfit }}</el-descriptions-item>
          <el-descriptions-item label="税金总额(万元)"> {{ formData.totalTax }}</el-descriptions-item>
        </el-descriptions>
        <div class="section-title">人才引进、培养情况(人)</div>
        <el-descriptions border size="small" label-width="100" :column="2">
          <el-descriptions-item label="人才引进">{{ formData.talentIntroduction }} </el-descriptions-item>
        </el-descriptions>
        <el-descriptions border size="small" label-width="100" :column="7">
          <el-descriptions-item label="博士后"> {{ formData.talentIntroduction_postdoctoral }}</el-descriptions-item>
          <el-descriptions-item label="博士"> {{ formData.talentIntroduction_doctor }}</el-descriptions-item>
          <el-descriptions-item label="硕士"> {{ formData.talentIntroduction_master }}</el-descriptions-item>
          <el-descriptions-item label="技术人员"> {{ formData.talentIntroduction_technician }}</el-descriptions-item>
          <el-descriptions-item label="高级"> {{ formData.talentIntroduction_senior }}</el-descriptions-item>
          <el-descriptions-item label="中级"> {{ formData.talentIntroduction_intermediate }}</el-descriptions-item>
        </el-descriptions>
        <el-divider />
        <el-descriptions border size="small" label-width="130" :column="2">
          <el-descriptions-item label="人才培养">{{ formData.talentCultivation }} </el-descriptions-item> </el-descriptions>
        <el-descriptions border size="small" label-width="130" :column="5">
          <el-descriptions-item label="博士生"> {{ formData.talentCultivation_doctor }}</el-descriptions-item>
          <el-descriptions-item label="硕士生"> {{ formData.talentCultivation_master }}</el-descriptions-item>
          <el-descriptions-item label="高级"> {{ formData.talentCultivation_senior }}</el-descriptions-item>
          <el-descriptions-item label="中级"> {{ formData.talentCultivation_intermediate }}</el-descriptions-item>
        </el-descriptions>
        <div class="section-title">技术推广和转让情况</div>
        <el-descriptions border size="small" label-width="250" :column="4">
          <el-descriptions-item label="技术推广和转让情况(项)">{{ formData.technicalPromotionAndTransfer }}
          </el-descriptions-item>
          <el-descriptions-item label="主要推广转让技术名称1"> {{ formData.mainPromotedAndTransferredTechnologies
          }}</el-descriptions-item>
          <el-descriptions-item label="主要推广转让技术名称2"> {{ formData.mainPromotedAndTransferredTechnologies1
          }}</el-descriptions-item>
          <el-descriptions-item label="主要推广转让技术名称3"> {{ formData.mainPromotedAndTransferredTechnologies2
          }}</el-descriptions-item>
        </el-descriptions>
        <div class="section-title">获国家、省部级项目情况</div>
        <el-descriptions border size="small" label-width="150" :column="6">
          <el-descriptions-item label="获国家项目数(项)">{{ formData.nationalProjectNumber }} </el-descriptions-item>
          <el-descriptions-item label="获国家项目经费(万元)"> {{ formData.nationalProjectFund }}</el-descriptions-item>
          <el-descriptions-item label="获省部级项目数(项)"> {{ formData.provincialProjectNumber }}</el-descriptions-item>
          <el-descriptions-item label="获省部级项目经费(万元)"> {{ formData.provincialProjectFund }}</el-descriptions-item>
          <el-descriptions-item label="获横向项目数(项)"> {{ formData.horizontalProjectNumber }}</el-descriptions-item>
          <el-descriptions-item label="获横向项目经费(万元)"> {{ formData.horizontalProjectFund }}</el-descriptions-item>
        </el-descriptions>
        <div class="section-title">获国家、省部级奖励情况</div>
        <el-descriptions border size="small" label-width="350">
          <el-descriptions-item label="获国家奖励数(项)">{{ formData.nationalAwardNumber }} </el-descriptions-item>
          <el-descriptions-item label="获省部级奖励数(项)"> {{ formData.provincialAwardNumber }}</el-descriptions-item>
        </el-descriptions>
        <div class="section-title">转化应用</div>
        <el-descriptions border size="small" label-width="250" :column="4">
          <el-descriptions-item label="新产品销售总收入(万元)">{{ formData.newProductSalesTotalIncome }} </el-descriptions-item>
          <el-descriptions-item label="新技术新工艺应用总效益(万元)">
            {{ formData.newTechnologyAndProcessApplicationTotalBenefit }}</el-descriptions-item>
          <el-descriptions-item label="新产品、新技术、新工艺转化(项)">{{ formData.newProduct_newTechnology_newProcessConversion }}
          </el-descriptions-item>
          <el-descriptions-item label="专有技术转让(项)"> {{ formData.exclusiveTechnologyTransfer }}</el-descriptions-item>
        </el-descriptions>
        <div class="section-title">开放协作</div>
        <el-descriptions border size="small" label-width="250" :column="4">
          <el-descriptions-item label="合作研发经费(万元)">{{ formData.cooperativeResearchFund }} </el-descriptions-item>
          <el-descriptions-item label="对外服务收入(万元)"> {{ formData.externalServiceIncome }}</el-descriptions-item>
          <el-descriptions-item label="委托研发项目(项)">{{ formData.commissionedResearchProject }} </el-descriptions-item>
          <el-descriptions-item label="技术培训人数(人)"> {{ formData.technicalTrainingPersonnel }}</el-descriptions-item>
        </el-descriptions>
      </div>
      <div class="section-title">
        <span>{{ isReadOnly ? '' : 12 + '.' }}标志性成果 </span>
        <el-button type="primary" size="small" @click="handleAdd" style="float: right" :disabled="isReadOnly"
          v-show="!isReadOnly">新增</el-button>
      </div>
      <Table :border="false" :showIndex="true" :tableData="tableData" :tableConfig="tableConfig"
        @modify="(data, index) => handleEdit(data, index)" @sc="(data, index) => handleDelete(data, index)"
        :isReadOnly="isReadOnly">
      </Table>
      <Dialog v-if="isDialog" :title="dialogTitle" :formConfig="currentFormConfig" :formData="currentFormData"
        width="60%" :rules="currentFormRules" @close="cancelForm" @submit="submitForm">
      </Dialog>
      <div v-if="!isReadOnly" class="pagefooter">
        <el-button type="primary" size="small" @click="submit"> 暂存本页 </el-button>
        <el-button type="success" size="small" @click="submit2"> 提交本页 </el-button>
        <el-button plain size="small" @click="close"> 关闭 </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { saveTheThirdPageApi, briefingDataQueryApi } from '@/api/platform/placceptance'
import { ElMessage, ElMessageBox } from 'element-plus'
import Table from '@/components/CustomTable/index.vue'
import Dialog from '@/components/CustomDialog/index.vue'
// 定义Props
const props = defineProps({
  projectData: {
    type: Object,
    default: () => ({})
  },
  isReadOnly: {
    type: Boolean,
    default: false
  }
})
// 定义Emits
const emit = defineEmits(['setData', 'close', 'dataChanged', 'dataSaved'])
// 表单校验规则
const rules = {
  intellectualPropertySituation: [{ required: true, message: '请输入知识产权情况(申请)(件)', trigger: 'blur' }],
  authorizeIntellectualPropertyRights: [{ required: true, message: '请输入授权知识产权(件)', trigger: 'blur' }],
  inventionPatentAuthorization: [{ required: true, message: '请输入发明专利授权(件)', trigger: 'blur' }],
  utilityModelAuthorization: [{ required: true, message: '请输入实用新型授权(件)', trigger: 'blur' }],
  designAuthorizationForAppearance: [{ required: true, message: '请输入外观设计授权(件)', trigger: 'blur' }],
  softwareRegistrationAuthorization: [{ required: true, message: '请输入软件登记授权(件)', trigger: 'blur' }],
  copyrightAuthorization: [{ required: true, message: '请输入著作版权授权(件)', trigger: 'blur' }],
  otherAuthorizations: [{ required: true, message: '请输入其他授权(件)', trigger: 'blur' }],
  newProducts_newDevices: [
    { required: true, message: '请输入新产品(含农业新品种)、新装置(装备)、新工艺、新材料、基地建设等(项)', trigger: 'blur' }
  ],
  publishScientificPapers: [{ required: true, message: '请输入发表科技论文(篇)', trigger: 'blur' }],
  newOutputValue: [{ required: true, message: '请输入新增产值(万元)', trigger: 'blur' }],
  netProfit: [{ required: true, message: '请输入净利润(万元)', trigger: 'blur' }],
  totalTax: [{ required: true, message: '请输入税金总额(万元)', trigger: 'blur' }],
  talentIntroduction: [{ required: true, message: '请输入人才引进(人)', trigger: 'blur' }],
  talentIntroduction_postdoctoral: [{ required: true, message: '请输入博士后(人)', trigger: 'blur' }],
  talentIntroduction_doctor: [{ required: true, message: '请输入博士(人)', trigger: 'blur' }],
  talentIntroduction_master: [{ required: true, message: '请输入硕士(人)', trigger: 'blur' }],
  talentIntroduction_technician: [{ required: true, message: '请输入技术人员(人)', trigger: 'blur' }],
  talentIntroduction_senior: [{ required: true, message: '请输入高级(人)', trigger: 'blur' }],
  talentIntroduction_intermediate: [{ required: true, message: '请输入中级(人)', trigger: 'blur' }],
  talentCultivation: [{ required: true, message: '请输入人才培养(人)', trigger: 'blur' }],
  talentCultivation_doctor: [{ required: true, message: '请输入博士生(人)', trigger: 'blur' }],
  talentCultivation_master: [{ required: true, message: '请输入硕士生(人)', trigger: 'blur' }],
  talentCultivation_senior: [{ required: true, message: '请输入高级(人)', trigger: 'blur' }],
  talentCultivation_intermediate: [{ required: true, message: '请输入中级(人)', trigger: 'blur' }],
  technicalPromotionAndTransfer: [{ required: true, message: '请输入技术推广和转让情况(项)', trigger: 'blur' }],
  nationalProjectNumber: [{ required: true, message: '请输入获国家项目数(项)', trigger: 'blur' }],
  nationalProjectFund: [{ required: true, message: '请输入获国家项目经费(万元)', trigger: 'blur' }],
  provincialProjectNumber: [{ required: true, message: '请输入获省部级项目数(项)', trigger: 'blur' }],
  provincialProjectFund: [{ required: true, message: '请输入获省部级项目经费(万元)', trigger: 'blur' }],
  horizontalProjectNumber: [{ required: true, message: '请输入获横向项目数(项)', trigger: 'blur' }],
  horizontalProjectFund: [{ required: true, message: '请输入获横向项目经费(万元)', trigger: 'blur' }],
  nationalAwardNumber: [{ required: true, message: '请输入获国家奖励数(项)', trigger: 'blur' }],
  provincialAwardNumber: [{ required: true, message: '请输入获省部级奖励数(项)', trigger: 'blur' }],
  newProductSalesTotalIncome: [{ required: true, message: '请输入新产品销售总收入(万元)', trigger: 'blur' }],
  newTechnologyAndProcessApplicationTotalBenefit: [{ required: true, message: '请输入新技术新工艺应用总效益(万元)', trigger: 'blur' }],
  newProduct_newTechnology_newProcessConversion: [{ required: true, message: '请输入新产品、新技术、新工艺转化(项)', trigger: 'blur' }],
  exclusiveTechnologyTransfer: [{ required: true, message: '请输入专有技术转让(项)', trigger: 'blur' }],
  cooperativeResearchFund: [{ required: true, message: '请输入合作研发经费(万元)', trigger: 'blur' }],
  externalServiceIncome: [{ required: true, message: '请输入对外服务收入(万元)', trigger: 'blur' }],
  commissionedResearchProject: [{ required: true, message: '请输入委托研发项目(项)', trigger: 'blur' }],
  technicalTrainingPersonnel: [{ required: true, message: '请输入技术培训人数(人)', trigger: 'blur' }],
  totalNumberOfStandards: [{ required: true, message: '请输入标准总数(件)', trigger: 'blur' }],
  internationalStandard: [{ required: true, message: '请输入国际标准(件)', trigger: 'blur' }],
  domesticStandard: [{ required: true, message: '请输入国内标准(件)', trigger: 'blur' }],
  industryStandard: [{ required: true, message: '请输入行业标准(件)', trigger: 'blur' }],
  localStandard: [{ required: true, message: '请输入地方标准(件)', trigger: 'blur' }],
  enterpriseStandard: [{ required: true, message: '请输入企业标准(件)', trigger: 'blur' }]
}
function handleInput() {
  emit('dataChanged')
}
const tableData = ref([])
const tableConfig = computed(() => {
  const arr = [
    { prop: 'name', label: '成果名称' },
    { prop: 'modelValue', label: '产生的直接经济效益(万元)' },
    { prop: 'awardValue', label: '获得科技奖励' },
    { prop: 'patentValue', label: '形成的专利(项)' },
    { slot: 'cz', label: '操作' }
  ]
  return props.isReadOnly ? arr.slice(0, 4) : arr
})
const currentFormConfig = [
  { type: 'input', label: '成果名称', key: 'name' },
  { type: 'inputNumber', label: '产生的直接经济效益(万元)', key: 'modelValue', width: '100%' },
  { type: 'input', label: '获得科技奖励', key: 'awardValue' },
  { type: 'inputNumber', label: '形成的专利(项)', key: 'patentValue', width: '100%', precision: 0 }
]
const currentFormRules = {
  name: [{ required: true, message: '请输入成果名称', trigger: 'blur' }],
  modelValue: [{ required: true, message: '请输入产生的直接经济效益(万元)', trigger: 'blur' }],
  awardValue: [{ required: true, message: '请输入获得科技奖励', trigger: 'blur' }],
  patentValue: [{ required: true, message: '请输入形成的专利(项)', trigger: 'blur' }]
}
const isDialog = ref(false)
const dialogTitle = ref('')
const type = ref(0)
const currentIndex = ref(0)
const currentFormData = ref({})
function handleEdit(data, index) {
  dialogTitle.value = '编辑'
  isDialog.value = true
  currentFormData.value = { ...data, modelValue: Number(data.modelValue), patentValue: Number(data.patentValue) }
  currentIndex.value = index
  type.value = 1
}
function handleChange(prop) {
  formRef.value.clearValidate(prop)
}
function handleDelete(_, indexs, index) {
  ElMessageBox.confirm('确定删除该行吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      emit('dataChanged')
      if (indexs === 0) {
        tableData.value.splice(index, 1)
      } else {
        tableData.value.splice(index, 1)
      }
    })
    .catch(() => { })
}
function handleAdd() {
  dialogTitle.value = '新增'
  isDialog.value = true
  type.value = 0
}
const submitForm = (data) => {
  if (type.value === 1) {
    // 编辑操作
    tableData.value[currentIndex.value] = data
  } else {
    // 新增操作
    tableData.value.push(data)
  }
  isDialog.value = false
  currentFormData.value = {}
  emit('dataChanged')
}
const cancelForm = () => {
  isDialog.value = false
  currentFormData.value = {}
}
// 表单数据
const formData = ref({})
const formRef = ref()
// 暂存
const submit = async () => {
  try {
    const res = await saveTheThirdPageApi({
      formdata: {
        ...formData.value,
        iconicAchievement: tableData.value
      },
      platform: history.state.platform,
      id: projectDataId
    })
    if (res.code === 200) {
      ElMessage({
        message: '暂存成功',
        type: 'success',
        showClose: true,
        offset: 60
      })
      getData()
      emit('dataSaved')
      formRef.value.resetFields()
    }
  } catch (error) { }
}

// 提交(带校验)
const submit2 = async () => {
  try {
    await formRef.value.validate()
    if (
      formData.value.totalNumberOfStandards <
      formData.value.internationalStandard +
      formData.value.domesticStandard +
      formData.value.industryStandard +
      formData.value.localStandard +
      formData.value.enterpriseStandard
    ) {
      return ElMessage({
        message: '国际标准、国内标准、行业标准、地方标准、和企业标准之和不能大于标准总数',
        type: 'warning',
        showClose: true,
        offset: 60
      })
    }
    const res = await saveTheThirdPageApi({
      formdata: {
        ...formData.value,
        iconicAchievement: tableData.value
      },
      platform: history.state.platform,
      id: projectDataId
    })
    if (res.code === 200) {
      ElMessage({
        message: '保存成功',
        type: 'success',
        showClose: true,
        offset: 60
      })
      getData()
      emit('dataSaved')
    }
  } catch (error) { }
}

// 获取数据
const getData = async () => {
  try {
    const res = await briefingDataQueryApi({ platform: history.state.platform })
    if (res.code === 200) {
      emit('setData', res.data)
    }
  } catch (error) { }
}
function convertToNumber(obj) {
  // 如果是对象(非null)，递归处理每个属性
  if (Object.prototype.toString.call(obj) === '[object Object]') {
    const newObj = {}
    for (const key in obj) {
      newObj[key] = convertToNumber(obj[key])
    }
    return newObj
  }
  // 只处理字符串类型：非空字符串尝试转number，空字符串保持不变
  if (typeof obj === 'string') {
    return Number(obj)
  }
  // 非字符串类型(如数字、布尔等)直接返回
  return obj
}
// 设置表单数据
let projectDataId = null
const setData = (res) => {
  formData.value = res.data ? convertToNumber(res.data) : {}
  formData.value.mainPromotedAndTransferredTechnologies = res.data.mainPromotedAndTransferredTechnologies
  formData.value.mainPromotedAndTransferredTechnologies1 = res.data.mainPromotedAndTransferredTechnologies1
  formData.value.mainPromotedAndTransferredTechnologies2 = res.data.mainPromotedAndTransferredTechnologies2
  tableData.value = res.data.iconicAchievement || []
  projectDataId = res.id
}
// 清除校验
const clearValidate = () => {
  formRef.value?.clearValidate()
}
// 关闭
const close = () => {
  emit('close')
}

// 暴露方法
defineExpose({
  clearValidate,
  submit
})

// 监听projectData变化
watch(
  () => props.projectData,
  (newVal) => {
    if (Object.keys(newVal).length > 0) {
      setData(newVal)
    }
  },
  { immediate: true }
)

onMounted(() => { })
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: 60px;
}

:deep(.el-form-item__label) {
  font-size: 12px;
}

.el-input-number {
  width: 100%;
}

.el-form-item {
  margin-bottom: 0;
}

.section-title {
  margin: 15px 0 10px;
  font-weight: bold;
  font-size: 14px;
}
</style>
