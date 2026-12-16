window.LECTURES = window.LECTURES || [];

window.LECTURES.push(
  {
    id: 1,
    chapter: "第1章 · 1.1~1.4",
    ppt: "ch01-1 ~ ch01-4",
    title: "数制转换与二进制编码",
    level: "foundation",
    badge: "⭐ 基础必拿",
    summary: "用 0 和 1 表示世界：吃透十/二/十六进制互转、8421 BCD 码避坑、格雷码防毛刺和编码位数公式。",
    objectives: [
      "理解模拟信号与数字信号的本质区别（连续 vs 离散抗干扰）",
      "熟练手算十进制→二进制（整数除2逆序、小数乘2顺序）与二↔十六进制 4 位分组",
      "彻底分清自然二进制数与 8421 BCD 码，掌握格雷码相邻仅变 1 位的特性"
    ],
    modules: [
      {
        title: "模块 1：数字信号与十/二/十六进制互转",
        analogy: "普通调光台灯旋钮可以连续拧出无数亮度，就像「模拟信号」；墙壁开关只有亮（高电平=1）和灭（低电平=0），就像「数字信号」——电压稍微抖动一下也不会把开误认成关，所以数字电路抗干扰极强。",
        concepts: [
          "<strong>位权展开（任意进制 → 十进制）</strong>：每一位数字乘以基数的幂再相加，例如 <code>(101.1)<sub>2</sub> = 1×2<sup>2</sup> + 0×2<sup>1</sup> + 1×2<sup>0</sup> + 1×2<sup>-1</sup> = 5.5</code>。",
          "<strong>十进制 → 二进制（分家处理）</strong>：整数部分「除 2 取余，<strong>自下而上逆序读</strong>」；小数部分「乘 2 取整，<strong>自上而下顺序读</strong>」。",
          "<strong>二进制 ↔ 十六进制（4 位一捆心算桥）</strong>：以小数点为界，整数向左、小数向右每 4 位分一组（权值 <code>8-4-2-1</code>），<code>10~15</code> 对应 <code>A~F</code>。"
        ],
        pitfalls: [
          "多进制混算必须写下标或后缀，如 <code>(1011)<sub>2</sub></code> / <code>1011B</code>、<code>(1D)<sub>16</sub></code> / <code>1DH</code>，否则容易按十进制扣分。",
          "小数转十六进制不够 4 位时，必须往<strong>右边补 0</strong>（如 <code>.101</code> 补成 <code>.1010 = .A</code>），千万不能往左补成 <code>.0101 = .5</code>！"
        ],
        widgetId: "w-lec1-radix",
        widgetTitle: "交互实验 1：十→二步进追踪器 & 二↔十六 4 位分组透镜"
      },
      {
        title: "模块 2：8421 BCD 码、格雷码与编码位数",
        analogy: "纯二进制把「29」当成整体凑成 <code>11101</code>；而 8421 BCD 码像给每位十进制数单独发密码本：十位 <code>2→0010</code>，个位 <code>9→1001</code>，拼起来是 <code>0010 1001</code>。",
        concepts: [
          "<strong>8421 BCD 码铁律</strong>：4 位二进制共有 16 个组合，但 8421 BCD 只用 <code>0000~1001</code>（0~9），剩下的 <code>1010~1111</code> 是<strong>非法伪码</strong>。",
          "<strong>格雷码（Gray Code）</strong>：任意两个相邻数之间永远<strong>只有 1 位翻转</strong>，专门消除如 <code>7(0111)→8(1000)</code> 四位同时跳变带来的过渡毛刺。转换口诀：最高位照抄 <code>G<sub>n-1</sub>=B<sub>n-1</sub></code>，其余每位 <code>G<sub>i</sub>=B<sub>i+1</sub>⊕B<sub>i</sub></code>。",
          "<strong>编码位数底线公式</strong>：给 <code>N</code> 个对象唯一编号，最少需要 <code>n</code> 位二进制，必须满足 <code>2<sup>n-1</sup> &lt; N ≤ 2<sup>n</sup></code>。"
        ],
        pitfalls: [
          "大于等于 10 的十进制数，纯二进制和 8421 BCD 码<strong>完全不同</strong>！答题前先看清题目问的是“二进制数”还是“BCD码”。",
          "教材 <code>ch01-3</code> 的二进制补码加减法标注为自学（正数补码同原码，负数符号位为 1、数值位取反加 1），先混眼熟即可，后续学运算器再深化。"
        ],
        widgetId: "w-lec1-codes",
        widgetTitle: "交互实验 2：纯二进制 vs 8421 BCD 对比器 & 格雷码防毛刺步进"
      }
    ],
    quiz: [
      {
        q: "十进制数 (15)₁₀ 对应的自然二进制数和 8421 BCD 码分别是？",
        options: ["A. 1111 和 1111", "B. 1111 和 0001 0101", "C. 0001 0101 和 1111", "D. 1110 和 0001 0101"],
        answer: 1,
        explain: "15 = 8+4+2+1，自然二进制是 1111；8421 BCD 必须拆成十位 1(0001) 和个位 5(0101)，即 0001 0101。",
        hook: "大于等于10时：纯二进制整体算，BCD拆开每位编4位。"
      },
      {
        q: "将十进制数 (23.375)₁₀ 转换为二进制数和十六进制数，结果正确的是？",
        options: ["A. (10111.011)₂ / (17.6)₁₆", "B. (10111.011)₂ / (17.3)₁₆", "C. (11011.011)₂ / (1B.6)₁₆", "D. (10111.11)₂ / (17.C)₁₆"],
        answer: 0,
        explain: "23 = 16+4+2+1 = 10111；0.375×2=0.75(0), 0.75×2=1.5(1), 0.5×2=1.0(1) 得 .011；分4位组：0001 0111 . 0110 = (17.6)₁₆（小数右侧补0！）。",
        hook: "二进制小数转十六进制：向右凑4位，右侧补0不是左侧补0！"
      },
      {
        q: "某控制器有 20 种独立状态，用等长二进制唯一编码至少需要几位？",
        options: ["A. 4 位", "B. 5 位", "C. 6 位", "D. 20 位"],
        answer: 1,
        explain: "2⁴ = 16 < 20 ≤ 32 = 2⁵，4 位最多表示 16 种不够用，因此至少需要 5 位。",
        hook: "编码位数看区间：2^(n-1) < N ≤ 2^n。"
      },
      {
        q: "将 3 位自然二进制 011 转换成格雷码，结果是？",
        options: ["A. 010", "B. 101", "C. 100", "D. 001"],
        answer: 0,
        explain: "最高位照抄 G₂ = B₂ = 0；G₁ = B₂⊕B₁ = 0⊕1 = 1；G₀ = B₁⊕B₀ = 1⊕1 = 0，合起来为 010。",
        hook: "二进制转格雷码：最高位照抄，其余相邻做异或。"
      }
    ]
  },
  {
    id: 2,
    chapter: "第1章 · 1.5~1.6",
    ppt: "ch01-5 ~ ch01-6",
    title: "基本逻辑运算与逻辑函数表示",
    level: "foundation",
    badge: "⭐ 基础必拿",
    summary: "掌握与、或、非及 4 种复合逻辑运算，会用楼道双控灯例题把实际问题抽象成真值表、表达式、逻辑图和波形图。",
    objectives: [
      "吃透 3 种基本运算（与、或、非）和 4 种常用复合运算（与非、或非、异或、同或）",
      "学会用「楼道双控灯」思路完成逻辑抽象：定变量 → 赋值 → 列真值表",
      "掌握真值表、表达式、逻辑图、波形图之间的互相转换规范"
    ],
    modules: [
      {
        title: "模块 1：7 种逻辑门与楼道双控灯实战",
        analogy: "「与」像串在同一条路上的两把锁，全开才亮；「或」像并联的两扇门，开一扇就能走；「异或」就是家里楼梯上下各一个开关，拨动任意一个灯状态就反转（两个开关状态不同时灯亮）！",
        concepts: [
          "<strong>三大基本运算</strong>：与 <code>L = A·B</code>（全1出1，有0出0）；或 <code>L = A+B</code>（有1出1，全0出0）；非 <code>L = A'</code>（输入输出相反）。",
          "<strong>四大复合运算</strong>：与非 <code>L = (AB)'</code>（有0出1，全1出0）；或非 <code>L = (A+B)'</code>（有1出0，全0出1）；<strong>异或</strong> <code>L = A⊕B = A'B + AB'</code>（相异为1）；<strong>同或</strong> <code>L = A⊙B = AB + A'B'</code>（相同为1，互为反函数）。"
        ],
        pitfalls: [
          "康华光第 6 版教材习惯用字母 <code>L</code> 表示输出函数（部分习题集用 <code>Y</code> 或 <code>F</code>），画逻辑图时一定看清题干符号。",
          "楼道双控灯真值表（向上=1、向下=0，亮=1、灭=0）：当 <code>AB</code> 为 <code>00/11</code> 时灯亮还是灭，要看题目给的初始物理接法，不要死背一种极性！"
        ],
        widgetId: "w-lec2-gates",
        widgetTitle: "交互实验：7 种逻辑门 & 楼道双控灯实时电路与波形台"
      },
      {
        title: "模块 2：逻辑函数的 5 种表示法与互转套路",
        analogy: "同一个故事可以用文字（表达式）、表格（真值表）、电路连线（逻辑图）、时间轴（波形图）或格子图（卡诺图）来讲，它们讲的都是同一件事，只是用途不同。",
        concepts: [
          "<strong>真值表 → 表达式（标准套路）</strong>：只挑出输出 <code>L = 1</code> 的那几行，每行写成一个“与项”（变量为 1 写原变量，为 0 写反变量），最后把这些与项全部“或（+）”起来。",
          "<strong>逻辑图 → 表达式（顺藤摸瓜）</strong>：从输入端开始，按门符号逐级往右写出中间表达式，直到输出端 <code>L</code>，再化简求真值表。",
          "<strong>波形图</strong>：把时间切成一个个等宽节拍，在每个时刻读取各输入高低电平，对照真值表点出输出波形的高低。"
        ],
        pitfalls: [
          "注意国标符号 vs 常见矩形符号：<code>&amp;</code> 是与门，<code>≥1</code> 是或门，输出带小圆圈 <code>○</code> 表示取反；<code>=1</code> 是异或门。",
          "写表达式时漏掉非号上的长横线括号是头号失分点：<code>(AB)'</code> 不等于 <code>A'B'</code>！"
        ]
      }
    ],
    quiz: [
      {
        q: "下列逻辑门中，满足“只要输入中有 0，输出就一定是 1”的是？",
        options: ["A. 与门", "B. 或门", "C. 与非门", "D. 或非门"],
        answer: 2,
        explain: "与门是“有0出0、全1出1”，后面加个非门变成与非门，恰好反转成“有0出1、全1出0”。",
        hook: "与非口诀：有0出1，全1出0。"
      },
      {
        q: "关于异或（⊕）和同或（⊙），下列说法错误的是？",
        options: ["A. 两输入变量时，A⊕B 与 A⊙B 互为反函数", "B. A⊕1 = A'", "C. A⊕A = 0", "D. 三变量时 A⊕B⊕C 与 A⊙B⊙C 依然互为反函数"],
        answer: 3,
        explain: "偶数个变量时异或与同或互反；但奇数个变量（如3变量）时 A⊕B⊕C = A⊙B⊙C，两者相等而不互反！这是经典坑题。",
        hook: "奇同偶反：奇数变量同或等于异或，偶数变量才互反。"
      },
      {
        q: "已知某真值表仅在 (A,B,C) = (0,1,0) 和 (1,0,1) 时 L=1，由真值表直接写出的表达式是？",
        options: ["A. A'BC' + AB'C", "B. AB'C + ABC", "C. (A'+B+C')(A+B'+C)", "D. A'B'C + ABC'"],
        answer: 0,
        explain: "挑 L=1 的行，0写反变量、1写原变量：(0,1,0)→A'BC'，(1,0,1)→AB'C，相加即 A'BC' + AB'C。",
        hook: "真值表写与或式：盯住 L=1 的行，1原0反乘起来再相加。"
      }
    ]
  },
  {
    id: 3,
    chapter: "第2章 · 2.1~2.3",
    ppt: "ch02-1 ~ ch02-3",
    title: "逻辑代数定律与公式化简",
    level: "foundation",
    badge: "⭐ 基础必拿",
    summary: "把复杂电路“瘦身”成最少门电路：吃透吸收律、德摩根反演律、对偶规则和最小项编号法。",
    objectives: [
      "背熟并灵活运用 3 条最省门的公式：互补吸收、吸收律、冗余律",
      "用「拆长横、变符号」1 秒搞定反演律（德摩根定理）求反函数与对偶式",
      "理解最小项 mᵢ 的定义，能把任意表达式展开成 Σm(...) 形式"
    ],
    modules: [
      {
        title: "模块 1：公式化简三大神技与反演/对偶规则",
        analogy: "公式化简就像把啰嗦的购物清单合并同类项：“买苹果，或者买苹果且买香蕉”，其实买不买香蕉无所谓，等价于“买苹果”（吸收律 <code>A + AB = A</code>）——少用好几个逻辑门，省钱又省电！",
        concepts: [
          "<strong>最常用 4 条化简王牌</strong>：<br>① 合并项：<code>AB + AB' = A</code><br>② 吸收律：<code>A + AB = A</code><br>③ 消冗余因子：<code>A + A'B = A + B</code>（把 <code>A'</code> 吞掉！）<br>④ 冗余项（加项消去）：<code>AB + A'C + BC = AB + A'C</code>（<code>BC</code> 可删可添，第4章消冒险全靠它！）",
          "<strong>德摩根定理（反演律）</strong>：<code>(A+B)' = A'·B'</code>，<code>(AB)' = A' + B'</code>。口诀：<strong>断长横、与变或、或变与</strong>。",
          "<strong>对偶规则 vs 反演规则</strong>：求对偶式 <code>L*</code> 只变运算符（<code>·↔+</code>，<code>0↔1</code>），<strong>原变量和反变量不动</strong>；求反函数 <code>L'</code> 除了变运算符和常数，还要<strong>把所有原反变量一起取反</strong>（注意保持原来括号的运算优先级！）。"
        ],
        pitfalls: [
          "用反演规则求 <code>L'</code> 时，最容易忘记「先与后或」的隐形括号！例如 <code>L = A + BC</code>，必须先看成 <code>A + (BC)</code>，取反得 <code>L' = A'(B'+C')</code>，千万不能写成 <code>A'B'+C'</code>。",
          "<code>A + A'B = A + B</code> 是化简频率最高的一步，很多人只记得 <code>A + AB = A</code> 却卡在这里。"
        ],
        widgetId: "w-lec3-algebra",
        widgetTitle: "交互实验 1：逻辑代数公式化简步进追踪器"
      },
      {
        title: "模块 2：最小项 mᵢ 与标准与或式",
        analogy: "如果一个电路有 3 个输入 A、B、C，真值表共有 8 行。每一个「最小项」就像一张精准的抽奖券，在所有 8 行组合里，它<strong>有且只有 1 行能中奖（等于 1）</strong>，其余 7 行全为 0。",
        concepts: [
          "<strong>最小项定义</strong>：n 个变量的与项，如果<strong>每个变量都恰好以原变量或反变量形式出现一次</strong>，就叫最小项，记作 <code>m<sub>i</sub></code>。",
          "<strong>下标 i 怎么算</strong>：把原变量看作 <code>1</code>、反变量看作 <code>0</code>，得到的二进制数就是下标 <code>i</code>。例如 3 变量中 <code>A'BC'</code> 对应 <code>010 → m<sub>2</sub></code>。",
          "<strong>标准与或式</strong>：任何函数都能写成若干最小项之和，如 <code>L(A,B,C) = Σm(1, 3, 5, 7)</code>。<strong>相邻两个最小项</strong>（编号的二进制只有 1 位不同）相加可以消去那个变量！"
        ],
        pitfalls: [
          "写最小项下标前必须盯紧<strong>变量顺序</strong>！<code>L(A,B,C)</code> 中 <code>AB'C'</code> 是 <code>100 = m<sub>4</sub></code>；如果变量写成 <code>L(C,B,A)</code> 顺序就全变了。"
        ],
        widgetId: "w-lec3-minterm",
        widgetTitle: "交互实验 2：3 变量最小项 m₀~m₇ 互动点亮台"
      }
    ],
    quiz: [
      {
        q: "化简逻辑函数 L = A + A'B + AB'C，最简结果是？",
        options: ["A. A + B + C", "B. A + B", "C. A + C", "D. B + C"],
        answer: 1,
        explain: "先用吸收律 A + AB'C = A；再对 A + A'B 用消因子公式得 A + B。",
        hook: "看到 A + A(...) 先整块吞掉；看到 A + A'B 直接吃掉 A'。"
      },
      {
        q: "已知 L = AB' + CD，按照反演规则求出的 L' 等于？",
        options: ["A. (A'+B)(C'+D')", "B. A'+B·C'+D'", "C. (A+B')(C+D)", "D. A'B + C'D'"],
        answer: 0,
        explain: "先保留与运算优先级：(AB') + (CD)，变量全部取反、·↔+，得到 (A'+B)(C'+D')。",
        hook: "反演/对偶先加括号保优先级，再变符号与常数。"
      },
      {
        q: "对于 3 变量逻辑函数 L(A,B,C)，乘积项 A'BC 对应的最小项编号是？",
        options: ["A. m₂", "B. m₃", "C. m₄", "D. m₆"],
        answer: 1,
        explain: "A'→0，B→1，C→1，二进制 011 等于十进制 3，即 m₃。",
        hook: "原变量取1、反变量取0，读二进制数就是最小项编号。"
      }
    ],
    bigProblems: [
      {
        title: "大题 1：逻辑代数综合化简 + 求反函数与对偶式",
        type: "计算大题 · 8~10分",
        stem: "已知逻辑函数 <code>L(A,B,C,D) = (A·B + C·D)' · (A' + B + C'D')</code>（或先化简再求反）：<br>（1）用逻辑代数公式法将其化简为<strong>最简与或式</strong>；<br>（2）写出最简式 <code>L</code> 的<strong>反函数 <code>L'</code></strong> 与<strong>对偶式 <code>L*</code></strong>。",
        hint: "先对 (AB + CD)' 连续使用两次德摩根定律拆开长横线，再与后面的括号逐项相乘，善用互补律 A·A' = 0 和吸收律 A + AB = A。",
        steps: [
          { t: "第 1 步：用德摩根定理拆开 (AB + CD)'", body: "<code>(AB + CD)' = (AB)' · (CD)' = (A' + B')(C' + D')</code>" },
          { t: "第 2 步：展开括号并合并", body: "<code>(A' + B')(C' + D') = A'C' + A'D' + B'C' + B'D'</code>；再乘以 <code>(A' + B + C'D')</code>：<br>注意到其中 <code>A'C'·A' = A'C'</code>，而 <code>B'C'·B = 0</code>、<code>B'D'·B = 0</code>……直接逐项分配并消去含互补因子的项：<br>• 用吸收律先化简 <code>(A'+B')(A'+B+C'D') = A' + B'C'D'</code>（因为 <code>(X+Y)(X+Z)=X+YZ</code>，令 <code>X=A', Y=B', Z=B+C'D'</code>，得 <code>A' + B'(B+C'D') = A' + B'C'D'</code>）。" },
          { t: "第 3 步：再乘以 (C' + D') 得最简与或式", body: "<code>L = (A' + B'C'D')(C' + D') = A'C' + A'D' + B'C'D' + B'C'D' = A'C' + A'D' + B'C'D'</code>（已无冗余项，3 个乘积项即最简与或式）。" },
          { t: "第 4 步：求反函数 L' 与对偶式 L*", body: "以最简式 <code>L = A'C' + A'D' + B'C'D'</code> 为准：<br>• <strong>反函数</strong> <code>L' = (A + C)(A + D)(B + C + D) = (A + CD)(B + C + D)</code><br>• <strong>对偶式</strong>（只变符号 <code>·↔+</code>，原反变量不变）：<code>L* = (A'+C')(A'+D')(B'+C'+D')</code>" }
        ],
        rubric: "🎯 阅卷采分点：正确使用 (X+Y)(X+Z)=X+YZ 可秒杀半页展开；求 L' 与 L* 时，切记给原来相乘的因子加上括号再变号！"
      },
      {
        title: "大题 2：代数展开求标准最小项之和（Σm）与最大项之积（ΠM）",
        type: "计算大题 · 8分",
        stem: "已知 3 变量逻辑函数 <code>L(A,B,C) = A·B' + B·C + A'·C'</code>，请将其分别化为：<br>（1）标准与或式（最小项之和 <code>Σm</code> 形式）；<br>（2）标准或与式（最大项之积 <code>ΠM</code> 形式）。",
        hint: "哪一项缺哪个变量，就乘以 (X + X') 把它补全成 3 变量最小项；求出 Σm 之后，0~7 中剩下的编号就是 ΠM！",
        steps: [
          { t: "第 1 步：配项法补全缺变量", body: "• <code>AB' = AB'(C + C') = AB'C + AB'C' = m₅ + m₄</code><br>• <code>BC = (A + A')BC = ABC + A'BC = m₇ + m₃</code><br>• <code>A'C' = A'(B + B')C' = A'BC' + A'B'C' = m₂ + m₀</code>" },
          { t: "第 2 步：合并去重写出 Σm", body: "<code>L(A,B,C) = Σm(0, 2, 3, 4, 5, 7)</code>" },
          { t: "第 3 步：利用互补编号写出 ΠM", body: "3 变量全部 8 个编号为 <code>0~7</code>，未在 Σm 中出现的编号是 <code>1</code> 和 <code>6</code>，因此：<br><code>L(A,B,C) = ΠM(1, 6) = (A + B + C')(A' + B' + C)</code>" }
        ],
        rubric: "🎯 避坑点：最大项编号中「0 对应原变量、1 对应反变量」（与最小项刚好相反！如 M₁=001 写成 A+B+C'）。"
      }
    ]
  },
  {
    id: 4,
    chapter: "第2章 · 2.4 (+2.5选修)",
    ppt: "ch02-4 ~ ch02-5",
    title: "卡诺图化简与无关项处理",
    level: "foundation",
    badge: "⭐ 基础必拿",
    summary: "彻底告别死凑公式！学会按格雷码排布卡诺图、5 条画圈铁律，以及如何白嫖约束无关项 × 让电路极简。",
    objectives: [
      "能熟练画出并填写 3 变量、4 变量卡诺图（核心顺序 00-01-11-10）",
      "牢记画圈 5 条铁律，一眼看出「上下左右卷绕相邻」的隐藏大圈",
      "掌握约束项/无关项 × 的用法，拿到 8421 BCD 类设计题满分"
    ],
    modules: [
      {
        title: "模块 1：卡诺图格雷码排布与画圈 5 条铁律",
        analogy: "公式化简像闭着眼找能消掉的邻项；卡诺图就像把真值表折成一个「环形魔方地球仪」，凡是物理上贴在一起（包括最左列和最右列、最顶行和最底行、四个角！）的 1，统统能直接合并！",
        concepts: [
          "<strong>为什么是 00-01-11-10？</strong>：因为只有按第 1 讲学的<strong>格雷码</strong>排列，相邻两格才保证只有一个变量不同，从而能直接抵消掉。",
          "<strong>画圈 5 条铁律</strong>：<br>1. 圈内方格数必须是 <code>2<sup>k</sup></code>（1, 2, 4, 8, 16 格，绝不能圈 3 格或 6 格！）；<br>2. 圈越大越好（圈大一倍，乘积项少一个变量）；<br>3. 圈数越少越好，直到把所有 <code>1</code> 盖住；<br>4. 每个圈里<strong>至少包含 1 个别的圈没盖过的 1</strong>（避免多余冗余圈）；<br>5. 上下边、左右边、四角都算相邻！"
        ],
        pitfalls: [
          "最容易漏圈「四个角」<code>m<sub>0</sub>, m<sub>2</sub>, m<sub>8</sub>, m<sub>10</sub></code>，它们其实可以合成一个 4 格大圈 <code>B'D'</code>！",
          "把 <code>00-01-10-11</code> 写错顺序是最致命的低级失误，写图前嘴里默念「00、01、11、10」。"
        ]
      },
      {
        title: "模块 2：约束项 / 无关项 (× 或 d) 的白嫖大法",
        analogy: "比如用 8421 BCD 码表示 0~9 时，<code>1010~1111</code> 这 6 种组合根本不会出现，就像考试时老师说“这 6 个格你填 0 或填 1 我都算对”，那当然挑能把大圈拉得最大的格子当成 1 来圈！",
        concepts: [
          "<strong>无关项（任意项）处理原则</strong>：在卡诺图对应位置填入 <code>×</code>（或 <code>d</code>）。画圈时，如果带上 <code>×</code> 能让某个含 <code>1</code> 的圈翻倍变大，就把它当 <code>1</code>；如果圈里全都是 <code>×</code> 没有任何 <code>1</code>，千万别单另画圈（当成 <code>0</code> 扔掉）。"
        ],
        pitfalls: [
          "常见陷阱：为了用上无关项，画了一个「全是 ×、没有 1」的圈，反而白白多了一个与门！"
        ],
        widgetId: "w-lec4-kmap",
        widgetTitle: "交互实验：4 变量卡诺图自动画圈 & 无关项化简神器"
      }
    ],
    verilogBonus: "【选修彩蛋 ch02-5】在 Verilog HDL 中，上面化简出来的表达式用一行连续赋值就能写成电路：<code>assign L = (A & ~B) | C;</code>（其中 <code>&</code> 是与，<code>|</code> 是或，<code>~</code> 是非，<code>^</code> 是异或）。",
    quiz: [
      {
        q: "在 4 变量卡诺图中，要消去一个乘积项里的 2 个变量，需要画多大的圈？",
        options: ["A. 2 格圈", "B. 4 格圈", "C. 8 格圈", "D. 16 格圈"],
        answer: 1,
        explain: "2^k 格圈消去 k 个变量：2格消1个，4格消2个，8格消3个，16格化简成常数1。",
        hook: "2^k 格消 k 个变量：2消1，4消2，8消3。"
      },
      {
        q: "卡诺图中，如果把行或列的二进制编号写成了 00, 01, 10, 11 而不是 00, 01, 11, 10，会出现什么问题？",
        options: ["A. 仅仅是数字顺序变了，不影响画圈", "B. 01 和 10 同时改变了 2 位，不再逻辑相邻，直接画圈会化简错误", "C. 只影响 3 变量，不影响 4 变量", "D. 只影响无关项"],
        answer: 1,
        explain: "01 到 10 有两位同时变化（不是格雷码），几何相邻不等于逻辑相邻，圈出来的表达式完全错！",
        hook: "卡诺图灵魂是格雷码：必须 00-01-11-10。"
      },
      {
        q: "用卡诺图化简含无关项的函数时，下列关于 ×（d）的处理正确的是？",
        options: ["A. 所有 × 都必须圈进至少一个圈里", "B. 所有 × 都只能当 0 看", "C. 仅把能帮真 1 扩大成更大 2^k 圈的 × 当 1，绝不单独圈全 ×", "D. × 越多表达式越长"],
        answer: 2,
        explain: "无关项能帮 1 扩圈就当 1，否则当 0 弃置；画全 × 圈会增加多余硬件。",
        hook: "无关项口诀：帮 1 扩圈才借用，纯 × 空圈坚决不画。"
      }
    ],
    bigProblems: [
      {
        title: "大题 1：含四角相邻与最简多解的四变量卡诺图化简",
        type: "画图化简大题 · 10分",
        stem: "用卡诺图将逻辑函数 <code>L(A,B,C,D) = Σm(0, 2, 5, 7, 8, 10, 13, 15)</code> 化简为<strong>最简与或式</strong>，并进一步变换为<strong>全与非门表达式</strong>。",
        diagram: `<svg width="260" height="168" viewBox="0 0 260 168" style="display:block;margin:0 auto;" class="mono">
          <rect x="64" y="28" width="180" height="128" fill="none" stroke="var(--border)" stroke-width="1.5"/>
          <line x1="64" y1="60" x2="244" y2="60" stroke="var(--border)"/><line x1="64" y1="92" x2="244" y2="92" stroke="var(--border)"/><line x1="64" y1="124" x2="244" y2="124" stroke="var(--border)"/>
          <line x1="109" y1="28" x2="109" y2="156" stroke="var(--border)"/><line x1="154" y1="28" x2="154" y2="156" stroke="var(--border)"/><line x1="199" y1="28" x2="199" y2="156" stroke="var(--border)"/>
          <text x="12" y="22" fill="var(--muted)" font-size="11">AB\\CD</text>
          <text x="86" y="20" text-anchor="middle" fill="var(--muted)" font-size="12">00</text><text x="131" y="20" text-anchor="middle" fill="var(--muted)" font-size="12">01</text><text x="176" y="20" text-anchor="middle" fill="var(--muted)" font-size="12">11</text><text x="221" y="20" text-anchor="middle" fill="var(--muted)" font-size="12">10</text>
          <text x="48" y="48" text-anchor="end" fill="var(--muted)" font-size="12">00</text><text x="48" y="80" text-anchor="end" fill="var(--muted)" font-size="12">01</text><text x="48" y="112" text-anchor="end" fill="var(--muted)" font-size="12">11</text><text x="48" y="144" text-anchor="end" fill="var(--muted)" font-size="12">10</text>
          <text x="86" y="49" text-anchor="middle" fill="var(--primary)" font-size="14" font-weight="800">1</text><text x="131" y="49" text-anchor="middle" fill="var(--muted)" font-size="13">0</text><text x="176" y="49" text-anchor="middle" fill="var(--muted)" font-size="13">0</text><text x="221" y="49" text-anchor="middle" fill="var(--primary)" font-size="14" font-weight="800">1</text>
          <text x="86" y="81" text-anchor="middle" fill="var(--muted)" font-size="13">0</text><text x="131" y="81" text-anchor="middle" fill="var(--success)" font-size="14" font-weight="800">1</text><text x="176" y="81" text-anchor="middle" fill="var(--success)" font-size="14" font-weight="800">1</text><text x="221" y="81" text-anchor="middle" fill="var(--muted)" font-size="13">0</text>
          <text x="86" y="113" text-anchor="middle" fill="var(--muted)" font-size="13">0</text><text x="131" y="113" text-anchor="middle" fill="var(--success)" font-size="14" font-weight="800">1</text><text x="176" y="113" text-anchor="middle" fill="var(--success)" font-size="14" font-weight="800">1</text><text x="221" y="113" text-anchor="middle" fill="var(--muted)" font-size="13">0</text>
          <text x="86" y="145" text-anchor="middle" fill="var(--primary)" font-size="14" font-weight="800">1</text><text x="131" y="145" text-anchor="middle" fill="var(--muted)" font-size="13">0</text><text x="176" y="145" text-anchor="middle" fill="var(--muted)" font-size="13">0</text><text x="221" y="145" text-anchor="middle" fill="var(--primary)" font-size="14" font-weight="800">1</text>
        </svg>`,
        hint: "盯住正中间的 4 个 1，和四个最外角上的 4 个 1（m₀, m₂, m₈, m₁₀）！",
        steps: [
          { t: "第 1 步：画正中间 4 格圈", body: "中间两行（AB=01, 11 → 公共不变 <code>B=1</code>）与中间两列（CD=01, 11 → 公共不变 <code>D=1</code>）交汇出 4 格大圈 <code>m₅, m₇, m₁₃, m₁₅</code>，对应乘积项：<strong><code>BD</code></strong>。" },
          { t: "第 2 步：画四个角落 4 格卷绕圈", body: "四个角 <code>m₀(0000), m₂(0010), m₈(1000), m₁₀(1010)</code> 上下左右全相邻！公共不变变量为 <code>B=0, D=0</code>，对应乘积项：<strong><code>B'D'</code></strong>。" },
          { t: "第 3 步：写出最简与或式 & 全与非门式", body: "• 最简与或式：<strong><code>L = BD + B'D'</code></strong>（其实就是 B ⊙ D 同或功能！）<br>• 全与非门形式：<strong><code>L = ((BD)' · (B'D')')'</code></strong>" }
        ],
        rubric: "🎯 采分点：四角漏圈只能写出 2 个 2 格圈（多一个变量直接扣 4 分）；画图务必写清楚行/列格雷码 00-01-11-10。"
      },
      {
        title: "大题 2：含约束无关项（8421 BCD 码整除 3 判别）化简大题",
        type: "画图设计大题 · 12分",
        stem: "设计一个判别电路，输入 <code>A, B, C, D</code> 为一位 8421 BCD 码（0~9）。当输入十进制数<strong>能被 3 整除（0 除外，即 3, 6, 9）</strong>时输出 <code>L = 1</code>，其余合法输入输出 <code>0</code>；非法码作为无关项。用卡诺图求出最简与或式。",
        hint: "有效 1 只有 m₃, m₆, m₉；10~15 全部填 ×！看看哪些 × 能帮 m₃, m₆, m₉ 扩成 2 格或 4 格大圈。",
        steps: [
          { t: "第 1 步：列出最小项与无关项", body: "• <code>L = Σm(3, 6, 9) + Σd(10, 11, 12, 13, 14, 15)</code>（1010~1111 为 8421 BCD 非法码）。" },
          { t: "第 2 步：填卡诺图并借用 × 扩圈", body: "• <code>m₃(0011)</code> 与下面的 <code>m₁₁(1011, ×)</code> 在第 4 行第 3 列上下卷绕相邻 → 圈 2 格得 <strong><code>B'CD</code></strong>；<br>• <code>m₆(0110)</code> 与下面的 <code>m₁₄(1110, ×)</code> 相邻 → 圈 2 格得 <strong><code>BCD'</code></strong>；<br>• <code>m₉(1001)</code> 与左侧 <code>m₁₁(1011, ×)</code>、上方邻列 <code>m₁₃(1101, ×), m₁₅(1111, ×)</code> 合成一个 <strong>4 格大圈</strong> → 公共变量 <code>A=1, D=1</code>，得 <strong><code>AD</code></strong>！" },
          { t: "第 3 步：写出最简结果（检验无纯 × 圈）", body: "<strong><code>L = AD + B'CD + BCD'</code></strong>（若把 m₉ 仅与 m₁₁ 圈 2 格则多变量，借 m₁₃, m₁₅ 成 4 格 AD 最省门！）。" }
        ],
        rubric: "🎯 阅卷采分点：8421 BCD 题一定要标明 Σd(10~15)；m₉ 借用三个无关项扩成 4 格大圈 AD 是拉分关键！"
      }
    ]
  }
);
