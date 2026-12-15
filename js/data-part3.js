window.LECTURES = window.LECTURES || [];

window.LECTURES.push(
  {
    id: 9,
    chapter: "第6章 · 6.1~6.4 🔥考试核心",
    ppt: "ch06-1 ~ ch06-4",
    title: "同步与异步时序电路分析与设计",
    level: "core",
    badge: "🔥 考试核心",
    summary: "期末压轴大题半壁江山！吃透同步时序「分析 5 步法」「设计 6 步法」、状态自启动检查，以及异步时序时钟边沿识别。",
    objectives: [
      "熟练按「驱动方程 → 状态方程 → 输出方程 → 状态表/状态图 → 自启动检查」5步分析同步时序电路",
      "能把文字时序需求（如模5计数器、序列检测器）按「设计 6 步法」化简并用 D/JK 触发器画出电路",
      "掌握异步时序电路的核心分析技巧：先逐个写出每个触发器的时钟触发条件"
    ],
    modules: [
      {
        title: "模块 1：同步时序分析 5 步法 & 必考“自启动检查”",
        analogy: "时序电路像「游乐场小火车」：下一站去哪，既取决于当前停在哪一站（现态 Qⁿ），又取决于当前轨道开关怎么扳（输入 X）。而「检查能否自启动」，就是看万一断电重启停到荒郊野外的“无效站”，推几步能不能自己回到正常循环轨道——如果永远困在死胡同里，就是不能自启动！",
        concepts: [
          "<strong>🔍 同步时序分析 5 步法（大题评分标准！）</strong>：<br>① <strong>写时钟与驱动方程</strong>：确认所有触发器共用同一个 <code>CP</code>（同步特征），写出每个触发器输入端（如 <code>D₀, D₁, J₀, K₀</code>）表达式；<br>② <strong>求状态方程</strong>：把驱动方程代入触发器特性方程，求出 <code>Q<sub>i</sub><sup>n+1</sup></code>；<br>③ <strong>写输出方程</strong>（看清楚是仅与现态有关的 Moore 型，还是也与输入有关的 Mealy 型）；<br>④ <strong>列状态转换表 &amp; 画状态图</strong>（遍历所有 $2^n$ 个状态！不能漏掉无效状态！）；<br>⑤ <strong>归纳功能 + 判自启动</strong>：主循环有几个状态就是“模几”计数器；检查所有无效状态经过若干脉冲后能否进入主循环。",
          "<strong>🛠️ 同步时序设计 6 步法</strong>：逻辑抽象建立原始状态图 → 状态化简（消除等价状态） → 状态编码（分配二进制码） → 求驱动方程（用卡诺图或激励表） → <strong>检查能否自启动（必做！）</strong> → 画逻辑图。"
        ],
        pitfalls: [
          "考试大题最常扣 3~4 分的地方：<strong>只算了有效状态（如 000→001→010→011→100→000），漏掉了无效状态（101, 110, 111）的去向，或者忘记写“该电路能/不能自启动”</strong>！",
          "用 JK 触发器设计时，如果画卡诺图求激励方程忘了利用触发器特性里的<strong>无关项 ×</strong>（例如 0→1 时 J=1, K=×），电路会变得无比复杂。"
        ],
        widgetId: "w-lec9-fsm",
        widgetTitle: "🔥 考试核心实验 1：同步时序状态转换图 & 自启动交互诊断台"
      },
      {
        title: "模块 2：异步时序逻辑电路的分析秘诀",
        analogy: "同步电路像齐步走方阵（所有人听同一个口令 <code>CP</code> 同时迈脚）；异步电路像「多米诺骨牌」：只有第 1 个人听 <code>CP</code>，第 2 个人盯着第 1 个人的背影（<code>Q₀</code> 的下降沿或上升沿）才跟着动！",
        concepts: [
          "<strong>异步电路分析核心增补步</strong>：在写驱动方程之前，<strong>必须先列“时钟信号判定条件”</strong>！例如：FF₀ 受 <code>CP↓</code> 触发；FF₁ 的时钟接 <code>Q₀</code>，只有当 <code>Q₀</code> 发生 <code>1→0</code> 跳变时 FF₁ 才动作，其余时刻 FF₁ <strong>强行保持原态</strong>！",
          "<strong>纹波延迟缺陷</strong>：因为信号一级级往后传，异步计数器进位时每位翻转时间有先后延迟（产生瞬间假状态，不适合超高速同步系统）。"
        ],
        pitfalls: [
          "分析异步计数器是加法还是减法的小绝招：看后一级触发器的时钟是接前级的 <code>Q</code> 还是 <code>Q'</code>，以及是上升沿还是下降沿——记住「<strong>下降沿接 Q（或上升沿接 Q'）做加法；上升沿接 Q（或下降沿接 Q'）做减法</strong>」。"
        ],
        widgetId: "w-lec9-async",
        widgetTitle: "🔥 考试核心实验 2：同步齐步 vs 异步多米诺纹波延迟对比"
      }
    ],
    quiz: [
      {
        q: "分析同步时序逻辑电路时，为了判断电路“能否自启动”，应该检查什么？",
        options: ["A. 主循环里的有效状态是否按自然数递增", "B. 电源电压是否达到 5V", "C. 所有未在主循环中的无效状态，在 CP 脉冲作用下能否转移进主循环", "D. 触发器是不是上升沿触发"],
        answer: 2,
        explain: "只有把所有 2ⁿ 个状态全部代入状态方程，确认全部无效状态经过有限个 CP 后都能落入有效循环（不出现孤立死循环），才能判定能自启动。",
        hook: "自启动检查口诀：全部状态不能漏，无效状态能归队。"
      },
      {
        q: "用下降沿触发的异步二进制计数器，若后级触发器的 CP 端直接连在前一级触发器的 Q 端（Q₁ 接 CP₂），它实现的是？",
        options: ["A. 加法计数", "B. 减法计数", "C. 环形移位", "D. 保持不变"],
        answer: 0,
        explain: "前一级 Q 从 1 变 0（产生下降沿）时，恰好是低位向高位进位的时刻，因此触发高位翻转实现加法计数。",
        hook: "异步加减口诀：下降沿接 Q 是加法，上升沿接 Q 是减法。"
      },
      {
        q: "同步时序电路和异步时序电路在硬件结构上最直接的判别标志是？",
        options: ["A. 有没有用到与非门", "B. 所有触发器的时钟输入端（CP）是否连在同一个公共时钟信号上", "C. 输出端是不是接在 Q'", "D. 有没有组合反馈"],
        answer: 1,
        explain: "所有触发器共用同一个公共时钟 CP 的是同步时序电路；各触发器 CP 来自不同信号（如前级输出）的是异步时序电路。",
        hook: "同步看 CP：所有小钟听同一把发令枪。"
      }
    ]
  },
  {
    id: 10,
    chapter: "第6章 · 6.5~6.7 🔥考试核心",
    ppt: "ch06-5 ~ ch06-7",
    title: "寄存器与任意进制计数器",
    level: "core",
    badge: "🔥 考试核心",
    summary: "期末必考大题之王！彻底打通 74HC161 的「异步清零法」与「同步置数法」构造任意 N 进制计数器，以及 74HC194 双向移位寄存器。",
    objectives: [
      "背熟 74HC161 四大功能口诀（CR' 异步清零 > LD' 同步置数 > CTP·CTT 同步计数 > 保持）",
      "彻底区分「异步清零法译 S_N（有瞬态毛刺）」和「同步置数法译 S_{N-1}（无毛刺）」的核心差异",
      "掌握 74HC194 双向移位寄存器 S₁S₀ 控制码及环形/扭环形脉冲分配器波形"
    ],
    modules: [
      {
        title: "模块 1：74HC161 构造任意 N 进制计数器（清零 vs 置数终极对决）",
        analogy: "你要让一个 0~15 的跑表变成「0~5 六进制」：<br>• <strong>异步清零法（踩到雷立刻炸归零）</strong>：当跑到第 <code>6 (0110)</code> 的瞬间，门电路立刻拉低 <code>CR'</code> 把它强行摁回 <code>0000</code>——<code>0110</code> 存在了极短的几纳秒（过渡态/毛刺），所以它不计入有效状态；<br>• <strong>同步置数法（提前亮牌等发令枪）</strong>：跑到第 <code>5 (0101)</code> 时就提前把 <code>LD'</code> 拉低准备好，稳稳等到<strong>下一个时钟上升沿</strong>到来时才齐步变成 <code>0000</code>，全程零过渡毛刺！",
        concepts: [
          "<strong>74HC161（4位二进制同步计数器）优先级表</strong>：<br>1. <code>CR' = 0</code> → <strong>异步清零</strong>（最高优先级，立刻清零，不等 CP！）；<br>2. <code>CR' = 1, LD' = 0</code> → <strong>同步置数</strong>（等下一个 <code>CP↑</code> 把 <code>D₃D₂D₁D₀</code> 装入 <code>Q</code>）；<br>3. <code>CR'=LD'=1, CTP=CTT=1</code> → <strong>正常加 1 计数</strong>；<br>4. <code>CTP·CTT = 0</code> → <strong>保持不变</strong>（进位输出 <code>RCO = Q₃Q₂Q₁Q₀·CTT</code>）。",
          "<strong>考场画图黄金对比（以从 0 开始计数的模 N 为例）</strong>：<br>• <strong>反馈清零法</strong>：把 <strong>S<sub>N</sub>（十进制 N）</strong> 对应的那些为 1 的 Q 端接与非门送回 <code>CR'</code>，共经历 0 ~ N-1（N 个稳态）+ 瞬态 S<sub>N</sub>。<br>• <strong>反馈置数法</strong>：把 <strong>S<sub>N-1</sub>（十进制 N-1）</strong> 对应的端接与非门送回 <code>LD'</code>，同时把预置端 <code>D₃D₂D₁D₀</code> 接地（<code>0000</code>）！若想从 <code>0011 (3)</code> 数到 <code>1010 (10)</code>（模 8），则预置端接 <code>0011</code>、译码 <code>1010</code> 回 <code>LD'</code>！"
        ],
        pitfalls: [
          "🔥 <strong>头号失分点</strong>：清零法译 <strong>N</strong>（如 6 进制译 0110），置数法译 <strong>N-1</strong>（如 6 进制译 0101）！记反直接差一进制（变成 5 进制或 7 进制）！",
          "画 74HC161 电路图时，千万记得把未使用的 <code>CTP, CTT</code> 接到高电平 <code>1</code>（<code>V<sub>CC</sub></code>），闲置的 <code>CR'</code> 或 <code>LD'</code> 也要接到高电平 <code>1</code>！"
        ],
        widgetId: "w-lec10-161",
        widgetTitle: "🔥 考试核心实验 1：74HC161 异步清零法 vs 同步置数法构造 N 进制实验室"
      },
      {
        title: "模块 2：移位寄存器（74HC194）与环形计数器",
        analogy: "移位寄存器就像排队传递苹果的 4 个人：每响一次哨声（<code>CP↑</code>），每个人就把手里的数交给右边的人（右移）或左边的人（左移），实现串行↔并行数据转换。",
        concepts: [
          "<strong>74HC194 模式表（CR'=1 时看 S₁S₀）</strong>：<br><code>00</code> → 保持；<code>01</code> → 右移（从 <code>D<sub>SR</sub></code> 串行塞进 <code>Q₀</code>）；<code>10</code> → 左移（从 <code>D<sub>SL</sub></code> 串行塞进 <code>Q₃</code>）；<code>11</code> → 同步并行置数。",
          "<strong>两种经典脉冲分配器</strong>：把 <code>Q₃</code> 接回 <code>D<sub>SR</sub></code> 构成<strong>环形计数器</strong>（4 个状态，如 1000→0100→0010→0001）；把 <code>Q₃'</code> 接回 <code>D<sub>SR</sub></code> 构成<strong>扭环形（约翰逊）计数器</strong>（2n = 8 个状态）。"
        ],
        pitfalls: [
          "环形计数器如果不加自启动修正，一旦初始状态全是 0000 或 1010 就会在无效循环里转圈——考试考修正电路时注意用前面 Q 端经或非门反馈进 D<sub>SR</sub>。"
        ],
        widgetId: "w-lec10-194",
        widgetTitle: "🔥 考试核心实验 2：74HC194 4 位双向移位寄存器可视化操作台"
      }
    ],
    verilogBonus: "【选修彩蛋 ch06-7】课件里用 <code>always @(posedge clk or negedge cr_n)</code> 几十行代码就能写出完整功能的 74HC161 和 74HC194！括号里带 <code>negedge cr_n</code> 就是「异步清零」在 Verilog 里的固定写法。",
    quiz: [
      {
        q: "用一片 74HC161（0~15二进制计数器）从 0000 开始计数，利用“异步清零端 CR'”构成十进制（模10）计数器，反馈与非门应该译码哪一个状态？",
        options: ["A. 1001 (9)", "B. 1010 (10)", "C. 1111 (15)", "D. 1000 (8)"],
        answer: 1,
        explain: "异步清零法一旦译出目标状态立刻清零，因此要保留 0~9（10个状态），必须译码第 10 号状态 1010 (Q₃=1, Q₁=1)，即 CR' = (Q₃·Q₁)'。",
        hook: "清零译 N（10译1010），置数译 N-1（10译1001）。"
      },
      {
        q: "如果改用 74HC161 的“同步置数端 LD'”构成从 0000 开始的六进制（模6）计数器，预置端 D₃D₂D₁D₀ 接 0000，则反馈与非门应译码哪个状态接回 LD'？",
        options: ["A. 0101 (5)", "B. 0110 (6)", "C. 0111 (7)", "D. 0100 (4)"],
        answer: 0,
        explain: "同步置数法需要等到下一个 CP 上升沿才装数，所以必须在最后一个有效状态 S_{N-1} = 5 (0101) 时就把 LD' 拉低。",
        hook: "同步置数慢一拍：在 N-1 就提前亮起 LD'=0 的牌子。"
      },
      {
        q: "与“异步反馈清零法”相比，使用 74HC161 “同步反馈置数法”构造 N 进制计数器最大的优点是？",
        options: ["A. 不需要外接时钟 CP", "B. 状态稳定切换，完全消除清零瞬间的极短过渡毛刺，工作更可靠", "C. 只能做减法计数", "D. 能把最大模数扩到 32"],
        answer: 1,
        explain: "异步清零法一定会出现极短暂的 S_N 过渡态；同步置数法在 CP 上升沿同步切换，无过渡毛刺。",
        hook: "清零快但有瞬态毛刺，置数稳且零过渡态。"
      },
      {
        q: "在 74HC194 双向移位寄存器中，CR'=1 时，要实现把并行数据 D₀~D₃ 装入寄存器，模式控制端 (S₁, S₀) 应设为？",
        options: ["A. (0, 0)", "B. (0, 1)", "C. (1, 0)", "D. (1, 1)"],
        answer: 3,
        explain: "74HC194 功能表：00保持、01右移、10左移、11并行置数。",
        hook: "194 口诀：00停、01右、10左、11装数。"
      }
    ]
  },
  {
    id: 11,
    chapter: "第7~8章",
    ppt: "ch07 ~ ch08",
    title: "半导体存储器与 PLD/FPGA",
    level: "extension",
    badge: "📘 系统拓展",
    summary: "弄懂 ROM/SRAM/DRAM 怎么存数据、存储器字/位容量扩展画法，以及为什么 FPGA 靠查找表（LUT）能硬件重构。",
    objectives: [
      "区分 ROM（掉电不丢）与 RAM（SRAM 触发器快 vs DRAM 电容需刷新）",
      "熟练计算和绘制存储器容量扩展（位扩展、字扩展与字位联合扩展）",
      "理解 CPLD（与或阵列+EEPROM）与 FPGA（查找表 LUT+SRAM）的本质差异"
    ],
    modules: [
      {
        title: "模块 1：ROM/RAM 原理与存储器容量扩展（选考计算重点）",
        analogy: "ROM 像「印刷好的书」（断电字还在）；SRAM 像「带自锁的记事板」（用 6 个 MOS 管搭触发器，速度飞快当 CPU 缓存）；DRAM 像「漏水的杯子」（用小电容存电，每隔几毫秒必须刷新补水一次，但体积小容量超大，做电脑内存条！）。",
        concepts: [
          "<strong>容量公式</strong>：<code>容量 = 字数 (2<sup>地址线数</sup>) × 位数 (数据线数)</code>。例如 <code>1K × 8 bit</code> 需要 10 根地址线（2¹⁰=1024）和 8 根数据线。",
          "<strong>位扩展（字数不变，位数变宽，如 256×4 → 256×8）</strong>：地址线全部并联、片选 <code>CS'</code> 并联，数据线各自独立拼成高位和低位。",
          "<strong>字扩展（位数不变，字数变多，如 256×8 → 512×8）</strong>：数据线全部并联、低位地址线并联，<strong>多出来的高位地址线接译码器分别控制每片 <code>CS'</code></strong>（任何时刻只让一片工作！）。"
        ],
        pitfalls: [
          "考计算题问“用 1K×4 的芯片组成 4K×8 的存储器需要几片？”：字扩展倍数 (4K/1K = 4) × 位扩展倍数 (8/4 = 2) = <strong>8 片</strong>！高位地址需 2 根（用 2-4 译码器选 4 组）。"
        ],
        widgetId: "w-lec11-mem",
        widgetTitle: "交互实验 1：存储器位扩展 vs 字扩展动态连线演示"
      },
      {
        title: "模块 2：CPLD 与 FPGA 核心架构（查找表 LUT 魔方）",
        analogy: "普通电路把功能焊死在芯片里；<strong>FPGA 就像一块填满空白真值表的小格子本（查找表 LUT）</strong>——想让它当与门就在格子里填 <code>0001</code>，想变成异或门只要把格子里的 4 个比特改成 <code>0110</code>，不用重新流片就能把硬件变成任何电路！",
        concepts: [
          "<strong>CPLD</strong>：内部是可编程“与-或阵列”+ 宏单元，基于 <code>E²PROM / Flash</code>，<strong>断电后配置不丢失</strong>，延迟确定。",
          "<strong>FPGA</strong>：核心是<strong>查找表（LUT）+ 触发器 + 可编程布线</strong>，本质是用小容量 SRAM 当真值表存输出；因为 SRAM 断电就丢，所以 FPGA 板子上必须配一颗外部 PROM 每次上电自动装载！"
        ],
        pitfalls: [
          "选择题高频考点：“断电后内部逻辑配置信息丢失、需要外部配置存储器的是 FPGA（基于 SRAM）；不丢失的是 CPLD（基于 EEPROM/Flash）。”"
        ],
        widgetId: "w-lec11-lut",
        widgetTitle: "交互实验 2：FPGA 查找表 (LUT) 变身魔方"
      }
    ],
    quiz: [
      {
        q: "用若干片 256×4 位的 RAM 芯片组成一个 1024×8 位的存储器，总共需要多少片芯片？",
        options: ["A. 4 片", "B. 6 片", "C. 8 片", "D. 16 片"],
        answer: 2,
        explain: "字扩展倍数 = 1024 / 256 = 4；位扩展倍数 = 8 / 4 = 2；共需 4 × 2 = 8 片。",
        hook: "算片数 = (目标字/单片字) × (目标位/单片位)。"
      },
      {
        q: "关于 SRAM 和 DRAM 的比较，下列说法正确的是？",
        options: ["A. SRAM 断电后数据不丢失", "B. DRAM 靠电容电荷存储，需要定期刷新（Refresh），但集成度高容量大", "C. SRAM 比 DRAM 面积更小", "D. ROM 和 RAM 都需要刷新"],
        answer: 1,
        explain: "SRAM 靠双稳态电路（不需刷新但占面积）；DRAM 靠电容（会漏电需定期刷新，但每单元只用1管1电容，容量极大）。两者断电都丢数据。",
        hook: "SRAM 稳态速度快，DRAM 电容省地方要刷新。"
      },
      {
        q: "关于 FPGA 和 CPLD 的说法，正确的是？",
        options: ["A. FPGA 主要用查找表（LUT）实现组合逻辑，基于 SRAM，断电后配置信息会丢失", "B. CPLD 基于 SRAM，每次上电需要重新加载", "C. FPGA 不能实现时序逻辑", "D. LUT 只能做加法不能做逻辑门"],
        answer: 0,
        explain: "FPGA 用 LUT + SRAM 工艺，断电逻辑丢失需外部 PROM 加载；CPLD 基于 EEPROM/Flash 掉电不丢。",
        hook: "FPGA=查找表+SRAM（掉电忘）；CPLD=与或阵+EEPROM（掉电不丢）。"
      }
    ]
  },
  {
    id: 12,
    chapter: "第9~10章",
    ppt: "ch09 ~ ch10",
    title: "555 定时器与 A/D、D/A 转换",
    level: "extension",
    badge: "📘 系统拓展",
    summary: "数字世界连接真实物理世界的桥梁！掌握 555 定时器三大电路计算公式、DAC 倒 T 型网络和 SAR 型 ADC 逐次逼近原理。",
    objectives: [
      "看懂 555 内部 3 个 5kΩ 电阻分压点（1/3 Vcc 与 2/3 Vcc）的工作机制",
      "区分并计算 555 构成的施密特触发器、单稳态触发器（tw=1.1RC）与多谐振荡器（T=0.7(R1+2R2)C）",
      "掌握 D/A 分辨率计算和 A/D 转换 4 步骤（取样→保持→量化→编码）及三种 ADC 性能对比"
    ],
    modules: [
      {
        title: "模块 1：555 定时器及其三大经典电路",
        analogy: "555 芯片名字的由来就是内部串了 <strong>3 个 5kΩ 电阻</strong>，把电源 <code>V<sub>CC</sub></code> 精准分出「下门槛 <code>1/3 V<sub>CC</sub></code>」和「上门槛 <code>2/3 V<sub>CC</sub></code>」两条警戒线！电容电压一碰上门槛就翻脸放水，跌破下门槛就重新蓄水——靠这招它既能整形、又能定时、还能自己发出滴滴答答的时钟方波！",
        concepts: [
          "<strong>① 施密特触发器</strong>（6脚与2脚并接输入）：正向门槛 <code>V<sub>T+</sub> = 2/3 V<sub>CC</sub></code>，负向门槛 <code>V<sub>T-</sub> = 1/3 V<sub>CC</sub></code>，回差电压 <code>ΔV<sub>T</sub> = 1/3 V<sub>CC</sub></code>。核心用途：<strong>把歪歪扭扭带毛刺的正弦/三角波整形成干干净净的方波</strong>！",
          "<strong>② 单稳态触发器</strong>：平时稳态输出 0；来一个负脉冲触发后，输出立刻跳高并给电容充电，直到充到 <code>2/3 V<sub>CC</sub></code> 自动掉回 0，输出脉宽：<code>t<sub>w</sub> ≈ 1.1 R·C</code>（用于定时延时、脉冲展宽）。",
          "<strong>③ 多谐振荡器（无稳态，自激产生时钟方波）</strong>：高电平时间 <code>t<sub>PH</sub> ≈ 0.7(R₁ + R₂)C</code>，低电平时间 <code>t<sub>PL</sub> ≈ 0.7 R₂C</code>，总周期 <code>T ≈ 0.7(R₁ + 2R₂)C</code>，占空比总是大于 50%。"
        ],
        pitfalls: [
          "考前必背三公式系数：单稳态 <code>1.1 RC</code>；多谐振荡器周期 <code>0.7(R₁+2R₂)C</code>；施密特回差 <code>1/3 Vcc</code>（5脚悬空时）。"
        ],
        widgetId: "w-lec12-555",
        widgetTitle: "交互实验 1：555 定时器三大电路实时波形与频率计算器"
      },
      {
        title: "模块 2：D/A 转换器与 A/D 转换器（数模桥梁）",
        analogy: "<strong>DAC（数字→模拟）</strong>像用 <code>8克, 4克, 2克, 1克</code> 的标准砝码配出任意重量；<strong>逐次逼近型 ADC（模拟→数字）</strong>像用天平猜一个未知物体的重量：先放最重砝码 8g，重了就拿走（记 0）、轻了就留着（记 1），接着依次试 4g、2g、1g，4 步精准猜出二进制重量！",
        concepts: [
          "<strong>DAC 关键指标（倒 T 形 R-2R 网络最常用）</strong>：n 位 DAC 共有 $2^n$ 个电平，最大输出接近满度值，<strong>分辨率</strong>常用 <code>1 / (2<sup>n</sup> - 1)</code>（或最低位 1 LSB 对应的电压值）表示。",
          "<strong>ADC 4 大步骤</strong>：<strong>取样 → 保持 → 量化 → 编码</strong>（必须满足奈奎斯特采样定理：$f_s \ge 2 f_{imax}$ 不失真）。",
          "<strong>三种常见 ADC 对比</strong>：<br>• <strong>并行比较型</strong>：最快（1拍出结果），但硬件呈指数暴增（n位需 $2^n-1$ 个比较器）；<br>• <strong>逐次逼近型（SAR）</strong>：综合性价比之王（n位只需 n 拍，单片机里最常用）；<br>• <strong>双积分型</strong>：最慢但抗工频 50Hz 干扰最强（数字万用表专用！）。"
        ],
        pitfalls: [
          "高频选择题：数字万用表为抗 50Hz 电网干扰用<strong>双积分 ADC</strong>；要求微秒级高速且位数适中用<strong>逐次逼近 SAR ADC</strong>；雷达超高速用<strong>并行比较型 ADC</strong>。"
        ],
        widgetId: "w-lec12-adc",
        widgetTitle: "交互实验 2：4 位逐次逼近型 ADC（天平猜数法）步进仿真器"
      }
    ],
    quiz: [
      {
        q: "用 555 定时器构成单稳态触发器，已知 R = 100kΩ，C = 10μF，其输出暂稳态脉冲宽度 tw 约为？",
        options: ["A. 0.7 s", "B. 1.1 s", "C. 2.2 s", "D. 0.11 s"],
        answer: 1,
        explain: "tw ≈ 1.1 × R × C = 1.1 × (100×10³) × (10×10⁻⁶) = 1.1 × 1 = 1.1 s。",
        hook: "555 单稳态脉宽：tw = 1.1 RC。"
      },
      {
        q: "555 定时器内部接有三个 5kΩ 分压电阻，当控制电压端（5脚）不接外电压时，施密特触发器的上限门槛 VT+ 和下限门槛 VT- 分别是？",
        options: ["A. 1/2 Vcc 和 0", "B. 2/3 Vcc 和 1/3 Vcc", "C. 3/4 Vcc 和 1/4 Vcc", "D. Vcc 和 1/2 Vcc"],
        answer: 1,
        explain: "三个等值 5kΩ 电阻串联分压，下比较器门槛为 1/3 Vcc，上比较器门槛为 2/3 Vcc，回差电压为 1/3 Vcc。",
        hook: "555 名字含义：三只 5kΩ 分出 1/3 与 2/3 Vcc。"
      },
      {
        q: "若一个 8 位 D/A 转换器的满量程基准参考电压支持输出最大电压为 5.10V（对应输入 11111111），其 1 LSB（最低位变化 1）对应的电压分辨率约为？",
        options: ["A. 0.02 V (20 mV)", "B. 0.05 V", "C. 0.10 V", "D. 0.64 V"],
        answer: 0,
        explain: "8位共有 2⁸ - 1 = 255 级步长，5.10V / 255 = 0.02 V = 20 mV。",
        hook: "n 位 DAC 步长数 = 2ⁿ - 1。"
      },
      {
        q: "在三种经典 A/D 转换器中，抗工频（50Hz）干扰能力最强、广泛用于数字万用表的是？",
        options: ["A. 并行比较型 ADC", "B. 逐次逼近型 (SAR) ADC", "C. 双积分型 ADC", "D. 倒T形电阻 ADC"],
        answer: 2,
        explain: "双积分 ADC 积分时间取工频周期的整数倍（如 20ms），能把 50Hz 交流干扰平均值抵消成 0。",
        hook: "数字万用表抗干扰选双积分；速度选并行；均衡选 SAR。"
      }
    ]
  }
);

window.EXAM_RULES = {
  notation: [
    { tag: "输出字母", text: "康华光第6版习惯以 <code>L</code> 作为输出函数符号（部分参考书用 Y/F），做题先看清题干约定。" },
    { tag: "进制脚标", text: "多进制混合运算务必写脚标或后缀，如 <code>(1011)₂</code> / <code>1011B</code>、<code>(1D)₁₆</code> / <code>1DH</code>。" },
    { tag: "卡诺图顺序", text: "行/列必须严格按格雷码 <code>00, 01, 11, 10</code> 排布，圈数必须为 <code>2^k</code>，四角相邻别漏圈。" },
    { tag: "悬空处理", text: "TTL 输入悬空等效 <code>1</code>；CMOS 输入严禁悬空（多余脚与门接 Vcc、或门接 GND）。" }
  ],
  ch4Checklist: [
    "组合分析 4 步：逐级写式 → 化简最简与或式 → 列真值表 → 归纳功能。",
    "组合设计 5 步：逻辑抽象(先定0/1含义) → 真值表 → 卡诺图化简 → 若限与非门则两次取反套德摩根 → 画图。",
    "竞争-冒险：令部分变量固定后出现 A+A' (0型) 或 A·A' (1型)，卡诺图相切两圈加“搭桥冗余圈”即可消除。",
    "74HC138：使能 S₁=1, S₂'=0, S₃'=0；输出 Yi'=mi'（低有效），接与非门得最小项之和。",
    "74HC151：使能 S'=0；高三位接地址 A₂A₁A₀，第四位 D 降维填进 D₀~D₇（0/1/D/D'）。"
  ],
  ch6Checklist: [
    "同步时序分析 5 步：写驱动方程 → 代入触发器特性方程得状态方程 → 写输出方程 → 列全状态转换表(含无效态!) & 状态图 → 判功能 + 必写“能否自启动”！",
    "异步时序：先写出每个触发器的 CP 有效触发条件（上升沿/下降沿接 Q 还是 Q'），再推导动作。",
    "74HC161 N 进制计数器：清零法 CR' 异步立即生效，译码 S_N（有瞬态毛刺）；置数法 LD' 同步等下个 CP↑，译码 S_{N-1}（无毛刺）。闲置 CTP/CTT 必须接高电平 1！",
    "74HC194 模式：CR'=1 时，S₁S₀=00保持、01右移、10左移、11并行置数。"
  ]
};
