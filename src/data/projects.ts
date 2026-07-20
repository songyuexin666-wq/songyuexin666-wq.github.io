export type Project = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  problem: string;
  solution: string;
  role: string;
  period: string;
  status: string;
  tags: string[];
  metric: string;
  metricLabel: string;
  color: 'coral' | 'teal' | 'blue';
  centralQuestion: string;
  researchMap: { label: string; detail: string }[];
  evidence?: {
    datasets: string[];
    baseline: string;
    metrics: { label: string; value: string; note: string }[];
    complexity: { label: string; value: string; note: string }[];
    ablations: string[];
    workflow: { label: string; detail: string }[];
    codeHref: string;
    codeLabel: string;
    paperStatus: string;
  };
  contributions: string[];
  innovations: string[];
  results: { label: string; value: string; note: string }[];
  reflection: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: 'video-generation-agent',
    title: '面向长视频生成的质量评估与闭环修正',
    kicker: '研究方向 / 视频生成 Agent',
    summary: '把一次性的“文本输入—视频输出”改造成规划、生成、评估、反馈与修正的闭环系统。',
    problem: '长视频生成中的问题通常不只发生在单个片段：角色会漂移，镜头会断裂，前后状态会冲突，低质量片段还会继续传播。仅靠更长的 prompt 或重复采样，很难定位错误来自哪里。',
    solution: '我将视频生成拆成 prompt rewriting、candidate take selection 和 final continuity review 三个环节，引入 QualityInspector 从多个候选片段中择优，并用视觉评估结果反向驱动局部修正。',
    role: '独立完成研究路线分析、问题拆解与实验设计构想',
    period: '2025.09 — 至今',
    status: '研究方向',
    tags: ['长视频生成', '多模态评估', '闭环优化'],
    metric: '03',
    metricLabel: '闭环环节',
    color: 'coral',
    centralQuestion: '当视频生成失败时，系统能否知道哪里错了、为什么错，以及应该修复哪一部分？',
    researchMap: [
      { label: 'PLAN', detail: '将用户意图拆成可执行的脚本、镜头与连续性约束' },
      { label: 'GENERATE', detail: '每个 shot 生成多个 candidate takes，而不是只接受第一次结果' },
      { label: 'INSPECT', detail: 'QualityInspector 检查语义、视觉、时序和跨镜头一致性' },
      { label: 'REPAIR', detail: '根据反馈重写 prompt、择优或局部重生成，形成闭环' }
    ],
    contributions: ['归纳长视频中的语义漂移、视觉不连续与低质量片段传播问题', '设计 baseline、ours 与 keyframe evaluation / programmatic override 消融对照', '围绕质量分、失败率、重试次数和人工偏好建立评测维度'],
    innovations: ['让 QualityInspector 参与多候选 take 的择优，而不是只在最终结果后打分', '将大模型判断与程序规则结合，形成可解释的双重约束', '把“发现—反馈—重写—提优”作为视频生成系统的核心闭环'],
    results: [
      { label: '评测', value: '04 维度', note: '质量 / 失败 / 重试 / 偏好' },
      { label: '流程', value: '03 环节', note: '重写 / 择优 / 复核' },
      { label: '文档', value: '12 页', note: '路线与相关工作分析' }
    ],
    reflection: '这项研究让我把关注点从“生成一段好看的视频”推进到“系统能否发现、解释和修复自己的失败”。下一步希望将状态账本、跨镜头一致性验证和局部重生成落成可运行原型。',
    links: []
  },
  {
    slug: 'environmental-standard-rag',
    title: '环保标准管理数字化系统',
    kicker: '国家重点项目 / RAG 系统',
    summary: '面向环保部门业务场景，构建集自动化治理、精准检索与可信问答于一体的数字化系统。',
    problem: '垂类环保标准文档数量多、格式复杂，普通大模型问答容易出现检索不准、答案无依据和难以追溯的问题。',
    solution: '基于 LangChain4j 与本地 Ollama 环境搭建 RAG 核心闭环，按业务场景动态切换微调模型与垂类知识库，并将思考过程展示与答案信源归因纳入系统输出。',
    role: '核心参与者：RAG 闭环、知识库检索与可信输出功能',
    period: '2025.10 — 至今',
    status: '进行中',
    tags: ['RAG', 'LangChain4j', '本地部署'],
    metric: '02',
    metricLabel: '可信机制',
    color: 'teal',
    centralQuestion: '如何让垂类知识问答不仅回答正确，还能说明答案来自哪里？',
    researchMap: [
      { label: 'PARSE', detail: '处理标准文档，建立可检索的垂类知识库' },
      { label: 'ROUTE', detail: '根据业务场景动态选择模型与知识库' },
      { label: 'RETRIEVE', detail: '检索与问题最相关的标准条款和上下文' },
      { label: 'CITE', detail: '展示思考过程与答案信源，支持结果回溯' }
    ],
    contributions: ['参与文档解析、知识库组织和场景化检索链路设计', '实现后端根据业务场景动态切换模型与垂类知识库', '开发思考过程展示与答案信源归因，增强回答的可验证性'],
    innovations: ['将检索增强从通用问答推进到环保标准的业务场景路由', '把答案与原始信源绑定，降低垂类问答中的不可追溯问题', '在本地模型环境完成从文档到问答结果的完整闭环'],
    results: [
      { label: '项目级别', value: '国家级', note: '重点项目' },
      { label: '核心链路', value: 'RAG', note: '检索增强生成' },
      { label: '部署方式', value: 'Local', note: 'Ollama 本地环境' }
    ],
    reflection: '这个项目让我更具体地理解了“大模型能回答”与“系统值得信任”之间的差别。后续需要继续完善检索评测、引用准确率和不同知识库之间的路由策略。',
    links: []
  },
  {
    slug: 'gm-detr',
    title: 'GM-DETR：红外与可见光多模态目标检测',
    kicker: '科研项目 / 项目负责人',
    summary: '面向复杂场景的 RGB-T 目标检测框架，通过质量感知、特征解耦和 Query 级软路由提升跨模态感知可靠性。',
    problem: '红外和可见光在低照、噪声与模态失调场景下各有优势。简单平均会丢失模态特有信息，也无法根据不同目标选择更可靠的模态。',
    solution: '在 RT-DETR 检测骨架上实现质量感知编码器、shared / complementary 表征解耦、Query 级软路由和困难 Query 选择性协作，并用独立 Baseline 与多组消融验证各模块作用。',
    role: '项目负责人：方法设计、核心模块实现、Baseline 与消融实验',
    period: '2025.07 — 至今',
    status: '代码实现与消融实验',
    tags: ['RGB-T 检测', 'RT-DETR', '软路由'],
    metric: '03',
    metricLabel: '核心创新',
    color: 'blue',
    centralQuestion: '模型能否先判断每个目标更需要哪种模态，再用有限的计算完成可靠检测？',
    researchMap: [
      { label: 'QUALITY', detail: '用质量感知机制抑制不可靠的局部模态响应' },
      { label: 'DECOUPLE', detail: '将共享结构与 RGB / IR 互补信息显式分开' },
      { label: 'ROUTE', detail: '在解码前为每个 Query 估计模态偏好' },
      { label: 'REFINE', detail: '对困难 Query 进行选择性跨模态协作与修正' }
    ],
    contributions: ['搭建双模态 RT-DETR Baseline，并明确简单平均融合的性能下界', '实现质量感知编码器、表征解耦、Query 软路由和 Hard-Query refinement', '组织 FLIR、M3FD、LLVIP 数据集配置与单模块 / 组合消融实验'],
    innovations: ['把模态可靠性处理放到编码器端，减少噪声特征进入共享表示', '将模态决策与表征学习拆开，按 Query 进行一次性偏好估计', '只对高价值困难 Query 触发跨模态协作，控制额外计算成本'],
    results: [
      { label: '数据集', value: '03', note: 'FLIR / M3FD / LLVIP' },
      { label: 'Baseline', value: 'RT-DETR', note: '双模态简单平均融合' },
      { label: '消融', value: '08', note: '单模块、组合与完整模型' }
    ],
    reflection: '这个项目让我从“把两种模态拼起来”推进到“让模型知道什么时候信任哪种模态”。下一步需要完成统一随机种子、多数据集复现实验，并补齐 FLOPs 与跨场景鲁棒性报告。',
    evidence: {
      datasets: ['FLIR ADAS', 'M3FD', 'LLVIP'],
      baseline: 'RT-DETR-style dual-modal minimal baseline：对 RGB 与 IR 特征做 0.5 × RGB + 0.5 × IR 的 Early Fusion。',
      metrics: [
        { label: 'mAP', value: '待补正式结果', note: '当前仓库已具备评测脚本与日志结构' },
        { label: 'AP50 / AP75', value: '待补正式结果', note: '按统一测试协议记录' },
        { label: '模态输入', value: 'RGB + IR', note: '双模态检测' }
      ],
      complexity: [
        { label: '参数量', value: '待补', note: '需要从最终 checkpoint 统一统计' },
        { label: 'FLOPs', value: '待补', note: '仓库脚本支持按输入分辨率计算' },
        { label: '额外开销', value: '约 +5%', note: '文档中的编码器开销估计，需以最终配置复核' }
      ],
      ablations: ['Baseline', 'Representation decoupling', 'Soft routing', 'Hard-Query refinement', 'I + II', 'I + III', 'II + III', 'Full model'],
      workflow: [
        { label: '论文拆解', detail: '对照 RT-DETR 主干、模态融合位置和 Query 选择逻辑，明确论文创新边界。' },
        { label: 'Baseline 复现', detail: '实现 RGB / IR 简单平均融合的最小基线，建立可比较的性能下界。' },
        { label: '核心实现', detail: '独立接入质量感知编码器、表征解耦、软路由和 Hard-Query refinement。' },
        { label: '消融复盘', detail: '运行单模块、两两组合和完整模型，分析每个设计对结果的实际贡献。' }
      ],
      codeHref: 'https://github.com/songyuexin666-wq/',
      codeLabel: 'GitHub 主页 / GM-DETR 代码待挂具体仓库',
      paperStatus: '论文材料整理中，作者顺序与投稿状态待补充'
    },
    links: []
  },
  {
    slug: 'spectral-detr',
    title: 'Spectral-DETR：复杂退化场景下的鲁棒目标检测',
    kicker: '科研项目 / RF-DETR 改进',
    summary: '面向粉尘、模糊、低照等严重退化成像场景，通过频域特征净化、Query 对比去噪和定位不确定性估计提升检测鲁棒性。',
    problem: '矿井低照度、噪声与目标尺度小会同时造成漏检和误检，单纯增加网络深度无法稳定解决跨场景泛化问题。',
    solution: '基于 RF-DETR 实现 FAFD 频域特征解耦、QCD Query 对比去噪与 LUE 定位不确定性估计，并通过 Baseline、单模块和完整模型进行消融。',
    role: '项目负责人：模型改进、训练脚本、实验分析与论文撰写',
    period: '2024.09 — 至今',
    status: 'SCI 一作投稿',
    tags: ['RF-DETR', '频域净化', '不确定性估计'],
    metric: '57.9%',
    metricLabel: 'test mAP@50:95',
    color: 'coral',
    centralQuestion: '在昏暗、噪声和小目标同时存在的矿井环境中，怎样让感知模型保持稳定？',
    researchMap: [
      { label: 'PURIFY', detail: 'FAFD 用频域门控抑制噪声频段并保留结构语义' },
      { label: 'DENoise', detail: 'QCD 用跨层 Query 对比学习提升前景背景可分性' },
      { label: 'UNCERTAINTY', detail: 'LUE 为每个框预测定位均值与方差' },
      { label: 'VERIFY', detail: '用退化桶和多模型对比验证鲁棒性与可靠性' }
    ],
    contributions: ['负责 RF-DETR 训练脚本与配置化实验流程，统一 Baseline、FAFD、QCD、LUE 组合', '实现频域特征净化、Query 对比去噪和定位不确定性估计模块', '整理 Mine-Objects、ScienceDB、ExDark 等场景的指标与退化桶分析'],
    innovations: ['不依赖独立图像增强模块，直接在检测器内部处理退化特征', '训练阶段使用 Query 对比去噪，推理阶段不增加额外分支', '把检测结果与每个框的可靠性信号关联，支持安全场景复核'],
    results: [
      { label: 'mAP@50:95', value: '57.9%', note: 'test / full model' },
      { label: 'AP50 / AP75', value: '85.0 / 61.5', note: 'test / full model' },
      { label: '参数量', value: '33.05M', note: 'full model' }
    ],
    reflection: '这个项目让我认识到，复杂场景视觉研究不能只看单一 mAP。下一步需要补齐统一输入分辨率下的 FLOPs、多随机种子结果和各消融的完整表格，让鲁棒性结论更可复现。',
    evidence: {
      datasets: ['Mine-Objects', 'ScienceDB', 'ExDark'],
      baseline: 'RF-DETR 基线，关闭 FAFD、QCD、LUE，仅保留标准检测训练流程。',
      metrics: [
        { label: 'mAP', value: '57.9%', note: 'mAP@50:95 / test / full model' },
        { label: 'AP50', value: '85.0%', note: 'AP@50 / test / full model' },
        { label: 'AP75', value: '61.5%', note: 'AP@75 / test / full model' }
      ],
      complexity: [
        { label: '参数量', value: '33.05M', note: 'full model；Baseline 32.17M' },
        { label: 'FLOPs', value: '待补测', note: 'train_mine.py 支持按输入分辨率自动计算' },
        { label: '输入', value: '560 × 560', note: 'README 中记录的实时性配置' }
      ],
      ablations: ['RF-DETR Baseline', 'FAFD only', 'QCD only', 'LUE only', 'FAFD + QCD', 'FAFD + LUE', 'QCD + LUE', 'FAFD + QCD + LUE'],
      workflow: [
        { label: '数据准备', detail: '统一 COCO 标注、训练验证划分和退化场景配置，建立可重复的数据入口。' },
        { label: 'Baseline', detail: '先复现 RF-DETR 基线，再固定输入分辨率、训练协议和评测口径。' },
        { label: '方法改进', detail: '逐步实现 FAFD、QCD、LUE，保证每个模块都可独立开关和单独评估。' },
        { label: '结果分析', detail: '记录 mAP、AP50、AP75、参数量、退化桶和不确定性指标，形成论文表格。' }
      ],
      codeHref: 'https://github.com/songyuexin666-wq/',
      codeLabel: 'GitHub 主页 / RF-DETR 代码待挂具体仓库',
      paperStatus: 'SCI 一作投稿，具体期刊与当前审稿状态待补充'
    },
    links: []
  },
  {
    slug: 'infrared-visible-detection',
    title: '红外与可见光融合的目标检测机制',
    kicker: '研究项目 / Deformable DETR',
    summary: '在 FLIR、M3FD 与 LLVIP 数据集上探索实例感知动态计算与可微查询路由。',
    problem: '红外与可见光在信息密度、噪声分布和目标显著性上差异明显，固定的融合和查询策略难以适应不同实例与场景。',
    solution: '基于 Deformable DETR 架构，引入实例感知动态计算和可微查询路由，让模型根据目标与模态特征动态分配计算和跨模态信息。',
    role: '项目负责人：方法设计、模型实现与多数据集实验',
    period: '2025.07 — 至今',
    status: '论文准备中',
    tags: ['Deformable DETR', '动态计算', '可微路由'],
    metric: '03',
    metricLabel: '公开数据集',
    color: 'teal',
    centralQuestion: '不同实例需要的模态信息不同，模型能否动态决定该融合什么、计算多少？',
    researchMap: [
      { label: 'INPUT', detail: '在 FLIR、M3FD 与 LLVIP 上统一实验设置' },
      { label: 'DEFORM', detail: '以 Deformable DETR 建立可变形特征交互' },
      { label: 'ROUTE', detail: '通过可微查询路由选择跨模态信息' },
      { label: 'COMPARE', detail: '多轮对比与消融，观察不同实例的收益' }
    ],
    contributions: ['完成 FLIR、M3FD 与 LLVIP 数据集的实验设置与对比分析', '设计实例感知动态计算与可微查询路由机制', '进行多轮实验，结果接近 SOTA 水平并整理一区期刊投稿材料'],
    innovations: ['根据实例差异动态决定跨模态特征交互方式', '将查询路由变成可学习、可微的选择过程', '用统一方法处理不同数据集中的模态互补与信息冗余'],
    results: [
      { label: '数据集', value: '03', note: 'FLIR / M3FD / LLVIP' },
      { label: '架构', value: 'DETR', note: 'Deformable DETR' },
      { label: '目标', value: 'Top', note: '一区期刊投稿' }
    ],
    reflection: '这个方向让我继续思考“融合越多是否越好”。更有效的多模态系统应该学会判断什么时候需要另一种模态，以及为哪个实例分配更多计算。',
    links: []
  }
];

export const featuredProjects = ['gm-detr', 'spectral-detr', 'video-generation-agent']
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is Project => Boolean(project));
