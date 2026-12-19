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
    ],
    bigProblems: [
      {
        title: "大题 1：分析复杂 CMOS 逻辑门电路（写出表达式并判逻辑功能）",
        type: "电路分析大题 · 10分",
        stem: "已知某 CMOS 门电路结构如下：<br>• <strong>上拉网络（PUN，PMOS 管，接 V<sub>DD</sub>）</strong>：PMOS 管 T<sub>P1</sub>(栅极 A) 与 T<sub>P2</sub>(栅极 B) <strong>串联</strong>后，再与 T<sub>P3</sub>(栅极 C) <strong>并联</strong>；<br>• <strong>下拉网络（PDN，NMOS 管，接 GND）</strong>：NMOS 管 T<sub>N1</sub>(栅极 A) 与 T<sub>N2</sub>(栅极 B) <strong>并联</strong>后，再与 T<sub>N3</sub>(栅极 C) <strong>串联</strong>；<br>试写出输出 <code>L(A,B,C)</code> 的逻辑表达式，并指出其逻辑功能。",
        hint: "对偶定律秒杀法：先看下拉网络（NMOS 管，高电平 1 导通）什么时候把输出拉到 0，把“导通条件”整体取反就是 L！",
        steps: [
          { t: "第 1 步：写出下拉网络导通（L = 0）的条件", body: "NMOS 为高电平（1）导通。下拉网络由「(T<sub>N1</sub> ∥ T<sub>N2</sub>) 串联 T<sub>N3</sub>」构成：<br>• 并联表示<strong>或</strong>：<code>A + B</code><br>• 串联表示<strong>与</strong>：<code>(A + B) · C</code><br>即当 <code>(A + B)C = 1</code> 时下拉导通，输出 <code>L = 0</code>。" },
          { t: "第 2 步：验证上拉网络互补导通（L = 1）", body: "上拉 PMOS（低电平 0 导通）为「(T<sub>P1</sub> 串联 T<sub>P2</sub>) ∥ T<sub>P3</sub>」，导通条件 <code>A'B' + C'</code>，恰好等于 <code>((A + B)C)'</code>，满足互补条件（不会上下同时导通烧管）。" },
          { t: "第 3 步：写出最终函数与功能", body: "<strong><code>L = ((A + B) · C)' = A'B' + C'</code></strong>，其逻辑功能是<strong>与或非（准确地说：先或后与非门，即 (A+B) 与 C 的与非）</strong>。" }
        ],
        rubric: "🎯 阅卷采分点：分析任何复杂 CMOS 门，一律先看「下拉 NMOS 串联=与、并联=或」，写出下拉导通式再加一大杠取反！"
      },
      {
        title: "大题 2：74HC04 / OD 门驱动 LED 接口设计与限流电阻计算",
        type: "工程计算大题 · 8分",
        stem: "采用工作电压 <code>V<sub>CC</sub> = 5V</code> 的 CMOS 反相器 74HC04 驱动一只红色发光二极管 LED（正向导通压降 <code>V<sub>F</sub> = 2.0V</code>，要求工作电流 <code>I<sub>F</sub> = 10mA</code>），要求反相器<strong>输入为高电平（1）时 LED 点亮</strong>。请设计接口接法并计算串联限流电阻 <code>R</code> 的阻值（设反相器输出低电平 <code>V<sub>OL</sub> ≈ 0V</code>）。",
        hint: "输入=1 时反相器输出=0（低电平灌电流能力强！），所以 LED 应该阳极接 +5V 还是阴极接 +5V？",
        steps: [
          { t: "第 1 步：确定电路连接方式（灌电流接法）", body: "当输入 <code>A = 1</code> 时，反相器输出 <code>L = 0</code>（约 0V）。为使 LED 导通发光，应把 <strong>+5V → 限流电阻 R → LED 阳极(+) → LED 阴极(-) → 接反相器输出端 L</strong>（灌电流驱动）。" },
          { t: "第 2 步：计算限流电阻 R", body: "<code>R = (V<sub>CC</sub> - V<sub>F</sub> - V<sub>OL</sub>) / I<sub>F</sub> = (5.0 - 2.0 - 0) / 0.01 = 300 Ω</code>（工程上可选标称值 <code>300Ω</code> 或 <code>330Ω</code>）。" }
        ],
        rubric: "🎯 常见坑点：若接成“输出→LED→GND”（拉电流），则输入=1时输出=0反而不亮，且门电路灌电流能力通常优于拉电流！"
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
    ],
    bigProblems: [
      {
        title: "🔥 大题 1（分析）：给定多层与非门组合逻辑电路，按 4 步法反推功能",
        type: "组合分析大题 · 12分",
        stem: "某组合逻辑电路由 4 只与非门组成（输入为 A, B, C，其中 G₁=(AB)', G₂=(A·G₁)', G₃=(B·G₁)', G₄=(G₂·G₃)', 且输出还经过一道与门/异或门 <code>L = G₄ ⊕ C</code> —— 试简化分析核心电路：设三级与非门先求出 <code>Y = ((A·(AB)')' · (B·(AB)')')'</code>，再与 <code>C</code> 异或得 <code>L = Y ⊕ C</code>，同时求进位 <code>C<sub>o</sub> = (AB)' ' · ...</code> 简化如下：请分析图 1 所示电路：<code>G₁ = (AB)'</code>，<code>G₂ = (A·G₁)'</code>，<code>G₃ = (B·G₁)'</code>，<code>S = (G₂·G₃)'</code>，<code>C<sub>o</sub> = (G₁)'</code> 的逻辑功能）。",
        diagram: `<svg width="310" height="118" viewBox="0 0 310 118" style="display:block;margin:0 auto;" class="mono">
          <text x="8" y="34" fill="var(--primary)" font-size="13" font-weight="800">A</text>
          <text x="8" y="84" fill="var(--primary)" font-size="13" font-weight="800">B</text>
          <line x1="24" y1="30" x2="122" y2="30" stroke="var(--text)" stroke-width="2"/>
          <line x1="24" y1="80" x2="122" y2="80" stroke="var(--text)" stroke-width="2"/>
          <line x1="48" y1="30" x2="48" y2="48" stroke="var(--text)" stroke-width="1.8"/>
          <line x1="48" y1="80" x2="48" y2="62" stroke="var(--text)" stroke-width="1.8"/>
          <rect x="58" y="42" width="40" height="26" rx="4" fill="var(--surface-2)" stroke="var(--text)" stroke-width="1.8"/>
          <text x="78" y="59" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">G₁&amp;○</text>
          <rect x="122" y="18" width="44" height="28" rx="4" fill="var(--surface-2)" stroke="var(--text)" stroke-width="1.8"/>
          <text x="144" y="36" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">G₂&amp;○</text>
          <rect x="122" y="64" width="44" height="28" rx="4" fill="var(--surface-2)" stroke="var(--text)" stroke-width="1.8"/>
          <text x="144" y="82" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">G₃&amp;○</text>
          <line x1="98" y1="55" x2="112" y2="55" stroke="var(--text)" stroke-width="1.8"/>
          <line x1="112" y1="38" x2="112" y2="72" stroke="var(--text)" stroke-width="1.8"/>
          <line x1="112" y1="38" x2="122" y2="38" stroke="var(--text)" stroke-width="1.8"/>
          <line x1="112" y1="72" x2="122" y2="72" stroke="var(--text)" stroke-width="1.8"/>
          <rect x="192" y="41" width="46" height="28" rx="4" fill="var(--surface-2)" stroke="var(--text)" stroke-width="1.8"/>
          <text x="215" y="59" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">G₄&amp;○</text>
          <line x1="166" y1="32" x2="192" y2="48" stroke="var(--text)" stroke-width="1.8"/>
          <line x1="166" y1="78" x2="192" y2="62" stroke="var(--text)" stroke-width="1.8"/>
          <line x1="238" y1="55" x2="275" y2="55" stroke="var(--success)" stroke-width="2.5"/>
          <text x="280" y="59" fill="var(--success)" font-size="13" font-weight="800">S</text>
          <line x1="106" y1="55" x2="106" y2="104" stroke="var(--warning)" stroke-width="1.8"/>
          <rect x="192" y="92" width="46" height="22" rx="4" fill="var(--surface-2)" stroke="var(--warning)" stroke-width="1.8"/>
          <text x="215" y="107" text-anchor="middle" fill="var(--warning)" font-size="11" font-weight="700">NOT</text>
          <line x1="106" y1="104" x2="192" y2="104" stroke="var(--warning)" stroke-width="1.8"/>
          <line x1="238" y1="104" x2="275" y2="104" stroke="var(--warning)" stroke-width="2.5"/>
          <text x="280" y="108" fill="var(--warning)" font-size="13" font-weight="800">Co</text>
        </svg>`,
        hint: "严格按「逐级写式 → 德摩根化简 → 列真值表 → 概括功能」4 步答题！",
        steps: [
          { t: "第 1 步：由输入到输出逐级写表达式", body: "• <code>G₁ = (AB)'</code><br>• <code>G₂ = (A · (AB)')'</code>，<code>G₃ = (B · (AB)')'</code><br>• <code>S = (G₂ · G₃)'</code>；<code>C<sub>o</sub> = (G₁)' = ((AB)')'</code>" },
          { t: "第 2 步：德摩根化简至最简与或式", body: "• <code>G₂ = A' + AB = A' + B</code>；同理 <code>G₃ = B' + A</code><br>• <code>S = ((A'+B)(A+B'))' = (A'B' + AB)' = (A'B')'·(AB)' = (A+B)(A'+B') = A'B + AB' = A ⊕ B</code><br>• <code>C<sub>o</sub> = A · B</code>" },
          { t: "第 3 步：列真值表", body: "(0,0)→S=0,Co=0；(0,1)→S=1,Co=0；(1,0)→S=1,Co=0；(1,1)→S=0,Co=1。" },
          { t: "第 4 步：归纳逻辑功能", body: "该电路实现两个 1 位二进制数 A 与 B 相加（不计低位进位），S 为本位和、C<sub>o</sub> 为向高位进位，是一个<strong>二进制半加器</strong>！" }
        ],
        rubric: "🎯 采分点：必须写出 4 个完整步骤，尤其最后要明确说出「半加器」这个标准名词。"
      },
      {
        title: "🔥 大题 2（设计）：主裁判+两副裁判表决电路（全与非门实现）",
        type: "组合设计大题 · 12分",
        stem: "某比赛设主裁判 A、副裁判 B 和 C 共 3 人表决。规则：<strong>只有主裁判 A 同意，且至少有一名副裁判同意时，表决才通过</strong>（同意=1，不同意=0；通过 L=1，不通过 L=0）。试用<strong>最少的与非门</strong>设计该电路。",
        hint: "先在真值表把“主裁判 A=0”的那 4 行全标成 L=0！千万别把题设当成普通三人多数表决。",
        steps: [
          { t: "第 1 步：逻辑抽象与列真值表", body: "设 A, B, C 同意=1、反对=0；通过 L=1。<br>当 A=0 时不管 B,C 是谁，L=0；当 A=1 且 (B,C) 为 01, 10, 11 时 L=1。<br>得最小项：<code>L(A,B,C) = Σm(5, 6, 7)</code>。" },
          { t: "第 2 步：卡诺图化简", body: "m₅(101) 与 m₇(111) 圈 2 格得 <code>AC</code>；m₆(110) 与 m₇(111) 圈 2 格得 <code>AB</code>。<br>最简与或式：<strong><code>L = AB + AC</code></strong>。" },
          { t: "第 3 步：变换为全与非门表达式", body: "<strong><code>L = ((AB)' · (AC)')'</code></strong>（共需 3 个二输入与非门！提示：也可写成 <code>L = A(B+C)</code>，但若限全与非门，<code>((AB)'·(AC)')'</code> 最省且只有两级延迟）。" }
        ],
        rubric: "🎯 阅卷采分点：写出“设 A=1 表示同意，L=1 表示通过”的逻辑抽象定义（2分），真值表（3分），卡诺图化简（3分），全与非门变换及画图（4分）。"
      },
      {
        title: "🔥 大题 3（多输出设计）：4 位自然二进制 → 4 位格雷码转换电路",
        type: "码变换设计大题 · 10分",
        stem: "设计一个组合逻辑电路，将 4 位自然二进制码 <code>B₃B₂B₁B₀</code> 转换为 4 位格雷码 <code>G₃G₂G₁G₀</code>，请写出各输出位的最简表达式并说明需要哪些门电路实现。",
        hint: "可以直接对照第 1 讲的 0~15 二进制与格雷码对照表画 4 张卡诺图，观察每一张图的“棋盘格”规律！",
        steps: [
          { t: "第 1 步：列出 4 个输出真值表（0~15）", body: "0→0000，1→0001，2→0011，3→0010，4→0110，5→0111，6→0101，7→0100，8→1100，9→1101……" },
          { t: "第 2 步：分别卡诺图化简（核心结论）", body: "• <code>G₃ = Σm(8..15) = B₃</code>（直接连线，0个门！）<br>• <code>G₂ = B₃'B₂ + B₃B₂' = B₃ ⊕ B₂</code><br>• <code>G₁ = B₂'B₁ + B₂B₁' = B₂ ⊕ B₁</code><br>• <code>G₀ = B₁'B₀ + B₁B₀' = B₁ ⊕ B₀</code>" },
          { t: "第 3 步：画逻辑图方案", body: "仅需 <strong>3 只二输入异或门</strong> 即可完成全部 4 位码转换，是组合码变换最经典的极简结论！" }
        ],
        rubric: "🎯 考场提醒：如果题目要求“全与非门”，每个异或门需用 4 只与非门替代；若不限门类，直接画 3 个异或门最得分。"
      },
      {
        title: "🔥 大题 4（竞争-冒险）：判定电路险象类型并利用卡诺图消除",
        type: "冒险判别大题 · 10分",
        stem: "已知某组合逻辑函数为 <code>L(A,B,C) = AB' + BC + A'C'</code>：<br>（1）判断该函数在哪些输入变化情况下存在竞争-冒险，属于 0 型还是 1 型冒险？<br>（2）请通过<strong>增加冗余项</strong>的方法消除所有可能出现的竞争-冒险。",
        hint: "在卡诺图上画出 AB'、BC、A'C' 这三个圈，看看哪两个圈边界「挨着却没重合」——每一对相切边界都要搭一座桥！",
        steps: [
          { t: "第 1 步：卡诺图分析相切圈", body: "3 个乘积项各占 2 格：<br>• <code>AB'</code> 覆盖 m₄(100), m₅(101)<br>• <code>BC</code> 覆盖 m₃(011), m₇(111)<br>• <code>A'C'</code> 覆盖 m₀(000), m₂(010)" },
          { t: "第 2 步：找出所有会化简成 X+X' 的条件（0 型冒险）", body: "• 令 <code>A=1, C=1</code>：<code>L = B' + B</code>（B 变化时存在 <strong>0 型冒险</strong>，m₅ 与 m₇ 相切！）<br>• 令 <code>B=0, C=0</code>：<code>L = A + A'</code>（A 变化时存在 <strong>0 型冒险</strong>，m₀ 与 m₄ 相切！）<br>• 令 <code>A=0, B=1</code>：<code>L = C + C'</code>（C 变化时存在 <strong>0 型冒险</strong>，m₂ 与 m₃ 相切！）" },
          { t: "第 3 步：逐一加冗余搭桥项彻底消险", body: "三对相切圈对应加上三个冗余项（<code>AC</code> 搭 m₅-m₇；<code>B'C'</code> 搭 m₀-m₄；<code>A'B</code> 搭 m₂-m₃）：<br><strong><code>L = AB' + BC + A'C' + AC + B'C' + A'B</code></strong>（三对桥全搭齐，任何单变量跳变均无冒险！）。" }
        ],
        rubric: "🎯 采分点：这道题有 3 处相切边界，少找一处就少加一个冗余项，卡诺图法一眼能找全不漏项！"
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
    summary: "康华光 4.4 & 4.5 完整版！吃透编码器(74HC148/CD4532)、译码器/数据分配器(74HC138)、数据选择器(74HC151/153)、七段显示译码(74HC4511)、数值比较器(74HC85)、超前进位加法器(74HC283)与组合 PLD 点阵图。",
    objectives: [
      "分清普通编码器与优先编码器（74HC148 / CD4532），熟练掌握 74HC138（3-8 译码器）与数据分配器原理",
      "精通 74HC151（8选1 MUX）与 74HC153（双4选1）降维实现逻辑函数",
      "掌握七段显示译码器 74HC4511、4位数值比较器 74HC85（含串/并联扩展）和 4位超前进位加法器 74HC283",
      "能一眼区分 PROM / PAL / PLA 组合可编程逻辑器件的固定(•)与可编程(×)阵列"
    ],
    modules: [
      {
        title: "模块 1：编码器（74HC148/CD4532）、译码器（74HC138）与数据分配器",
        analogy: "<strong>编码器</strong>像急诊室叫号（只给优先级最高者编 3 位码）；<strong>译码器（74HC138）</strong>像快递柜（3 位地址精确打开 1 个柜门）；把公共数据往不同通道分发出去就叫<strong>数据分配器（DMUX）</strong>——把 74HC138 的使能端当成数据输入，它立刻就变身 1 路→8 路数据分配器！",
        concepts: [
          "<strong>普通 vs 优先编码器</strong>：普通编码器同一时刻只允许 1 个有效输入；优先编码器（如 <strong>74HC148</strong> 低电平有效输出反码、<strong>CD4532</strong> 高电平有效）允许多路同时有效，只响应最高优先级。",
          "<strong>74HC138 三大铁律</strong>：① 使能 <code>S₁=1, S₂'=0, S₃'=0</code>；② 低有效输出 <code>Yᵢ' = mᵢ'</code>；③ 外接与非门得最小项之和 <code>L = (Yₐ'·Y_b'·...)' = Σm</code>。两片级联 4-16 译码器无需非门，<code>A</code> 分接片1的 <code>S₂'</code> 和片2的 <code>S₁</code>。",
          "<strong>二-十进制译码器</strong>：只译 <code>0000~1001</code>，<code>1010~1111</code> 伪码输出全高电平 <code>1</code>。"
        ],
        pitfalls: [
          "画 74HC138 接线图时<strong>必接 3 个使能端</strong>；74HC148 的输出 <code>A₂'A₁'A₀'</code> 是<strong>反码且低有效</strong>（例如 I₆'=0 时输出 001，而不是 110）！"
        ],
        widgetId: "w-lec7-138",
        widgetTitle: "🔥 考试核心实验 1：74HC138 译码器+与非门 & 74HC148 优先编码器真实芯片图"
      },
      {
        title: "模块 2：数据选择器（74HC151 / 74HC153）降维设计神器",
        analogy: "数据选择器就像电视遥控器：地址端 <code>A₂A₁A₀</code> 决定调到第几个频道（0~7号），输出端 <code>Y</code> 就老老实实播哪个频道 <code>Dᵢ</code> 的内容。",
        concepts: [
          "<strong>74HC151 特征公式</strong>：当使能端 <code>S' = 0</code> 时，<code>Y = Σ<sub>i=0..7</sub> mᵢ · Dᵢ</code>（<code>W = Y'</code> 为反相输出）。",
          "<strong>考场降维 4 变量必杀技</strong>：<code>A,B,C</code> 接 <code>A₂,A₁,A₀</code>，剩下变量 <code>D</code> 两两配对填进 <code>D₀~D₇</code>：全 0 接 <code>0</code>、全 1 接 <code>1</code>、同 D 接 <code>D</code>、反 D 接 <code>D'</code>；遇无关项 <code>×</code> 优先凑 <code>0</code> 或 <code>1</code> 省非门！"
        ],
        pitfalls: [
          "74HC151 使能端 <code>S'</code> 必须接地 <code>0</code>，<code>A₂</code> 是最高位别与 <code>A₀</code> 接反。"
        ],
        widgetId: "w-lec7-mux",
        widgetTitle: "🔥 考试核心实验 2：74HC151 数据选择器真实接线图 & 4 变量降维神器"
      },
      {
        title: "模块 3：显示译码器（74HC4511）、数值比较器（74HC85）与加法器（74HC283）",
        analogy: "<strong>74HC4511</strong> 是电子表屏幕管家（把 4 位 BCD 翻译成 7 根 LED 灯管亮灭）；<strong>74HC85</strong> 像比大小的裁判（先看最高位，高位不等当场判胜负，4 位全等才问低位级联裁判）；<strong>74HC283</strong> 像提前算好所有进位的快算大师，不用傻等低位一步步传进位！",
        concepts: [
          "<strong>74HC4511（BCD→七段共阴极 LED）</strong>：输出高电平点亮对应段 <code>a~g</code>；控制端 <code>LT'=0</code> 灯测试全亮 <code>8</code>、<code>BI'=0</code> 全灭、<code>LE=1</code> 锁存保持；遇到 <code>1010~1111</code> 伪码自动消隐全灭。",
          "<strong>74HC85（4位数值比较器）</strong>：比较 <code>A₃~A₀</code> 与 <code>B₃~B₀</code>，先比高位后比低位；当 4 位全相等时，输出直接透传级联输入 <code>I<sub>A&gt;B</sub>, I<sub>A=B</sub>, I<sub>A&lt;B</sub></code>（单片使用时必接 <code>0, 1, 0</code>）。",
          "<strong>74HC283（4位超前进位加法器）</strong>：片内进位同时生成（速度快！），片间串联扩展 8 位时低片 <code>C₄</code> 接高片 <code>C₀</code>。常用妙用：固定加 <code>0011</code> 把 8421 BCD 转余 3 码；用 <code>A + B' + 1</code> 实现补码减法！"
        ],
        pitfalls: [
          "画单片 74HC85 接线时忘了把级联端 <code>(I&gt;, I=, I&lt;)</code> 接成 <code>(0, 1, 0)</code>，会导致 A=B 时输出出错！",
          "扩展 16 位比较器时，<strong>串联延迟 4×t<sub>pd</sub></strong> 远大于<strong>并联延迟 2×t<sub>pd</sub></strong>（课件思考题常考）。"
        ],
        widgetId: "w-lec7-msi",
        widgetTitle: "🔥 考试核心实验 3：74HC4511 七段数码管 / 74HC85 比较器 / 74HC283 加法器芯片图"
      },
      {
        title: "模块 4：组合可编程逻辑器件（PLD：PROM / PAL / PLA 点阵图）",
        analogy: "PLD 像一张预先印满纵横网格的万能电路板：<strong>交叉点打实心黑点 <code>•</code> 表示出厂焊死不能改，打叉 <code>×</code> 表示用户可编程熔丝连接</strong>——任何组合逻辑函数本质都是「先与后或（乘积项之和）」，改几个 <code>×</code> 就能变身成全加器或译码器！",
        concepts: [
          "<strong>三类组合 PLD 对比铁律（选择题必考！）</strong>：<br>• <strong>PROM</strong>：与阵列<strong>固定</strong>（译出全部最小项）+ 或阵列<strong>可编程</strong>；<br>• <strong>PAL（及 GAL）</strong>：与阵列<strong>可编程</strong> + 或阵列<strong>固定</strong>；<br>• <strong>PLA</strong>：与阵列、或阵列<strong>均可编程</strong>（最灵活）。",
          "<strong>读图规矩</strong>：PLD 里每个与门左侧只画<strong>一条横线</strong>，其实代表多输入与门，所有打 <code>×</code> 或 <code>•</code> 的竖线都要全部乘起来！"
        ],
        pitfalls: [
          "千万别把「PROM 与固定或可编」和「PAL 与可编或固定」记反！口诀：<strong>ROM 全译最小项（与死），PAL 只编与门（或死），PLA 全活！</strong>"
        ],
        widgetId: "w-lec7-pld",
        widgetTitle: "🔥 考试核心实验 4：PROM / PAL / PLA 组合可编程点阵图交互台"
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
    ],
    bigProblems: [
      {
        title: "🔥 大题 1（74HC138）：用 3-8 译码器 + 门电路设计 1 位全加器",
        type: "芯片应用大题 · 12分",
        stem: "试用一片 3-8 译码器 <strong>74HC138</strong> 和必要的基本逻辑门（如与非门），设计一个 <strong>1 位全加器</strong>（输入为加数 A、被加数 B、低位进位 C<sub>i</sub>，输出为本位和 S 与向高位进位 C<sub>o</sub>）。写出表达式并说明芯片引脚接线。",
        hint: "先把全加器的 8 行真值表写出来，找出 S=1 和 Co=1 的最小项编号，再直接把对应的 Yi' 脚接进与非门！",
        steps: [
          { t: "第 1 步：写出全加器的最小项之和表达式", body: "令译码器输入 <code>A₂=A, A₁=B, A₀=C<sub>i</sub></code>，3 个输入相加看有几个 1：<br>• 奇数个 1 时本位和 S=1：<code>S = Σm(1, 2, 4, 7)</code><br>• 2 个及以上 1 时进位 C<sub>o</sub>=1：<code>C<sub>o</sub> = Σm(3, 5, 6, 7)</code>" },
          { t: "第 2 步：利用 74HC138 输出 Yᵢ' = mᵢ' 连接与非门", body: "• <code>S = (Y₁' · Y₂' · Y₄' · Y₇')'</code>（用 1 个 4 输入与非门接 Y₁', Y₂', Y₄', Y₇'）<br>• <code>C<sub>o</sub> = (Y₃' · Y₅' · Y₆' · Y₇')'</code>（用 1 个 4 输入与非门接 Y₃', Y₅', Y₆', Y₇'）" },
          { t: "第 3 步：补全使能端接法（防扣分必写！）", body: "必须使 <strong><code>S₁ = 1 (接 V<sub>CC</sub>)，S₂' = 0，S₃' = 0 (接 GND)</code></strong>。" }
        ],
        rubric: "🎯 阅卷采分点：使能端 S₁=1, S₂'=0, S₃'=0 必写（占 2~3 分）；74138 输出低电平有效，配「与非门」才能得到最小项之和（配与门会变成最小项之积的反！）。"
      },
      {
        title: "🔥 大题 2（双 74HC138 级联）：扩展成 4-16 线译码器实现 4 变量函数",
        type: "芯片级联大题 · 12分",
        stem: "试用<strong>两片 74HC138（3-8 译码器）</strong>级联扩展成 4-16 线译码器，并外加一个与非门实现逻辑函数 <code>L(A,B,C,D) = Σm(0, 5, 9, 14)</code>。",
        hint: "利用 74HC138 自带的「一高一低」使能端 S₁ 和 S₂'，把最高位 A 接上去就能实现两片互斥选中（A=0 选第1片，A=1 选第2片）！",
        steps: [
          { t: "第 1 步：低 3 位并联，最高位 A 接使能端实现级联", body: "• 两片的 <code>A₂, A₁, A₀</code> 全部并联接输入 <code>B, C, D</code>；两片的 <code>S₃'</code> 均接地 <code>0</code>；<br>• <strong>片 1（负责 m₀~m₇）</strong>：将 <code>A</code> 接至 <code>S₂'</code>，且 <code>S₁ = 1</code>（当 A=0 时片 1 工作，输出 Y₀'~Y₇' 对应 m₀'~m₇'）；<br>• <strong>片 2（负责 m₈~m₁₅）</strong>：将 <code>A</code> 接至 <code>S₁</code>，且 <code>S₂' = 0</code>（当 A=1 时片 2 工作，输出 Y₀'~Y₇' 对应 m₈'~m₁₅'）。" },
          { t: "第 2 步：选出目标最小项引脚接入 4 输入与非门", body: "• m₀ → 片 1 的 <code>Y₀'</code>；m₅ → 片 1 的 <code>Y₅'</code>；<br>• m₉ (8+1) → 片 2 的 <code>Y₁'</code>；m₁₄ (8+6) → 片 2 的 <code>Y₆'</code>；<br>• 4 根线接进同一个 4 输入与非门，即得 <code>L = Σm(0, 5, 9, 14)</code>！" }
        ],
        rubric: "🎯 采分点：不需要额外加非门就能用 A 分别控制两片 74138 使能，这是 138 设计多使能端的核心用意！"
      },
      {
        title: "🔥 大题 3（74HC151）：用 8 选 1 MUX 降维实现 4 变量函数",
        type: "MUX 必考大题 · 12分",
        stem: "试用一片 8 选 1 数据选择器 <strong>74HC151</strong> 实现 4 变量逻辑函数 <code>L(A,B,C,D) = Σm(0, 2, 4, 6, 9, 11, 13, 15) + Σd(1, 3)</code>（其中 1, 3 为无关项），要求写出地址端、使能端及 <code>D₀~D₇</code> 的全部连接关系。",
        hint: "把 A,B,C 接 A₂,A₁,A₀；每组看 D=0 与 D=1 两格，若含无关项 × 尽量配成全 1 或全 0（不需要额外非门更好）！",
        steps: [
          { t: "第 1 步：列出 ABC 分组与 D 配对表", body: "• <code>ABC=000 (m₀=1, m₁=×)</code> → 取 ×=1 可凑成全 1 → <strong><code>D₀ = 1</code></strong>（若取×=0则得D'，多需非门不如1省）<br>• <code>ABC=001 (m₂=1, m₃=×)</code> → 取 ×=1 凑全 1 → <strong><code>D₁ = 1</code></strong><br>• <code>ABC=010 (m₄=1, m₅=0)</code> → D=0出1、D=1出0 → <strong><code>D₂ = D'</code></strong><br>• <code>ABC=011 (m₆=1, m₇=0)</code> → <strong><code>D₃ = D'</code></strong><br>• <code>ABC=100~111</code>：m₈=0,m₉=1 → <strong><code>D₄=D</code></strong>；m₁₀=0,m₁₁=1 → <strong><code>D₅=D</code></strong>；m₁₂=0,m₁₃=1 → <strong><code>D₆=D</code></strong>；m₁₄=0,m₁₅=1 → <strong><code>D₇=D</code></strong>" },
          { t: "第 2 步：汇总接线", body: "<code>S' = 0</code>（接地）；<code>A₂=A, A₁=B, A₀=C</code>；<code>D₀=D₁=1</code>，<code>D₂=D₃=D'</code>，<code>D₄=D₅=D₆=D₇=D</code>，输出 <code>Y = L</code>。" }
        ],
        rubric: "🎯 拉分技巧：遇到无关项 × 优先凑成「0 或 1」（连电源或地，省去非门！）；最后一定要写明 S'=0！"
      },
      {
        title: "🔥 大题 4（74HC153）：用一片双 4 选 1 MUX 设计全加器",
        type: "MUX 进阶大题 · 10分",
        stem: "74HC153 内含两个共用地址选择端 <code>A₁, A₀</code> 的 4 选 1 数据选择器。试用一片 74HC153 实现 1 位全加器（输入 <code>A, B, C<sub>i</sub></code>，输出 <code>S, C<sub>o</sub></code>）。",
        hint: "让 A₁=A, A₀=B，剩下的第 3 个变量 Cᵢ 填进两个 MUX 的 D₀~D₃ 数据端（只能用 0, 1, Cᵢ, Cᵢ'）！",
        steps: [
          { t: "第 1 步：确定地址端与使能端", body: "<code>A₁ = A, A₀ = B</code>；两个使能端 <code>1S' = 2S' = 0</code>（接地）。" },
          { t: "第 2 步：求本位和 S 的通道数据 (1D₀~1D₃)", body: "<code>S = A ⊕ B ⊕ C<sub>i</sub></code>：<br>• AB=00 → S = C<sub>i</sub> → <strong><code>1D₀ = C<sub>i</sub></code></strong><br>• AB=01 → S = C<sub>i</sub>' → <strong><code>1D₁ = C<sub>i</sub>'</code></strong><br>• AB=10 → S = C<sub>i</sub>' → <strong><code>1D₂ = C<sub>i</sub>'</code></strong><br>• AB=11 → S = C<sub>i</sub> → <strong><code>1D₃ = C<sub>i</sub></code></strong>" },
          { t: "第 3 步：求进位 C<sub>o</sub> 的通道数据 (2D₀~2D₃)", body: "• AB=00 → 进位恒 0 → <strong><code>2D₀ = 0</code></strong><br>• AB=01 → 进位等于 C<sub>i</sub> → <strong><code>2D₁ = C<sub>i</sub></code></strong><br>• AB=10 → 进位等于 C<sub>i</sub> → <strong><code>2D₂ = C<sub>i</sub></code></strong><br>• AB=11 → 进位恒 1 → <strong><code>2D₃ = 1</code></strong>" }
        ],
        rubric: "🎯 采分点：74HC153 两个 4 选 1 MUX 共用同一组地址脚，正好同时算 S 和 Co，只需外加 1 个非门产生 Cᵢ' 即可！"
      },
      {
        title: "🔥 大题 5（74HC85）：两片 4 位比较器串联扩展成 8 位比较器 + 延迟计算",
        type: "芯片扩展大题 · 10分",
        stem: "试用两片 4 位数值比较器 <strong>74HC85</strong>（U₁ 低 4 位，U₂ 高 4 位）串联扩展成一个 <strong>8 位数值比较器</strong>（比较 A₇~A₀ 与 B₇~B₀），写出级联引脚接法；若每片传输延迟为 <code>t<sub>pd</sub> = 10ns</code>，求 8 位比较器最坏总延迟时间。",
        hint: "低 4 位 U₁ 比较出的结果直接送给高 4 位 U₂ 的级联输入端！当高 4 位全等时，U₂ 才会采纳 U₁ 的结果。",
        steps: [
          { t: "第 1 步：确定高低位分工与级联接线", body: "• <strong>低位片 U₁</strong>：输入接 <code>A₃~A₀</code>、<code>B₃~B₀</code>；因其下方无更低位，级联输入端必须接 <strong><code>I<sub>A&gt;B</sub>=0, I<sub>A=B</sub>=1, I<sub>A&lt;B</sub>=0</code></strong>；<br>• <strong>高位片 U₂</strong>：输入接 <code>A₇~A₄</code>、<code>B₇~B₄</code>；其级联输入端 <code>I<sub>A&gt;B</sub>, I<sub>A=B</sub>, I<sub>A&lt;B</sub></code> 分别连接低位片 U₁ 的输出 <strong><code>F<sub>1(A&gt;B)</sub>, F<sub>1(A=B)</sub>, F<sub>1(A&lt;B)</sub></code></strong>；<br>• 最终 8 位比较结果由<strong>高位片 U₂</strong> 的 3 个输出端引出。" },
          { t: "第 2 步：计算最坏传输延迟", body: "当高 4 位相等时，结果必须先经过 U₁ 再通过 U₂，串联总延迟 = <strong><code>2 × 10ns = 20ns</code></strong>（同理 4 片串联构成 16 位延迟 40ns，而改为两级并联则仅需 20ns）。" }
        ],
        rubric: "🎯 采分点：最容易把高低片级联方向接反——记住永远是「低位输出 → 接进高位级联输入」！"
      },
      {
        title: "🔥 大题 6（74HC283 & PLA）：用加法器做 8421 BCD→余3码转换",
        type: "运算电路大题 · 10分",
        stem: "试用一片 4 位超前进位加法器 <strong>74HC283</strong> 设计一个将一位 <strong>8421 BCD 码（A₃A₂A₁A₀）转换为余 3 码（S₃S₂S₁S₀）</strong> 的电路，写出各输入脚接法；若输入为 <code>0111 (7)</code>，写出输出 <code>S₃S₂S₁S₀</code> 与 <code>C₄</code>。",
        hint: "余 3 码 = 8421 BCD 码 + 3（即二进制 0011），直接把 B 端固定接死 0011！",
        steps: [
          { t: "第 1 步：确定 74HC283 引脚连接", body: "• <code>A₃A₂A₁A₀</code> 接输入 8421 BCD 码；<br>• <code>B₃B₂B₁B₀</code> 固定接 <strong><code>0011</code></strong>（即 B₃=B₂=0 接地，B₁=B₀=1 接 V<sub>CC</sub>）；<br>• 低位进位端 <strong><code>C₀ = 0</code></strong>（接地）。" },
          { t: "第 2 步：代入验证输入 0111 (7)", body: "<code>0111 (7) + 0011 (3) + 0 = 1010 (10)</code> → 输出 <strong><code>S₃S₂S₁S₀ = 1010</code></strong>，进位 <strong><code>C₄ = 0</code></strong>。" }
        ],
        rubric: "🎯 扩展提示：若想用 74HC283 做 4 位减法 A-B，则把 B₃~B₀ 取反（接 4 个非门）并令 C₀=1 即可实现补码加法 A + B' + 1！"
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
    ],
    bigProblems: [
      {
        title: "大题 1：带异步置位 SD'、清零 RD' 的上升沿 D 触发器画波形题",
        type: "波形画图大题 · 10分",
        stem: "已知 74HC74 为<strong>上升沿触发</strong> D 触发器，具有低电平有效的异步置 1 端 <code>S<sub>D</sub>'</code> 和异步清 0 端 <code>R<sub>D</sub>'</code>。初态 <code>Q = 0</code>，各信号在第 1~5 个 CP 周期（上升沿位于 t₁, t₂, t₃, t₄）的取值如下：<br>• 第1拍（t₁前）：<code>S<sub>D</sub>'=1, R<sub>D</sub>'=1, D=1</code>；在 t₁~t₂ 中间某时刻 <code>R<sub>D</sub>'</code> 出现一个负脉冲（变 0 再回 1）；<br>• 第2拍（t₂时）：<code>S<sub>D</sub>'=1, R<sub>D</sub>'=1, D=1</code>；<br>• 第3拍（t₃前）：<code>S<sub>D</sub>'=0</code> 一直持续到 t₃ 之后才变回 1，此时 <code>D=0</code>；<br>• 第4拍（t₄时）：<code>S<sub>D</sub>'=1, R<sub>D</sub>'=1, D=0</code>。<br>请逐段画出输出端 <code>Q</code> 的准确波形！",
        diagram: `<svg width="340" height="128" viewBox="0 0 340 128" style="display:block;margin:0 auto;" class="mono">
          <text x="6" y="24" fill="var(--muted)" font-size="11" font-weight="700">CP</text>
          <path d="M 40 28 L 70 28 L 70 10 L 105 10 L 105 28 L 140 28 L 140 10 L 175 10 L 175 28 L 210 28 L 210 10 L 245 10 L 245 28 L 280 28 L 280 10 L 315 10 L 315 28" fill="none" stroke="var(--muted)" stroke-width="2"/>
          <line x1="70" y1="6" x2="70" y2="122" stroke="var(--warning)" stroke-dasharray="3 3"/><text x="72" y="14" fill="var(--warning)" font-size="10">t₁↑</text>
          <line x1="140" y1="6" x2="140" y2="122" stroke="var(--warning)" stroke-dasharray="3 3"/><text x="142" y="14" fill="var(--warning)" font-size="10">t₂↑</text>
          <line x1="210" y1="6" x2="210" y2="122" stroke="var(--warning)" stroke-dasharray="3 3"/><text x="212" y="14" fill="var(--warning)" font-size="10">t₃↑</text>
          <line x1="280" y1="6" x2="280" y2="122" stroke="var(--warning)" stroke-dasharray="3 3"/><text x="282" y="14" fill="var(--warning)" font-size="10">t₄↑</text>
          <text x="6" y="50" fill="var(--primary)" font-size="11" font-weight="700">D</text>
          <path d="M 40 38 L 190 38 L 190 54 L 325 54" fill="none" stroke="var(--primary)" stroke-width="2"/>
          <text x="6" y="76" fill="var(--danger)" font-size="11" font-weight="700">RD'</text>
          <path d="M 40 62 L 100 62 L 100 78 L 122 78 L 122 62 L 325 62" fill="none" stroke="var(--danger)" stroke-width="2"/>
          <text x="6" y="102" fill="var(--warning)" font-size="11" font-weight="700">SD'</text>
          <path d="M 40 88 L 188 88 L 188 104 L 228 104 L 228 88 L 325 88" fill="none" stroke="var(--warning)" stroke-width="2"/>
          <text x="6" y="122" fill="var(--success)" font-size="11" font-weight="800">Q答案</text>
          <path d="M 40 124 L 70 124 L 70 110 L 100 110 L 100 124 L 140 124 L 140 110 L 280 110 L 280 124 L 325 124" fill="none" stroke="var(--success)" stroke-width="2.8"/>
        </svg>`,
        hint: "先画异步脉冲（RD'=0 立刻变 0，SD'=0 立刻变 1），再看没被异步强行接管的那些上升沿 t₁, t₂, t₃, t₄！",
        steps: [
          { t: "第 1 步：t₁ 上升沿之前与 t₁ 处", body: "初态 Q=0；t₁ 上升沿时 S<sub>D</sub>'=R<sub>D</sub>'=1 且 D=1，故在 <code>t₁↑</code> 瞬间 Q 跳变为 <strong>1</strong>。" },
          { t: "第 2 步：t₁~t₂ 之间的 RD' 负脉冲（异步优先！）", body: "异步清零 R<sub>D</sub>' 变 0 时，<strong>不等时钟</strong>，Q 立刻瞬间被清成 <strong>0</strong>；R<sub>D</sub>' 恢复 1 后 Q 保持 0 直到 t₂。" },
          { t: "第 3 步：t₂↑ 与 SD' 负脉冲及 t₃↑", body: "• <code>t₂↑</code> 时 D=1，Q 重新跳变为 <strong>1</strong>；<br>• t₃ 前 S<sub>D</sub>' 变 0 强制置 1（此时 Q 本来就是 1，继续保持 1）；<br>• <code>t₃↑</code> 时虽然 D=0，但 <strong>S<sub>D</sub>' 仍处于 0 有效状态</strong>！异步优先于时钟，所以 Q <strong>继续保持 1</strong>，不会被 D=0 清零！" },
          { t: "第 4 步：t₄↑ 处", body: "此时 S<sub>D</sub>', R<sub>D</sub>' 均已恢复 1，<code>t₄↑</code> 采样 D=0，Q 终于落回 <strong>0</strong>。" }
        ],
        rubric: "🎯 必丢分陷阱：第 t₃↑ 处 SD' 依然为 0，异步优先级高于 CP，Q 绝对不能随 D=0 掉下来！"
      },
      {
        title: "大题 2：下降沿 JK 触发器波形逐拍分析（康华光 5.5 例题）",
        type: "波形画图大题 · 10分",
        stem: "设<strong>下降沿触发</strong>的 JK 触发器初态 <code>Q = 0</code>，现输入 5 个时钟脉冲，在每个 CP 下降沿（t₁↓ ~ t₅↓）到来前瞬间，(J, K) 的值依次为：<br>• t₁↓：(J=1, K=0)<br>• t₂↓：(J=1, K=1)<br>• t₃↓：(J=0, K=0)<br>• t₄↓：(J=0, K=1)<br>• t₅↓：(J=1, K=1)<br>试求每个时钟周期后 Q 的状态序列，并指出如果改用上升沿 JK 触发器结果有何不同？",
        hint: "背牢 JK 四句口诀：10 置 1，11 翻转，00 保持，01 清 0，只在每个下降沿才改变状态！",
        steps: [
          { t: "第 1 步：逐拍代入 JK 功能表", body: "• 初态：<code>Q = 0</code><br>• <code>t₁↓</code> (J=1, K=0 置1) → <code>Q = 1</code><br>• <code>t₂↓</code> (J=1, K=1 翻转) → <code>Q = 0</code><br>• <code>t₃↓</code> (J=0, K=0 保持) → <code>Q = 0</code><br>• <code>t₄↓</code> (J=0, K=1 置0) → <code>Q = 0</code><br>• <code>t₅↓</code> (J=1, K=1 翻转) → <code>Q = 1</code>" },
          { t: "第 2 步：总结输出序列与上升沿对比", body: "5 拍后的状态序列为 <code>0 → 1 → 0 → 0 → 0 → 1</code>。若改用上升沿触发器，则应改读取每次 <strong>CP↑ 上升沿到来前瞬间</strong> 的 J、K 电平，跳变沿也全部前移半个周期。" }
        ],
        rubric: "🎯 阅卷采分点：波形图的虚线对准线必须准确落在「下降沿」，且若 J/K 恰好在下降沿同步跳变，触发器读取的是跳变「前」的稳态值。"
      }
    ]
  }
);
