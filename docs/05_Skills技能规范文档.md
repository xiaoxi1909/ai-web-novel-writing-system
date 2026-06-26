# Skills技能规范文档

> 产品：墨笔 MoBi  
> 版本：v1.0  
> 状态：正式版

---

## 一、Skills技能概述

### 1.1 技能的本质

Skills（技能）是**可执行的智能工作流（Executable Intelligent Workflow）**。

技能不是：
- ❌ 简单的提示词（Prompt）
- ❌ 固定的模板
- ❌ 单次AI调用

技能是：
- ✅ 多步骤的智能流程
- ✅ 可以调用多个AI模型
- ✅ 可以读写系统数据（记忆/角色/规划等）
- ✅ 可以包含条件分支和并行执行
- ✅ 可以执行JavaScript脚本
- ✅ 可以与用户进行交互（选择/确认）
- ✅ 有版本管理和权限控制

### 1.2 技能的来源

```
1. 技能市场（推荐）
   └── 社区创建并分享的技能包
   └── 官方维护的标准技能包

2. 用户自创
   └── 可视化流程编辑器（低代码）
   └── 直接编写YAML（高级用户）
   └── AI辅助生成（描述需求→自动生成）

3. 从对话中提取
   └── "这个对话流程很好用，保存为技能"
   └── 自动识别可复用的对话模式
```

---

## 二、技能包文件结构

```
skill_package/
├── manifest.yaml              # ★ 核心：技能元信息和工作流定义
├── README.md                  # 技能说明文档（给用户看的）
├── CHANGELOG.md               # 版本更新记录
│
├── prompts/                   # 提示词模板目录（.md文件）
│   ├── step1_analyze.md       # 每个步骤一个文件，支持变量插值
│   ├── step2_generate.md
│   └── step3_evaluate.md
│
├── scripts/                   # JavaScript运行脚本
│   ├── pre_process.js         # 前处理：数据准备、格式转换
│   ├── post_process.js        # 后处理：结果整合、格式化
│   └── validators.js          # 输入验证脚本
│
├── schemas/                   # 数据结构定义
│   ├── input.json             # 输入参数JSON Schema
│   └── output.json            # 输出格式JSON Schema
│
├── templates/                 # 输出展示模板
│   ├── result_card.md         # 结果卡片模板（Markdown）
│   └── detail_view.md         # 详情展示模板
│
├── tests/                     # 测试用例
│   ├── test_cases.json        # 测试输入和期望输出
│   └── fixtures/              # 测试用的固定数据
│
└── assets/                    # 静态资源
    ├── icon.svg               # 技能图标（必须是SVG）
    └── preview.png            # 预览截图
```

---

## 三、manifest.yaml 完整规范

```yaml
# ============================================================
# 元信息（Metadata）
# ============================================================
id: "com.mobi.plot-twist-designer"     # 唯一ID，格式：{domain}.{name}
name: "情节转折设计师"                  # 显示名称
version: "1.2.0"                        # 语义化版本号
min_app_version: "0.5.0"               # 最低支持的应用版本
author: "MoBi官方"                      # 作者名
author_email: "author@example.com"     # 联系邮箱（可选）
license: "MIT"                          # 开源协议
homepage: "https://github.com/..."     # 主页链接
support_url: "https://..."             # 支持链接

# 分类和标签
category:
  - "创意"
  - "情节设计"
tags: ["转折", "爽点", "情节", "高潮", "惊喜"]
icon: "assets/icon.svg"

# ============================================================
# 能力声明（Capabilities）- 权限系统
# ============================================================
# 技能只能使用声明过的能力，超出声明的调用会被拒绝
capabilities:
  # 读取权限
  read:
    - memory           # 读取记忆系统
    - characters       # 读取角色信息
    - worldbuilding    # 读取世界观设定
    - chapters         # 读取章节信息
    - planning         # 读取规划信息
    - foreshadowing    # 读取伏笔信息
    - editor_content   # 读取当前编辑器内容
    - materials        # 读取资料库
    
  # 写入权限
  write:
    - memory           # 写入记忆系统
    - planning         # 修改/建议规划
    - foreshadowing    # 创建/更新伏笔
    - characters       # 更新角色信息
    - worldbuilding    # 更新世界观
    
  # 其他权限
  llm_calls: true      # 是否允许调用LLM
  network: false       # 是否需要访问网络（false=更安全）
  file_system: false   # 是否需要读写文件系统
  editor_insert: true  # 是否允许向编辑器插入内容

# ============================================================
# 输入参数定义（Inputs）
# ============================================================
inputs:
  # 参数1：自动获取的参数
  - id: current_plot
    label: "当前情节状态"
    description: "当前故事的情节摘要，用于分析转折点"
    type: text                         # text/number/boolean/select/multi_select/chapter_ref/character_ref/scene_ref
    source: auto                       # auto=自动从系统获取, manual=用户手动输入, hybrid=优先auto可手动覆盖
    auto_source: "memory.recent_plot_summary"  # 自动获取的数据源
    required: true
    
  - id: target_chapter
    label: "目标章节"
    description: "在哪个章节实现这个转折"
    type: chapter_ref
    source: auto
    auto_source: "editor.current_chapter"
    required: true
    
  # 参数2：用户选择的参数
  - id: twist_intensity
    label: "转折强度"
    type: select
    options:
      - value: "gentle"
        label: "温和"
        description: "情节方向小幅调整，读者感觉自然"
      - value: "medium"
        label: "中等"
        description: "明显的情节转向，制造惊喜"
      - value: "strong"
        label: "强烈"
        description: "重大情节反转，颠覆读者预期"
      - value: "destructive"
        label: "颠覆性"
        description: "彻底推翻某个核心预设"
    default: "medium"
    source: manual
    
  # 参数3：可选的用户输入
  - id: constraints
    label: "必须保留的元素"
    description: "这些元素在转折后必须保持不变（如：主角不能死亡）"
    type: text
    source: manual
    required: false
    placeholder: "例如：主角不能受伤，张三必须在场"
    
  - id: involved_characters
    label: "涉及的角色"
    type: multi_select
    source: hybrid
    auto_source: "characters.active_in_chapter"
    required: false

# ============================================================
# 工作流定义（Workflow）
# ============================================================
workflow:

  # ── 步骤1：并行分析（两个子任务同时执行）──
  - id: step_analyze
    name: "深度分析当前故事状态"
    type: parallel                     # 并行执行
    steps:
    
      # 子步骤1a：情节分析
      - id: analyze_plot
        name: "情节状态分析"
        type: llm
        model_preference: "deepseek-r1"  # 首选推理型模型
        model_fallback: "qwen-max"        # 降级模型
        prompt_file: "prompts/step1_analyze_plot.md"  # 提示词文件
        inputs:
          current_plot: "{{inputs.current_plot}}"
          target_chapter: "{{inputs.target_chapter}}"
        # 自动注入的上下文
        context_inject:
          - source: "foreshadowing.list_active"    # 活跃伏笔列表
            as: "active_foreshadowings"
          - source: "planning.get_arc"             # 当前故事弧
            as: "current_arc"
        output: plot_analysis
        stream: false                    # 不需要流式（中间步骤）
        timeout_seconds: 30
        
      # 子步骤1b：角色分析
      - id: analyze_characters
        name: "角色状态分析"
        type: llm
        model_preference: "deepseek-r1"
        prompt_file: "prompts/step1_analyze_chars.md"
        inputs:
          current_plot: "{{inputs.current_plot}}"
          involved_characters: "{{inputs.involved_characters}}"
        context_inject:
          - source: "characters.get_multiple"
            params: { ids: "{{inputs.involved_characters}}" }
            as: "character_details"
        output: char_analysis
        stream: false
        timeout_seconds: 30

  # ── 步骤2：生成转折方案 ──
  - id: step_generate
    name: "生成转折方案"
    type: llm
    depends_on:                        # 依赖步骤1完成
      - step_analyze
    model_preference: "qwen-max"       # 创意型模型
    model_fallback: "doubao-pro"
    prompt_file: "prompts/step2_generate.md"
    inputs:
      plot_analysis: "{{step_analyze.analyze_plot.output}}"
      char_analysis: "{{step_analyze.analyze_characters.output}}"
      twist_intensity: "{{inputs.twist_intensity}}"
      constraints: "{{inputs.constraints}}"
    output: raw_twists
    stream: false
    timeout_seconds: 60

  # ── 步骤3：脚本后处理 ──
  - id: step_process
    name: "格式化处理"
    type: script
    depends_on:
      - step_generate
    script_file: "scripts/post_process.js"
    # 脚本入口函数：exports.run = async (inputs, context) => { ... }
    inputs:
      raw_twists: "{{step_generate.output}}"
    output: processed_twists

  # ── 步骤4：用户交互（等待用户选择）──
  - id: step_user_select
    name: "选择转折方案"
    type: user_interaction
    depends_on:
      - step_process
    interaction_type: card_select      # card_select/confirm/text_input/rating
    
    # 展示配置
    display:
      title: "为您生成了以下转折方案"
      template: "templates/result_card.md"
      data: "{{step_process.output}}"
      allow_custom: true               # 允许用户修改选项
      
    output: selected_twist
    allow_skip: false                  # 不允许跳过
    timeout_seconds: 0                 # 0=无超时（等待用户）

  # ── 步骤5：深度展开（流式输出）──
  - id: step_expand
    name: "深度展开方案"
    type: llm
    depends_on:
      - step_user_select
    model_preference: "qwen-max"
    prompt_file: "prompts/step3_expand.md"
    inputs:
      selected_twist: "{{step_user_select.output}}"
      plot_analysis: "{{step_analyze.analyze_plot.output}}"
      char_analysis: "{{step_analyze.analyze_characters.output}}"
    output: final_design
    stream: true                       # 流式输出（用户实时看到）
    timeout_seconds: 120

  # ── 步骤6：系统写入 ──
  - id: step_commit
    name: "保存到系统"
    type: system_action
    depends_on:
      - step_expand
    actions:
      # 写入记忆系统
      - tool: "memory.write"
        params:
          content: "{{step_expand.output}}"
          memory_type: "plot_decision"
          source_chapter: "{{inputs.target_chapter}}"
          importance: 4
          
      # 检查并建议新伏笔
      - tool: "foreshadowing.suggest_from_content"
        params:
          content: "{{step_expand.output}}"
          chapter_id: "{{inputs.target_chapter}}"
          
      # 建议更新规划（不强制）
      - tool: "planning.suggest_update"
        params:
          chapter_id: "{{inputs.target_chapter}}"
          suggestion: "根据选定的转折方案更新章节细纲"
          data: "{{step_expand.output}}"

# ============================================================
# 输出定义（Output）
# ============================================================
output:
  primary: "{{step_expand.output}}"   # 主要输出内容
  summary_field: "twist_title"        # 用于通知和历史记录的摘要字段
  
  # 展示方式
  display_mode: "panel"               # panel/modal/inline/sidebar/toast
  panel_width: 480                    # panel模式的宽度(px)
  
  # 其他输出项
  secondary_outputs:
    - key: "twist_options"
      label: "所有生成的方案"
      from: "step_process.output.all_options"
    - key: "implementation_guide"
      label: "执行指南"
      from: "step_expand.output.guide"

# ============================================================
# 触发器定义（Triggers）
# ============================================================
triggers:
  # 手动触发
  manual:
    - menu_path: "技能 > 情节设计 > 情节转折设计师"
      menu_icon: "⚡"
    - shortcut: "Ctrl+Shift+T"
    - context_menu: true               # 右键菜单中显示
    
  # 自动触发（条件触发）
  auto:
    # 连续章节情绪平稳时建议
    - id: flat_emotion_trigger
      condition:
        type: "chapter_analysis"
        rule: "recent_3_chapters_emotion_variance < 2 AND current_chapter_wordcount > 2000"
      suggestion_type: "soft"          # soft=轻提示 hard=强提示
      message: "💡 发现连续章节情绪曲线较平稳，是否考虑设计一个情节转折？"
      cooldown_chapters: 5             # 触发后N章内不再重复提示
      
    # 对话关键词触发
    - id: keyword_trigger
      condition:
        type: "conversation_keywords"
        keywords: ["情节卡了", "不知道接下来怎么写", "想要个转折", "plot twist", "剧情转折"]
        threshold: 0.8                 # 语义相似度阈值
      suggestion_type: "soft"
      message: "看起来您在寻找情节转折的灵感，是否使用「情节转折设计师」技能？"

# ============================================================
# UI配置（UI Config）
# ============================================================
ui:
  show_step_progress: true            # 显示执行步骤进度条
  allow_interrupt: true               # 允许用户中途取消
  result_expandable: true             # 结果可展开/折叠
  show_thinking_process: false        # 是否显示AI思考过程
  
  # 执行期间的显示文案
  loading_messages:
    - "正在深度分析故事状态..."
    - "灵感正在涌现..."
    - "精心设计转折方案..."
    - "整合最佳方案中..."

# ============================================================
# 错误处理（Error Handling）
# ============================================================
error_handling:
  on_llm_timeout:
    action: retry               # retry/skip/abort/use_fallback
    max_retries: 2
    retry_delay_seconds: 5
    
  on_llm_error:
    action: use_fallback
    fallback_action: "使用备用模型重试"
    
  on_script_error:
    action: skip
    fallback_output: "[]"       # 脚本失败时的默认输出
    
  on_user_cancel:
    action: abort
    cleanup: true               # 是否清理中间状态

# ============================================================
# 版本兼容性（Compatibility）
# ============================================================
compatibility:
  breaking_changes:
    - version: "1.0.0"
      description: "初始版本"
    - version: "1.1.0"
      description: "添加了constraints输入参数"
    - version: "1.2.0"
      description: "添加了parallel分析步骤，提升分析质量"
```

---

## 四、提示词模板规范（.md文件）

提示词使用Markdown格式，支持变量插值：

```markdown
<!-- prompts/step1_analyze_plot.md -->

# 角色：深度情节分析师

你是一位专业的网文情节结构分析师，擅长从故事结构、读者心理和叙事节奏的角度分析情节状态。

## 当前故事状态

{{current_plot}}

## 目标章节信息

章节ID：{{target_chapter.id}}
章节标题：{{target_chapter.title}}
章节规划：{{target_chapter.planning_note}}

## 当前活跃伏笔

{{#if active_foreshadowings}}
{{#each active_foreshadowings}}
- **{{this.title}}**（{{this.importance}}级）：{{this.description}}
  - 埋下位置：第{{this.planted_chapter_seq}}章
  - 计划回收：第{{this.planned_payoff_chapter_seq}}章
{{/each}}
{{else}}
当前无活跃伏笔
{{/if}}

## 当前故事弧

{{current_arc.description}}

## 分析任务

请从以下维度进行深度分析，输出**结构化JSON**：

1. **当前主要矛盾**：主角面临的核心冲突
2. **张力指数**：当前情节张力（1-10分）及原因
3. **读者期待方向**：读者最可能期待接下来发生什么
4. **可利用的伏笔**：哪些已埋伏笔可以在转折中利用
5. **角色关系张力**：哪对角色关系最有张力潜力
6. **情节节奏状态**：当前节奏（快/中/慢）及持续了多久
7. **转折空间**：可以进行转折的方向和可能性

## 输出格式

```json
{
  "core_conflict": "...",
  "tension_score": 6,
  "tension_reason": "...",
  "reader_expectations": ["期待1", "期待2"],
  "usable_foreshadowings": ["伏笔ID1", "伏笔ID2"],
  "relationship_tensions": [{"chars": ["A", "B"], "tension": "..."}],
  "current_pacing": "medium",
  "pacing_duration_chapters": 3,
  "twist_opportunities": [
    {"direction": "...", "potential": 8, "note": "..."}
  ]
}
```
```

---

## 五、JavaScript脚本规范

```javascript
// scripts/post_process.js
// 脚本必须导出run函数

/**
 * @param {Object} inputs - 来自工作流的输入
 * @param {Object} context - 执行上下文（只读）
 * @returns {Object} - 处理后的输出
 */
exports.run = async function(inputs, context) {
  const { raw_twists } = inputs;
  
  // 解析AI返回的JSON（AI可能返回不规范的JSON，需要容错处理）
  let twists;
  try {
    // 提取JSON块（AI可能包含额外的文字说明）
    const jsonMatch = raw_twists.match(/```json\n?([\s\S]*?)\n?```/);
    if (jsonMatch) {
      twists = JSON.parse(jsonMatch[1]);
    } else {
      twists = JSON.parse(raw_twists);
    }
  } catch (e) {
    // 解析失败时的降级处理
    return {
      all_options: [],
      error: "结果解析失败，请重试",
      raw: raw_twists
    };
  }
  
  // 格式化和排序
  const processed = twists.options
    .map((twist, index) => ({
      id: `twist_${index}`,
      title: twist.title,
      type: twist.type,
      description: twist.description,
      scores: {
        surprise: twist.surprise_score || 0,
        logic: twist.logic_score || 0,
        thrill: twist.thrill_score || 0,
        character_fit: twist.character_fit || 0,
      },
      total_score: calculateScore(twist),
      uses_foreshadowing: twist.uses_foreshadowing || [],
      warning: twist.warning || null,
    }))
    .sort((a, b) => b.total_score - a.total_score);
  
  return {
    all_options: processed,
    recommended_index: 0,
    count: processed.length,
  };
};

function calculateScore(twist) {
  return (
    (twist.surprise_score || 0) * 0.3 +
    (twist.logic_score || 0) * 0.3 +
    (twist.thrill_score || 0) * 0.25 +
    (twist.character_fit || 0) * 0.15
  );
}
```

---

## 六、系统内置工具（Skill Tools）完整列表

技能可以通过`system_action`步骤调用以下工具：

### 6.1 记忆系统工具

```yaml
# 读取记忆
tool: memory.search
params:
  query: "string"           # 搜索关键词
  memory_type: "string"     # 可选：筛选类型
  top_k: 10                 # 返回数量
returns: Memory[]

# 写入记忆
tool: memory.write
params:
  content: "string"
  memory_type: "string"     # character/world/plot/relationship
  subject: "string"         # 主题
  subject_id: "string"      # 关联对象ID（可选）
  source_chapter: "string"
  importance: 3             # 1-5
returns: { memory_id: string }

# 获取近期情节摘要
tool: memory.recent_plot_summary
params:
  chapters: 5               # 最近N章
returns: string
```

### 6.2 角色系统工具

```yaml
# 获取单个角色
tool: characters.get
params:
  id: "string"              # 角色ID
  fields: ["name", "personality", "voice"] # 可选：只返回指定字段
returns: Character

# 获取多个角色
tool: characters.get_multiple
params:
  ids: ["string"]
returns: Character[]

# 获取活跃角色（当前章节涉及的）
tool: characters.active_in_chapter
params:
  chapter_id: "string"
returns: Character[]

# 更新角色信息
tool: characters.update
params:
  id: "string"
  fields: {}                # 要更新的字段
  note: "string"            # 更新原因（记录到version_history）
returns: { success: boolean }
```

### 6.3 规划系统工具

```yaml
# 获取章节信息
tool: planning.get_chapter
params:
  id: "string"
returns: Chapter

# 建议更新规划（不强制）
tool: planning.suggest_update
params:
  chapter_id: "string"
  suggestion: "string"      # 建议文案
  data: {}                  # 建议的新数据
returns: { suggestion_id: string }

# 创建场景卡
tool: planning.create_scene
params:
  chapter_id: "string"
  title: "string"
  plot_goal: "string"
  # ... 其他场景字段
returns: Scene

# 获取当前故事弧
tool: planning.get_arc
params: {}
returns: { description: string, current_position: number }
```

### 6.4 伏笔系统工具

```yaml
# 获取所有活跃伏笔
tool: foreshadowing.list_active
params:
  project_id: "string"      # 自动注入，通常不需要填写
returns: Foreshadowing[]

# 创建新伏笔
tool: foreshadowing.create
params:
  title: "string"
  description: "string"
  planted_chapter: "string"
  planned_payoff_chapter: "string"
  importance: "sub"         # main/sub/easter_egg
returns: { foreshadowing_id: string }

# 标记伏笔为已回收
tool: foreshadowing.mark_paid
params:
  id: "string"
  payoff_content: "string"
  chapter_id: "string"
returns: { success: boolean }

# 从内容中建议伏笔
tool: foreshadowing.suggest_from_content
params:
  content: "string"
  chapter_id: "string"
returns: Foreshadowing[]    # 建议的伏笔列表（需用户确认）
```

### 6.5 世界观工具

```yaml
# 搜索世界观条目
tool: world.search
params:
  query: "string"
  category: "string"        # 可选：筛选分类
  top_k: 5
returns: WorldbuildingEntry[]

# 获取条目详情
tool: world.get_entry
params:
  id: "string"
returns: WorldbuildingEntry

# 创建世界观条目
tool: world.create_entry
params:
  category: "string"
  name: "string"
  description: "string"
  details: {}
returns: { entry_id: string }
```

### 6.6 编辑器工具

```yaml
# 获取当前编辑器内容
tool: editor.get_current_content
params:
  format: "text"            # text/rich
  length: "full"            # full/recent_1000/recent_500
returns: string

# 获取当前章节
tool: editor.current_chapter
params: {}
returns: Chapter

# 向编辑器插入内容（需要editor_insert权限）
tool: editor.insert_text
params:
  content: "string"
  position: "cursor"        # cursor/end_of_scene/end_of_chapter
returns: { success: boolean }

# 添加批注
tool: editor.add_annotation
params:
  content: "string"
  type: "suggestion"        # suggestion/foreshadowing/character/world
  position: "current"
returns: { annotation_id: string }
```

### 6.7 资料库工具

```yaml
# 语义搜索资料库
tool: materials.search
params:
  query: "string"
  project_scope: "project"  # project/global/all
  top_k: 5
returns: MaterialChunk[]

# 获取资料详情
tool: materials.get
params:
  id: "string"
returns: Material
```

---

## 七、内置核心技能包列表

### 7.1 创意类技能

| 技能ID | 名称 | 描述 |
|--------|------|------|
| `mobi.brainstorm` | 深度脑洞孵化 | 多轮对话式脑洞挖掘 |
| `mobi.plot-twist` | 情节转折设计 | 设计高质量情节转折 |
| `mobi.conflict-design` | 冲突设计器 | 多维度冲突设计 |
| `mobi.hook-generator` | 章末钩子生成 | 生成多种类型的章末钩子 |
| `mobi.plot-speculation` | 情节推演器 | 树状情节走向推演 |
| `mobi.foreshadow-design` | 伏笔设计器 | 精心设计伏笔和回收方案 |

### 7.2 角色类技能

| 技能ID | 名称 | 描述 |
|--------|------|------|
| `mobi.character-create` | 角色创建向导 | 全流程角色设计 |
| `mobi.character-arc` | 角色弧设计 | 角色成长弧规划 |
| `mobi.voice-calibrate` | 口吻校准 | 建立和校准角色口吻模型 |
| `mobi.relationship-design` | 关系设计 | 角色关系深度设计 |
| `mobi.character-diagnosis` | 角色诊断 | 分析角色一致性和吸引力 |

### 7.3 写作辅助类技能

| 技能ID | 名称 | 描述 |
|--------|------|------|
| `mobi.expand-write` | 智能扩写 | 保持风格的内容扩写 |
| `mobi.rewrite` | 智能改写 | 多维度改写优化 |
| `mobi.compress` | 内容精简 | 保留精华的内容压缩 |
| `mobi.style-enhance` | 风格强化 | 强化特定文学风格 |
| `mobi.action-scene` | 战斗场景优化 | 打斗场景节奏和描写优化 |
| `mobi.dialogue-polish` | 对话润色 | 对话质量全面提升 |
| `mobi.emotion-enhance` | 情感强化 | 加深情感层次和共鸣 |

### 7.4 分析类技能

| 技能ID | 名称 | 描述 |
|--------|------|------|
| `mobi.chapter-diagnosis` | 章节诊断 | 全面的章节质量分析 |
| `mobi.pacing-analysis` | 节奏分析 | 情节节奏深度分析 |
| `mobi.consistency-check` | 全文一致性检查 | 人物/世界观/时间线一致性 |
| `mobi.reader-simulation` | 读者体验模拟 | 模拟不同类型读者的阅读感受 |
| `mobi.structure-analysis` | 结构分析 | 三幕式/节拍表结构分析 |

### 7.5 资料处理类技能

| 技能ID | 名称 | 描述 |
|--------|------|------|
| `mobi.book-dissect` | 拆书分析 | 全面的书籍结构和写法分析 |
| `mobi.style-learn` | 风格学习 | 学习目标书籍的写作风格 |
| `mobi.material-extract` | 资料提取 | 从资料中提取写作相关知识 |

---

## 八、技能执行引擎规范

### 8.1 执行流程

```
1. 触发技能（手动/自动）
   ↓
2. 权限检查（capabilities验证）
   ↓
3. 输入参数收集
   - auto_source：从系统自动获取
   - manual：展示UI让用户填写
   ↓
4. 构建ExecutionContext
   - 输入参数
   - 项目ID
   - 当前章节/场景信息
   ↓
5. 解析Workflow DAG
   ↓
6. 按拓扑顺序执行步骤
   - 无依赖的步骤可并行执行
   - 每步结果存入context
   ↓
7. user_interaction步骤：
   - 发送事件到前端
   - 等待用户响应
   - 超时处理
   ↓
8. 后处理（system_action步骤）
   ↓
9. 格式化最终输出
   ↓
10. 发送结果到前端展示
    ↓
11. 记录执行日志
```

### 8.2 步骤类型详细规范

```yaml
# LLM调用步骤
type: llm
fields:
  model_preference: string      # 首选模型
  model_fallback: string        # 备用模型
  prompt_file: string           # 提示词文件路径
  prompt_inline: string         # 内联提示词（与prompt_file二选一）
  system_prompt_file: string    # 系统提示词文件
  inputs: {}                    # 输入变量映射
  context_inject: []            # 自动注入的上下文
  output: string                # 输出变量名
  stream: boolean               # 是否流式输出
  temperature: number           # 温度（可选，覆盖默认值）
  max_tokens: number            # 最大Token数
  timeout_seconds: number       # 超时时间

# 脚本执行步骤
type: script
fields:
  script_file: string           # JS脚本文件路径
  inputs: {}                    # 输入变量映射
  output: string                # 输出变量名
  timeout_seconds: number

# 系统动作步骤
type: system_action
fields:
  actions: []                   # 动作列表（顺序执行）
    - tool: string              # 工具名称
      params: {}                # 工具参数
      output_key: string        # 结果存储键（可选）
      on_error: skip/abort      # 错误处理

# 用户交互步骤
type: user_interaction
fields:
  interaction_type: card_select/confirm/text_input/rating
  display:
    title: string
    template: string            # 展示模板文件
    data: string                # 模板数据（变量引用）
    allow_custom: boolean
  output: string
  allow_skip: boolean
  timeout_seconds: number       # 0=无超时

# 并行步骤
type: parallel
fields:
  steps: []                     # 子步骤列表（与普通步骤结构相同）
  
# 条件步骤
type: condition
fields:
  condition: string             # JavaScript表达式（返回boolean）
  if_true:                      # 条件为真时执行的步骤
    - ...
  if_false:                     # 条件为假时执行的步骤
    - ...

# 循环步骤
type: loop
fields:
  over: string                  # 要遍历的数组（变量引用）
  as: string                    # 当前元素的变量名
  max_iterations: 10
  steps: []                     # 每次循环执行的步骤
```

### 8.3 变量引用语法

```yaml
# 引用用户输入参数
"{{inputs.parameter_id}}"

# 引用步骤输出
"{{step_id.output_key}}"
"{{step_id.sub_step_id.output_key}}"   # 并行子步骤

# 引用系统数据
"{{system.project_id}}"
"{{system.current_chapter_id}}"
"{{system.current_scene_id}}"

# 条件引用
"{{inputs.param | default('默认值')}}"

# 字符串拼接
"已有{{inputs.chars | length}}个角色"

# 数组访问
"{{step_generate.output.options[0].title}}"
```

---

## 九、技能开发最佳实践

### 9.1 设计原则

1. **单一职责**：一个技能做好一件事
2. **渐进式**：从简单步骤开始，逐步深入
3. **容错设计**：每个步骤都考虑失败情况
4. **用户控制**：关键决策让用户参与
5. **可预期**：清晰告知用户技能在做什么

### 9.2 提示词设计原则

```markdown
好的提示词结构：
1. 明确的角色定义（你是一位...）
2. 清晰的任务描述
3. 必要的上下文注入
4. 明确的输出格式要求
5. 格式示例（JSON示例）
6. 边界条件说明
```

### 9.3 性能优化

```yaml
# 能并行的步骤一定要并行
type: parallel
steps:
  - id: analyze_a  # 分析A
  - id: analyze_b  # 分析B（与A无关，并行执行）

# 不需要流式的步骤不要开流式（减少开销）
stream: false   # 中间步骤用false

# 合理设置超时
timeout_seconds: 30  # 不要设太长，也不要太短

# 使用最合适的模型（不要全用最贵的）
model_preference: "qwen-turbo"  # 简单任务用快速模型
model_preference: "deepseek-r1" # 复杂推理用推理模型
```

### 9.4 调试技巧

技能开发时，可以在manifest.yaml中开启调试模式：

```yaml
debug:
  enabled: true
  log_prompts: true      # 记录完整提示词
  log_outputs: true      # 记录每步输出
  skip_steps: []         # 跳过某些步骤（直接用mock输出）
  mock_outputs:          # mock数据（开发时绕过AI调用）
    step_generate: '{"options": [...]}'
```
