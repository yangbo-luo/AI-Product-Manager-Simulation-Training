import { Phase } from '@/components/StepIndicator';

export interface IndustryProject {
  id: string;
  industry: string;
  name: string;
  description: string;
  market: string;
  targetUsers: string;
  marketInfo: string;
  trends: string[];
  competitors: string[];
  initialMentorMessages: Array<{
    role: 'mentor';
    content: string;
  }>;
  scenario: {
    roleName: string;
    roleTitle: string;
    intro: string;
    companyBackground: string[];
    currentSituation: string;
    tasks: string[];
  };
}

export const INDUSTRIES: IndustryProject[] = [
  {
    id: 'saas',
    industry: 'SaaS',
    name: 'B2B项目协作工具',
    description: '帮助远程团队高效协作的项目管理平台',
    market: '全球SaaS协作工具市场',
    targetUsers: '10-100人的中小企业',
    marketInfo: '全球项目管理工具市场年增长率15%，预计2025年达到80亿美元',
    trends: ['远程工作常态化', 'AI助手集成', '数据安全合规'],
    competitors: ['Asana', 'Monday.com', '飞书'],
    initialMentorMessages: [
      {
        role: 'mentor',
        content: '欢迎来到SaaS产品规划训练！我是你的AI导师。\n\n今天我们要为一个B2B项目协作工具规划产品。这是一个快速增长的市场，充满机遇和挑战。',
      },
      {
        role: 'mentor',
        content: '让我们从定义问题开始。请思考：\n\n1. 现有的项目管理工具有什么痛点？\n2. 哪类团队最需要解决方案？\n3. 你的产品如何与竞争对手差异化？',
      },
    ],
    scenario: {
      roleName: '李经理',
      roleTitle: '产品导师',
      intro: '你是刚入职3个月的产品助理，今天被分配到协作平台项目组。',
      companyBackground: [
        '公司：阳光科技，一家做企业协同工具的SaaS公司',
        '团队：产品部5人，研发部12人',
        '产品：阳光协作APP，服务3000家企业客户',
      ],
      currentSituation:
        '用户反馈当前协作流程链路过长，新用户上手困难，竞品已推出AI任务拆解能力。你的导师李经理让你负责该功能的调研和方案设计。',
      tasks: ['了解用户需求', '设计功能方案', '与开发沟通可行性'],
    },
  },
  {
    id: 'ecommerce',
    industry: '电商',
    name: '社交电商平台',
    description: '连接内容创作者和消费者的新一代购物体验',
    market: '中国电商市场',
    targetUsers: '18-35岁的年轻消费者',
    marketInfo: '中国社交电商市场年增长率达30%，预计到2025年市场规模超过3万亿元',
    trends: ['短视频时代到来', '用户需要信任的推荐', '内容和商业的融合'],
    competitors: ['小红书', '抖音小店', '快手电商'],
    initialMentorMessages: [
      {
        role: 'mentor',
        content: '欢迎来到电商产品规划训练！我是你的AI导师。\n\n今天我们要打造一个社交电商平台，在这个竞争激烈的市场中找到突破口。',
      },
      {
        role: 'mentor',
        content: '让我们从定义核心问题开始：\n\n1. 消费者在现有电商平台上面临什么问题？\n2. 内容创作者如何从中获益？\n3. 平台的核心竞争力是什么？',
      },
    ],
    scenario: {
      roleName: '李经理',
      roleTitle: '产品导师',
      intro: '你是刚入职3个月的产品助理，今天被分配到社交电商项目组。',
      companyBackground: [
        '公司：星桥科技，一家内容电商平台公司',
        '团队：产品部6人，研发部15人',
        '产品：星桥电商APP，月活180万用户',
      ],
      currentSituation:
        '用户反馈商品决策信息不透明，购买转化不稳定。竞品通过短视频导购提升了转化率。你的导师李经理让你负责该能力的调研和设计。',
      tasks: ['了解用户需求', '设计功能方案', '与开发沟通可行性'],
    },
  },
  {
    id: 'fintech',
    industry: '金融科技',
    name: '智能财富管理应用',
    description: '为普通用户提供个性化投资理财建议的AI平台',
    market: '亚太地区财富管理市场',
    targetUsers: '中产阶级投资者（25-55岁）',
    marketInfo: '亚太财富管理市场年增长率8%，AI投顾市场增速超过20%',
    trends: ['个性化投资建议', '风险管理自动化', '监管科技创新'],
    competitors: ['支付宝', '蚂蚁基金', '财通证券'],
    initialMentorMessages: [
      {
        role: 'mentor',
        content: '欢迎来到金融科技产品规划训练！我是你的AI导师。\n\n今天我们要开发一个智能财富管理应用。金融行业充满机遇，但也需要深思熟虑的产品设计。',
      },
      {
        role: 'mentor',
        content: '让我们从用户需求出发：\n\n1. 普通投资者在理财时面临什么痛点？\n2. 传统银行和互联网金融有什么不足？\n3. AI如何为用户创造价值？',
      },
    ],
    scenario: {
      roleName: '李经理',
      roleTitle: '产品导师',
      intro: '你是刚入职3个月的产品助理，今天被分配到智能理财项目组。',
      companyBackground: [
        '公司：恒星金融科技，专注互联网财富管理',
        '团队：产品部7人，研发部18人',
        '产品：恒星理财APP，日活45万用户',
      ],
      currentSituation:
        '用户反馈投资建议不够个性化，风险提示不清晰。竞品已上线AI资产配置助手。你的导师李经理让你负责该功能的调研与方案设计。',
      tasks: ['了解用户需求', '设计功能方案', '与开发沟通可行性'],
    },
  },
  {
    id: 'social',
    industry: '社交',
    name: '垂直社交兴趣社区',
    description: '为特定兴趣爱好的用户打造专属社交平台',
    market: '中国社交网络市场',
    targetUsers: '特定兴趣爱好的年轻用户',
    marketInfo: '垂直社交应用快速增长，月活用户保持30%增速，已成为社交市场重要分支',
    trends: ['圈层社交', '用户生成内容', '粉丝经济'],
    competitors: ['小红书', 'B站', '知乎'],
    initialMentorMessages: [
      {
        role: 'mentor',
        content: '欢迎来到社交产品规划训练！我是你的AI导师。\n\n今天我们要创建一个垂直社交社区。在这个领域，专注和社群运营是成功的关键。',
      },
      {
        role: 'mentor',
        content: '让我们定义你的社区：\n\n1. 目标社群的核心身份是什么？\n2. 他们需要什么样的社交体验？\n3. 如何建立初期社群并维持增长？',
      },
    ],
    scenario: {
      roleName: '李经理',
      roleTitle: '产品导师',
      intro: '你是刚入职3个月的产品助理，今天被分配到兴趣社区项目组。',
      companyBackground: [
        '公司：青禾网络，一家垂直兴趣社交平台公司',
        '团队：产品部4人，研发部10人',
        '产品：青禾社区APP，日活90万用户',
      ],
      currentSituation:
        '用户反馈内容推荐同质化严重，优质创作者留存下降。竞品开始引入圈层话题运营体系。你的导师李经理让你负责该方向的调研和产品设计。',
      tasks: ['了解用户需求', '设计功能方案', '与开发沟通可行性'],
    },
  },
  {
    id: 'education',
    industry: '教育',
    name: 'AI一对一学习助手',
    description: '提供个性化在线学习和智能答疑的教育平台',
    market: '中国在线教育市场',
    targetUsers: '6-18岁学生及其家长',
    marketInfo: '中国在线教育市场规模超1000亿，AI教育产品增速超过50%',
    trends: ['个性化学习路径', 'AI辅导老师', '学习效果可视化'],
    competitors: ['作业帮', '猿辅导', '网易云课堂'],
    initialMentorMessages: [
      {
        role: 'mentor',
        content: '欢迎来到教育产品规划训练！我是你的AI导师。\n\n今天我们要设计一个AI学习助手。教育是一个快速创新的领域，需要平衡技术和教学法。',
      },
      {
        role: 'mentor',
        content: '让我们思考教育的未来：\n\n1. 传统教育存在什么问题？\n2. AI如何改善学习体验？\n3. 你的产品如何获得用户信任？',
      },
    ],
    scenario: {
      roleName: '李经理',
      roleTitle: '产品导师',
      intro: '你是刚入职3个月的产品助理，今天被分配到AI学习助手项目组。',
      companyBackground: [
        '公司：启明教育科技，一家在线教育产品公司',
        '团队：产品部8人，研发部20人',
        '产品：启明学习APP，注册用户220万',
      ],
      currentSituation:
        '用户反馈学习计划执行率低，答疑体验不连续。竞品通过智能学习路径显著提升了完课率。你的导师李经理让你负责相关能力的调研和设计。',
      tasks: ['了解用户需求', '设计功能方案', '与开发沟通可行性'],
    },
  },
  {
    id: 'customer-service',
    industry: '客服',
    name: '智能客服平台',
    description: '为企业提供AI驱动的多渠道客服解决方案',
    market: '全球客服外包市场',
    targetUsers: '中小型企业和电商平台',
    marketInfo: '全球AI客服市场年增长率18%，预计2025年达到300亿美元，中国市场增速超过25%',
    trends: ['多渠道整合', '自然语言处理进步', '知识库自动化'],
    competitors: ['网易七鱼', '云客服', '智云'],
    initialMentorMessages: [
      {
        role: 'mentor',
        content: '欢迎来到客服产品规划训练！我是你的AI导师。\n\n今天我们要打造一个智能客服平台。这是一个高增长的市场，许多企业正在寻求优化客户支持的方式。',
      },
      {
        role: 'mentor',
        content: '让我们从客服的痛点出发：\n\n1. 企业客服团队面临的主要挑战是什么？\n2. AI如何提高客服效率和满意度？\n3. 你的平台相比现有方案的优势在哪里？',
      },
    ],
    scenario: {
      roleName: '李经理',
      roleTitle: '产品导师',
      intro: '你是刚入职3个月的产品助理，今天被分配到智能客服项目组。',
      companyBackground: [
        '公司：灵犀软件，一家企业服务SaaS公司',
        '团队：产品部5人，研发部14人',
        '产品：灵犀客服APP，服务1200家企业',
      ],
      currentSituation:
        '客户反馈多渠道工单流转效率低，人工客服峰值压力大。竞品已上线自动质检与智能分流能力。你的导师李经理让你负责该功能的调研和方案设计。',
      tasks: ['了解用户需求', '设计功能方案', '与开发沟通可行性'],
    },
  },
];

export const PHASES: Phase[] = [
  { id: 1, title: '定义问题', color: 'bg-blue-50' },
  { id: 2, title: '研究与洞察', color: 'bg-blue-50' },
  { id: 3, title: '策略与路线图', color: 'bg-blue-50' },
  { id: 4, title: '设计与最小化产品', color: 'bg-blue-50' },
  { id: 5, title: '发布与迭代', color: 'bg-blue-50' },
];
