import { useState } from 'react'

interface DocSection {
  id: string
  icon: string
  title: string
  subtitle: string
  color: string
  bgColor: string
  borderColor: string
  items: string[]
}

const docSections: DocSection[] = [
  {
    id: 'overview',
    icon: '🏛️',
    title: '项目总览',
    subtitle: '00_项目总览.md',
    color: 'text-indigo-300',
    bgColor: 'bg-indigo-950/40',
    borderColor: 'border-indigo-500/30',
    items: [
      '产品定位：AI驱动的网文创作操作系统',
      '核心哲学：作者负责灵魂，AI负责执行',
      '五大设计原则：零摩擦、AI恰到好处、永不空白、流动规划、情绪化体验',
      '支持短篇（1万字）到超长篇连载（500万字+）',
      '自适应模式：新手/成长/专业/大师四档',
      '完整版本规划：v0.1 MVP → v1.0 完整版',
    ],
  },
  {
    id: 'prd',
    icon: '📋',
    title: '产品需求文档',
    subtitle: '01_产品需求文档(PRD).md',
    color: 'text-emerald-300',
    bgColor: 'bg-emerald-950/40',
    borderColor: 'border-emerald-500/30',
    items: [
      '三类用户画像：新手/成长期/专业连载作者',
      '完整用户旅程：创意孵化→世界构建→角色→大纲→创作',
      '连载日常工作流设计',
      '13个功能模块的详细需求（F-XX-XXX编号规范）',
      '性能/可靠性/安全性非功能需求',
      'UI/UX规范：Notion风格+完整快捷键体系',
    ],
  },
  {
    id: 'arch',
    icon: '⚙️',
    title: '技术架构文档',
    subtitle: '02_技术架构文档.md',
    color: 'text-blue-300',
    bgColor: 'bg-blue-950/40',
    borderColor: 'border-blue-500/30',
    items: [
      '技术栈：Tauri 2.0 + React 18 + Rust后端',
      '数据存储：SQLite + LanceDB向量数据库',
      '完整系统架构图（前端→IPC→Rust→存储→云端AI）',
      'React前端目录结构（pages/components/stores/hooks/services）',
      'Rust后端目录结构（commands/db/ai/skill/memory/context）',
      'AI网关设计：模型路由器 + 统一接口 + 流式输出',
      '技能引擎：YAML解析 + DAG调度 + 并行执行',
      '数据流：幽灵续写/记忆提取/技能执行 三大核心流程',
    ],
  },
  {
    id: 'db',
    icon: '🗄️',
    title: '数据库设计文档',
    subtitle: '03_数据库设计文档.md',
    color: 'text-orange-300',
    bgColor: 'bg-orange-950/40',
    borderColor: 'border-orange-500/30',
    items: [
      'SQLite完整Schema（17张核心表）',
      '项目/卷/章节/场景/内容 五层结构',
      '角色表 + 角色关系表（含关系演变历史）',
      '世界观条目 + 时间线事件表',
      '伏笔追踪表 + 节拍规划表 + 章末钩子表',
      '记忆系统表 + 分层摘要表（L1-L4）',
      'LanceDB向量集合设计（memories/summaries/materials/contents）',
      '混合检索：RRF算法融合向量检索和FTS5全文检索',
      '完整索引策略 + FTS5全文搜索虚拟表',
    ],
  },
  {
    id: 'modules',
    icon: '🧩',
    title: '模块详细设计',
    subtitle: '04_模块详细设计/',
    color: 'text-purple-300',
    bgColor: 'bg-purple-950/40',
    borderColor: 'border-purple-500/30',
    items: [
      '规划系统：八层规划体系 + 占位符 + 反向提取 + 漂移追踪',
      '场景卡完整结构（时空/目标/节拍/伏笔/钩子）',
      '节拍类型库（12种）+ 网文专属节拍体系',
      '伏笔生命周期管理 + 热力图可视化',
      '章末钩子类型库（4大类/12小类）',
      'TipTap编辑器深度定制（场景节点/段落识别/智能标注）',
      '幽灵续写完整实现（防抖/流式/接受/拒绝/学习）',
      'AI教练三模式：守护者/建议者/协作者',
      '实时分析HUD + 作者风格建模 + 读者体验模拟',
      '新手作者专属：对话式向导 + 学习解释系统',
    ],
  },
  {
    id: 'skills',
    icon: '🧠',
    title: 'Skills技能规范',
    subtitle: '05_Skills技能规范文档.md',
    color: 'text-rose-300',
    bgColor: 'bg-rose-950/40',
    borderColor: 'border-rose-500/30',
    items: [
      'Skills本质：可执行的智能工作流（非提示词）',
      '技能包文件结构：manifest.yaml + prompts/*.md + scripts/*.js + schemas/ + templates/',
      'manifest.yaml完整规范：元信息/权限声明/输入参数/工作流/输出/触发器',
      '6种步骤类型：llm/script/system_action/user_interaction/parallel/condition/loop',
      '变量引用语法和模板系统',
      '31个系统内置工具（记忆/角色/规划/伏笔/世界观/编辑器/资料库）',
      '15个内置核心技能包（创意/角色/写作/分析/资料类）',
      '技能执行引擎：DAG调度 + 并行执行 + 错误重试',
      'JavaScript提示词文件规范（Handlebars模板语法）',
    ],
  },
  {
    id: 'ai',
    icon: '🤖',
    title: 'AI模型接入文档',
    subtitle: '06_AI模型接入文档.md',
    color: 'text-cyan-300',
    bgColor: 'bg-cyan-950/40',
    borderColor: 'border-cyan-500/30',
    items: [
      '支持20+国内主流模型（通义/DeepSeek/Kimi/豆包/GLM/MiniMax/文心/百川/零一）',
      '默认模型路由规则（7种任务类型自动路由）',
      '各提供商API详细接入规范（URL/请求格式/特殊字段）',
      'DeepSeek R1思维链（reasoning_content）处理',
      'Kimi文件上传API（用于拆书长文本分析）',
      '豆包endpoint_id机制说明',
      'MiniMax非标准格式适配',
      '文心一言Access Token刷新机制',
      'Rust统一AI网关实现（trait + 路由 + 流式 + 重试）',
      'Token估算算法 + 费用估算 + 预算控制',
    ],
  },
  {
    id: 'devplan',
    icon: '🗺️',
    title: '开发阶段规划',
    subtitle: '08_开发阶段规划.md',
    color: 'text-yellow-300',
    bgColor: 'bg-yellow-950/40',
    borderColor: 'border-yellow-500/30',
    items: [
      'v0.1 地基：TipTap编辑器 + SQLite + 基础AI对话',
      'v0.2 心跳：幽灵续写 + 场景节点 + AI教练守护者模式',
      'v0.3 骨架：完整规划系统 + 伏笔追踪',
      'v0.4 神经：记忆系统 + LanceDB向量检索',
      'v0.5 技能：技能引擎 + 技能市场 + 内置技能包',
      'v0.6 眼睛：可视化系统（关系图/六芒星/故事线/情绪曲线）',
      'v0.7 资料：拆书工具 + 爬虫 + RAG检索',
      'v0.8 完整：AI教练完整版 + 连载管理',
      'v1.0 发布：性能优化 + 新手引导 + 全体验打磨',
      '10个里程碑验收标准',
    ],
  },
]

const corePhilosophy = [
  { icon: '👤', label: '作者负责', desc: '灵魂·决策·风格·核心创意·最终把关', color: 'text-amber-400' },
  { icon: '🤝', label: '协作区', desc: '情节转折·角色动机·伏笔设计·章末钩子', color: 'text-indigo-400' },
  { icon: '🤖', label: 'AI负责', desc: '执行·分析·记忆·建议·填充细节', color: 'text-emerald-400' },
]

const techStack = [
  { layer: '桌面框架', tech: 'Tauri 2.0', note: 'Rust驱动，性能极佳' },
  { layer: '前端', tech: 'React 18 + TypeScript', note: 'Vite构建，Tailwind样式' },
  { layer: '编辑器', tech: 'TipTap 2', note: '基于ProseMirror，深度定制' },
  { layer: '状态管理', tech: 'Zustand + Jotai', note: '全局 + 原子状态分层' },
  { layer: '可视化', tech: 'React Flow + ECharts + AntV X6', note: '关系图/图表/思维导图' },
  { layer: '后端', tech: 'Rust（Tauri Commands）', note: '1-3ms响应，30-80MB内存' },
  { layer: '数据库', tech: 'SQLite + LanceDB', note: '结构化 + 向量存储' },
  { layer: 'AI接入', tech: '国内20+模型', note: 'HTTP直调，模型路由' },
]

const moduleList = [
  { name: '💡 创意工坊', desc: '脑洞讨论室·情节推演·灵感板' },
  { name: '📋 规划系统', desc: '八层规划·场景卡·伏笔·钩子' },
  { name: '✍️ 创作中心', desc: 'TipTap编辑器·幽灵续写·专注模式' },
  { name: '🎓 AI教练', desc: '守护者·建议者·协作者三模式' },
  { name: '📖 世界圣经', desc: '角色·世界观·六芒星·沙盒' },
  { name: '🗺️ 可视化', desc: '关系图·六芒星·故事线·情绪曲线' },
  { name: '🧬 记忆系统', desc: 'L0-L5分层摘要·向量检索·冲突检测' },
  { name: '🧩 技能系统', desc: '技能包·执行引擎·市场·编辑器' },
  { name: '📂 资料库', desc: '拆书·爬虫·RAG语义检索' },
  { name: '🔗 跨对话', desc: '知识总线·对话快照·冲突仲裁' },
  { name: '📡 连载管理', desc: '存稿·更新日历·发布管理' },
  { name: '⚙️ 系统设置', desc: '模型配置·路由规则·Token监控' },
]

export default function App() {
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [showMatrix, setShowMatrix] = useState(false)

  return (
    <div className="min-h-screen bg-[#0F1117] text-gray-100 font-sans">
      {/* 背景装饰 */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-3xl" />
        <div className="absolute top-[40%] left-[40%] w-[400px] h-[400px] bg-emerald-600/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-12">
        
        {/* 标题区 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-sm mb-6">
            <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" />
            开发文档总览 · v1.0
          </div>
          
          <h1 className="text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              墨笔 MoBi
            </span>
          </h1>
          
          <p className="text-2xl text-gray-300 mb-3 font-light">
            AI驱动的网文创作操作系统
          </p>
          
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
            让每一个有故事想说的人，都能创作出优秀的网文作品。<br />
            不是用AI替代作者，而是让作者的每一个创意都能得到完美的执行。
          </p>
          
          <div className="flex items-center justify-center gap-8 mt-8 text-sm text-gray-500">
            <span>📄 8个核心文档</span>
            <span>·</span>
            <span>🧩 13个功能模块</span>
            <span>·</span>
            <span>🗄️ 17张数据库表</span>
            <span>·</span>
            <span>🤖 20+国内AI模型</span>
          </div>
        </div>

        {/* 核心哲学 */}
        <div className="mb-16">
          <h2 className="text-lg font-semibold text-gray-400 text-center mb-6 uppercase tracking-widest">
            核心设计哲学
          </h2>
          <div className="grid grid-cols-3 gap-4">
            {corePhilosophy.map((item) => (
              <div key={item.label} className="bg-white/3 border border-white/8 rounded-2xl p-6 text-center">
                <div className="text-4xl mb-3">{item.icon}</div>
                <div className={`text-lg font-semibold mb-2 ${item.color}`}>{item.label}</div>
                <div className="text-sm text-gray-500 leading-relaxed">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 文档导航 */}
        <div className="mb-16">
          <h2 className="text-lg font-semibold text-gray-400 text-center mb-8 uppercase tracking-widest">
            文档体系
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {docSections.map((section) => (
              <div
                key={section.id}
                className={`${section.bgColor} border ${section.borderColor} rounded-2xl p-6 
                           cursor-pointer transition-all duration-200 hover:scale-[1.01] hover:shadow-lg`}
                onClick={() => setActiveSection(activeSection === section.id ? null : section.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{section.icon}</span>
                    <div>
                      <h3 className={`font-semibold text-lg ${section.color}`}>{section.title}</h3>
                      <code className="text-xs text-gray-600 font-mono">{section.subtitle}</code>
                    </div>
                  </div>
                  <span className="text-gray-600 text-lg transition-transform duration-200"
                    style={{ transform: activeSection === section.id ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                    ▾
                  </span>
                </div>
                
                {activeSection === section.id && (
                  <ul className="mt-4 space-y-2 border-t border-white/5 pt-4">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                        <span className={`mt-0.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${section.color.replace('text', 'bg')}`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 功能模块矩阵 */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-400 uppercase tracking-widest">
              完整功能模块
            </h2>
            <button
              onClick={() => setShowMatrix(!showMatrix)}
              className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              {showMatrix ? '收起' : '展开查看'} →
            </button>
          </div>
          
          {showMatrix ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {moduleList.map((mod) => (
                <div key={mod.name} className="bg-white/3 border border-white/8 rounded-xl p-4">
                  <div className="font-medium text-sm text-gray-200 mb-1">{mod.name}</div>
                  <div className="text-xs text-gray-500">{mod.desc}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {moduleList.map((mod) => (
                <span key={mod.name} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm text-gray-400">
                  {mod.name}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* 技术栈 */}
        <div className="mb-16">
          <h2 className="text-lg font-semibold text-gray-400 text-center mb-6 uppercase tracking-widest">
            技术栈
          </h2>
          <div className="bg-white/2 border border-white/8 rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/8">
                  <th className="text-left px-6 py-3 text-sm text-gray-500 font-medium w-1/4">层级</th>
                  <th className="text-left px-6 py-3 text-sm text-gray-500 font-medium w-2/5">技术选型</th>
                  <th className="text-left px-6 py-3 text-sm text-gray-500 font-medium">说明</th>
                </tr>
              </thead>
              <tbody>
                {techStack.map((row, i) => (
                  <tr key={row.layer} className={i % 2 === 0 ? 'bg-white/1' : ''}>
                    <td className="px-6 py-3 text-sm text-gray-500">{row.layer}</td>
                    <td className="px-6 py-3">
                      <code className="text-sm text-indigo-400 font-mono">{row.tech}</code>
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-500">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 开发路线图 */}
        <div className="mb-16">
          <h2 className="text-lg font-semibold text-gray-400 text-center mb-8 uppercase tracking-widest">
            开发路线图
          </h2>
          <div className="relative">
            {/* 连接线 */}
            <div className="absolute top-5 left-[10%] right-[10%] h-px bg-gradient-to-r from-indigo-500/0 via-indigo-500/50 to-indigo-500/0" />
            
            <div className="grid grid-cols-5 gap-2 md:grid-cols-10">
              {[
                { ver: 'v0.1', name: '地基', icon: '🏗️', done: true },
                { ver: 'v0.2', name: '心跳', icon: '💓', done: false },
                { ver: 'v0.3', name: '骨架', icon: '🦴', done: false },
                { ver: 'v0.4', name: '神经', icon: '🧬', done: false },
                { ver: 'v0.5', name: '技能', icon: '⚡', done: false },
                { ver: 'v0.6', name: '眼睛', icon: '👁️', done: false },
                { ver: 'v0.7', name: '资料', icon: '📚', done: false },
                { ver: 'v0.8', name: '完整', icon: '🎓', done: false },
                { ver: 'v0.9', name: '精修', icon: '✨', done: false },
                { ver: 'v1.0', name: '发布', icon: '🚀', done: false },
              ].map((phase) => (
                <div key={phase.ver} className="flex flex-col items-center gap-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg
                                  border-2 ${phase.done 
                                    ? 'bg-indigo-600 border-indigo-400' 
                                    : 'bg-white/5 border-white/15'}`}>
                    {phase.icon}
                  </div>
                  <div className="text-center">
                    <div className={`text-xs font-mono font-bold ${phase.done ? 'text-indigo-400' : 'text-gray-600'}`}>
                      {phase.ver}
                    </div>
                    <div className="text-xs text-gray-600">{phase.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills技能系统亮点 */}
        <div className="mb-16">
          <h2 className="text-lg font-semibold text-gray-400 text-center mb-6 uppercase tracking-widest">
            Skills技能系统 — 核心亮点
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-rose-950/30 border border-rose-500/20 rounded-2xl p-6">
              <div className="text-rose-400 text-xl mb-3">📦 技能包结构</div>
              <pre className="text-xs text-gray-400 font-mono leading-relaxed">
{`skill_package/
├── manifest.yaml   # 工作流定义
├── prompts/*.md    # 提示词模板
├── scripts/*.js    # JS运行脚本
├── schemas/*.json  # 数据结构
└── templates/*.md  # 输出模板`}
              </pre>
            </div>
            <div className="bg-rose-950/30 border border-rose-500/20 rounded-2xl p-6">
              <div className="text-rose-400 text-xl mb-3">⚡ 执行引擎</div>
              <ul className="text-sm text-gray-400 space-y-2">
                <li>• DAG有向无环图任务调度</li>
                <li>• 并行步骤同时执行</li>
                <li>• 条件分支 + 循环支持</li>
                <li>• 用户交互步骤（选择/确认）</li>
                <li>• 流式AI输出实时展示</li>
                <li>• 错误重试 + 模型降级</li>
              </ul>
            </div>
            <div className="bg-rose-950/30 border border-rose-500/20 rounded-2xl p-6">
              <div className="text-rose-400 text-xl mb-3">🔧 系统工具</div>
              <ul className="text-sm text-gray-400 space-y-2">
                <li>• memory.search / write</li>
                <li>• characters.get / update</li>
                <li>• planning.get_chapter</li>
                <li>• foreshadowing.create / list</li>
                <li>• world.search / create</li>
                <li>• editor.get_content / insert</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 文档文件列表 */}
        <div className="mb-16">
          <h2 className="text-lg font-semibold text-gray-400 text-center mb-6 uppercase tracking-widest">
            文档文件索引
          </h2>
          <div className="bg-white/2 border border-white/8 rounded-2xl p-6 font-mono text-sm">
            <div className="text-gray-500 mb-4">docs/</div>
            {[
              { path: '├── 00_项目总览.md', desc: '产品定位、哲学、模块总览、版本规划' },
              { path: '├── 01_产品需求文档(PRD).md', desc: '用户画像、功能需求、非功能需求、UI/UX规范' },
              { path: '├── 02_技术架构文档.md', desc: '技术栈选型、系统架构图、前后端设计、数据流' },
              { path: '├── 03_数据库设计文档.md', desc: 'SQLite完整Schema、LanceDB向量集合、检索策略' },
              { path: '├── 04_模块详细设计/', desc: '' },
              { path: '│   ├── 04_03_规划系统模块.md', desc: '八层规划、场景卡、节拍、伏笔、钩子' },
              { path: '│   ├── 04_04_创作中心模块.md', desc: '编辑器、幽灵续写、专注模式、存稿管理' },
              { path: '│   └── 04_05_AI教练系统模块.md', desc: '三模式、HUD、风格建模、读者模拟' },
              { path: '├── 05_Skills技能规范文档.md', desc: '技能包规范、manifest规范、工具列表、内置技能' },
              { path: '├── 06_AI模型接入文档.md', desc: '20+模型接入、路由规则、Rust实现、成本控制' },
              { path: '└── 08_开发阶段规划.md', desc: '10个开发阶段、里程碑验收、技术债务预防' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 py-1.5 hover:bg-white/3 px-2 rounded transition-colors">
                <span className="text-gray-600 flex-shrink-0">{item.path}</span>
                {item.desc && <span className="text-gray-600 text-xs mt-0.5">← {item.desc}</span>}
              </div>
            ))}
          </div>
        </div>

        {/* 底部 */}
        <div className="text-center text-gray-600 text-sm border-t border-white/5 pt-8">
          <p className="mb-2">
            <span className="text-indigo-500">墨笔 MoBi</span> · AI网文创作操作系统 · 开发文档 v1.0
          </p>
          <p>
            经过4轮深度讨论 · 覆盖从新手到超长篇连载的全谱系需求
          </p>
        </div>
      </div>
    </div>
  )
}
