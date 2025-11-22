import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
  personalInfo: {
    name: "杜维鹏",
    gender: "男",
    age: 26,
    origin: "湖南郴州",
    currentCity: "佛山",
    experience: "5 年",
    phone: "15674873526",
    email: "duweipeng99@163.com",
    targetRole: "运维工程师",
    workType: "全职",
    salaryExpectation: "面议",
    targetLocations: ["佛山", "广州", "东莞"]
  },
  education: {
    school: "湖南师范大学",
    major: "计算机应用开发",
    courses: [
      "数据结构与算法", "操作系统原理", "计算机网络", "数据库系统",
      "Linux系统管理", "云计算基础", "网络安全"
    ]
  },
  skills: [
    {
      category: "编程语言",
      items: ["Java", "Python", "Shell"]
    },
    {
      category: "开发框架",
      items: ["Spring", "SpringMVC", "MyBatis", "SpringBoot", "Dubbo", "SpringCloud"]
    },
    {
      category: "数据库",
      items: ["MySQL", "Oracle", "Redis", "Elasticsearch", "FastDFS"]
    },
    {
      category: "前端技术",
      items: ["HTML", "JavaScript", "Vue.js"]
    },
    {
      category: "版本控制",
      items: ["Git", "SVN"]
    },
    {
      category: "运维工具",
      items: ["Zabbix", "Prometheus", "Ansible", "Puppet", "Chef"]
    },
    {
      category: "云计算/容器",
      items: ["阿里云", "腾讯云", "AWS(基础了解)", "Docker", "Kubernetes"]
    },
    {
      category: "操作系统",
      items: ["Linux (熟练使用命令，系统管理，日志分析)"]
    }
  ],
  workExperience: [
    {
      period: "2021年3月 - 2025年10月",
      company: "厦门麦丰密封件有限公司",
      department: "技术部",
      role: "IT 工程师",
      responsibilities: [
        "负责公司核心系统的日常运行维护，保障业务连续性和系统稳定性。",
        "负责公司硬件的维修更换等保障日常工作所需。"
      ]
    },
    {
      period: "2019年12月 - 2021年1月",
      company: "湖南云凌科技有限公司",
      department: "技术部",
      role: "Java 开发工程师",
      responsibilities: [
        "参与《唯有购》项目开发，负责核心模块的代码编写与维护。"
      ]
    }
  ],
  projects: [
    {
      name: "BPM 系统维护兼二次开发",
      description: "ERP模式的管理系统，用于公司日常业务申请（如请购单、请假单、报价单），包含表单填写、流程走向及数据采集。",
      techStack: ["Java", "JavaScript", "Orchid", "HTML5"],
      responsibilities: [
        "使用系统内置设计器进行表单设计，完成表单与流程节点的设置。",
        "通过 JavaScript 扩展表单交互逻辑，实现字段联动、按钮动态触发等功能。",
        "使用 Zabbix 监控系统运行状态，设置关键指标告警规则。",
        "使用 Java 对后台逻辑进行重构与扩展，增强系统灵活性。"
      ]
    },
    {
      name: "OA 系统数据维护与开发",
      description: "负责OA系统的数据处理维护及企业文化资料的整理。",
      techStack: ["Oracle", "Excel", "SQLServer"],
      responsibilities: [
        "利用 Excel 导出系统生产数据，进行处理与备份，并提交上级。",
        "对公司企业文化资料进行添加与修改，优化页面显示。",
        "负责系统个人账户的封存与权限维护，统计后台每日在线人数。",
        "根据需求进行模块开发，保障系统正常运行。"
      ]
    },
    {
      name: "HR 人力资源管理系统",
      description: "维护员工档案信息，管理考勤与薪资计算。",
      responsibilities: [
        "录入新员工信息，包括人脸识别打卡资料。",
        "负责在职员工数据的增删改查。",
        "导出日常员工打卡及加班数据，辅助人事计算工资。",
        "管理员工职位权重比例，设计开发所需的数据库表与字段。",
        "负责系统移动端开发，实现手机查询工资条、绩效等功能。"
      ]
    },
    {
      name: "公司硬件及网络维护",
      description: "日常保障公司终端设备及网络的正常运行。",
      responsibilities: [
        "定时巡检公司监控，负责监控设备的换装与网络配置。",
        "处理电脑硬件及软件操作异常，及时响应同事报修。",
        "巡检并维护打印机，保障打印服务正常。",
        "规划与维护公司整体网线布局，兼顾功能性与美观。",
        "负责机房服务器的异常维护与故障处理。"
      ]
    },
    {
      name: "PLM 项目管理系统",
      description: "由业务人员发起开模、订单项目的管理系统。",
      responsibilities: [
        "利用内置设计器设计并优化大量项目流程。",
        "管理系统个人账号及权限分配。",
        "开发并维护系统内置的工作项目模块。",
        "管理新建项目上传的文档，设计高效的条件查询方式。",
        "处理系统操作中的各类异常。"
      ]
    },
    {
      name: "商城项目：唯有购",
      description: "B2C电商模式平台，支持商品发布、会员注册、购物车、下单支付及秒杀抢购。采用前后端分离及微服务架构。",
      techStack: ["SpringCloud", "SpringBoot", "Redis", "OAuth2.0", "RabbitMQ"],
      responsibilities: [
        "负责商品模块：包括商品分类、品牌、参数的录入、审核、上下架及逻辑删除。",
        "负责商品搜索模块：使用 Elasticsearch 为商品搜索提供支持。",
        "实现 SSO 单点登录，解决跨系统访问的重复登录问题。",
        "利用 Redis 缓存技术优化表现层与数据库交互，缓解高并发压力。"
      ]
    }
  ],
  selfEvaluation: [
    "我是一名具备五年工作经验的 IT 从业者，目前专注于向运维工程师方向发展。",
    "热爱技术，具备扎实的计算机基础与良好的学习能力，能够快速适应新技术与复杂环境。",
    "工作中注重细节，追求高效与稳定，善于团队协作与沟通。",
    "多次独立解决线上生产事故，保障系统的持续可用性。",
    "团队协作：积极承担任务，主动协调资源，推动项目落地，多次担任技术骨干获得认可。",
    "解决问题：擅长日志分析，定位故障根源，能在紧急情况下快速恢复服务。",
    "学习能力：始终保持热情，自学 Docker, Kubernetes, Zabbix 等运维技术并应用于实战。"
  ],
  awards: [
    "湖南云凌科技期间，因在《唯有购》项目中的突出贡献，被评为“年度最佳技术贡献奖”。",
    "厦门麦丰密封件期间，荣获“优秀员工”称号。"
  ],
  hobbies: "热爱篮球与跑步，坚持锻炼以保持良好的体能与心态；业务时间阅读技术书籍，参加线上技术社区分享，持续提升自我。"
};