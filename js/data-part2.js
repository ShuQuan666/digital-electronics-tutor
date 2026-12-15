window.LECTURES = window.LECTURES || [];

window.LECTURES.push(
  {
    id: 5,
    chapter: "第3章 · 3.1~3.9",
    ppt: "ch03-1 ~ ch03-9",
    title: "CMOS 与 TTL 逻辑门电路",
    level: "foundation",
    badge: "⭐ 基础必拿",
    summary: "揭秘逻辑门里面的开关长什么样：CMOS 互补开关、OD/OC 门线与、三态门总线、正负逻辑与芯片接口避坑。",
    objectives: [
      "分清 NMOS（高电平导通）与 PMOS（低电平导通），看懂 CMOS 反相器为何几乎不耗静电流",
      "掌握漏极开路门（OD/OC）实现“线与”和三态门（TS）实现总线分时复用的原理",
      "牢记实验与作业必踩坑：CMOS 与 TTL 悬空输入、正负逻辑等效转换、扇出系数"
    ],
    modules: [
      {
        title: "模块 1：CMOS 互补开关、OD门与三态门",
        analogy: "CMOS 反相器像上下两个反向联动的闸门：PMOS 接到楼顶电源 <code>V<sub>DD</sub></code>（输入 0 才开），NMOS 接到地面 <code>GND</code>（输入 1 才开）。永远一个开、一个关，电源和地绝不会直接短路，所以手机芯片才能用 CMOS 省电！",
        concepts: [
          "<strong>CMOS 反相器口诀</strong>：<code>A = 0</code> → 上管 PMOS 导通、下管 NMOS 截止 → 输出接电源 <code>1</code>；<code>A = 1</code> → 上管截止、下管导通 → 输出接地 <code>0</code>。",
          "<strong>漏极开路门（OD 门 / TTL 中叫 OC 门）</strong>：把上拉管拆掉，允许多个门输出端直接并在一起实现<strong>“线与”</strong>，但外部<strong>必须接上拉电阻</strong>，否则输出永远变不了高电平！",
          "<strong>三态门（Three-State）</strong>：除了输出 <code>0</code> 和 <code>1</code>，多了一个使能控制端 <code>EN</code>。当禁止工作时输出呈现<strong>高阻态 Z</strong>（相当于剪断电线），多块芯片就能共用同一根总线而不会打架短路。"
        ],
        pitfalls: [
          "普通推挽输出的 CMOS/TTL 门<strong>绝对不能直接把输出端连在一起</strong>（一个出 1、一个出 0 会瞬间烧毁），只有 OD/OC 门或分时使能的三态门才能并接！",
          "画 OC/OD 门题时，忘画外部上拉电阻直接扣分。"
        ],
        widgetId: "w-lec5-cmos",
        widgetTitle: "交互实验：CMOS 互补开关演示 & 三态门总线分时复用"
      },
      {
        title: "模块 2：TTL 特性、正负逻辑与实际使用铁律",
        analogy: "就像不同国家的电源插头电压标准不同，3.3V CMOS、5V CMOS 和 5V TTL 的「高电平门槛」不一样，混接或引脚悬空就容易出故障。",
        concepts: [
          "<strong>正逻辑 vs 负逻辑</strong>：高电平=1、低电平=0 叫正逻辑；高电平=0、低电平=1 叫负逻辑。同一个电路在负逻辑下，与门会变成或门（等效互换）！",
          "<strong>扇出系数 N<sub>O</sub></strong>：一个门最多能带多少个同类下游门而不失真（TTL 典型 8~10，CMOS 低频下很大但受电容限制）。",
          "<strong>CMOS vs TTL 输入悬空（实验室头号杀手）</strong>：TTL 输入端悬空等效接高电平 <code>1</code>；<strong>CMOS 输入端悬空绝不允许</strong>（栅极极易感应静电乱跳甚至击穿，多余输入端与门接 <code>V<sub>DD</sub></code>、或门接 <code>GND</code>）！"
        ],
        pitfalls: [
          "实验接 74HC 系列（CMOS）芯片时，没用到的输入脚悬空导致电路乱闪——记住：与非门多余脚接高电平，或非门多余脚接地。"
        ]
      }
    ],
    verilogBonus: "【选修彩蛋 ch03-9】Verilog 最底层的开关级建模直接对应 MOS 管：<code>pmos p1(L, vdd, A);</code> 和 <code>nmos n1(L, gnd, A);</code>，连上拉电阻都有关键字 <code>pullup</code>。",
    quiz: [
      {
        q: "普通 CMOS 反相器输入为高电平（1）时，内部两只 MOS 管的状态是？",
        options: ["A. PMOS 导通，NMOS 截止", "B. PMOS 截止，NMOS 导通", "C. 两者同时导通", "D. 两者同时截止"],
        answer: 1,
        explain: "高电平使下管 NMOS 导通（把输出拉到 GND=0），同时使上管 PMOS 截止（断开 VDD）。",
        hook: "NMOS 高开低断，PMOS 低开高断；CMOS 永远一开一断。"
      },
      {
        q: "要把多个逻辑门的输出端直接连在同一根信号线上实现“线与”，必须选用哪种门？",
        options: ["A. 普通与非门", "B. 推挽输出反相器", "C. 漏极/集电极开路门（OD/OC）+ 外接上拉电阻", "D. 任何 CMOS 门都可以"],
        answer: 2,
        explain: "普通门直接输出并接会烧管子；必须使用 OD/OC 门并接外部上拉电阻。",
        hook: "线与必选 OD/OC，外加电阻上拉齐。"
      },
      {
        q: "在数字电路实验中，74HC 系列（CMOS）芯片多余的输入端如果悬空不接，会怎样？",
        options: ["A. 稳定等效为逻辑 1", "B. 稳定等效为逻辑 0", "C. 极易受静电和噪声干扰乱跳甚至损坏芯片，绝对禁止悬空", "D. 自动变成高阻态输出"],
        answer: 2,
        explain: "TTL 悬空等效 1，但 CMOS 栅极输入阻抗极高，悬空会感应杂波乱跳甚至静电击穿，必须按逻辑接 VDD 或 GND。",
        hook: "TTL 悬空算作 1，CMOS 悬空是大忌！"
      }
    ]
  },
  {
    id: 6,
    chapter: "第4章 · 4.1~4.3 🔥考试核心",
    ppt: "ch04-1 ~ ch04-3",
    title: "组合逻辑分析、设计与竞争冒险",
    level: "core",
    badge: "🔥 考试核心",
    summary: "期末大题绝对主力！彻底掌握组合电路「分析4步法」「设计5步法」以及竞争-冒险毛刺的判定与消除。",
    objectives: [
      "能从任何给定的组合逻辑图，按「分析 4 步法」写出最简式并归纳逻辑功能",
      "能按「设计 5 步法」完成文字应用题（如康华光火车站进站表决器、码变换器）",
      "一眼判定表达式中的「竞争-冒险」现象（L = A + A' 或 L = AA'），并用冗余项消去毛刺"
    ],
    modules: [
      {
        title: "模块 1：组合电路分析 4 步法 & 设计 5 步法",
        analogy: "组合逻辑就像「自动售货机」：只要你按下当前按钮组合，输出立刻唯一决定，完全不记得上一秒发生过什么（没有记忆元件/反馈线）。分析是“看图猜功能”，设计是“看需求画电路”。",
        concepts: [
          "<strong>🔍 分析 4 步法（看到电路图就这么写步骤分）</strong>：<br>① 由输入到输出逐级写出逻辑表达式；<br>② 化简变换为最简与或式；<br>③ 列出真值表；<br>④ 概括电路的逻辑功能（如：一致判别、多数表决、奇偶校验、半加器等）。",
          "<strong>🛠️ 设计 5 步法（康华光火车站进站表决器套路）</strong>：<br>① <strong>逻辑抽象</strong>：设输入变量（特快 A、直快 B、慢车 C：等待=1）和输出（L：允许提醒=1）；<br>② <strong>列真值表</strong>：“两种及以上等待”即 ≥2 个 1 时 L=1；<br>③ <strong>卡诺图化简</strong>：得 <code>L = AB + BC + AC</code>；<br>④ <strong>门电路变换</strong>：若要求全用与非门，连续两次取反套德摩根 <code>L = ((AB)'·(BC)'·(AC)')'</code>；<br>⑤ <strong>画逻辑图</strong>。"
        ],
        pitfalls: [
          "大题审题必看限制条件：如果题目写“<strong>仅用与非门实现</strong>”，最后一步必须把与或式转化成两次求反的与非-与非形式，不能直接画与门和或门！",
          "逻辑抽象时一定要先写清“设 A=1 表示……，L=1 表示……”，这是老师给步骤分的第一眼。"
        ],
        widgetId: "w-lec6-combo",
        widgetTitle: "🔥 考试核心实验 1：组合分析 4 步法 / 火车站表决器设计 5 步法工作台"
      },
      {
        title: "模块 2：竞争-冒险（毛刺）的产生与消除",
        analogy: "设想 <code>L = A·B + A'·C</code>，当 <code>B=1, C=1</code> 时，理论上 <code>L = A + A' = 1</code> 永远稳如泰山。可现实中 <code>A'</code> 要经过一个非门会慢几纳秒！当 <code>A</code> 从 1 变 0 时，<code>A</code> 已经归 0，而 <code>A'</code> 还没来得及变成 1，中间瞬间出现 <code>0 + 0 = 0</code> 的向下尖峰毛刺（0 型冒险）！",
        concepts: [
          "<strong>竞争与冒险</strong>：同一信号经不同路径到达同一逻辑门，变化时间一快一慢叫<strong>竞争</strong>；由此产生错误瞬间尖脉冲叫<strong>冒险</strong>。",
          "<strong>代数判据</strong>：把某些变量固定为 0 或 1 后，若函数能化简成 <code>L = A + A'</code>（产生负脉冲 <strong>0 型冒险</strong>）或 <code>L = A·A'</code>（产生正脉冲 <strong>1 型冒险</strong>），就存在竞争-冒险！",
          "<strong>三大消除法（卡诺图加“搭桥圈”最常考！）</strong>：<br>① <strong>增加冗余项（卡诺图看图法）</strong>：只要卡诺图上有两个<strong>相切但没连在一起的圈</strong>，就额外加一个把它们边界“搭桥”圈起来的冗余项（例如 <code>AB + A'C</code> 补上 <code>+ BC</code>，当 B=C=1 时 BC 稳稳托住输出=1）；<br>② 输出端并接小滤波电容；<br>③ 引入选通脉冲避开跳变沿。"
        ],
        pitfalls: [
          "化简题要求“最简电路”，而消冒险题要“<strong>故意加冗余项（搭桥圈）</strong>”，千万别搞反——消冒险不能只为了省门把搭桥圈又删回去！"
        ],
        widgetId: "w-lec6-hazard",
        widgetTitle: "🔥 考试核心实验 2：竞争-冒险毛刺示波器 & 搭桥圈消险象"
      }
    ],
    quiz: [
      {
        q: "要将最简与或式 L = AB + CD 改用“全与非门”实现，正确的变换结果是？",
        options: ["A. (AB)' + (CD)'", "B. ((AB)' · (CD)')'", "C. (A+B)' · (C+D)'", "D. (A'B') · (C'D')"],
        answer: 1,
        explain: "对 L 取两次非再对内层用德摩根定理：L = (L')' = ((AB + CD)')' = ((AB)'·(CD)')'，全变成与非门！",
        hook: "与或转全与非：整体加两杠，拆开下面那一条长杠。"
      },
      {
        q: "已知某组合电路逻辑函数 L = A'B + AC，当 B=1 且 C=1 时，若 A 从 0 变到 1，则电路可能产生什么现象？",
        options: ["A. 不会有冒险", "B. 化简成 A' + A，可能产生负向毛刺（0 型冒险）", "C. 化简成 A·A'，可能产生正向毛刺（1 型冒险）", "D. 电路直接锁死"],
        answer: 1,
        explain: "代入 B=1, C=1 得 L = A' + A，符合 0 型冒险条件；当 A 由 0→1 时若非门滞后导致两端短暂全 0，则瞬间跌出 0 脉冲。加冗余项 BC 即可消除。",
        hook: "出现 A+A' 是 0 型负脉冲冒险；出现 A·A' 是 1 型正脉冲冒险。"
      },
      {
        q: "在卡诺图上，判断能否通过增加冗余项消除冒险的方法是寻找？",
        options: ["A. 孤立的 1 格", "B. 全为 × 的区域", "C. 相切（相邻）但未包含在同一个圈内的两个卡诺圈，加一个跨越两圈交界的搭桥圈", "D. 四个角落的 1"],
        answer: 2,
        explain: "卡诺图里两个相邻圈边界没有重叠时，跨边界跳转就会出现竞争冒险，用一个覆盖边界两格的冗余“搭桥圈”即可消险。",
        hook: "消冒险找“相切圈”，跨边界搭座桥就能稳住电平。"
      }
    ]
  },
  {
    id: 7,
    chapter: "第4章 · 4.4~4.6 🔥考试核心",
    ppt: "ch04-4 ~ ch04-6",
    title: "常用中规模组合集成器件",
    level: "core",
    badge: "🔥 考试核心",
    summary: "第4章另一半必考重头戏！吃透优先编码器、3-8 译码器（74HC138）与数据选择器（74HC151）实现任意逻辑函数的标准套路。",
    objectives: [
      "理解优先编码器（74HC148）的高优先级屏蔽规则",
      "熟练用 74HC138（3-8 译码器）+ 与非门实现任意 3 变量逻辑函数，死守使能端条件",
      "精通 74HC151（8选1 MUX）降维实现 4 变量逻辑函数的「D₀~D₇ 配值法」"
    ],
    modules: [
      {
        title: "模块 1：优先编码器 & 3-8 译码器（74HC138）实操",
        analogy: "<strong>编码器</strong>像点菜编号（把 8 个按键压成 3 位二进制；<strong>优先编码器</strong>是急诊室，危重病人 I₇ 来了不管 I₁ 叫没叫都先看 I₇）。<strong>译码器</strong>刚好相反，像快递柜取件码（输入 3 位地址，精确打开 8 个柜门中的那 1 个）。",
        concepts: [
          "<strong>74HC138 三大铁律（考试画图必查！）</strong>：<br>① <strong>工作使能条件</strong>：必须 <code>S<sub>1</sub> = 1</code> 且 <code>S<sub>2</sub>' = 0</code> 且 <code>S<sub>3</sub>' = 0</code>，芯片才工作，否则 8 个输出全为 <code>1</code>（无效）；<br>② <strong>输出低电平有效</strong>：选中第 <code>i</code> 路时 <code>Y<sub>i</sub>' = 0</code>（即最小项的反 <code>m<sub>i</sub>'</code>），其余 7 路为 <code>1</code>；<br>③ <strong>用 74138 实现函数</strong>：把要用的最小项对应的 <code>Y<sub>i</sub>'</code> 脚<strong>直接接进一个与非门</strong>，即 <code>L = (Y<sub>a</sub>' · Y<sub>b</sub>' · ...)' = m<sub>a</sub> + m<sub>b</sub> + ...</code>！"
        ],
        pitfalls: [
          "画 74HC138 接线图时，<strong>千万别忘了接三个使能端</strong>（S₁ 接 1，S₂' 和 S₃' 接 0），否则直接被判功能不工作！",
          "若真值表 1 的个数很多（超过 4 个），用 74138 时可以先求 <code>L'</code> 接<strong>与门</strong>，或者选那些 0 的引脚接与门，元件更少。"
        ],
        widgetId: "w-lec7-138",
        widgetTitle: "🔥 考试核心实验 1：74HC138 3-8译码器 & 与非门搭逻辑函数"
      },
      {
        title: "模块 2：数据选择器（74HC151 MUX）实现高维逻辑函数",
        analogy: "数据选择器就像电视遥控器：地址端 <code>A<sub>2</sub>A<sub>1</sub>A<sub>0</sub></code> 决定调到第几个频道（0~7号），输出端 <code>Y</code> 就老老实实播哪个频道 <code>D<sub>i</sub></code> 的内容。",
        concepts: [
          "<strong>74HC151 特征公式</strong>：当使能端 <code>S' = 0</code> 时，<code>Y = Σ<sub>i=0..7</sub> m<sub>i</sub> · D<sub>i</sub></code>（<code>W = Y'</code> 为反相输出）。",
          "<strong>考场降维必杀技（用 8选1 MUX 实现 4 变量函数 L(A,B,C,D)）</strong>：<br>① 把前 3 个变量 <code>A, B, C</code> 接到选择端 <code>A<sub>2</sub>, A<sub>1</sub>, A<sub>0</sub></code>；<br>② 按 <code>ABC</code> 分成 8 组，每组里只剩第 4 个变量 <code>D</code> 的两行（<code>D=0</code> 和 <code>D=1</code>）；<br>③ 观察这两行 L 的取值，直接给对应数据端 <code>D<sub>i</sub></code> 赋值：两行都 0 填 <code>0</code>；两行都 1 填 <code>1</code>；和 D 一样填 <code>D</code>；和 D 相反填 <code>D'</code>！"
        ],
        pitfalls: [
          "74HC151 使能端 <code>S'</code> 是<strong>低电平有效（必须接地 = 0）</strong>，画图忘接地也会丢步骤分！",
          "注意 <code>A<sub>2</sub></code> 是最高位，对应 <code>A</code>，别和 <code>A<sub>0</sub></code> 接反了。"
        ],
        widgetId: "w-lec7-mux",
        widgetTitle: "🔥 考试核心实验 2：74HC151 数据选择器降维设计 4 变量函数神器"
      }
    ],
    verilogBonus: "【选修彩蛋 ch04-6】在 Verilog 行为级建模里，数据选择器就是一行三元运算符或 <code>case(sel)</code> 语句，例如 4 选 1 MUX 只需 4 行 <code>case</code>，综合工具会自动帮你生成标准 MUX 硬件。",
    quiz: [
      {
        q: "要使 3-8 译码器 74HC138 正常工作（而非禁止态），其使能端 (S₁, S₂', S₃') 必须满足？",
        options: ["A. (0, 0, 0)", "B. (1, 1, 1)", "C. (1, 0, 0)", "D. (0, 1, 1)"],
        answer: 2,
        explain: "S₁ 高电平有效（接1），S₂' 和 S₃' 低电平有效（均接0），合起来 (1,0,0) 才能使能译码。",
        hook: "138 使能铁律：一高两低（S₁=1, S₂'=0, S₃'=0）。"
      },
      {
        q: "用 74HC138 正常译码并加一个 3 输入与非门，把 Y₁', Y₄', Y₇' 接到与非门输入端，输出函数 L(A₂,A₁,A₀) 等于？",
        options: ["A. Σm(1, 4, 7)", "B. ΠM(1, 4, 7)", "C. Σm(0, 2, 3, 5, 6)", "D. m₁ · m₄ · m₇"],
        answer: 0,
        explain: "74138 输出 Yi' = mi'，接进与非门后 L = (m₁' · m₄' · m₇')' = m₁ + m₄ + m₇ = Σm(1, 4, 7)。",
        hook: "138 低有效配与非门：接哪几个脚，就是哪几个最小项之和！"
      },
      {
        q: "用 8 选 1 数据选择器 74HC151 实现 4 变量函数 L(A,B,C,D) 时，将 A,B,C 接 A₂,A₁,A₀。若在 ABC=010 时，D=0 得 L=1，D=1 得 L=0，则数据端 D₂ 应接？",
        options: ["A. 0", "B. 1", "C. D", "D. D'"],
        answer: 3,
        explain: "ABC=010 对应通道 D₂；当 D=0 时 L=1，D=1 时 L=0，正好与 D 相反，因此 D₂ = D'。",
        hook: "MUX 降维口诀：全0填0、全1填1、同D填D、反D填D'。"
      },
      {
        q: "某 8-3 优先编码器 74HC148 中，I₇ 优先级最高、I₀ 最低。如果此时同时按下 I₂ 和 I₆ 两个有效请求，编码结果反映的是？",
        options: ["A. I₂", "B. I₆", "C. I₂ + I₆ = 8", "D. 出错无输出"],
        answer: 1,
        explain: "优先编码器永远只响应优先级最高的有效输入，因此 I₆ 屏蔽 I₂，输出 I₆ 对应的编码。",
        hook: "优先编码器看大哥：谁优先级高就编谁，低优先级直接被屏蔽。"
      }
    ]
  },
  {
    id: 8,
    chapter: "第5章 · 5.1~5.6",
    ppt: "ch05-1 ~ ch05-6",
    title: "锁存器与各类触发器",
    level: "foundation",
    badge: "⭐ 基础必拿",
    summary: "数字电路从这里开始拥有「记忆力」！彻底分清电平敏感的锁存器与边沿敏感的触发器，背牢四大触发器特性方程。",
    objectives: [
      "理解双稳态和 SR 锁存器消除机械按键抖动的原理",
      "彻底分清「锁存器（电平透明）」和「触发器（边沿采样）」的波形差异",
      "默写 D、JK、T、SR 触发器特性方程，并用异步置位/清零端（SD'、RD'）画出准确波形"
    ],
    modules: [
      {
        title: "模块 1：从锁存器到边沿触发器（为什么要有边沿触发？）",
        analogy: "<strong>锁存器</strong>就像开着门拍合照：只要门开着（使能 E=1，高电平期间），里面的人乱动照片就会拍糊（输入变化会直接透传到输出，容易“空翻”）。<strong>边沿触发器</strong>就像高速相机闪光灯：只在时钟从 0 跳到 1（上升沿 <code>↑</code>）或从 1 跳到 0（下降沿 <code>↓</code>）的那一微秒咔嚓拍一张，其余时间输入怎么抖都不理！",
        concepts: [
          "<strong>基本 SR 锁存器</strong>：核心用两个交叉耦合的与非门/或非门实现 0/1 双稳态记忆，<strong>约束条件</strong>：不能同时让有效置位和有效复位同时生效（例如高电平有效时 <code>S·R = 0</code>），常用来做开关消抖。",
          "<strong>边沿识别符号</strong>：芯片时钟端 <code>CP/CLK</code> 带三角形 <code>▷</code> 表示<strong>上升沿触发</strong>；带小圆圈+三角形 <code>○▷</code> 表示<strong>下降沿触发</strong>。"
        ],
        pitfalls: [
          "画波形题第一步：先用红笔看清时钟符号是「无圆圈上升沿 ↑」还是「有圆圈下降沿 ↓」，还是「锁存器高电平有效」，一步看错整题白画！"
        ]
      },
      {
        title: "模块 2：四大触发器特性方程 & 异步控制铁律",
        analogy: "触发器就像不同性格的记录员：D 触发器“复读机”（给啥记啥），T 触发器“拨动开关”（T=1 就翻转），JK 触发器“全能冠军”（能保持、能置0、能置1、还能翻转）。",
        concepts: [
          "<strong>四大特性方程（必背！）</strong>：<br>① <strong>D 触发器</strong>：<code>Q<sup>n+1</sup> = D</code>（最简单、也是用得最多的芯片如 74HC74）；<br>② <strong>JK 触发器</strong>：<code>Q<sup>n+1</sup> = J·(Q<sup>n</sup>)' + K'·Q<sup>n</sup></code>（00保持、01置0、10置1、<strong>11翻转</strong>）；<br>③ <strong>T 触发器</strong>：<code>Q<sup>n+1</sup> = T ⊕ Q<sup>n</sup></code>（T=0 保持，T=1 翻转；把 T 接 1 就是二分频 <code>T'</code> 触发器！）；<br>④ <strong>SR 触发器</strong>：<code>Q<sup>n+1</sup> = S + R'·Q<sup>n</sup></code>（约束 <code>SR=0</code>）。",
          "<strong>异步置位 S<sub>D</sub>' / 异步清零 R<sub>D</sub>'（最高优先级！）</strong>：一旦 <code>R<sub>D</sub>'=0</code>，<strong>不等时钟沿</strong>，Q 立刻瞬间归 0！"
        ],
        pitfalls: [
          "画 JK/D 触发器波形时，记住<strong>边沿触发器看的是触发沿到来前那一瞬间</strong>的 J、K、D 电平（建立时间），而不是触发沿刚过后的新电平！",
          "遇到带 <code>S<sub>D</sub>'</code> 或 <code>R<sub>D</sub>'</code> 的题，不管时钟到没到，只要它们拉低成 0，Q 波形当场强行变 1 或变 0。"
        ],
        widgetId: "w-lec8-ff",
        widgetTitle: "交互实验：D / JK / T 触发器 vs D 锁存器实时时钟波形实验室"
      }
    ],
    verilogBonus: "【选修彩蛋 ch05-6】边沿 D 触发器在 Verilog 里就是黄金模板：<code>always @(posedge clk) q &lt;= d;</code>（注意时序逻辑一定要用非阻塞赋值 <code>&lt;=</code>）。",
    quiz: [
      {
        q: "边沿触发器和电平敏感锁存器最本质的区别在于？",
        options: ["A. 锁存器只能存 0 不能存 1", "B. 触发器只在时钟跳变沿（上升沿或下降沿）瞬间采样输入并更新状态，其余时间输入变化不影响输出", "C. 触发器不需要电源", "D. 锁存器不能用门电路搭"],
        answer: 1,
        explain: "锁存器在使能电平期间一直“透明”，容易空翻或受毛刺影响；边沿触发器只在跳变沿瞬间采样。",
        hook: "锁存器看电平（门开着就透传），触发器看跳变沿（咔嚓拍一瞬）。"
      },
      {
        q: "已知 JK 触发器当前状态 Qⁿ = 1，输入 J = 1, K = 1，下一个有效时钟沿过后 Qⁿ⁺¹ 等于？",
        options: ["A. 0", "B. 1", "C. 不定态", "D. 与时钟频率有关"],
        answer: 0,
        explain: "JK 触发器在 J=K=1 时进入翻转模式，Qⁿ⁺¹ = (Qⁿ)'，由 1 翻转为 0。",
        hook: "JK 歌诀：00不变 01清零，10置1 11翻转。"
      },
      {
        q: "把 D 触发器的反相输出端 Q' 直接连回自己的输入端 D（即 D = Q'），每来一个时钟脉冲会怎样？",
        options: ["A. 输出永远保持 0", "B. 输出永远保持 1", "C. 每来一个有效时钟沿就翻转一次，变成二分频 T' 触发器", "D. 电路烧毁"],
        answer: 2,
        explain: "Qⁿ⁺¹ = D = (Qⁿ)'，每次有效沿状态都取反，周期变成时钟的 2 倍，即二分频。",
        hook: "D 接 Q' 就变 T'，来个时钟翻一回（二分频）。"
      }
    ]
  }
);
