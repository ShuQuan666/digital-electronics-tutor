/* Thursday Exam Sprint Pack (Based on Dec 21 Teacher Review Session) */
window.EXAM_SPRINT = {
  title: "2026 周四数电期末冲刺包（仅考 Ch4 ~ Ch6）",
  subtitle: "严格对照 12月21日 老师考前划重点录音整理：删掉不考内容、补齐器件扩展缺口、固化 Ch6 规范满分板书，配 100 分全真押题卷。",
  scope: {
    mustDo: [
      "<strong>考试范围</strong>：仅考教材 <strong>第 4 章（组合逻辑）~ 第 6 章（时序逻辑）</strong>，属于水平考察而非选拔，紧扣核心原理，<strong>不做打印店偏题怪题</strong>！",
      "<strong>头号阅卷红线</strong>：解答分析、设计、计算题<strong>必须完整写出推导过程</strong>（方程、真值表、卡诺图 AB\\CD、状态表、自启动检查），只写答案拿不到过程分！",
      "<strong>考场自带小抄</strong>：<code>74HC138</code>、<code>74HC139</code> 等译码器的逻辑图和功能表<strong>考场统一印在试卷上</strong>，不用死背引脚，但必须会扩展、会实现函数、会改数据分配器！",
      "<strong>卡诺图规范</strong>：本课程康华光第 6 版统一使用 <strong><code>AB\\CD</code>（横排 0,1,3,2）</strong>，写清左上角标注即可避免填串格。"
    ],
    skipList: [
      "<strong>第 7~10 章全部跳过</strong>：半导体存储器、PLD/FPGA、555 定时器、AD/DA 转换本次考试<strong>统统不考</strong>！",
      "<strong>编码器只分析、不设计</strong>：顶多考功能分析，老师明确承诺<strong>绝对不考编码器连线设计</strong>。",
      "<strong>异步时序只分析、不设计</strong>：只需会多写一个时钟方程并分析状态转换，<strong>不要求异步时序设计</strong>。"
    ],
    checklist: [
      { area: "Ch4 组合基础", items: "组合逻辑分析/设计五步法 · AB\\CD 卡诺图化简 · 竞争-冒险判断（A+A' / AA'）与搭桥冗余圈消除" },
      { area: "Ch4 译码器 🔥", items: "74HC138/139 功能表使用 · 3-8 扩 4-16 · 实现逻辑函数（接与非门）· 改 1-8 数据分配器（D 接 S₂'）" },
      { area: "Ch4 选择/比较", items: "74HC151 实现函数（降维 0/1/D/D'）· 字扩展 16选1（非门+或门）& 位扩展 · 74HC85 串联(40ns) vs 并联(20ns)" },
      { area: "Ch6 同步时序 🔥", items: "分析 5 步法（输出/激励/状态方程 → 状态表 → 状态图/时序图 → 自启动）· 设计 6 步法（状态图 → 选触发器 → 激励方程 → 自启动 → 画图）" },
      { area: "Ch6 异步与器件", items: "异步分析（先写时钟方程！）· 寄存器功能 · 74HC161 异步清零（译 S_N）/ 同步置数（译 S_{N-1}）/ 同步计数（CTP=CTT=1）" }
    ]
  },
  ch6Templates: [
    {
      title: "模板 1：同步时序电路【分析 5 步法】满分板书",
      badge: "必考大题模板",
      steps: [
        "① <strong>时钟与驱动/输出方程</strong>：注明“各触发器共用同一时钟 <code>CP</code>，为同步时序电路”，逐个写出 <code>Dᵢ</code> 或 <code>Jᵢ, Kᵢ</code> 及输出 <code>Z</code>。",
        "② <strong>状态方程</strong>：将驱动方程代入触发器特性方程（<code>D: Q⁺=D</code>；<code>JK: Q⁺=JQ'+K'Q</code>；<code>T: Q⁺=T⊕Q</code>）并化简。",
        "③ <strong>全状态转换表</strong>：列出全部 <strong><code>2ⁿ</code> 个状态</strong>（有效态+无效态一个不漏！），标明次态和输出 <code>Z</code>。",
        "④ <strong>状态转换图 / 时序图</strong>：画出主循环闭环箭头 + 无效态指向箭头（边沿标 <code>输入/输出</code>，如 Moore 型标圈内）。",
        "⑤ <strong>逻辑功能 + 自启动结论（必写！）</strong>：写明“模 M 加/减法计数器”并逐一写出无效态去向，最后下结论“<strong>故该电路能/不能自启动</strong>”。"
      ]
    },
    {
      title: "模板 2：同步时序电路【设计 6 步法】满分板书",
      badge: "压轴设计模板",
      steps: [
        "① <strong>确定触发器个数</strong>：由有效状态数 <code>M</code> 满足 <code>2ⁿ⁻¹ &lt; M ≤ 2ⁿ</code> 确定需要 <code>n</code> 个触发器（常用上升沿 D 或边沿 JK）。",
        "② <strong>建立原始状态转换图 / 表</strong>：有效状态按要求连成环，其余 <code>2ⁿ - M</code> 个无效态暂时填无关项 <code>×</code>。",
        "③ <strong>查触发器激励表</strong>：<code>D</code> 触发器直接 <code>D = Q⁺</code>；<code>JK</code> 触发器背死 <strong><code>0→0:(0,×)</code>、<code>0→1:(1,×)</code>、<code>1→0:(×,1)</code>、<code>1→1:(×,0)</code></strong>。",
        "④ <strong>画卡诺图（<code>AB\\CD</code>）求最简驱动方程</strong>：利用无关项 <code>×</code> 尽量合并大圈（切勿单圈全 <code>×</code>）。",
        "⑤ <strong>反代无效态检查自启动（得分关键！）</strong>：把所有无效态代回已求出的最简方程，验证经有限拍是否全部落入主循环；若死循环则修改无关项取值重求。",
        "⑥ <strong>画逻辑电路图</strong>：所有 <code>CP</code> 接到同一公共时钟线，标清门电路与输出 <code>Z</code>。"
      ]
    },
    {
      title: "模板 3：异步时序电路【分析法】（多一个时钟方程！）",
      badge: "只分析不设计",
      steps: [
        "① <strong>先写时钟方程（比同步多出的核心一步！）</strong>：逐个列出触发器时钟端接法及有效沿，例如 <code>FF₀: CP↓</code>；<code>FF₁: Q₀↓</code>；<code>FF₂: Q₁↓</code>。",
        "② <strong>写驱动方程与特性方程</strong>：如 <code>Jᵢ = Kᵢ = 1</code>，有有效沿时翻转，无有效沿时<strong>强行保持原态</strong>。",
        "③ <strong>逐拍推导状态表 &amp; 时序波形</strong>：从 <code>000</code> 开始，先算 <code>FF₀</code> 跳变；只有前级产生有效跳变沿（如 <code>1→0</code>）才更新下一级！",
        "④ <strong>速验加减法</strong>：<strong>下降沿(○▷)接 Q → 加法；接 Q' → 减法</strong>（上升沿 ▷ 相反）。"
      ]
    },
    {
      title: "模板 4：74HC161 任意进制【三大考场接法】",
      badge: "器件必考",
      steps: [
        "① <strong>异步反馈清零法（从 0 开始，模 N）</strong>：译码 <strong><code>S_N</code></strong> 中为 1 的 Q 端接与非门送回 <code>CR'</code>；写明闲置脚 <code>LD'=1, CTP=CTT=1</code>；注明缺点“存在极短瞬态毛刺”。",
        "② <strong>同步反馈置数法（从 0 开始，模 N）</strong>：译码 <strong><code>S_{N-1}</code></strong> 接回 <code>LD'</code>，<code>D₃D₂D₁D₀ = 0000</code>；写明 <code>CR'=1, CTP=CTT=1</code>；注明优点“零过渡毛刺”。",
        "③ <strong>任意起止（从 <code>M</code> 数到 <code>K</code>）</strong>：并行预置端 <code>D₃D₂D₁D₀</code> 接起点 <strong><code>M</code></strong>，与非门译码终点 <strong><code>K</code></strong> 接回 <code>LD'</code>（共 <code>K - M + 1</code> 进制）。",
        "④ <strong>双片级联（如 24 进制）</strong>：共用 <code>CP</code>，低片 <code>RCO₁</code> 接高片 <code>CTT₂</code>（<code>CTP₁=CTT₁=CTP₂=1</code>），再用门电路译 24 清零或译 23 置数 00。"
      ]
    }
  ],
  mockExam: [
    {
      id: "m1",
      title: "一、组合逻辑电路分析与竞争-冒险（12 分）",
      tag: "Ch4 基础 · 12分",
      stem: "已知某组合逻辑电路输出函数为 <code>L = A·B + A'·C</code>。<br>(1) 写出 <code>L</code> 的最小项之和表达式 <code>Σm(...)</code> 并画出 3 变量卡诺图（<code>A\\BC</code>）；<br>(2) 判断该电路在 <code>B = C = 1</code> 时是否存在<strong>竞争-冒险</strong>？指出险象类型（0 型/1 型）；<br>(3) 提出至少一种消除方法并写出修改后的最简表达式。",
      hint: "把 B=C=1 直接代进 L = AB + A'C 看会出现什么特征形式！",
      steps: [
        { t: "第 1 问：化为最小项并画卡诺图 (5 分)", body: "<code>L = AB(C+C') + A'(B+B')C = ABC + ABC' + A'BC + A'B'C = Σm(1, 3, 6, 7)</code>。<br>在 <code>A\\BC</code> 卡诺图中：<code>A=0</code> 行填 <code>01(m₁)、11(m₃)</code>；<code>A=1</code> 行填 <code>11(m₇)、10(m₆)</code>。" },
        { t: "第 2 问：判断竞争-冒险 (4 分)", body: "将 <code>B = C = 1</code> 代入得 <code>L = A + A'</code>。当 <code>A</code> 在 <code>0↔1</code> 跳变时，若反相器有延迟会出现极短负脉冲（<code>1→0→1</code>），因此<strong>存在 0 型（偏 0）静态冒险</strong>！" },
        { t: "第 3 问：消除方法 (3 分)", body: "在卡诺图上两相邻圈 <code>(m₃, m₇)</code> 处增加<strong>冗余搭桥圈 <code>BC</code></strong>，修改后表达式为：<strong><code>L = AB + A'C + BC</code></strong>（当 B=C=1 时恒为 1，彻底消除毛刺！）；工程上也可在输出端并联小滤波电容或加选通脉冲。" }
      ],
      rubric: "采分点：必须写出 B=C=1 时 L=A+A' 才能拿满“存在竞争-冒险”判断分。"
    },
    {
      id: "m2",
      title: "二、组合逻辑电路设计（AB\\CD 卡诺图）（14 分）",
      tag: "Ch4 设计 · 14分",
      stem: "试用最少的与非门设计一个 <strong>8421 BCD 码素数判别电路</strong>：输入 4 位 8421 BCD 码 <code>ABCD</code>（代表 0~9，<code>1010~1111</code> 为无关约束项），当输入为<strong>素数（2, 3, 5, 7）</strong>时输出 <code>L = 1</code>，否则 <code>L = 0</code>。要求写出真值表说明、<code>AB\\CD</code> 卡诺图化简过程、最简与或式及与非-与非表达式。",
      hint: "把 2,3,5,7 填 1，10~15 填 ×，其余 0,1,4,6,8,9 填 0！特别注意用上 10~15 的无关项凑 4 格大圈！",
      steps: [
        { t: "第 1 步：列出最小项与无关项 (4 分)", body: "<code>L(A,B,C,D) = Σm(2, 3, 5, 7) + Σd(10, 11, 12, 13, 14, 15)</code>。" },
        { t: "第 2 步：画 AB\\CD 卡诺图（横排 0,1,3,2）并画圈 (6 分)", body: "• 行 <code>AB=00</code>：<code>0, 0, 1(3), 1(2)</code><br>• 行 <code>AB=01</code>：<code>0, 1(5), 1(7), 0</code><br>• 行 <code>AB=11</code>：<code>×(12), ×(13), ×(15), ×(14)</code><br>• 行 <code>AB=10</code>：<code>0, 0, ×(11), ×(10)</code><br>合并 3 个大圈（充分利用无关项）：<br>① 4 格圈 <code>(m₂, m₃, m₁₀, m₁₁)</code> → <strong><code>B'C</code></strong>；<br>② 4 格圈 <code>(m₃, m₇, m₁₁, m₁₅)</code> → <strong><code>CD</code></strong>；<br>③ 4 格圈 <code>(m₅, m₇, m₁₃, m₁₅)</code> → <strong><code>BD</code></strong>。<br>（注：若 m₂ 不合并 m₁₀/m₁₁ 而只取 <code>A'B'C</code> 会多一个因子，不够最简！）" },
        { t: "第 3 步：写出最简式与与非-与非式 (4 分)", body: "• 最简与或式：<strong><code>L = B'C + CD + BD</code></strong>（或者 <code>B'C + BD</code> 覆盖？检查 m₃=0011 被 B'C 覆盖，m₇=0111 被 BD 覆盖！<strong>超级惊喜：只需要两项！<code>L = B'C + BD</code>！</strong>核对：m₂=0010(B'C=1)，m₃=0011(B'C=1)，m₅=0101(BD=1)，m₇=0111(BD=1)，且 m₀,₁,₄,₆,₈,₉ 全为 0！）<br>• 与非-与非式：<strong><code>L = ((B'C)' · (BD)')'</code></strong>（2 只二输入与非门 + 1 只汇总与非门 + 1 个非门）。" }
      ],
      rubric: "阅卷高分点：一定要检查是否有冗余圈！这里 CD 圈所包的 1 (m₃, m₇) 已被 B'C 和 BD 全部包完，去掉 CD 才是最简解 L = B'C + BD！"
    },
    {
      id: "m3",
      title: "三、74HC138 三大核心应用（函数 + 扩展 + 数据分配）（14 分）",
      tag: "Ch4 译码器 🔥 · 14分",
      stem: "已知 3-8 线译码器 74HC138（使能 <code>S₁=1, S₂'=0, S₃'=0</code>，低有效输出 <code>Yᵢ' = mᵢ'</code>）：<br>(1) 用一片 74HC138 和最少门电路实现 <code>L(A,B,C) = Σm(1, 3, 5, 6)</code>；<br>(2) 说明如何用<strong>两片 74HC138</strong> 不加任何门电路扩展成 <strong>4-16 线译码器</strong>（写清 A₃A₂A₁A₀ 及使能脚接法）；<br>(3) 如何将一片 74HC138 改接为 <strong>1-8 数据分配器（DEMUX）</strong>？写出当 <code>A₂A₁A₀ = 101</code>、输入数据 <code>D = 0</code> 时的 8 路输出值。",
      hint: "138 自带一高(S₁)两低(S₂',S₃')使能脚，扩展 4-16 和改数据分配器都不用外加非门！",
      steps: [
        { t: "(1) 实现逻辑函数 (5 分)", body: "使能端接 <code>S₁=1, S₂'=S₃'=0</code>；地址端 <code>A₂A₁A₀ = ABC</code>；将 <code>Y₁', Y₃', Y₅', Y₆'</code> 接至一只四输入<strong>与非门</strong>：<br><strong><code>L = (Y₁' · Y₃' · Y₅' · Y₆')' = Σm(1, 3, 5, 6)</code></strong>。" },
        { t: "(2) 扩展 4-16 线译码器 (5 分)", body: "• 低三位地址 <code>A₂A₁A₀</code> 并联接到两片 138 的对应输入端；<br>• 最高位 <code>A₃</code> 直连<strong>低片 U₁ 的 <code>S₂'</code></strong>（且 U₁ 的 <code>S₁=1, S₃'=0</code>）和<strong>高片 U₂ 的 <code>S₁</code></strong>（且 U₂ 的 <code>S₂'=S₃'=0</code>）；<br>• <code>A₃=0</code> 选中 U₁ 输出 <code>Y₀'~Y₇'</code>；<code>A₃=1</code> 选中 U₂ 输出 <code>Y₈'~Y₁₅'</code>。" },
        { t: "(3) 改 1-8 数据分配器 (4 分)", body: "固定 <code>S₁=1, S₃'=0</code>，将串行数据 <strong><code>D</code> 接到低有效使能端 <code>S₂'</code></strong>。当 <code>A₂A₁A₀ = 101 (5)</code>、<code>D = 0</code> 时，只有 <strong><code>Y₅' = 0</code></strong>，其余 7 路 <code>Y₀'~Y₄', Y₆', Y₇'</code> <strong>全部为 1</strong>。" }
      ],
      rubric: "采分点：用 138 实现最小项之和必须接【与非门】而非与门；改数据分配器必须明确写出 D 接 S₂'（或 S₃'）。"
    },
    {
      id: "m4",
      title: "四、74HC151 选择器与 74HC85 比较器扩展（14 分）",
      tag: "Ch4 选择/比较 · 14分",
      stem: "(1) 用一片 8 选 1 数据选择器 <strong>74HC151</strong>（使能 <code>S'=0</code>）实现 4 变量函数 <code>L(A,B,C,D) = Σm(0, 1, 3, 4, 9, 11, 14, 15)</code>，将 <code>A,B,C</code> 接地址端 <code>A₂A₁A₀</code>，写出 <code>D₀~D₇</code> 的接法；<br>(2) 若用两片 74HC151 扩展成 <strong>16 选 1</strong>（字扩展），应增加哪两个门电路？<br>(3) 若每片 4 位比较器 <strong>74HC85</strong> 的传输延迟为 <code>10 ns</code>，组成 <strong>16 位比较器</strong>时，<strong>串联扩展</strong>与<strong>并联扩展</strong>分别需要几片芯片？总延迟各是多少？",
      hint: "151 按 (A,B,C) 成对分组 (2k, 2k+1) 看 D 的取值：都不含=0，都含=1，仅偶含=D'，仅奇含=D！",
      steps: [
        { t: "(1) 74HC151 降维接法 (6 分)", body: "按 <code>ABC = 000~111</code> 两两核对最小项：<br>• <code>D₀ (0,1)</code>：0,1 全含 → <strong><code>1</code></strong><br>• <code>D₁ (2,3)</code>：仅含 3 → <strong><code>D</code></strong><br>• <code>D₂ (4,5)</code>：仅含 4 → <strong><code>D'</code></strong><br>• <code>D₃ (6,7)</code>：都不含 → <strong><code>0</code></strong><br>• <code>D₄ (8,9)</code>：仅含 9 → <strong><code>D</code></strong><br>• <code>D₅ (10,11)</code>：仅含 11 → <strong><code>D</code></strong><br>• <code>D₆ (12,13)</code>：都不含 → <strong><code>0</code></strong><br>• <code>D₇ (14,15)</code>：14,15 全含 → <strong><code>1</code></strong><br>同时写明使能端 <code>S' = 0</code>。" },
        { t: "(2) 两片 74HC151 字扩展 16选1 (4 分)", body: "地址 <code>A₂A₁A₀</code> 并联；高位 <code>A₃</code> 直连低片 <code>S'</code>、经一只<strong>非门</strong>连高片 <code>S'</code>；两片输出 <code>Y₁, Y₂</code> 经一只<strong>或门</strong>输出 <code>Y = Y₁ + Y₂</code>。" },
        { t: "(3) 74HC85 串联 vs 并联比较 (4 分)", body: "• <strong>串联扩展</strong>：需要 <strong>4 片</strong>，总延迟 = <code>4 × 10 ns = 40 ns</code>（低位级联端接 0,1,0）；<br>• <strong>并联扩展</strong>：需要 <strong>5 片</strong>（第 1 级 4 片并行 + 第 2 级 1 片汇总），总延迟 = <code>2 × 10 ns = 20 ns</code>（速度快一倍！）。" }
      ],
      rubric: "采分点：74HC85 并联 16 位比较器一定是 5 片（不是 4 片！）、2 级 20ns，老师 PPT 里专门标了思考题！"
    },
    {
      id: "m5",
      title: "五、同步时序电路规范 5 步分析（16 分）",
      tag: "Ch6 必考压轴 · 16分",
      stem: "已知某同步时序电路由两个上升沿 JK 触发器（共用同一时钟 <code>CP</code>）构成，驱动方程与输出方程为：<br>• <code>J₀ = Q₁'</code>，<code>K₀ = 1</code><br>• <code>J₁ = Q₀</code>，<code>K₁ = Q₁</code><br>• <code>Z = Q₁ · Q₀'</code><br>请按老师要求的完整步骤：写出状态方程 → 列出<strong>全部 4 个状态</strong>的状态转换表 → 画出状态转换图说明 → 归纳逻辑功能并<strong>判断能否自启动</strong>。",
      hint: "把驱动方程代入 Qⁿ⁺¹ = J(Qⁿ)' + K'Qⁿ，注意 K₁=Q₁ 时 K₁'Q₁ = Q₁'Q₁ = 0！",
      steps: [
        { t: "第 1 步：确认同步与驱动/输出方程 (3 分)", body: "两触发器共用同一 <code>CP↑</code>，为同步时序电路。驱动方程 <code>J₀=Q₁', K₀=1; J₁=Q₀, K₁=Q₁</code>，输出 <code>Z = Q₁Q₀'</code>（仅与现态有关，为 <strong>Moore 型</strong>）。" },
        { t: "第 2 步：代入特性方程求状态方程 (5 分)", body: "• <code>Q₀ⁿ⁺¹ = J₀Q₀' + K₀'Q₀ = Q₁'Q₀' + 0 = Q₁'Q₀'</code><br>• <code>Q₁ⁿ⁺¹ = J₁Q₁' + K₁'Q₁ = Q₀Q₁' + Q₁'Q₁ = Q₁'Q₀</code>" },
        { t: "第 3 步：全状态转换表（含无效态 11）(5 分)", body: "• <code>00 → 01 (Z=0)</code><br>• <code>01 → 10 (Z=0)</code><br>• <code>10 → 00 (Z=1)</code><br>• <code>11 → 00 (Z=0)</code>（无效态）" },
        { t: "第 4 步：功能与自启动结论 (3 分)", body: "主循环为 <code>00→01→10→00</code>，是<strong>带进位输出 Z 的同步三进制（模 3）加法计数器</strong>；无效态 <code>11</code> 经 1 个 <code>CP↑</code> 进入主循环 <code>00</code>，因此<strong>能自启动</strong>。" }
      ],
      rubric: "采分点：如果漏写 11→00 或漏判“能自启动”，至少扣 4 分！"
    },
    {
      id: "m6",
      title: "六、同步时序电路规范 6 步设计（JK 触发器）（16 分）",
      tag: "Ch6 压轴设计 · 16分",
      stem: "试用边沿 <strong>JK 触发器</strong>设计一个同步 <strong>模 5 加法计数器</strong>（有效状态按 8421 BCD 码 <code>000 → 001 → 010 → 011 → 100 → 000</code> 循环）。要求写出：状态转换表、驱动方程推导过程、<strong>无效态自启动验证</strong>及逻辑连接说明。",
      hint: "3 位触发器共有 8 个状态，有效态 0~4，无效态 5,6,7 先作无关项 ×；求出最简 J,K 后必须把 101,110,111 再代回去验证！",
      steps: [
        { t: "第 1 步：确定位数与有效状态表 (3 分)", body: "模 5 需 <code>3 个 JK 触发器 (Q₂, Q₁, Q₀)</code>：<code>000→001, 001→010, 010→011, 011→100, 100→000</code>；<code>101, 110, 111</code> 暂标无关项 <code>×</code>。" },
        { t: "第 2 步：查 JK 激励表化简驱动方程 (6 分)", body: "依据 <code>0→0:(0,×), 0→1:(1,×), 1→0:(×,1), 1→1:(×,0)</code> 填卡诺图化简得一组经典最简解：<br>• <code>J₂ = Q₁Q₀</code>，<code>K₂ = 1</code><br>• <code>J₁ = Q₀</code>，<code>K₁ = Q₀</code><br>• <code>J₀ = Q₂'</code>，<code>K₀ = 1</code>" },
        { t: "第 3 步：反代无效态检查自启动 (5 分)", body: "把 <code>101, 110, 111</code> 代回上述方程：<br>• <code>101</code>：J₂=0,K₂=1(→0); J₁=K₁=1(→1); J₀=0,K₀=1(→0) → 次态 <strong><code>010</code></strong>（进主循环！）<br>• <code>110</code>：J₂=0,K₂=1(→0); J₁=K₁=0(→1); J₀=0,K₀=1(→0) → 次态 <strong><code>010</code></strong>（进主循环！）<br>• <code>111</code>：J₂=1,K₂=1(→0); J₁=K₁=1(→0); J₀=0,K₀=1(→0) → 次态 <strong><code>000</code></strong>（进主循环！）<br>✅ 所有无效态 1 拍全部归队，<strong>能自启动</strong>！" },
        { t: "第 4 步：画图说明 (2 分)", body: "三个触发器 <code>CP</code> 并联共用同一时钟，外加 1 只二输入与门（<code>Q₁Q₀</code> 接 <code>J₂</code>）和 <code>Q₂'</code> 接 <code>J₀</code> 即可。" }
      ],
      rubric: "阅卷铁律：答案不唯一（利用 × 可能有多种等价最简式），但【JK 激励表 + 无效态反代自启动】这两步是必给满分的关键！"
    },
    {
      id: "m7",
      title: "七、异步时序分析（时钟方程）+ 74HC161 模 10 计数器（14 分）",
      tag: "Ch6 异步与161 · 14分",
      stem: "(1)（6分）3 个下降沿（<code>○▷</code>）JK 触发器均接成 <code>J=K=1</code>，<code>FF₀</code> 接 <code>CP</code>，<code>FF₁</code> 的时钟接 <code>Q₀</code>，<code>FF₂</code> 的时钟接 <code>Q₁</code>。请写出<strong>时钟方程</strong>、说明是加法还是减法、并求当 <code>CP = 16 kHz</code> 时 <strong><code>Q₂</code> 输出频率</strong>。<br>(2)（8分）用一片 <strong>74HC161</strong>（<code>0000~1111</code>）分别用<strong>异步清零法</strong>和<strong>同步置数法</strong>构成从 <code>0000</code> 开始的<strong>十进制（模 10）</strong>计数器，写出反馈式、闲置脚接法并比较优缺点。",
      hint: "异步先写时钟方程再判加减！第 3 级 Q₂ 要除以 2³=8！161 清零译 10，置数译 9！",
      steps: [
        { t: "(1) 异步时序分析与分频 (6 分)", body: "• <strong>时钟方程</strong>：<code>FF₀: CP↓</code>；<code>FF₁: Q₀↓</code>；<code>FF₂: Q₁↓</code>；<br>• <strong>功能</strong>：下降沿接前级 <code>Q</code> → <strong>3 位异步二进制加法计数器</strong>（000→001→…→111→000）；<br>• <strong>分频计算</strong>：<code>Q₀ = 16/2 = 8 kHz</code> → <code>Q₁ = 4 kHz</code> → <strong><code>Q₂ = 16 / 2³ = 2 kHz</code></strong>。" },
        { t: "(2) 74HC161 两种模 10 接法 (8 分)", body: "• <strong>异步清零法</strong>：译 <code>S₁₀ = 1010</code> → <strong><code>CR' = (Q₃·Q₁)'</code></strong>；闲置脚 <code>LD'=1, CTP=CTT=1</code>；缺点：有极短 <code>1010</code> <strong>瞬态毛刺</strong>。<br>• <strong>同步置数法</strong>：译 <code>S₉ = 1001</code> → <strong><code>LD' = (Q₃·Q₀)'</code></strong>，预置端 <code>D₃D₂D₁D₀ = 0000</code>；闲置脚 <code>CR'=1, CTP=CTT=1</code>；优点：在 <code>CP↑</code> 同步切换，<strong>零过渡毛刺</strong>。" }
      ],
      rubric: "采分点：异步分析漏写“时钟方程”或漏写闲置脚 CTP=CTT=1 都会扣分；Q₂ 频率注意是除以 8 而不是除以 2！"
    }
  ]
};

/* Interactive Widget for Sprint Page: Ch4 Chip Expansions & DEMUX */
window.WIDGETS = window.WIDGETS || {};
window.WIDGETS["w-sprint-ch4-exp"] = function (container) {
  let tab = "138";
  let m138 = "ext", a138 = [0, 1, 0, 1], dDemux = 0;
  let m151 = "word", a151 = [1, 0, 1, 0], dSel = 1, dBitA = 1, dBitB = 0;
  let m85 = "ser", sc85 = "lo";

  container.innerHTML = `
    <div class="w-tabs">
      <button class="w-tab active" data-st="138">① 74HC138 扩展 &amp; 数据分配器</button>
      <button class="w-tab" data-st="151">② 74HC151 字/位扩展</button>
      <button class="w-tab" data-st="85">③ 74HC85 串联(40ns) vs 并联(20ns)</button>
    </div>
    <div id="sp-p-138"></div>
    <div id="sp-p-151" class="hidden"></div>
    <div id="sp-p-85" class="hidden"></div>
  `;

  function draw() {
    container.querySelectorAll("[data-st]").forEach(b => b.classList.toggle("active", b.dataset.st === tab));
    container.querySelector("#sp-p-138").className = tab === "138" ? "" : "hidden";
    container.querySelector("#sp-p-151").className = tab === "151" ? "" : "hidden";
    container.querySelector("#sp-p-85").className = tab === "85" ? "" : "hidden";

    // --- 74HC138 ---
    if (tab === "138") {
      const p = container.querySelector("#sp-p-138");
      const idx = (a138[0]<<3)|(a138[1]<<2)|(a138[2]<<1)|a138[3];
      const lowIdx = idx & 7;
      if (m138 === "ext") {
        const u1En = a138[0] === 0;
        const ys = (base, en) => Array.from({length:8}, (_,k) => {
          const v = (en && k === lowIdx) ? 0 : 1;
          const x = base + k * 25;
          return `<circle cx="${x}" cy="116" r="9" fill="${v===0?'var(--success)':'var(--surface)'}" stroke="${v===0?'var(--success)':'var(--border)'}" stroke-width="1.6"/>
                  <text x="${x}" y="119" text-anchor="middle" fill="${v===0?'#fff':'var(--muted)'}" font-size="8.5" font-weight="800">${v}</text>`;
        }).join("");
        p.innerHTML = `
          <div class="w-between" style="margin-bottom:8px;">
            <div class="w-row">
              <button class="btn btn-sm btn-success" data-m138="ext">两片扩 4-16</button>
              <button class="btn btn-sm" data-m138="demux">改 1-8 数据分配器</button>
            </div>
            <div class="w-row mono">
              ${[0,1,2,3].map(i => `<button class="btn btn-sm ${a138[i]?'btn-primary':''}" data-a138="${i}">A${"₃₂₁₀"[i]}=${a138[i]}</button>`).join("")}
            </div>
          </div>
          <div class="w-panel scroll-x">
            <svg viewBox="0 0 540 166" style="width:100%;max-width:680px;display:block;margin:0 auto;" font-family="var(--mono)">
              <text x="14" y="22" fill="var(--warning)" font-size="10" font-weight="800">A₃=${a138[0]} (片选)</text>
              <line x1="88" y1="18" x2="310" y2="18" stroke="${a138[0]?'var(--warning)':'var(--success)'}" stroke-width="2.2"/>
              <line x1="120" y1="18" x2="120" y2="42" stroke="${a138[0]?'var(--muted)':'var(--success)'}" stroke-width="2"/>
              <line x1="310" y1="18" x2="310" y2="42" stroke="${a138[0]?'var(--success)':'var(--muted)'}" stroke-width="2"/>
              <text x="120" y="34" text-anchor="middle" fill="var(--text)" font-size="8">接S₂'(○)</text>
              <text x="310" y="34" text-anchor="middle" fill="var(--text)" font-size="8">接S₁</text>
              <rect x="46" y="46" width="212" height="84" rx="6" fill="var(--surface-2)" stroke="${u1En?'var(--success)':'var(--border)'}" stroke-width="${u1En?2.6:1.6}"/>
              <circle cx="120" cy="42" r="3.6" fill="var(--surface)" stroke="${u1En?'var(--success)':'var(--border)'}" stroke-width="1.8"/>
              <text x="152" y="64" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="800">U₁ 74HC138 ${u1En?'(选中)':'(关闭)'}</text>
              <text x="152" y="77" text-anchor="middle" fill="var(--muted)" font-size="8.2">S₁=1, S₃'=0 · Y₀'~Y₇'</text>
              ${ys(65, u1En)}
              <rect x="282" y="46" width="212" height="84" rx="6" fill="var(--surface-2)" stroke="${!u1En?'var(--success)':'var(--border)'}" stroke-width="${!u1En?2.6:1.6}"/>
              <text x="388" y="64" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="800">U₂ 74HC138 ${!u1En?'(选中)':'(关闭)'}</text>
              <text x="388" y="77" text-anchor="middle" fill="var(--muted)" font-size="8.2">S₂'=0, S₃'=0 · Y₈'~Y₁₅'</text>
              ${ys(301, !u1En)}
              <line x1="152" y1="130" x2="152" y2="146" stroke="var(--primary)" stroke-width="1.8"/>
              <line x1="388" y1="130" x2="388" y2="146" stroke="var(--primary)" stroke-width="1.8"/>
              <line x1="152" y1="146" x2="388" y2="146" stroke="var(--primary)" stroke-width="2"/>
              <text x="270" y="160" text-anchor="middle" fill="var(--primary)" font-size="9.5" font-weight="700">低三位并联 A₂A₁A₀=${a138[1]}${a138[2]}${a138[3]} → 当前仅 Y${idx}' = 0</text>
            </svg>
          </div>
          <div class="muted" style="margin-top:6px;">要点：不用外加非门！<code>A₃</code> 直连 U₁ 的 <code>S₂'</code> 和 U₂ 的 <code>S₁</code>，即可无痛扩出 4-16 译码器。</div>`;
      } else {
        p.innerHTML = `
          <div class="w-between" style="margin-bottom:8px;">
            <div class="w-row">
              <button class="btn btn-sm" data-m138="ext">两片扩 4-16</button>
              <button class="btn btn-sm btn-warn" data-m138="demux">改 1-8 数据分配器</button>
            </div>
            <div class="w-row mono">
              <button class="btn btn-sm ${dDemux?'btn-warn':'btn-success'}" id="sp-d-tog">D=${dDemux}</button>
              ${[1,2,3].map(i => `<button class="btn btn-sm ${a138[i]?'btn-primary':''}" data-a138="${i}">A${"₃₂₁₀"[i]}=${a138[i]}</button>`).join("")}
            </div>
          </div>
          <div class="w-panel scroll-x">
            <svg viewBox="0 0 540 162" style="width:100%;max-width:680px;display:block;margin:0 auto;" font-family="var(--mono)">
              <text x="16" y="56" fill="var(--success)" font-size="9.5" font-weight="700">S₁ = 1</text>
              <line x1="68" y1="53" x2="128" y2="53" stroke="var(--success)" stroke-width="2"/>
              <text x="16" y="83" fill="${dDemux?'var(--warning)':'var(--success)'}" font-size="10" font-weight="800">D=${dDemux} → S₂'</text>
              <line x1="90" y1="80" x2="120" y2="80" stroke="${dDemux?'var(--warning)':'var(--success)'}" stroke-width="2.6"/>
              <circle cx="124" cy="80" r="4" fill="var(--surface)" stroke="${dDemux?'var(--warning)':'var(--success)'}" stroke-width="2"/>
              <text x="16" y="110" fill="var(--success)" font-size="9.5" font-weight="700">S₃' = 0</text>
              <line x1="68" y1="107" x2="120" y2="107" stroke="var(--success)" stroke-width="2"/>
              <circle cx="124" cy="107" r="4" fill="var(--surface)" stroke="var(--success)" stroke-width="1.8"/>
              <rect x="128" y="28" width="210" height="106" rx="6" fill="var(--surface-2)" stroke="var(--primary)" stroke-width="2.2"/>
              <text x="233" y="50" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="800">74HC138 当 1-8 数据分配器</text>
              <text x="233" y="72" text-anchor="middle" fill="var(--primary)" font-size="9.5" font-weight="700">地址 A₂A₁A₀=${a138[1]}${a138[2]}${a138[3]} → 选中 Y${lowIdx}'</text>
              <text x="233" y="96" text-anchor="middle" fill="${dDemux?'var(--warning)':'var(--success)'}" font-size="10" font-weight="800">Y${lowIdx}' 跟随 D = ${dDemux}</text>
              <text x="233" y="116" text-anchor="middle" fill="var(--muted)" font-size="8.5">其余 7 路未选中恒为 1</text>
              ${Array.from({length:8}, (_,k) => {
                const sel = k === lowIdx, val = sel ? dDemux : 1, y = 24 + k * 17;
                const col = sel ? (dDemux?'var(--warning)':'var(--success)') : 'var(--muted)';
                return `<line x1="338" y1="${y}" x2="430" y2="${y}" stroke="${col}" stroke-width="${sel?2.6:1.3}"/>
                        <text x="438" y="${y+3}" fill="${col}" font-size="9" font-weight="${sel?'800':'400'}">Y${k}'=${val} ${sel?'← 选中通道':''}</text>`;
              }).join("")}
            </svg>
          </div>
          <div class="muted" style="margin-top:6px;">要点：固定 <code>S₁=1, S₃'=0</code>，数据 <code>D</code> 接入 <code>S₂'</code>，被选中的 <code>Yᵢ'</code> 就实时输出 <code>D</code>。</div>`;
        p.querySelector("#sp-d-tog").onclick = () => { dDemux ^= 1; draw(); };
      }
      p.querySelectorAll("[data-m138]").forEach(b => b.onclick = () => { m138 = b.dataset.m138; draw(); });
      p.querySelectorAll("[data-a138]").forEach(b => b.onclick = () => { a138[Number(b.dataset.a138)] ^= 1; draw(); });
    }

    // --- 74HC151 ---
    if (tab === "151") {
      const p = container.querySelector("#sp-p-151");
      if (m151 === "word") {
        const idx = (a151[0]<<3)|(a151[1]<<2)|(a151[2]<<1)|a151[3];
        const u1En = a151[0] === 0, y1 = u1En ? dSel : 0, y2 = !u1En ? dSel : 0, yOut = y1 | y2;
        p.innerHTML = `
          <div class="w-between" style="margin-bottom:8px;">
            <div class="w-row">
              <button class="btn btn-sm btn-primary" data-m151="word">字扩展 (16选1)</button>
              <button class="btn btn-sm" data-m151="bit">位扩展 (2位8选1)</button>
            </div>
            <div class="w-row mono">
              ${[0,1,2,3].map(i => `<button class="btn btn-sm ${a151[i]?'btn-primary':''}" data-a151="${i}">A${"₃₂₁₀"[i]}=${a151[i]}</button>`).join("")}
              <button class="btn btn-sm ${dSel?'btn-success':''}" id="sp-d151">D选=${dSel}</button>
            </div>
          </div>
          <div class="w-panel scroll-x">
            <svg viewBox="0 0 540 166" style="width:100%;max-width:680px;display:block;margin:0 auto;" font-family="var(--mono)">
              <text x="12" y="42" fill="var(--warning)" font-size="9.5" font-weight="800">A₃=${a151[0]}</text>
              <line x1="56" y1="39" x2="152" y2="39" stroke="${u1En?'var(--success)':'var(--muted)'}" stroke-width="2"/>
              <line x1="80" y1="39" x2="80" y2="112" stroke="${!u1En?'var(--success)':'var(--muted)'}" stroke-width="1.8"/>
              <polygon points="94,102 94,122 114,112" fill="var(--surface)" stroke="${!u1En?'var(--success)':'var(--border)'}" stroke-width="1.8"/>
              <circle cx="118" cy="112" r="3.6" fill="var(--surface)" stroke="${!u1En?'var(--success)':'var(--border)'}" stroke-width="1.8"/>
              <line x1="80" y1="112" x2="94" y2="112" stroke="${!u1En?'var(--success)':'var(--muted)'}" stroke-width="1.8"/>
              <line x1="122" y1="112" x2="152" y2="112" stroke="${!u1En?'var(--success)':'var(--muted)'}" stroke-width="2"/>
              <rect x="160" y="18" width="166" height="58" rx="6" fill="var(--surface-2)" stroke="${u1En?'var(--success)':'var(--border)'}" stroke-width="${u1En?2.5:1.6}"/>
              <circle cx="156" cy="39" r="3.8" fill="var(--surface)" stroke="${u1En?'var(--success)':'var(--border)'}" stroke-width="1.8"/>
              <text x="243" y="38" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="800">U₁ 74HC151 (D₀~D₇)</text>
              <text x="243" y="53" text-anchor="middle" fill="${u1En?'var(--success)':'var(--muted)'}" font-size="8.5">${u1En?`选中 D${idx}=${dSel}`:"S'=1 → 输出0"}</text>
              <rect x="160" y="92" width="166" height="58" rx="6" fill="var(--surface-2)" stroke="${!u1En?'var(--success)':'var(--border)'}" stroke-width="${!u1En?2.5:1.6}"/>
              <circle cx="156" cy="112" r="3.8" fill="var(--surface)" stroke="${!u1En?'var(--success)':'var(--border)'}" stroke-width="1.8"/>
              <text x="243" y="112" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="800">U₂ 74HC151 (D₈~D₁₅)</text>
              <text x="243" y="127" text-anchor="middle" fill="${!u1En?'var(--success)':'var(--muted)'}" font-size="8.5">${!u1En?`选中 D${idx}=${dSel}`:"S'=1 → 输出0"}</text>
              <path d="M 326 47 L 394 47 L 394 73 L 412 73" fill="none" stroke="${y1?'var(--success)':'var(--muted)'}" stroke-width="2"/>
              <path d="M 326 121 L 394 121 L 394 91 L 412 91" fill="none" stroke="${y2?'var(--success)':'var(--muted)'}" stroke-width="2"/>
              <path d="M 408 62 Q 416 82 408 102 Q 438 102 452 82 Q 438 62 408 62 Z" fill="${yOut?'var(--success)':'var(--surface-2)'}" stroke="${yOut?'var(--success)':'var(--border)'}" stroke-width="2"/>
              <text x="428" y="86" text-anchor="middle" fill="${yOut?'#fff':'var(--text)'}" font-size="10" font-weight="800">≥1</text>
              <line x1="452" y1="82" x2="486" y2="82" stroke="${yOut?'var(--success)':'var(--muted)'}" stroke-width="2.6"/>
              <text x="492" y="86" fill="${yOut?'var(--success)':'var(--text)'}" font-size="11" font-weight="800">Y=${yOut}</text>
              <text x="243" y="162" text-anchor="middle" fill="var(--primary)" font-size="9" font-weight="700">字扩展必记：A₃ + 非门控 S'，两路 Y 经【或门】汇总</text>
            </svg>
          </div>`;
        p.querySelector("#sp-d151").onclick = () => { dSel ^= 1; draw(); };
      } else {
        const lowIdx = (a151[1]<<2)|(a151[2]<<1)|a151[3];
        p.innerHTML = `
          <div class="w-between" style="margin-bottom:8px;">
            <div class="w-row">
              <button class="btn btn-sm" data-m151="word">字扩展 (16选1)</button>
              <button class="btn btn-sm btn-success" data-m151="bit">位扩展 (2位8选1)</button>
            </div>
            <div class="w-row mono">
              ${[1,2,3].map(i => `<button class="btn btn-sm ${a151[i]?'btn-primary':''}" data-a151="${i}">A${"₃₂₁₀"[i]}=${a151[i]}</button>`).join("")}
              <button class="btn btn-sm ${dBitA?'btn-success':''}" id="sp-dba">D_A=${dBitA}</button>
              <button class="btn btn-sm ${dBitB?'btn-warn':''}" id="sp-dbb">D_B=${dBitB}</button>
            </div>
          </div>
          <div class="w-panel scroll-x">
            <svg viewBox="0 0 540 156" style="width:100%;max-width:680px;display:block;margin:0 auto;" font-family="var(--mono)">
              <text x="16" y="76" fill="var(--primary)" font-size="9.5" font-weight="800">A₂A₁A₀=${a151[1]}${a151[2]}${a151[3]}</text>
              <text x="16" y="92" fill="var(--success)" font-size="9" font-weight="700">S'=0 (全开)</text>
              <path d="M 104 80 L 128 80 M 128 48 L 128 118 M 128 48 L 162 48 M 128 118 L 162 118" fill="none" stroke="var(--primary)" stroke-width="2"/>
              <rect x="162" y="20" width="210" height="54" rx="6" fill="var(--surface-2)" stroke="var(--success)" stroke-width="2.2"/>
              <text x="267" y="42" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="800">片A 74HC151 (第1位)</text>
              <text x="267" y="58" text-anchor="middle" fill="var(--success)" font-size="8.8">D_A${lowIdx}=${dBitA}</text>
              <line x1="372" y1="47" x2="430" y2="47" stroke="${dBitA?'var(--success)':'var(--muted)'}" stroke-width="2.4"/>
              <text x="438" y="51" fill="${dBitA?'var(--success)':'var(--text)'}" font-size="11" font-weight="800">Y_A=${dBitA}</text>
              <rect x="162" y="90" width="210" height="54" rx="6" fill="var(--surface-2)" stroke="var(--warning)" stroke-width="2.2"/>
              <text x="267" y="112" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="800">片B 74HC151 (第2位)</text>
              <text x="267" y="128" text-anchor="middle" fill="var(--warning)" font-size="8.8">D_B${lowIdx}=${dBitB}</text>
              <line x1="372" y1="117" x2="430" y2="117" stroke="${dBitB?'var(--warning)':'var(--muted)'}" stroke-width="2.4"/>
              <text x="438" y="121" fill="${dBitB?'var(--warning)':'var(--text)'}" font-size="11" font-weight="800">Y_B=${dBitB}</text>
            </svg>
          </div>`;
        p.querySelector("#sp-dba").onclick = () => { dBitA ^= 1; draw(); };
        p.querySelector("#sp-dbb").onclick = () => { dBitB ^= 1; draw(); };
      }
      p.querySelectorAll("[data-m151]").forEach(b => b.onclick = () => { m151 = b.dataset.m151; draw(); });
      p.querySelectorAll("[data-a151]").forEach(b => b.onclick = () => { a151[Number(b.dataset.a151)] ^= 1; draw(); });
    }

    // --- 74HC85 ---
    if (tab === "85") {
      const p = container.querySelector("#sp-p-85");
      const hiWin = sc85 === "hi";
      const svgBody = m85 === "ser" ? `
        <svg viewBox="0 0 540 162" style="width:100%;max-width:680px;display:block;margin:0 auto;" font-family="var(--mono)">
          <text x="270" y="18" text-anchor="middle" fill="var(--warning)" font-size="10" font-weight="800">串联扩展（4片 74HC85）· 延迟逐片累加 = 4×10ns = 40 ns</text>
          ${[0,1,2,3].map(i => {
            const x = 34 + i * 128, hi = hiWin ? (i === 3) : true;
            return `<rect x="${x}" y="38" width="96" height="80" rx="6" fill="var(--surface-2)" stroke="${hi?'var(--danger)':'var(--border)'}" stroke-width="${hi?2.5:1.8}"/>
                    <text x="${x+48}" y="58" text-anchor="middle" fill="var(--text)" font-size="9.5" font-weight="800">U${"₀₁₂₃"[i]} 74HC85</text>
                    <text x="${x+48}" y="74" text-anchor="middle" fill="var(--primary)" font-size="8">${["A₃₋₀","A₇₋₄","A₁₁₋₈","A₁₅₋₁₂"][i]}</text>
                    <rect x="${x+16}" y="92" width="64" height="17" rx="4" fill="${hi?'var(--danger)':'var(--surface)'}"/>
                    <text x="${x+48}" y="104" text-anchor="middle" fill="${hi?'#fff':'var(--text)'}" font-size="8.5" font-weight="800">累计 ${(i+1)*10}ns</text>
                    ${i<3?`<line x1="${x+96}" y1="78" x2="${x+128}" y2="78" stroke="${hi?'var(--danger)':'var(--muted)'}" stroke-width="2.2"/>`:''}`;
          }).join("")}
          <text x="270" y="142" text-anchor="middle" fill="${hiWin?'var(--success)':'var(--danger)'}" font-size="9.2" font-weight="700">${hiWin?'高位直接分胜负，但最坏情况仍按 40ns 计算':'高12位相等时，结果必须从 U₀ 一路接力爬到 U₃（满 40ns）'}</text>
        </svg>` : `
        <svg viewBox="0 0 540 164" style="width:100%;max-width:680px;display:block;margin:0 auto;" font-family="var(--mono)">
          <text x="270" y="16" text-anchor="middle" fill="var(--success)" font-size="10" font-weight="800">并联扩展（5片 74HC85）· 2 级延时 = 2×10ns = 20 ns（快 1 倍！）</text>
          ${[0,1,2,3].map(i => {
            const x = 36 + i * 124, dec = (hiWin && i===3)||(!hiWin && i===0);
            return `<rect x="${x}" y="28" width="102" height="50" rx="5" fill="var(--surface-2)" stroke="${dec?'var(--success)':'var(--primary)'}" stroke-width="${dec?2.5:1.8}"/>
                    <text x="${x+51}" y="46" text-anchor="middle" fill="var(--text)" font-size="9" font-weight="800">U${"₀₁₂₃"[i]} (10ns)</text>
                    <text x="${x+51}" y="60" text-anchor="middle" fill="var(--muted)" font-size="7.8">${["A₃₋₀","A₇₋₄","A₁₁₋₈","A₁₅₋₁₂"][i]} 并行</text>
                    <path d="M ${x+51} 78 L ${x+51} 96 L ${210+i*40} 96 L ${210+i*40} 106" fill="none" stroke="${dec?'var(--success)':'var(--primary)'}" stroke-width="1.8"/>`;
          }).join("")}
          <rect x="166" y="106" width="208" height="44" rx="6" fill="var(--success)"/>
          <text x="270" y="125" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">U₄ 汇总 74HC85 (+10ns)</text>
          <text x="270" y="140" text-anchor="middle" fill="#fff" font-size="8.5">总延迟仅 20 ns · 需 5 片芯片</text>
        </svg>`;
      p.innerHTML = `
        <div class="w-between" style="margin-bottom:8px;">
          <div class="w-row">
            <button class="btn btn-sm ${m85==='ser'?'btn-warn':''}" data-m85="ser">串联 (4片·40ns)</button>
            <button class="btn btn-sm ${m85==='par'?'btn-success':''}" data-m85="par">并联 (5片·20ns)</button>
          </div>
          <div class="w-row">
            <button class="btn btn-sm ${sc85==='hi'?'btn-primary':''}" data-sc85="hi">场景1: 高位决胜</button>
            <button class="btn btn-sm ${sc85==='lo'?'btn-core':''}" data-sc85="lo">场景2: 低4位决胜</button>
          </div>
        </div>
        <div class="w-panel scroll-x">${svgBody}</div>`;
      p.querySelectorAll("[data-m85]").forEach(b => b.onclick = () => { m85 = b.dataset.m85; draw(); });
      p.querySelectorAll("[data-sc85]").forEach(b => b.onclick = () => { sc85 = b.dataset.sc85; draw(); });
    }
  }

  container.querySelectorAll("[data-st]").forEach(b => b.onclick = () => { tab = b.dataset.st; draw(); });
  draw();
};
