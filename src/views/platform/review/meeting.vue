<template>
  <!-- 会评项目列表 -->
  <el-row :gutter="20">
    <el-col :span="8" v-for="(item, index) in projectCategoryList" :key="index" style="margin-bottom: 20px">
      <el-card shadow="hover" class="box-card" style="">
        <template #header>
          <div class="card-header">
            <span>{{ item.businesstype }} </span>
          </div>
        </template>
        <div class="bottom">
          <span class="title">{{ `分配评审项目${item.count1}个，已完成评分${item.count2}个。` }}</span>
          <el-button type="primary" size="small" class="button" plain @click="handleReview(item)">开始评审</el-button>
        </div>
      </el-card>
    </el-col>
  </el-row>
  <div>
    <!-- 专家评审要求 -->
    <el-dialog
      v-model="dialogVisible"
      title=""
      width="80%"
      header-class="review-requirements-header"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :show-close="false"
      :destroy-on-close="true"
      :fullscreen="true">
      <!-- 产业重大专项评审要求 -->
      <div v-if="reviewType === 1">
        <p style="text-align: center; line-height: 150%; widows: 2; orphans: 2; font-size: 16pt">
          <span style="font-family: 方正仿宋_GBK; font-weight: bold">产业重大专项评审要求</span>
        </p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">一、评审原则</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 仿宋">公平公正、择优资助的原则。</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">二、评审标准</span></p>
        <ol type="1" class="awlist1" style="margin: 0pt; padding-left: 0pt">
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span
              >围绕河北经济社会创新发展需求，准确凝练河北经济社会发展中相关行业、领域中的重大核心科学问题和共性关键技术问题，对产业发展有重大促进作用。</span
            >
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>属新技术新产品研发或实质性改进，创新性突出或技术水平高。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>能够解决产业关键核心问题，提升行业产能，在同领域中处于领先水平，对产业发展有重大影响和意义。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>有前期研究基础，研究思路清晰；研究内容充实、系统；研究方法与技术路线具有可行性。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>产业领域地位及未来为产业的贡献度、市场潜力等。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>科研设备设施条件好，管理制度完善。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目负责人及核心成员科研能力强，团队结构合理。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目经费预算的目标相关性、政策相符性、经济合理性。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>申报项目推荐程序、材料完整性、资格条件、内容与指南相符性。</span>
          </li>
        </ol>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">三、评审档次</span></p>
        <div style="margin-left: 21pt; font-size: 12pt; font-family: 仿宋">
          <div>评分共计四档：</div>
          <div>A档（90-100分）优先立项</div>
          <div>B档（80-89分）建议立项</div>
          <div>C档（60-79分）不建议立项</div>
          <div>D档（60分以下）不予立项</div>
          <div>请专家对C档、D档项目务必填写详细评审意见。</div>
        </div>
        <div style="font-size: 12pt; text-indent: 22pt; font-family: 仿宋">
          <p style="font-family: 黑体">四、评审承诺</p>
          <div>1.遵守国家法律法规，恪守职业道德，诚实、廉洁地履行专家职责。</div>
          <div>2.客观、公正地进行评价，不受任何单位或者个人的干预，并对本人提出的评价意见负责。</div>
          <div>3.严格遵守保密规定，不对外泄露评审内容和结果。</div>
          <div>4.严格遵守评价工作纪律，不收受评价咨询费以外的其它费用，</div>
          <div>5.严格遵守专家评价回避制度。具有下列情形之一的，主动申请回避：</div>
          <div>（1）本人为参与评价项目的前期策划或咨询及所属高校的人员。</div>
          <div>（2）本人为评价项目主要负责人的近亲属人员。</div>
          <div>（3）本人为评价项目的主要负责人或项目组成员。</div>
          <div>（4）可能影响评价公正性的其它情形。</div>
        </div>
      </div>
      <!-- 产学研合作专项评审要求 -->
      <div v-else-if="reviewType === 2">
        <p style="text-align: center; line-height: 150%; widows: 2; orphans: 2; font-size: 16pt">
          <span style="font-family: 方正仿宋_GBK; font-weight: bold">产学研合作专项评审要求</span>
        </p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">一、评审原则</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 仿宋">公平公正、择优资助的原则。</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">二、评审标准</span></p>
        <ol type="1" class="awlist1" style="margin: 0pt; padding-left: 0pt">
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>优先支持面向解决企业关键核心技术问题，在河北省重点产业领域依托本校科研创新平台开展的产学研合作。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>优先支持与“专精特新”、小巨人、高新技术企业已经开展实质性合作攻关的项目。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>企业原则上为生产型具有一定规模，具备研发投入100万元的实力。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>预期绩效目标明确、可信，</span><span style="font-weight: bold">必须同时满足以下条件</span
            ><span
              >:（1）在重点产业领域转化核心成果形成新产品1项及以上；（2）申请(授权)专利2项及以上且对新产品有重要支撑作用；（3）科技成果转化单笔合同登记额50万元及以上；（4）撬动企业投入研发经费100万元及以上。</span
            >
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>申请经费及经费预算安排合理。</span>
          </li>
        </ol>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">三、评审档次</span></p>
        <div style="margin-left: 21pt; font-size: 12pt; font-family: 仿宋">
          <div>评分共计四档：</div>
          <div>A档（90-100分）优先立项</div>
          <div>B档（80-89分）建议立项</div>
          <div>C档（60-79分）不建议立项</div>
          <div>D档（60分以下）不予立项</div>
          <div>请专家对C档、D档项目务必填写详细评审意见。</div>
        </div>
        <div style="font-size: 12pt; text-indent: 22pt; font-family: 仿宋">
          <p style="font-family: 黑体">四、评审承诺</p>
          <div>1.遵守国家法律法规，恪守职业道德，诚实、廉洁地履行专家职责。</div>
          <div>2.客观、公正地进行评价，不受任何单位或者个人的干预，并对本人提出的评价意见负责。</div>
          <div>3.严格遵守保密规定，不对外泄露评审内容和结果。</div>
          <div>4.严格遵守评价工作纪律，不收受评价咨询费以外的其它费用，</div>
          <div>5.严格遵守专家评价回避制度。具有下列情形之一的，主动申请回避：</div>
          <div>（1）本人为参与评价项目的前期策划或咨询及所属高校的人员。</div>
          <div>（2）本人为评价项目主要负责人的近亲属人员。</div>
          <div>（3）本人为评价项目的主要负责人或项目组成员。</div>
          <div>（4）可能影响评价公正性的其它情形。</div>
        </div>
      </div>
      <!-- 基础研究重点培育专项评审要求 -->
      <div v-else-if="reviewType === 3">
        <p style="text-align: center; line-height: 150%; widows: 2; orphans: 2; font-size: 16pt">
          <span style="font-family: 方正仿宋_GBK; font-weight: bold">基础研究重点专项评审要求</span>
        </p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">一、评审原则</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 仿宋">公平公正、择优资助的原则。</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">二、评审标准</span></p>
        <ol type="1" class="awlist1" style="margin: 0pt; padding-left: 0pt">
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目应是瞄准重大科学问题、重大产业需求、重大仪器研制、重大学科交叉的原创性基础研究或应用基础研究。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span
              >项目研究方向明晰，拟突破的重点难点明确，项目申请人前期研究基础扎实，研究团队实力雄厚，已经取得了一定的前期研究基础，具备完成预期绩效目标的条件。</span
            >
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>预期绩效目标明确、可信，</span><span style="font-weight: bold">必须同时满足以下条件</span
            ><span
              >:人文社科类绩效必须满足以下条件之一（1）新增立项国家社会科学基金重点或重大项目；（2）获得省部级人文社会科学优秀成果二等奖及以上成果奖励；（3）在“三报一刊”、《中国社会科学》等高水平学术刊物上发表学术论文。</span
            >
            <span
              >科学技术类绩效必须满足以下条件之一：（1）新增立项国家自然科学青年基金（A类、B类）、重点或重大项目、重大研发计划；（2）任务期内获得省部级自然科学二等奖及以上成果奖励；（3）在nature、cell、science主刊等高水平学术刊物上发表学术论文。</span
            >
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>申请经费及经费预算安排合理。</span>
          </li>
        </ol>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">三、评审档次</span></p>
        <div style="margin-left: 21pt; font-size: 12pt; font-family: 仿宋">
          <div>评分共计四档：</div>
          <div>A档（90-100分）优先立项</div>
          <div>B档（80-89分）建议立项</div>
          <div>C档（60-79分）不建议立项</div>
          <div>D档（60分以下）不予立项</div>
          <div>请专家对C档、D档项目务必填写详细评审意见。</div>
        </div>
        <div style="font-size: 12pt; text-indent: 22pt; font-family: 仿宋">
          <p style="font-family: 黑体">四、评审承诺</p>
          <div>1.遵守国家法律法规，恪守职业道德，诚实、廉洁地履行专家职责。</div>
          <div>2.客观、公正地进行评价，不受任何单位或者个人的干预，并对本人提出的评价意见负责。</div>
          <div>3.严格遵守保密规定，不对外泄露评审内容和结果。</div>
          <div>4.严格遵守评价工作纪律，不收受评价咨询费以外的其它费用，</div>
          <div>5.严格遵守专家评价回避制度。具有下列情形之一的，主动申请回避：</div>
          <div>（1）本人为参与评价项目的前期策划或咨询及所属高校的人员。</div>
          <div>（2）本人为评价项目主要负责人的近亲属人员。</div>
          <div>（3）本人为评价项目的主要负责人或项目组成员。</div>
          <div>（4）可能影响评价公正性的其它情形。</div>
        </div>
      </div>
      <!-- 科研平台建设专项评审要求 -->
      <div v-else-if="reviewType === 4">
        <p style="text-align: center; line-height: 150%; widows: 2; orphans: 2; font-size: 16pt">
          <span style="font-family: 方正仿宋_GBK; font-weight: bold">科研平台建设专项评审要求</span>
        </p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">一、评审原则</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 仿宋">公平公正、择优资助的原则。</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">二、评审标准</span></p>
        <ol type="1" class="awlist1" style="margin: 0pt; padding-left: 0pt">
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span
              >围绕教育部重点实验室、教育部工程研究中心、教育部人文社会科学重点研究基地的建设方向科学设计项目，研究内容应符合国家和我省经济社会发展需求，具有较强的创新性和应用前景。</span
            >
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>预期绩效目标明确、可信，</span><span style="font-weight: bold">必须同时满足以下条件</span
            ><span
              >:（1）新增主持国家级项目1项；（2）发表本领域顶尖学术论文1篇；（3）在国内外重要学术会议做大会（分会场）学术报告1次；（4）省级及以上领导人批示或科技成果转化单个合同100万元及以上（以到账经费为准）</span
            >
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>申请经费及经费预算安排合理。</span>
          </li>
        </ol>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">三、评审档次</span></p>
        <div style="margin-left: 21pt; font-size: 12pt; font-family: 仿宋">
          <div>评分共计四档：</div>
          <div>A档（90-100分）优先立项</div>
          <div>B档（80-89分）建议立项</div>
          <div>C档（60-79分）不建议立项</div>
          <div>D档（60分以下）不予立项</div>
          <div>请专家对C档、D档项目务必填写详细评审意见。</div>
        </div>
        <div style="font-size: 12pt; text-indent: 22pt; font-family: 仿宋">
          <p style="font-family: 黑体">四、评审承诺</p>
          <div>1.遵守国家法律法规，恪守职业道德，诚实、廉洁地履行专家职责。</div>
          <div>2.客观、公正地进行评价，不受任何单位或者个人的干预，并对本人提出的评价意见负责。</div>
          <div>3.严格遵守保密规定，不对外泄露评审内容和结果。</div>
          <div>4.严格遵守评价工作纪律，不收受评价咨询费以外的其它费用，</div>
          <div>5.严格遵守专家评价回避制度。具有下列情形之一的，主动申请回避：</div>
          <div>（1）本人为参与评价项目的前期策划或咨询及所属高校的人员。</div>
          <div>（2）本人为评价项目主要负责人的近亲属人员。</div>
          <div>（3）本人为评价项目的主要负责人或项目组成员。</div>
          <div>（4）可能影响评价公正性的其它情形。</div>
        </div>
      </div>
      <!-- 人文重大专项评审要求 -->
      <div v-else-if="reviewType === 5">
        <p style="text-align: center; line-height: 150%; widows: 2; orphans: 2; font-size: 16pt">
          <span style="font-family: 方正仿宋_GBK; font-weight: bold">人文重大专项评审要求</span>
        </p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">一、评审原则</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 仿宋">公平公正、择优资助的原则。</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">二、评审标准</span></p>
        <ol type="1" class="awlist1" style="margin: 0pt; padding-left: 0pt">
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目应具有重要的学术价值、理论意义或现实意义。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span
              >优先支持围绕人文社会科学发展全局和学科创新发展，对河北经济社会发展具有重要和长远影响、传承中华文化和弘扬人文精神有重大作用的研究项目。</span
            >
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>优先支持围绕党中央和省委、省政府重大决策部署，针对河北和京津冀区域经济社会发展的重大战略问题开展的研究项目。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span
              >项目应具有较强的学术前瞻性，预期能产生具有创新性和社会影响的高水平研究成果。鼓励深入的基础理论研究和有针对性的应用研究项目，鼓励新兴边缘学科研究和跨学科的交叉综合研究项目。</span
            >
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目研究方向正确，内容充实，论证充分，子课题设置合理，拟突破的重点难点明确，研究思路清晰，研究方法科学、合理。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>申请经费及经费预算安排合理。</span>
          </li>
        </ol>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">三、评审档次</span></p>
        <div style="margin-left: 21pt; font-size: 12pt; font-family: 仿宋">
          <div>评分共计四档：</div>
          <div>A档（90-100分）优先立项</div>
          <div>B档（80-89分）建议立项</div>
          <div>C档（60-79分）不建议立项</div>
          <div>D档（60分以下）不予立项</div>
          <div>请专家对C档、D档项目务必填写详细评审意见。</div>
        </div>
        <div style="font-size: 12pt; text-indent: 22pt; font-family: 仿宋">
          <p style="font-family: 黑体">四、评审承诺</p>
          <div>1.遵守国家法律法规，恪守职业道德，诚实、廉洁地履行专家职责。</div>
          <div>2.客观、公正地进行评价，不受任何单位或者个人的干预，并对本人提出的评价意见负责。</div>
          <div>3.严格遵守保密规定，不对外泄露评审内容和结果。</div>
          <div>4.严格遵守评价工作纪律，不收受评价咨询费以外的其它费用，</div>
          <div>5.严格遵守专家评价回避制度。具有下列情形之一的，主动申请回避：</div>
          <div>（1）本人为参与评价项目的前期策划或咨询及所属高校的人员。</div>
          <div>（2）本人为评价项目主要负责人的近亲属人员。</div>
          <div>（3）本人为评价项目的主要负责人或项目组成员。</div>
          <div>（4）可能影响评价公正性的其它情形。</div>
        </div>
      </div>
      <!-- 青年、青年拔尖类项目评审要求 -->
      <div v-else-if="reviewType === 6.1">
        <p style="text-align: center; line-height: 150%; widows: 2; orphans: 2; font-size: 16pt">
          <span style="font-family: 方正仿宋_GBK; font-weight: bold">人文社会科学类青年拔尖人才项目评审要求</span>
        </p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">一、评审原则</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 仿宋">公平公正、择优资助的原则。</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">二、评审标准</span></p>
        <ol type="1" class="awlist1" style="margin: 0pt; padding-left: 0pt">
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目应具有重要的学术价值、理论意义或现实意义。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span
              >项目应具有学术前瞻性，预期能产生具有创新性和社会影响的研究成果。鼓励深入的基础理论研究和有针对性的应用研究项目，鼓励新兴边缘学科研究和跨学科的交叉综合研究项目。</span
            >
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目研究方向正确，内容充实，论证充分，拟突破的重点难点明确，研究思路清晰，研究方法科学、合理。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目申请人及项目组成员对申报项目有一定的研究基础，有相关研究成果且资料准备充分。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>申请经费及经费预算安排合理。</span>
          </li>
        </ol>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">三、评审档次</span></p>
        <div style="margin-left: 21pt; font-size: 12pt; font-family: 仿宋">
          <div>评分共计四档：</div>
          <div>A档（90-100分）优先立项</div>
          <div>B档（80-89分）建议立项</div>
          <div>C档（60-79分）不建议立项</div>
          <div>D档（60分以下）不予立项</div>
          <div>请专家对C档、D档项目务必填写详细评审意见。</div>
        </div>
        <div style="font-size: 12pt; text-indent: 22pt; font-family: 仿宋">
          <p style="font-family: 黑体">四、评审承诺</p>
          <div>1.遵守国家法律法规，恪守职业道德，诚实、廉洁地履行专家职责。</div>
          <div>2.客观、公正地进行评价，不受任何单位或者个人的干预，并对本人提出的评价意见负责。</div>
          <div>3.严格遵守保密规定，不对外泄露评审内容和结果。</div>
          <div>4.严格遵守评价工作纪律，不收受评价咨询费以外的其它费用，</div>
          <div>5.严格遵守专家评价回避制度。具有下列情形之一的，主动申请回避：</div>
          <div>（1）本人为参与评价项目的前期策划或咨询及所属高校的人员。</div>
          <div>（2）本人为评价项目主要负责人的近亲属人员。</div>
          <div>（3）本人为评价项目的主要负责人或项目组成员。</div>
          <div>（4）可能影响评价公正性的其它情形。</div>
        </div>
      </div>
      <div v-else-if="reviewType === 6.2">
        <p style="text-align: center; line-height: 150%; widows: 2; orphans: 2; font-size: 16pt">
          <span style="font-family: 方正仿宋_GBK; font-weight: bold">科学技术类青年拔尖人才项目评审要求</span>
        </p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">一、评审原则</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 仿宋">公平公正、择优资助的原则。</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">二、评审标准</span></p>
        <ol type="1" class="awlist1" style="margin: 0pt; padding-left: 0pt">
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目应具有重要的学术价值、理论意义或现实意义。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span
              >项目应具有学术前瞻性，预期能产生具有创新性和社会影响的研究成果。鼓励深入的基础理论研究和有针对性的应用研究项目，鼓励新兴边缘学科研究和跨学科的交叉综合研究项目。</span
            >
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目研究方向正确，内容充实，论证充分，拟突破的重点难点明确，研究思路清晰，研究方法科学、合理。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目申请人及项目组成员对申报项目有一定的研究基础，有相关研究成果且资料准备充分。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>申请经费及经费预算安排合理。</span>
          </li>
        </ol>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">三、评审档次</span></p>
        <div style="margin-left: 21pt; font-size: 12pt; font-family: 仿宋">
          <div>评分共计四档：</div>
          <div>A档（90-100分）优先立项</div>
          <div>B档（80-89分）建议立项</div>
          <div>C档（60-79分）不建议立项</div>
          <div>D档（60分以下）不予立项</div>
          <div>请专家对C档、D档项目务必填写详细评审意见。</div>
        </div>
        <div style="font-size: 12pt; text-indent: 22pt; font-family: 仿宋">
          <p style="font-family: 黑体">四、评审承诺</p>
          <div>1.遵守国家法律法规，恪守职业道德，诚实、廉洁地履行专家职责。</div>
          <div>2.客观、公正地进行评价，不受任何单位或者个人的干预，并对本人提出的评价意见负责。</div>
          <div>3.严格遵守保密规定，不对外泄露评审内容和结果。</div>
          <div>4.严格遵守评价工作纪律，不收受评价咨询费以外的其它费用，</div>
          <div>5.严格遵守专家评价回避制度。具有下列情形之一的，主动申请回避：</div>
          <div>（1）本人为参与评价项目的前期策划或咨询及所属高校的人员。</div>
          <div>（2）本人为评价项目主要负责人的近亲属人员。</div>
          <div>（3）本人为评价项目的主要负责人或项目组成员。</div>
          <div>（4）可能影响评价公正性的其它情形。</div>
        </div>
      </div>
      <div v-else-if="reviewType === 6.3">
        <p style="text-align: center; line-height: 150%; widows: 2; orphans: 2; font-size: 16pt">
          <span style="font-family: 方正仿宋_GBK; font-weight: bold">人文社会科学类青年基金项目评审要求</span>
        </p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">一、评审原则</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 仿宋">公平公正、择优资助的原则。</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">二、评审标准</span></p>
        <ol type="1" class="awlist1" style="margin: 0pt; padding-left: 0pt">
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目应具有重要的学术价值、理论意义或现实意义。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span
              >项目应具有学术前瞻性，预期能产生具有创新性和社会影响的研究成果。鼓励深入的基础理论研究和有针对性的应用研究项目，鼓励新兴边缘学科研究和跨学科的交叉综合研究项目。</span
            >
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目研究方向正确，内容充实，论证充分，拟突破的重点难点明确，研究思路清晰，研究方法科学、合理。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目申请人及项目组成员对申报项目有一定的研究基础，有相关研究成果且资料准备充分。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>申请经费及经费预算安排合理。</span>
          </li>
        </ol>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">三、评审档次</span></p>
        <div style="margin-left: 21pt; font-size: 12pt; font-family: 仿宋">
          <div>评分共计四档：</div>
          <div>A档（90-100分）优先立项</div>
          <div>B档（80-89分）建议立项</div>
          <div>C档（60-79分）不建议立项</div>
          <div>D档（60分以下）不予立项</div>
          <div>请专家对C档、D档项目务必填写详细评审意见。</div>
        </div>
        <div style="font-size: 12pt; text-indent: 22pt; font-family: 仿宋">
          <p style="font-family: 黑体">四、评审承诺</p>
          <div>1.遵守国家法律法规，恪守职业道德，诚实、廉洁地履行专家职责。</div>
          <div>2.客观、公正地进行评价，不受任何单位或者个人的干预，并对本人提出的评价意见负责。</div>
          <div>3.严格遵守保密规定，不对外泄露评审内容和结果。</div>
          <div>4.严格遵守评价工作纪律，不收受评价咨询费以外的其它费用，</div>
          <div>5.严格遵守专家评价回避制度。具有下列情形之一的，主动申请回避：</div>
          <div>（1）本人为参与评价项目的前期策划或咨询及所属高校的人员。</div>
          <div>（2）本人为评价项目主要负责人的近亲属人员。</div>
          <div>（3）本人为评价项目的主要负责人或项目组成员。</div>
          <div>（4）可能影响评价公正性的其它情形。</div>
        </div>
      </div>
      <div v-else-if="reviewType === 6.4">
        <p style="text-align: center; line-height: 150%; widows: 2; orphans: 2; font-size: 16pt">
          <span style="font-family: 方正仿宋_GBK; font-weight: bold">科学技术类青年基金项目评审要求</span>
        </p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">一、评审原则</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 仿宋">公平公正、择优资助的原则。</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">二、评审标准</span></p>
        <ol type="1" class="awlist1" style="margin: 0pt; padding-left: 0pt">
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目应具有重要的学术价值、理论意义或现实意义。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span
              >项目应具有学术前瞻性，预期能产生具有创新性和社会影响的研究成果。鼓励深入的基础理论研究和有针对性的应用研究项目，鼓励新兴边缘学科研究和跨学科的交叉综合研究项目。</span
            >
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目研究方向正确，内容充实，论证充分，拟突破的重点难点明确，研究思路清晰，研究方法科学、合理。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目申请人及项目组成员对申报项目有一定的研究基础，有相关研究成果且资料准备充分。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>申请经费及经费预算安排合理。</span>
          </li>
        </ol>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">三、评审档次</span></p>
        <div style="margin-left: 21pt; font-size: 12pt; font-family: 仿宋">
          <div>评分共计四档：</div>
          <div>A档（90-100分）优先立项</div>
          <div>B档（80-89分）建议立项</div>
          <div>C档（60-79分）不建议立项</div>
          <div>D档（60分以下）不予立项</div>
          <div>请专家对C档、D档项目务必填写详细评审意见。</div>
        </div>
        <div style="font-size: 12pt; text-indent: 22pt; font-family: 仿宋">
          <p style="font-family: 黑体">四、评审承诺</p>
          <div>1.遵守国家法律法规，恪守职业道德，诚实、廉洁地履行专家职责。</div>
          <div>2.客观、公正地进行评价，不受任何单位或者个人的干预，并对本人提出的评价意见负责。</div>
          <div>3.严格遵守保密规定，不对外泄露评审内容和结果。</div>
          <div>4.严格遵守评价工作纪律，不收受评价咨询费以外的其它费用，</div>
          <div>5.严格遵守专家评价回避制度。具有下列情形之一的，主动申请回避：</div>
          <div>（1）本人为参与评价项目的前期策划或咨询及所属高校的人员。</div>
          <div>（2）本人为评价项目主要负责人的近亲属人员。</div>
          <div>（3）本人为评价项目的主要负责人或项目组成员。</div>
          <div>（4）可能影响评价公正性的其它情形。</div>
        </div>
      </div>
      <!-- 自筹类项目评审要求 -->
      <div v-else-if="reviewType === 7">
        <p style="text-align: center; line-height: 150%; widows: 2; orphans: 2; font-size: 16pt">
          <span style="font-family: 方正仿宋_GBK; font-weight: bold">自筹类项目评审要求</span>
        </p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">一、评审原则</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 仿宋">公平公正、择优资助的原则。</span></p>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">二、评审标准</span></p>
        <ol type="1" class="awlist1" style="margin: 0pt; padding-left: 0pt">
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目应具有重要的学术价值、理论意义或现实意义。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span
              >项目应具有学术前瞻性，预期能产生具有创新性和社会影响的研究成果。鼓励深入的基础理论研究和有针对性的应用研究项目，鼓励新兴边缘学科研究和跨学科的交叉综合研究项目。</span
            >
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目研究方向正确，内容充实，论证充分，拟突破的重点难点明确，研究思路清晰，研究方法科学、合理。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>项目申请人及项目组成员对申报项目有一定的研究基础，有相关研究成果且资料准备充分。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span>申请经费及经费预算安排合理。</span>
          </li>
          <li style="text-indent: 22pt; font-family: 仿宋; font-size: 12pt; list-style-position: inside">
            <span
              >优先支持从实际应用部门征得选题且获得校外有关部门或企事业单位经费资助的项目。（以附件中委托研究单位经费到账凭证或银行回单等证明材料为准）</span
            >
          </li>
        </ol>
        <p style="text-indent: 22pt; font-size: 12pt"><span style="font-family: 黑体">三、评审档次</span></p>
        <div style="margin-left: 21pt; font-size: 12pt; font-family: 仿宋">
          <div>评分共计四档：</div>
          <div>A档（90-100分）优先立项</div>
          <div>B档（80-89分）建议立项</div>
          <div>C档（60-79分）不建议立项</div>
          <div>D档（60分以下）不予立项</div>
          <div>请专家对C档、D档项目务必填写详细评审意见。</div>
        </div>
        <div style="font-size: 12pt; text-indent: 22pt; font-family: 仿宋">
          <p style="font-family: 黑体">四、评审承诺</p>
          <div>1.遵守国家法律法规，恪守职业道德，诚实、廉洁地履行专家职责。</div>
          <div>2.客观、公正地进行评价，不受任何单位或者个人的干预，并对本人提出的评价意见负责。</div>
          <div>3.严格遵守保密规定，不对外泄露评审内容和结果。</div>
          <div>4.严格遵守评价工作纪律，不收受评价咨询费以外的其它费用，</div>
          <div>5.严格遵守专家评价回避制度。具有下列情形之一的，主动申请回避：</div>
          <div>（1）本人为参与评价项目的前期策划或咨询及所属高校的人员。</div>
          <div>（2）本人为评价项目主要负责人的近亲属人员。</div>
          <div>（3）本人为评价项目的主要负责人或项目组成员。</div>
          <div>（4）可能影响评价公正性的其它情形。</div>
        </div>
      </div>
      <div style="position: fixed; bottom: 10px; width: 100%">
        <div style="margin-bottom: 2px">
          <input type="checkbox" @click="checkPrivacy" />
          <span>我已阅读并同意遵守相关评审承诺及要求</span>
        </div>
        <el-button type="primary" :disabled="!checkFlag" @click="startReview">开始评审</el-button>
      </div>
    </el-dialog>

  </div>
</template>
<script setup>
import { getCurrentExpertProjectCategoryhp } from '@/api/platform/review'
import { useRouter } from 'vue-router'
import dayjs from 'dayjs'
const router = useRouter()

const enumMap = {
  '科学技术类专项任务（产业重大专项）': 1,
  '科学技术类专项任务（产学研合作专项）': 2,
  '人文社科类专项任务（基础研究重点培育专项）': 3,
  '科学技术类专项任务（基础研究重点培育专项）': 3,
  '科学技术类专项任务（科研平台建设专项）': 4,
  '人文社科类专项任务（科研平台建设专项）': 4,
  人文社会科学重大课题攻关项目: 5,
  人文社会科学类青年拔尖人才项目: 6.1,
  科学技术类青年拔尖人才项目: 6.2,
  人文社会科学类青年基金项目: 6.3,
  科学技术类青年基金项目: 6.4,
  人文社会科学类自筹经费项目: 7,
  科学技术类自筹经费项目: 7
}
let reviewType = null
let reviewTypeName = ''
let businesscode = ''
let batchid = ''
const dialogVisible = ref(false)
function startReview() {
  dialogVisible.value = false
  router.push({
    path: '/meetingList',
    state: {
      type: reviewTypeName,
      businesscode,
      batchid,
    }
  })
}
// 开始评审
function handleReview(item) {
  dialogVisible.value = true
  reviewType = enumMap[item.businesstype]
  reviewTypeName = item.businesstype
  businesscode = item.businesscode
  batchid = item.batchid
}
// 是否同意评审要求
const checkFlag = ref(false)
function checkPrivacy() {
  checkFlag.value = !checkFlag.value
}
// 获取项目类别列表
const projectCategoryList = ref([])
function getList() {
  if (dayjs().isAfter(dayjs('2025-11-15 20:00:00'))) return
  getCurrentExpertProjectCategoryhp().then((response) => {
    if (response.code === 200) {
      projectCategoryList.value = response.data
    }
  })
}

onMounted(() => {
  getList()
})
</script>
<style lang="scss" scoped>
:deep(.el-overlay) {
  .review-requirements-header {
    display: none;
  }
  .el-dialog__body {
    max-height: 85vh;
    overflow-y: auto;
  }
}

.title {
  font-size: 12px;
  color: #6b6b6b;
}

.bottom {
  margin-top: 10px;
  line-height: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
