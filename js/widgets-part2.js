window.WIDGETS = window.WIDGETS || {};

/* Lecture 5 - Widget: CMOS Inverter Switch Animation + Three-State Bus Multiplexing */
window.WIDGETS["w-lec5-cmos"] = function (container) {
  let tab = "cmos", vin = 0, enA = 1, dA = 1, enB = 0, dB = 0;

  container.innerHTML = `
    <div class="w-tabs">
      <button class="w-tab active" data-t="cmos">CMOS 反相器上下管动态开关</button>
      <button class="w-tab" data-t="tri">三态门高阻态 Z 与总线复用</button>
    </div>
    <div id="l5-p-cmos">
      <div class="w-between" style="margin-bottom:10px;">
        <div class="w-row">
          <span>输入电压 V<sub>in</sub>：</span>
          <button id="l5-in0" class="btn btn-sm">0 (低电平 0V)</button>
          <button id="l5-in1" class="btn btn-sm">1 (高电平 V<sub>DD</sub>)</button>
        </div>
        <span id="l5-stat" class="mono" style="font-weight:700;"></span>
      </div>
      <div class="w-grid-2">
        <div class="w-panel scroll-x" id="l5-svg-cmos"></div>
        <div class="w-panel" id="l5-cmos-desc"></div>
      </div>
    </div>
    <div id="l5-p-tri" class="hidden">
      <div class="w-grid-2" style="margin-bottom:10px;">
        <div class="w-panel">
          <strong>发送端 A（三态门 1）</strong>
          <div class="w-row" style="margin-top:6px;">
            <button id="l5-ena" class="btn btn-sm"></button>
            <button id="l5-da" class="btn btn-sm"></button>
            <span id="l5-ya" class="mono"></span>
          </div>
        </div>
        <div class="w-panel">
          <strong>发送端 B（三态门 2）</strong>
          <div class="w-row" style="margin-top:6px;">
            <button id="l5-enb" class="btn btn-sm"></button>
            <button id="l5-db" class="btn btn-sm"></button>
            <span id="l5-yb" class="mono"></span>
          </div>
        </div>
      </div>
      <div class="w-panel" id="l5-bus-res"></div>
    </div>
  `;

  function renderCMOS() {
    const pOn = vin === 0, nOn = vin === 1, vout = vin ^ 1;
    container.querySelector("#l5-in0").className = "btn btn-sm " + (vin === 0 ? "btn-primary" : "");
    container.querySelector("#l5-in1").className = "btn btn-sm " + (vin === 1 ? "btn-primary" : "");
    container.querySelector("#l5-stat").textContent = `输出 L = ${vout}`;
    container.querySelector("#l5-stat").style.color = vout ? "var(--success)" : "var(--primary)";

    const pCol = pOn ? "var(--success)" : "var(--muted)";
    const nCol = nOn ? "var(--danger)" : "var(--muted)";
    container.querySelector("#l5-svg-cmos").innerHTML = `
      <svg width="260" height="190" viewBox="0 0 260 190" style="display:block;margin:0 auto;">
        <text x="130" y="16" text-anchor="middle" fill="var(--danger)" font-size="13" font-weight="800">VDD (+5V)</text>
        <line x1="130" y1="22" x2="130" y2="44" stroke="${pOn ? 'var(--success)' : 'var(--border)'}" stroke-width="3"/>
        <rect x="88" y="44" width="84" height="36" rx="7" fill="${pOn ? 'var(--success-soft)' : 'var(--surface-2)'}" stroke="${pCol}" stroke-width="2.5"/>
        <text x="130" y="66" text-anchor="middle" fill="${pCol}" font-size="12" font-weight="800">PMOS ${pOn ? '导通(闭合)' : '截止(断开)'}</text>
        <line x1="130" y1="80" x2="130" y2="112" stroke="${pOn || nOn ? 'var(--primary)' : 'var(--border)'}" stroke-width="3"/>
        <circle cx="130" cy="96" r="5" fill="var(--primary)"/>
        <line x1="130" y1="96" x2="210" y2="96" stroke="${vout ? 'var(--success)' : 'var(--primary)'}" stroke-width="3"/>
        <text x="215" y="100" fill="var(--text)" font-size="13" font-weight="800">L=${vout}</text>
        <rect x="88" y="112" width="84" height="36" rx="7" fill="${nOn ? 'var(--danger-soft)' : 'var(--surface-2)'}" stroke="${nCol}" stroke-width="2.5"/>
        <text x="130" y="134" text-anchor="middle" fill="${nCol}" font-size="12" font-weight="800">NMOS ${nOn ? '导通(闭合)' : '截止(断开)'}</text>
        <line x1="130" y1="148" x2="130" y2="170" stroke="${nOn ? 'var(--danger)' : 'var(--border)'}" stroke-width="3"/>
        <text x="130" y="185" text-anchor="middle" fill="var(--muted)" font-size="13" font-weight="800">GND (0V)</text>
        <line x1="16" y1="96" x2="72" y2="96" stroke="var(--primary)" stroke-width="2.5"/>
        <text x="8" y="88" fill="var(--primary)" font-size="12" font-weight="800">A=${vin}</text>
        <line x1="72" y1="62" x2="72" y2="130" stroke="var(--primary)" stroke-width="2"/>
        <circle cx="84" cy="62" r="4" fill="var(--surface)" stroke="var(--primary)" stroke-width="2"/>
        <line x1="72" y1="130" x2="88" y2="130" stroke="var(--primary)" stroke-width="2"/>
      </svg>`;

    container.querySelector("#l5-cmos-desc").innerHTML = vin === 0
      ? `<strong>输入 A = 0（低电平）：</strong>
         <ul class="clean-list">
           <li>上管 PMOS（低电平有效）<strong style="color:var(--success);">导通</strong>，把输出拉到 V<sub>DD</sub> → <strong>L = 1</strong>。</li>
           <li>下管 NMOS <strong style="color:var(--muted);">完全截止</strong>，通往地的路断开了！</li>
           <li><strong>静态电流 ≈ 0</strong>：因为电源到地之间永远有一管断开，这就是 CMOS 极其省电的秘密。</li>
         </ul>`
      : `<strong>输入 A = 1（高电平）：</strong>
         <ul class="clean-list">
           <li>上管 PMOS <strong style="color:var(--muted);">完全截止</strong>，切断电源。</li>
           <li>下管 NMOS（高电平有效）<strong style="color:var(--danger);">导通</strong>，把输出直接拉到地 → <strong>L = 0</strong>。</li>
           <li>两管互补轮流工作，既能强力拉高也能强力拉低！</li>
         </ul>`;
  }

  function renderTri() {
    const outA = enA ? String(dA) : "Z";
    const outB = enB ? String(dB) : "Z";
    container.querySelector("#l5-ena").textContent = `EN₁=${enA} (${enA ? "允许" : "禁止"})`;
    container.querySelector("#l5-ena").className = "btn btn-sm " + (enA ? "btn-success" : "btn-sec");
    container.querySelector("#l5-da").textContent = `数据 A=${dA}`;
    container.querySelector("#l5-ya").textContent = `输出₁=${outA}`;

    container.querySelector("#l5-enb").textContent = `EN₂=${enB} (${enB ? "允许" : "禁止"})`;
    container.querySelector("#l5-enb").className = "btn btn-sm " + (enB ? "btn-success" : "btn-sec");
    container.querySelector("#l5-db").textContent = `数据 B=${dB}`;
    container.querySelector("#l5-yb").textContent = `输出₂=${outB}`;

    const busEl = container.querySelector("#l5-bus-res");
    if (enA && enB) {
      busEl.innerHTML = dA !== dB
        ? `<strong style="color:var(--danger);">❌ 严重总线冲突！A 想输出 ${dA}，B 想输出 ${dB}，电源和地直接短路烧芯片！必须保证任何时刻至多只有 1 个 EN=1！</strong>`
        : `<strong style="color:var(--warning);">⚠️ 危险！两个三态门同时打开，工程上绝对禁止多个使能端同时有效。</strong>`;
    } else if (!enA && !enB) {
      busEl.innerHTML = `<span class="muted">⏸️ 两个三态门均处于<strong>高阻态 Z</strong>（相当于拔掉插头），总线处于悬空空闲状态。</span>`;
    } else {
      const src = enA ? `A (值=${dA})` : `B (值=${dB})`;
      busEl.innerHTML = `<strong style="color:var(--success);">✅ 总线安全传输：当前由 ${src} 独占总线，另一路处于高阻态 Z 乖乖让路！</strong>`;
    }
  }

  container.querySelectorAll(".w-tab").forEach(btn => {
    btn.onclick = () => {
      tab = btn.dataset.t;
      container.querySelectorAll(".w-tab").forEach(b => b.classList.toggle("active", b === btn));
      container.querySelector("#l5-p-cmos").classList.toggle("hidden", tab !== "cmos");
      container.querySelector("#l5-p-tri").classList.toggle("hidden", tab !== "tri");
    };
  });
  container.querySelector("#l5-in0").onclick = () => { vin = 0; renderCMOS(); };
  container.querySelector("#l5-in1").onclick = () => { vin = 1; renderCMOS(); };
  container.querySelector("#l5-ena").onclick = () => { enA ^= 1; renderTri(); };
  container.querySelector("#l5-da").onclick = () => { dA ^= 1; renderTri(); };
  container.querySelector("#l5-enb").onclick = () => { enB ^= 1; renderTri(); };
  container.querySelector("#l5-db").onclick = () => { dB ^= 1; renderTri(); };
  renderCMOS();
  renderTri();
};

/* Lecture 6 - Widget 1: Combinational 4-Step Analysis & 5-Step Design (Train Station Voter) */
window.WIDGETS["w-lec6-combo"] = function (container) {
  let mode = "design", step = 0, A = 1, B = 1, C = 0;

  const modes = {
    design: {
      title: "设计 5 步法：火车站三车进站表决器（康华光 4.2 例1）",
      steps: [
        { head: "第1步 · 逻辑抽象", body: "设特快=A、直快=B、慢车=C（等待进站=1，无车=0）；输出提示信号=L（≥2种车等待时 L=1）。" },
        { head: "第2步 · 列真值表", body: "共 8 种组合，其中 011(3)、101(5)、110(6)、111(7) 满足至少 2 个 1 → L = Σm(3,5,6,7)。" },
        { head: "第3步 · 卡诺图化简", body: "画出 3 变量卡诺图，两两相邻画出 3 个 2 格圈，得到最简与或式：<code>L = AB + BC + AC</code>。" },
        { head: "第4步 · 全与非门变换", body: "连续两次取反并应用德摩根：<code>L = ((AB)' · (BC)' · (AC)')'</code>（4 只与非门实现）。" },
        { head: "第5步 · 实测验证", body: "试着拨动下方右侧的 A、B、C 列车开关，验证“任意 2 辆及以上等待即亮红灯提示”！" }
      ],
      fn: (a, b, c) => (a & b) | (b & c) | (a & c),
      funcText: "多数表决器（≥2 车等待时报警 L=1）"
    },
    analyze: {
      title: "分析 4 步法：神秘四与非门电路反推功能",
      steps: [
        { head: "第1步 · 逐级写表达式", body: "设输入 A, B。第1级：<code>G₁ = (AB)'</code>；第2级：<code>G₂ = (A·G₁)'</code>，<code>G₃ = (B·G₁)'</code>；输出：<code>L = (G₂·G₃)'</code>。" },
        { head: "第2步 · 化简求最简与或式", body: "代入德摩根展开：<code>G₂ = A'+AB = A'+B</code>，<code>G₃ = B'+A</code>；再求 <code>L = ((A'+B)(A+B'))' = A'B + AB' = A ⊕ B</code>！" },
        { head: "第3步 · 列真值表验证", body: "A=B 时 L=0；A≠B 时 L=1（仅需看 A 和 B，C 不参与本电路）。" },
        { head: "第4步 · 归纳逻辑功能", body: "答案揭晓：这 4 只与非门搭成的正是<strong>二输入异或门（楼道双控灯/半加器本位和）</strong>！" }
      ],
      fn: (a, b) => a ^ b,
      funcText: "二输入异或门（L = A ⊕ B）"
    }
  };

  container.innerHTML = `
    <div class="w-tabs">
      <button class="w-tab active" data-m="design">🛠️ 设计 5 步法（火车站表决）</button>
      <button class="w-tab" data-m="analyze">🔍 分析 4 步法（4与非门反推）</button>
    </div>
    <div class="w-grid-2">
      <div class="w-panel">
        <div class="w-between" style="margin-bottom:8px;">
          <strong id="l6-c-title"></strong>
          <div class="w-row">
            <button id="l6-prev" class="btn btn-sm">上一步</button>
            <button id="l6-next" class="btn btn-sm btn-primary">下一步</button>
          </div>
        </div>
        <div id="l6-steps" style="display:flex;flex-direction:column;gap:6px;"></div>
      </div>
      <div class="w-panel">
        <strong style="display:block;margin-bottom:6px;">交互拨码测试 &amp; 真值表校验</strong>
        <div class="w-row" style="margin-bottom:8px;">
          <button id="l6-ba" class="btn btn-sm"></button>
          <button id="l6-bb" class="btn btn-sm"></button>
          <button id="l6-bc" class="btn btn-sm"></button>
        </div>
        <div id="l6-out" style="padding:8px 10px;border-radius:8px;margin-bottom:8px;font-weight:700;"></div>
        <div class="muted" id="l6-fn-label"></div>
      </div>
    </div>
  `;

  function render() {
    const m = modes[mode];
    container.querySelectorAll(".w-tab").forEach(b => b.classList.toggle("active", b.dataset.m === mode));
    container.querySelector("#l6-c-title").textContent = m.title;
    container.querySelector("#l6-prev").disabled = step === 0;
    container.querySelector("#l6-next").disabled = step === m.steps.length - 1;

    container.querySelector("#l6-steps").innerHTML = m.steps.slice(0, step + 1).map((s, i) => `
      <div style="padding:7px 10px;border-radius:8px;border:1px solid ${i === step ? 'var(--core)' : 'var(--border)'};background:${i === step ? 'var(--core-soft)' : 'var(--bg)'};">
        <div style="font-weight:700;font-size:12px;color:${i === step ? 'var(--core)' : 'var(--text)'};">${s.head}</div>
        <div style="font-size:13px;margin-top:2px;">${s.body}</div>
      </div>`).join("");

    const ba = container.querySelector("#l6-ba"), bb = container.querySelector("#l6-bb"), bc = container.querySelector("#l6-bc");
    ba.textContent = mode === "design" ? `特快 A=${A}` : `A=${A}`;
    ba.className = "btn btn-sm " + (A ? "btn-primary" : "");
    bb.textContent = mode === "design" ? `直快 B=${B}` : `B=${B}`;
    bb.className = "btn btn-sm " + (B ? "btn-primary" : "");
    bc.textContent = `慢车 C=${C}`;
    bc.className = "btn btn-sm " + (C ? "btn-primary" : "");
    bc.classList.toggle("hidden", mode === "analyze");

    const L = m.fn(A, B, C);
    const outEl = container.querySelector("#l6-out");
    outEl.style.background = L ? "var(--success-soft)" : "var(--surface-2)";
    outEl.style.color = L ? "var(--success)" : "var(--muted)";
    outEl.textContent = mode === "design"
      ? `输出 L = ${L} （当前有 ${A + B + C} 趟车等待 → ${L ? "亮灯报警：安排进站！" : "不到2趟，无需报警"}）`
      : `输出 L = ${L} （A=${A}, B=${B} → ${L ? "相异出 1" : "相同出 0"}）`;
    container.querySelector("#l6-fn-label").textContent = "电路本质功能：" + m.funcText;
  }

  container.querySelectorAll(".w-tab").forEach(b => { b.onclick = () => { mode = b.dataset.m; step = 0; render(); }; });
  container.querySelector("#l6-prev").onclick = () => { step = Math.max(0, step - 1); render(); };
  container.querySelector("#l6-next").onclick = () => { step = Math.min(modes[mode].steps.length - 1, step + 1); render(); };
  container.querySelector("#l6-ba").onclick = () => { A ^= 1; render(); };
  container.querySelector("#l6-bb").onclick = () => { B ^= 1; render(); };
  container.querySelector("#l6-bc").onclick = () => { C ^= 1; render(); };
  render();
};

/* Lecture 6 - Widget 2: Hazard Oscilloscope & Bridge Loop Elimination */
window.WIDGETS["w-lec6-hazard"] = function (container) {
  let delay = 28, fix = false;

  container.innerHTML = `
    <div class="w-between" style="margin-bottom:10px;">
      <div class="w-row">
        <span class="muted">反相器延迟 Δt：</span>
        <input id="hz-del" type="range" min="0" max="48" value="28" style="width:130px;" />
        <span id="hz-del-txt" class="mono">28 ns</span>
      </div>
      <label class="w-row" style="cursor:pointer;font-weight:700;color:var(--success);">
        <input id="hz-fix" type="checkbox" />
        ✅ 添加冗余“搭桥项” + BC（消除冒险）
      </label>
    </div>
    <div class="w-panel scroll-x" id="hz-svg"></div>
    <div id="hz-msg" style="margin-top:8px;font-weight:600;"></div>
  `;

  function render() {
    container.querySelector("#hz-del-txt").textContent = `${delay} ns`;
    const xFlip = 130, xEnd = 330;
    const xBarFlip = xFlip + delay;
    const hasGlitch = !fix && delay > 4;

    // A: 1 -> 0 at xFlip; A': 0 -> 1 at xFlip + delay
    // L = A + A' (+ 1 if fix)
    const yHi = 26, yLo = 54;
    const pathA = `M 45 ${yHi} L ${xFlip} ${yHi} L ${xFlip} ${yLo} L ${xEnd} ${yLo}`;
    const pathAb = `M 45 ${yLo+42} L ${xBarFlip} ${yLo+42} L ${xBarFlip} ${yHi+42} L ${xEnd} ${yHi+42}`;

    const yLHi = 112, yLLo = 140;
    const pathL = hasGlitch
      ? `M 45 ${yLHi} L ${xFlip} ${yLHi} L ${xFlip} ${yLLo} L ${xBarFlip} ${yLLo} L ${xBarFlip} ${yLHi} L ${xEnd} ${yLHi}`
      : `M 45 ${yLHi} L ${xEnd} ${yLHi}`;

    container.querySelector("#hz-svg").innerHTML = `
      <svg width="350" height="160" viewBox="0 0 350 160" style="display:block;margin:0 auto;">
        <line x1="${xFlip}" y1="12" x2="${xFlip}" y2="152" stroke="var(--border)" stroke-dasharray="4 3"/>
        ${delay > 0 ? `<line x1="${xBarFlip}" y1="12" x2="${xBarFlip}" y2="152" stroke="var(--warning)" stroke-dasharray="4 3"/>` : ""}
        <text x="8" y="44" fill="var(--primary)" font-size="12" font-weight="700">A</text>
        <path d="${pathA}" fill="none" stroke="var(--primary)" stroke-width="2.5"/>
        <text x="8" y="86" fill="var(--warning)" font-size="12" font-weight="700">A'</text>
        <path d="${pathAb}" fill="none" stroke="var(--warning)" stroke-width="2.5"/>
        <text x="8" y="130" fill="${hasGlitch ? 'var(--danger)' : 'var(--success)'}" font-size="12" font-weight="800">L</text>
        <path d="${pathL}" fill="none" stroke="${hasGlitch ? 'var(--danger)' : 'var(--success)'}" stroke-width="3"/>
        ${hasGlitch ? `<text x="${(xFlip + xBarFlip)/2}" y="154" text-anchor="middle" fill="var(--danger)" font-size="11" font-weight="800">⚡ 0型毛刺!</text>` : `<text x="200" y="154" text-anchor="middle" fill="var(--success)" font-size="11" font-weight="800">✅ 稳如直线，无毛刺</text>`}
      </svg>`;

    const msg = container.querySelector("#hz-msg");
    if (fix) {
      msg.style.color = "var(--success)";
      msg.textContent = "✅ 已添加冗余项 + BC：当 B=C=1 时，BC 始终输出 1 托住或门，无论 A 与 A' 延迟差多大，毛刺彻底消失！";
    } else if (delay <= 4) {
      msg.style.color = "var(--muted)";
      msg.textContent = "当延迟 ≈ 0 时看不到毛刺；现实芯片总有纳秒级门延迟，请把滑块向右拖！";
    } else {
      msg.style.color = "var(--danger)";
      msg.textContent = `⚠️ 险象警报！A 已经跌成 0，但 A' 滞后了 ${delay}ns 才升到 1，L 瞬间跌落成 0 产生负毛刺（0 型冒险）！`;
    }
  }

  container.querySelector("#hz-del").oninput = e => { delay = Number(e.target.value); render(); };
  container.querySelector("#hz-fix").onchange = e => { fix = e.target.checked; render(); };
  render();
};

/* Lecture 7 - Widget 1: 74HC138 3-to-8 Decoder + NAND & 74HC148 8-to-3 Priority Encoder */
window.WIDGETS["w-lec7-138"] = function (container) {
  let tab = "138";
  let s1 = 1, s2 = 0, s3 = 0;
  let a2 = 0, a1 = 1, a0 = 1;
  const hooked = new Set([1, 2, 4, 7]);
  let ei = 0;
  const req = [1, 0, 1, 1, 0, 1, 1, 1]; // active-low requests

  container.innerHTML = `
    <div class="w-tabs">
      <button class="w-tab active" data-t="138">74HC138（3-8 译码器 + 与非门接线图）</button>
      <button class="w-tab" data-t="148">74HC148（8-3 优先编码器芯片图）</button>
    </div>
    <div id="c7-p138">
      <div class="w-between" style="margin-bottom:8px;">
        <div class="w-row">
          <button id="d138-s1" class="btn btn-sm"></button>
          <button id="d138-s2" class="btn btn-sm"></button>
          <button id="d138-s3" class="btn btn-sm"></button>
          <button id="d138-a2" class="btn btn-sm"></button>
          <button id="d138-a1" class="btn btn-sm"></button>
          <button id="d138-a0" class="btn btn-sm"></button>
        </div>
        <div class="w-row">
          <button class="btn btn-sm d138-pre" data-m="1,2,4,7">全加器S</button>
          <button class="btn btn-sm d138-pre" data-m="3,5,6,7">进位Co</button>
        </div>
      </div>
      <div class="w-panel scroll-x" id="d138-svg"></div>
      <div class="w-between" style="margin-top:8px;">
        <div id="d138-outs" class="w-row mono"></div>
        <div class="mono" id="d138-nand"></div>
      </div>
    </div>
    <div id="c7-p148" class="hidden">
      <div class="w-between" style="margin-bottom:8px;">
        <div class="w-row">
          <button id="d148-ei" class="btn btn-sm"></button>
          <span class="muted">点拉低请求(0=有效)：</span>
          <span id="d148-btns" class="w-row"></span>
        </div>
        <button id="d148-rst" class="btn btn-sm">全部撤回(全1)</button>
      </div>
      <div class="w-panel scroll-x" id="d148-svg"></div>
      <div id="d148-status" class="mono" style="margin-top:8px;font-weight:700;"></div>
    </div>
  `;

  function render() {
    const is138 = tab === "138";
    container.querySelectorAll(".w-tab").forEach(b => b.classList.toggle("active", b.dataset.t === tab));
    container.querySelector("#c7-p138").classList.toggle("hidden", !is138);
    container.querySelector("#c7-p148").classList.toggle("hidden", is138);

    /* ---- 74HC138 ---- */
    const enabled = s1 === 1 && s2 === 0 && s3 === 0;
    const addr = (a2 << 2) | (a1 << 1) | a0;
    const list = Array.from(hooked).sort((a, b) => a - b);
    const lOut = list.length === 0 ? 0 : (enabled && hooked.has(addr) ? 1 : 0);

    const b1 = container.querySelector("#d138-s1"); b1.textContent = `S₁=${s1}`; b1.className = "btn btn-sm " + (s1 ? "btn-success" : "btn-sec");
    const b2 = container.querySelector("#d138-s2"); b2.textContent = `S₂'=${s2}`; b2.className = "btn btn-sm " + (s2 === 0 ? "btn-success" : "btn-sec");
    const b3 = container.querySelector("#d138-s3"); b3.textContent = `S₃'=${s3}`; b3.className = "btn btn-sm " + (s3 === 0 ? "btn-success" : "btn-sec");
    container.querySelector("#d138-a2").textContent = `A₂=${a2}`;
    container.querySelector("#d138-a1").textContent = `A₁=${a1}`;
    container.querySelector("#d138-a0").textContent = `A₀=${a0}`;

    let yPins = "", nandWires = "";
    const gateX = 432;
    for (let i = 0; i < 8; i++) {
      const py = 32 + i * 22;
      const val = enabled && i === addr ? 0 : 1;
      const isSel = val === 0, isHook = hooked.has(i);
      const col = isSel ? "var(--danger)" : "var(--muted)";
      yPins += `
        <circle cx="300" cy="${py}" r="4" fill="var(--surface)" stroke="${col}" stroke-width="2"/>
        <text x="290" y="${py+4}" text-anchor="end" fill="${isSel ? 'var(--danger)' : 'var(--text)'}" font-size="11" font-weight="${isSel?'800':'600'}">Y${i}'</text>
        <line x1="304" y1="${py}" x2="${isHook ? 336 + (i%4)*14 : 332}" y2="${py}" stroke="${isSel ? 'var(--danger)' : (isHook ? 'var(--primary)' : 'var(--border)')}" stroke-width="${isSel?2.5:1.5}"/>
        <text x="320" y="${py-3}" font-size="10" fill="${col}" font-weight="700">${val}</text>`;
      if (isHook) {
        const rx = 336 + (i % 4) * 14;
        const gy = 86 + (list.indexOf(i) + 1) * (44 / (list.length + 1));
        nandWires += `<polyline points="${rx},${py} ${rx},${gy} ${gateX},${gy}" fill="none" stroke="${isSel ? 'var(--danger)' : 'var(--primary)'}" stroke-width="${isSel?2.6:1.6}"/>`;
      }
    }

    container.querySelector("#d138-svg").innerHTML = `
      <svg width="560" height="218" viewBox="0 0 560 218" style="display:block;margin:0 auto;" class="mono">
        <text x="64" y="42" text-anchor="end" fill="${a2?'var(--primary)':'var(--text)'}" font-size="11" font-weight="700">A₂=${a2}</text>
        <line x1="70" y1="38" x2="132" y2="38" stroke="${a2?'var(--primary)':'var(--muted)'}" stroke-width="2.2"/>
        <text x="64" y="68" text-anchor="end" fill="${a1?'var(--primary)':'var(--text)'}" font-size="11" font-weight="700">A₁=${a1}</text>
        <line x1="70" y1="64" x2="132" y2="64" stroke="${a1?'var(--primary)':'var(--muted)'}" stroke-width="2.2"/>
        <text x="64" y="94" text-anchor="end" fill="${a0?'var(--primary)':'var(--text)'}" font-size="11" font-weight="700">A₀=${a0}</text>
        <line x1="70" y1="90" x2="132" y2="90" stroke="${a0?'var(--primary)':'var(--muted)'}" stroke-width="2.2"/>
        <text x="140" y="42" fill="var(--text)" font-size="10">A₂(4)</text>
        <text x="140" y="68" fill="var(--text)" font-size="10">A₁(2)</text>
        <text x="140" y="94" fill="var(--text)" font-size="10">A₀(1)</text>
        <text x="64" y="138" text-anchor="end" fill="${s1===1?'var(--success)':'var(--danger)'}" font-size="11" font-weight="700">S₁=${s1}</text>
        <line x1="70" y1="134" x2="132" y2="134" stroke="${s1===1?'var(--success)':'var(--danger)'}" stroke-width="2.2"/>
        <text x="64" y="164" text-anchor="end" fill="${s2===0?'var(--success)':'var(--danger)'}" font-size="11" font-weight="700">S₂'=${s2}</text>
        <line x1="70" y1="160" x2="124" y2="160" stroke="${s2===0?'var(--success)':'var(--danger)'}" stroke-width="2.2"/>
        <circle cx="128" cy="160" r="4" fill="var(--surface)" stroke="${s2===0?'var(--success)':'var(--danger)'}" stroke-width="2"/>
        <text x="64" y="190" text-anchor="end" fill="${s3===0?'var(--success)':'var(--danger)'}" font-size="11" font-weight="700">S₃'=${s3}</text>
        <line x1="70" y1="186" x2="124" y2="186" stroke="${s3===0?'var(--success)':'var(--danger)'}" stroke-width="2.2"/>
        <circle cx="128" cy="186" r="4" fill="var(--surface)" stroke="${s3===0?'var(--success)':'var(--danger)'}" stroke-width="2"/>
        <text x="140" y="138" fill="var(--text)" font-size="10">S₁</text>
        <text x="140" y="164" fill="var(--text)" font-size="10">S₂'</text>
        <text x="140" y="190" fill="var(--text)" font-size="10">S₃'</text>
        <rect x="132" y="16" width="164" height="190" rx="6" fill="var(--surface-2)" stroke="${enabled?'var(--primary)':'var(--danger)'}" stroke-width="2.5"/>
        <text x="214" y="102" text-anchor="middle" fill="var(--text)" font-size="15" font-weight="800">74HC138</text>
        <text x="214" y="120" text-anchor="middle" fill="var(--muted)" font-size="11">3线-8线译码器</text>
        <text x="214" y="140" text-anchor="middle" fill="${enabled?'var(--success)':'var(--danger)'}" font-size="11" font-weight="800">${enabled ? `工作: 选中 Y${addr}'=0` : "禁止: 输出全 1"}</text>
        ${yPins}${nandWires}
        <path d="M ${gateX} 86 L ${gateX+24} 86 A 22 22 0 0 1 ${gateX+24} 130 L ${gateX} 130 Z" fill="var(--surface-2)" stroke="var(--text)" stroke-width="2.2"/>
        <circle cx="${gateX+51}" cy="108" r="5" fill="var(--surface)" stroke="var(--text)" stroke-width="2"/>
        <text x="${gateX+20}" y="112" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="800">&amp;</text>
        <line x1="${gateX+56}" y1="108" x2="508" y2="108" stroke="${lOut?'var(--success)':'var(--muted)'}" stroke-width="3"/>
        <circle cx="526" cy="108" r="15" fill="${lOut?'var(--success)':'var(--surface)'}" stroke="${lOut?'var(--success)':'var(--border)'}" stroke-width="2"/>
        <text x="526" y="112" text-anchor="middle" fill="${lOut?'#fff':'var(--text)'}" font-size="12" font-weight="800">L=${lOut}</text>
      </svg>`;

    const outBox = container.querySelector("#d138-outs");
    outBox.innerHTML = `<span class="muted">接与非门：</span>` + [0,1,2,3,4,5,6,7].map(i =>
      `<label style="cursor:pointer;padding:2px 6px;border-radius:5px;border:1px solid var(--border);background:var(--bg);font-size:12px;">
        <input type="checkbox" data-i="${i}" ${hooked.has(i) ? "checked" : ""}/> Y${i}'
      </label>`).join("");
    outBox.querySelectorAll("input[type=checkbox]").forEach(cb => {
      cb.onchange = () => {
        const i = Number(cb.dataset.i);
        if (cb.checked) hooked.add(i); else hooked.delete(i);
        render();
      };
    });
    container.querySelector("#d138-nand").innerHTML = list.length
      ? `<strong>L = Σm(${list.join(", ")})</strong> → <strong style="color:${lOut?'var(--success)':'var(--muted)'};">L = ${lOut}</strong>`
      : `请勾选至少 1 个 Yᵢ'`;

    /* ---- 74HC148 ---- */
    const bEi = container.querySelector("#d148-ei");
    bEi.textContent = `EI'=${ei}`;
    bEi.className = "btn btn-sm " + (ei === 0 ? "btn-success" : "btn-core");
    const btns148 = container.querySelector("#d148-btns");
    btns148.innerHTML = [7,6,5,4,3,2,1,0].map(i =>
      `<button class="btn btn-sm ${req[i]===0?'btn-primary':''}" data-req="${i}">I${i}'=${req[i]}</button>`).join("");
    btns148.querySelectorAll("button").forEach(b => {
      b.onclick = () => { req[Number(b.dataset.req)] ^= 1; render(); };
    });

    let winIdx = -1;
    if (ei === 0) { for (let i = 7; i >= 0; i--) if (req[i] === 0) { winIdx = i; break; } }
    const codeInv = winIdx >= 0 ? (7 - winIdx) : 7;
    const outA2 = (codeInv >> 2) & 1, outA1 = (codeInv >> 1) & 1, outA0 = codeInv & 1;
    const gs = (ei === 0 && winIdx >= 0) ? 0 : 1;
    const eo = (ei === 0 && winIdx < 0) ? 0 : 1;

    let iPins = "";
    for (let idx = 0; idx < 8; idx++) {
      const i = 7 - idx, py = 30 + idx * 20;
      const isLow = req[i] === 0, isWin = i === winIdx;
      const col = isWin ? "var(--primary)" : (isLow ? "var(--warning)" : "var(--muted)");
      const tag = isWin ? "★胜出" : (isLow && ei === 0 ? "被屏蔽" : "");
      iPins += `
        <text x="86" y="${py+4}" text-anchor="end" fill="${col}" font-size="10" font-weight="${isWin?'800':'600'}">${tag} I${i}'=${req[i]}</text>
        <line x1="92" y1="${py}" x2="174" y2="${py}" stroke="${col}" stroke-width="${isWin?2.8:(isLow?2:1.4)}"/>
        <circle cx="178" cy="${py}" r="4" fill="var(--surface)" stroke="${col}" stroke-width="2"/>
        <text x="190" y="${py+4}" fill="var(--text)" font-size="10">I${i}'${i===7?"(最高)":""}</text>`;
    }
    const oPins = [
      { lbl: "A₂'", val: outA2, y: 60, sub: "权4" },
      { lbl: "A₁'", val: outA1, y: 92, sub: "权2" },
      { lbl: "A₀'", val: outA0, y: 124, sub: "权1" },
      { lbl: "GS'", val: gs, y: 162, sub: "有请求=0" },
      { lbl: "EO'", val: eo, y: 190, sub: "级联输出" }
    ].map(r => {
      const col = r.val === 0 ? "var(--success)" : "var(--muted)";
      return `<text x="348" y="${r.y+4}" text-anchor="end" fill="var(--text)" font-size="10">${r.lbl}</text>
        <circle cx="362" cy="${r.y}" r="4" fill="var(--surface)" stroke="${col}" stroke-width="2"/>
        <line x1="366" y1="${r.y}" x2="430" y2="${r.y}" stroke="${col}" stroke-width="${r.val===0?2.6:1.6}"/>
        <text x="438" y="${r.y+4}" fill="${col}" font-size="11" font-weight="800">${r.lbl}=${r.val} (${r.sub})</text>`;
    }).join("");

    container.querySelector("#d148-svg").innerHTML = `
      <svg width="560" height="218" viewBox="0 0 560 218" style="display:block;margin:0 auto;" class="mono">
        ${iPins}
        <text x="86" y="198" text-anchor="end" fill="${ei===0?'var(--success)':'var(--danger)'}" font-size="10" font-weight="700">EI'=${ei}</text>
        <line x1="92" y1="194" x2="174" y2="194" stroke="${ei===0?'var(--success)':'var(--danger)'}" stroke-width="2.2"/>
        <circle cx="178" cy="194" r="4" fill="var(--surface)" stroke="${ei===0?'var(--success)':'var(--danger)'}" stroke-width="2"/>
        <text x="190" y="198" fill="var(--text)" font-size="10">EI'(使能)</text>
        <rect x="182" y="14" width="176" height="196" rx="6" fill="var(--surface-2)" stroke="${ei===0?'var(--primary)':'var(--danger)'}" stroke-width="2.5"/>
        <text x="278" y="102" text-anchor="middle" fill="var(--text)" font-size="15" font-weight="800">74HC148</text>
        <text x="278" y="120" text-anchor="middle" fill="var(--muted)" font-size="11">8线-3线优先编码器</text>
        <text x="278" y="140" text-anchor="middle" fill="${ei===0?(winIdx>=0?'var(--primary)':'var(--warning)'):'var(--danger)'}" font-size="11" font-weight="800">
          ${ei!==0 ? "禁止态" : (winIdx>=0 ? `响应 I${winIdx}'` : "无有效输入")}
        </text>
        ${oPins}
      </svg>`;

    const st148 = container.querySelector("#d148-status");
    if (ei !== 0) {
      st148.style.color = "var(--danger)";
      st148.textContent = "❌ EI'=1 禁止态：输出锁定 111。";
    } else if (winIdx >= 0) {
      st148.style.color = "var(--success)";
      st148.textContent = `✅ 最高优先级 I${winIdx}' 胜出！原码 ${winIdx.toString(2).padStart(3,"0")} → 反码输出 A₂'A₁'A₀' = ${outA2}${outA1}${outA0}，GS'=0。`;
    } else {
      st148.style.color = "var(--muted)";
      st148.textContent = "无有效请求（全 1）：A₂'A₁'A₀'=111，GS'=1，EO'=0。";
    }
  }

  container.querySelectorAll(".w-tab").forEach(b => { b.onclick = () => { tab = b.dataset.t; render(); }; });
  container.querySelector("#d138-s1").onclick = () => { s1 ^= 1; render(); };
  container.querySelector("#d138-s2").onclick = () => { s2 ^= 1; render(); };
  container.querySelector("#d138-s3").onclick = () => { s3 ^= 1; render(); };
  container.querySelector("#d138-a2").onclick = () => { a2 ^= 1; render(); };
  container.querySelector("#d138-a1").onclick = () => { a1 ^= 1; render(); };
  container.querySelector("#d138-a0").onclick = () => { a0 ^= 1; render(); };
  container.querySelectorAll(".d138-pre").forEach(b => {
    b.onclick = () => { hooked.clear(); b.dataset.m.split(",").map(Number).forEach(x => hooked.add(x)); render(); };
  });
  container.querySelector("#d148-ei").onclick = () => { ei ^= 1; render(); };
  container.querySelector("#d148-rst").onclick = () => { req.fill(1); render(); };
  render();
};

/* Lecture 7 - Widget 2: 74HC151 8-to-1 MUX 4-Variable Function Designer */
window.WIDGETS["w-lec7-mux"] = function (container) {
  const presets = [
    { name: "例1: Σm(1,2,5,6,9,11,13,14)", minterms: [1,2,5,6,9,11,13,14] },
    { name: "例2: 奇校验 Σm(1,2,4,7,8,11,13,14)", minterms: [1,2,4,7,8,11,13,14] },
    { name: "例3: ≥10判别 Σm(10,11,12,13,14,15)", minterms: [10,11,12,13,14,15] }
  ];
  let pidx = 0, A = 0, B = 1, C = 0, D = 1;

  container.innerHTML = `
    <div class="w-between" style="margin-bottom:10px;">
      <div class="w-row" id="mux-pres"></div>
      <div class="w-row">
        <button id="mux-a" class="btn btn-sm"></button>
        <button id="mux-b" class="btn btn-sm"></button>
        <button id="mux-c" class="btn btn-sm"></button>
        <button id="mux-d" class="btn btn-sm"></button>
      </div>
    </div>
    <div class="w-grid-2">
      <div class="w-panel scroll-x">
        <strong>① 真值表配对（每两行压缩进 1 个数据端 D<sub>i</sub>）</strong>
        <table class="data-table mono" style="margin-top:6px;">
          <thead><tr><th>A₂A₁A₀ (ABC)</th><th>D=0时L</th><th>D=1时L</th><th>D<sub>i</sub> 应接</th></tr></thead>
          <tbody id="mux-tt"></tbody>
        </table>
      </div>
      <div class="w-panel">
        <strong>② 74HC151 芯片真实接线图（S'=0 有效）</strong>
        <div class="scroll-x" id="mux-svg" style="margin:6px 0;"></div>
        <div id="mux-wire" class="mono" style="padding:8px;border-radius:8px;background:var(--bg);border:1px solid var(--border);"></div>
      </div>
    </div>
  `;

  const pbox = container.querySelector("#mux-pres");
  presets.forEach((p, i) => {
    const b = document.createElement("button");
    b.className = "w-tab" + (i === 0 ? " active" : "");
    b.textContent = p.name.split(":")[0];
    b.onclick = () => { pidx = i; render(); };
    pbox.appendChild(b);
  });

  function render() {
    Array.from(pbox.children).forEach((b, i) => b.classList.toggle("active", i === pidx));
    const mset = new Set(presets[pidx].minterms);
    container.querySelector("#mux-a").textContent = `A=${A}`;
    container.querySelector("#mux-b").textContent = `B=${B}`;
    container.querySelector("#mux-c").textContent = `C=${C}`;
    container.querySelector("#mux-d").textContent = `D=${D}`;

    const sel = (A << 2) | (B << 1) | C;
    const diRules = [];
    let rowsHtml = "";
    for (let i = 0; i < 8; i++) {
      const l0 = mset.has(i * 2) ? 1 : 0;
      const l1 = mset.has(i * 2 + 1) ? 1 : 0;
      let rule = "0";
      if (l0 === 0 && l1 === 0) rule = "0";
      else if (l0 === 1 && l1 === 1) rule = "1";
      else if (l0 === 0 && l1 === 1) rule = "D";
      else rule = "D'";
      diRules.push(rule);
      const bin3 = i.toString(2).padStart(3, "0");
      rowsHtml += `<tr class="${i === sel ? 'tr-active' : ''}">
        <td>${bin3} (D<sub>${i}</sub>)</td><td>${l0}</td><td>${l1}</td><td><strong>${rule}</strong></td>
      </tr>`;
    }
    container.querySelector("#mux-tt").innerHTML = rowsHtml;

    const chosenRule = diRules[sel];
    const yOut = chosenRule === "0" ? 0 : (chosenRule === "1" ? 1 : (chosenRule === "D" ? D : (D ^ 1)));
    const expected = mset.has((sel << 1) | D) ? 1 : 0;
    const selY = 26 + sel * 19;
    let dPins = "";
    for (let i = 0; i < 8; i++) {
      const py = 26 + i * 19, act = i === sel, w = diRules[i];
      const col = act ? "var(--primary)" : (w === "1" ? "var(--success)" : (w === "0" ? "var(--muted)" : "var(--warning)"));
      dPins += `<text x="58" y="${py+4}" text-anchor="end" fill="${col}" font-size="10" font-weight="700">${w}</text>
        <line x1="62" y1="${py}" x2="108" y2="${py}" stroke="${col}" stroke-width="${act?2.8:1.6}"/>
        <text x="114" y="${py+4}" fill="${act?'var(--primary)':'var(--text)'}" font-size="10" font-weight="${act?'800':'600'}">D${i}</text>`;
    }
    container.querySelector("#mux-svg").innerHTML = `
      <svg width="350" height="214" viewBox="0 0 350 214" style="display:block;margin:0 auto;" class="mono">
        ${dPins}
        <rect x="108" y="12" width="144" height="164" rx="6" fill="var(--surface-2)" stroke="var(--primary)" stroke-width="2.2"/>
        <text x="196" y="34" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">74HC151</text>
        <circle cx="136" cy="${selY}" r="4" fill="var(--primary)"/>
        <line x1="136" y1="${selY}" x2="236" y2="88" stroke="var(--primary)" stroke-width="2.8" stroke-dasharray="4 3"/>
        <circle cx="236" cy="88" r="4" fill="var(--success)"/>
        <line x1="252" y1="88" x2="296" y2="88" stroke="${yOut?'var(--success)':'var(--muted)'}" stroke-width="3"/>
        <text x="302" y="92" fill="${yOut?'var(--success)':'var(--text)'}" font-size="12" font-weight="800">Y=${yOut}</text>
        <circle cx="256" cy="128" r="4" fill="var(--surface)" stroke="var(--muted)" stroke-width="2"/>
        <line x1="260" y1="128" x2="296" y2="128" stroke="var(--muted)" stroke-width="2"/>
        <text x="302" y="132" fill="var(--muted)" font-size="11">W=${yOut^1}</text>
        <line x1="132" y1="176" x2="132" y2="194" stroke="${A?'var(--primary)':'var(--muted)'}" stroke-width="2"/>
        <text x="132" y="206" text-anchor="middle" fill="var(--text)" font-size="10">A₂=${A}</text>
        <line x1="168" y1="176" x2="168" y2="194" stroke="${B?'var(--primary)':'var(--muted)'}" stroke-width="2"/>
        <text x="168" y="206" text-anchor="middle" fill="var(--text)" font-size="10">A₁=${B}</text>
        <line x1="204" y1="176" x2="204" y2="194" stroke="${C?'var(--primary)':'var(--muted)'}" stroke-width="2"/>
        <text x="204" y="206" text-anchor="middle" fill="var(--text)" font-size="10">A₀=${C}</text>
        <circle cx="238" cy="180" r="3.5" fill="var(--surface)" stroke="var(--success)" stroke-width="2"/>
        <line x1="238" y1="184" x2="238" y2="194" stroke="var(--success)" stroke-width="2"/>
        <text x="238" y="206" text-anchor="middle" fill="var(--success)" font-size="10">S'=0</text>
      </svg>`;
    container.querySelector("#mux-wire").innerHTML = `
      <div>地址 A₂A₁A₀ = ${A}${B}${C} → 选中 <strong style="color:var(--core);">D<sub>${sel}</sub> = ${chosenRule}</strong>，代入 D=${D} → <strong style="color:var(--success);">Y = ${yOut}</strong>（校验 ${expected} ✅）</div>
    `;
  }

  container.querySelector("#mux-a").onclick = () => { A ^= 1; render(); };
  container.querySelector("#mux-b").onclick = () => { B ^= 1; render(); };
  container.querySelector("#mux-c").onclick = () => { C ^= 1; render(); };
  container.querySelector("#mux-d").onclick = () => { D ^= 1; render(); };
  render();
};

/* Lecture 8 - Widget: Flip-Flop & Latch Clock Waveform Lab */
window.WIDGETS["w-lec8-ff"] = function (container) {
  let ffType = "D_RISE"; // D_RISE, D_LATCH, JK_FALL, T_RISE
  // 8 half-cycles (0..7), CP alternates 0,1,0,1,0,1,0,1 (rising at 1,3,5,7; falling at 2,4,6)
  const in1 = [0, 1, 1, 0, 0, 1, 1, 0];
  const in2 = [0, 0, 1, 1, 0, 1, 1, 1]; // used for K in JK mode
  let initQ = 0;

  container.innerHTML = `
    <div class="w-between" style="margin-bottom:10px;">
      <div class="w-row" id="ff-types"></div>
      <div class="w-row">
        <button id="ff-q0" class="btn btn-sm">初态 Q₀ = 0</button>
        <span class="muted">点击下方第 1~8 拍色块可反转输入波形！</span>
      </div>
    </div>
    <div class="w-grid-2" style="margin-bottom:8px;">
      <div class="w-panel scroll-x" id="ff-symbol"></div>
      <div class="w-panel" id="ff-desc" style="display:flex;align-items:center;"></div>
    </div>
    <div class="w-panel scroll-x">
      <div id="ff-wave"></div>
      <div id="ff-in-btns" class="w-row" style="margin-top:8px;"></div>
    </div>
  `;

  const typeMeta = {
    D_RISE:  { label: "上升沿 D触发器", desc: "仅在 CP ↑ 上升沿（第2、4、6拍起点）采样 D 的瞬间值：Qⁿ⁺¹ = D。" },
    D_LATCH: { label: "高电平 D锁存器(对比)", desc: "只要 CP = 1（高电平期间），Q 随时跟着 D 走（透明期）！CP = 0 时锁定。" },
    JK_FALL: { label: "下降沿 JK触发器", desc: "仅在 CP ↓ 下降沿瞬间看 J 和 K：00保持、01置0、10置1、11翻转！" },
    T_RISE:  { label: "上升沿 T触发器", desc: "仅在 CP ↑ 上升沿看 T：T=0 保持原值，T=1 翻转取反。" }
  };

  const tbox = container.querySelector("#ff-types");
  Object.keys(typeMeta).forEach(k => {
    const b = document.createElement("button");
    b.className = "w-tab" + (k === ffType ? " active" : "");
    b.textContent = typeMeta[k].label;
    b.onclick = () => { ffType = k; render(); };
    tbox.appendChild(b);
  });

  function computeQ() {
    const cp = [0, 1, 0, 1, 0, 1, 0, 1];
    const q = [];
    let cur = initQ;
    for (let i = 0; i < 8; i++) {
      const prevCp = i === 0 ? 0 : cp[i - 1];
      const rise = prevCp === 0 && cp[i] === 1;
      const fall = prevCp === 1 && cp[i] === 0;
      // Sample input just before clock edge (prev slot, or current for slot 0)
      const sIdx = Math.max(0, i - 1);
      if (ffType === "D_LATCH") {
        if (cp[i] === 1) cur = in1[i];
      } else if (ffType === "D_RISE" && rise) {
        cur = in1[sIdx];
      } else if (ffType === "T_RISE" && rise) {
        if (in1[sIdx] === 1) cur ^= 1;
      } else if (ffType === "JK_FALL" && fall) {
        const j = in1[sIdx], k = in2[sIdx];
        if (j === 0 && k === 1) cur = 0;
        else if (j === 1 && k === 0) cur = 1;
        else if (j === 1 && k === 1) cur ^= 1;
      }
      q.push(cur);
    }
    return { cp, q };
  }

  function render() {
    Array.from(tbox.children).forEach((b, idx) => b.classList.toggle("active", Object.keys(typeMeta)[idx] === ffType));
    container.querySelector("#ff-q0").textContent = `初态 Q₀ = ${initQ}`;
    container.querySelector("#ff-desc").innerHTML = `<div><strong>符号识别要点：</strong>${typeMeta[ffType].desc}</div>`;

    const isFall = ffType === "JK_FALL", isLatch = ffType === "D_LATCH", isJKMode = ffType === "JK_FALL";
    const symTitle = { D_RISE: "74HC74 D触发器", D_LATCH: "D锁存器(无三角)", JK_FALL: "JK触发器(圆圈下降沿)", T_RISE: "T触发器" }[ffType];
    const leftPins = isJKMode
      ? `<line x1="26" y1="36" x2="72" y2="36" stroke="var(--primary)" stroke-width="2.2"/><text x="12" y="40" fill="var(--primary)" font-size="12" font-weight="800">J</text><text x="80" y="40" fill="var(--text)" font-size="11">J</text>
         <line x1="26" y1="88" x2="72" y2="88" stroke="var(--warning)" stroke-width="2.2"/><text x="12" y="92" fill="var(--warning)" font-size="12" font-weight="800">K</text><text x="80" y="92" fill="var(--text)" font-size="11">K</text>`
      : `<line x1="26" y1="40" x2="72" y2="40" stroke="var(--primary)" stroke-width="2.2"/><text x="12" y="44" fill="var(--primary)" font-size="12" font-weight="800">${ffType==="T_RISE"?"T":"D"}</text><text x="80" y="44" fill="var(--text)" font-size="11">${ffType==="T_RISE"?"T":"D"}</text>`;
    const clkPin = isLatch
      ? `<line x1="26" y1="84" x2="72" y2="84" stroke="var(--muted)" stroke-width="2.2"/><text x="10" y="88" fill="var(--muted)" font-size="11" font-weight="700">E</text><text x="80" y="88" fill="var(--text)" font-size="11">E(电平)</text>`
      : `<line x1="26" y1="62" x2="${isFall?63:72}" y2="62" stroke="var(--warning)" stroke-width="2.2"/>
         ${isFall ? `<circle cx="67" cy="62" r="4.5" fill="var(--surface)" stroke="var(--warning)" stroke-width="2"/>` : ""}
         <polygon points="72,56 82,62 72,68" fill="none" stroke="var(--text)" stroke-width="1.8"/>
         <text x="6" y="66" fill="var(--warning)" font-size="11" font-weight="700">CP</text>`;
    const asyncPins = ffType === "D_RISE"
      ? `<circle cx="116" cy="18" r="3.5" fill="var(--surface)" stroke="var(--danger)" stroke-width="1.8"/><line x1="116" y1="6" x2="116" y2="14" stroke="var(--danger)" stroke-width="1.8"/><text x="122" y="13" fill="var(--danger)" font-size="9">SD'</text>
         <circle cx="116" cy="108" r="3.5" fill="var(--surface)" stroke="var(--danger)" stroke-width="1.8"/><line x1="116" y1="112" x2="116" y2="120" stroke="var(--danger)" stroke-width="1.8"/><text x="122" y="119" fill="var(--danger)" font-size="9">RD'</text>`
      : "";
    container.querySelector("#ff-symbol").innerHTML = `
      <svg width="240" height="126" viewBox="0 0 240 126" style="display:block;margin:0 auto;" class="mono">
        ${leftPins}${clkPin}${asyncPins}
        <rect x="72" y="22" width="88" height="82" rx="6" fill="var(--surface-2)" stroke="var(--primary)" stroke-width="2.2"/>
        <text x="116" y="119" text-anchor="middle" fill="var(--muted)" font-size="9">${ffType==="D_RISE"?"":symTitle}</text>
        <text x="116" y="67" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="800">${ffType==="D_RISE"?"D-FF":symTitle.split("(")[0]}</text>
        <text x="152" y="44" text-anchor="end" fill="var(--text)" font-size="11">Q</text>
        <line x1="160" y1="40" x2="206" y2="40" stroke="var(--success)" stroke-width="2.6"/>
        <text x="212" y="44" fill="var(--success)" font-size="11" font-weight="800">Q</text>
        <text x="152" y="88" text-anchor="end" fill="var(--text)" font-size="11">Q</text>
        <circle cx="164" cy="84" r="4" fill="var(--surface)" stroke="var(--muted)" stroke-width="2"/>
        <line x1="168" y1="84" x2="206" y2="84" stroke="var(--muted)" stroke-width="2"/>
        <text x="212" y="88" fill="var(--muted)" font-size="11">Q'</text>
      </svg>`;

    const { cp, q } = computeQ();
    const stepW = 48, padL = 56, w = padL + 8 * stepW + 16;

    function wavePath(arr, yLo) {
      let d = "";
      arr.forEach((v, i) => {
        const x1 = padL + i * stepW, x2 = x1 + stepW, y = v ? yLo - 20 : yLo;
        if (i === 0) d += `M ${x1} ${y} L ${x2} ${y}`;
        else {
          const py = arr[i - 1] ? yLo - 20 : yLo;
          if (py !== y) d += ` L ${x1} ${y}`;
          d += ` L ${x2} ${y}`;
        }
      });
      return d;
    }

    const in1Label = ffType === "JK_FALL" ? "J" : (ffType === "T_RISE" ? "T" : "D");
    const isJK = ffType === "JK_FALL";
    const h = isJK ? 182 : 146;

    let guides = "";
    for (let i = 1; i < 8; i++) {
      const x = padL + i * stepW;
      const isRise = cp[i - 1] === 0 && cp[i] === 1;
      const isFall = cp[i - 1] === 1 && cp[i] === 0;
      if ((ffType === "D_RISE" || ffType === "T_RISE") && isRise) {
        guides += `<line x1="${x}" y1="8" x2="${x}" y2="${h - 8}" stroke="var(--warning)" stroke-dasharray="4 3"/><text x="${x + 2}" y="14" fill="var(--warning)" font-size="11" font-weight="800">↑</text>`;
      } else if (ffType === "JK_FALL" && isFall) {
        guides += `<line x1="${x}" y1="8" x2="${x}" y2="${h - 8}" stroke="var(--warning)" stroke-dasharray="4 3"/><text x="${x + 2}" y="14" fill="var(--warning)" font-size="11" font-weight="800">↓</text>`;
      }
    }

    container.querySelector("#ff-wave").innerHTML = `
      <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;">
        ${guides}
        <text x="8" y="34" fill="var(--muted)" font-size="12" font-weight="700">CP</text>
        <path d="${wavePath(cp, 38)}" fill="none" stroke="var(--muted)" stroke-width="2.2"/>
        <text x="8" y="70" fill="var(--primary)" font-size="12" font-weight="700">${in1Label}</text>
        <path d="${wavePath(in1, 74)}" fill="none" stroke="var(--primary)" stroke-width="2.5"/>
        ${isJK ? `<text x="8" y="106" fill="var(--warning)" font-size="12" font-weight="700">K</text><path d="${wavePath(in2, 110)}" fill="none" stroke="var(--warning)" stroke-width="2.5"/>` : ""}
        <text x="8" y="${isJK ? 148 : 112}" fill="var(--success)" font-size="13" font-weight="800">Q</text>
        <path d="${wavePath(q, isJK ? 152 : 116)}" fill="none" stroke="var(--success)" stroke-width="3"/>
      </svg>`;

    const bBox = container.querySelector("#ff-in-btns");
    bBox.innerHTML = `<span class="muted">改 ${in1Label}：</span>` + in1.map((v, i) =>
      `<button class="btn btn-sm ${v ? 'btn-primary' : ''}" data-arr="1" data-i="${i}">${i + 1}:${v}</button>`
    ).join("") + (isJK ? `<span class="muted" style="margin-left:8px;">改 K：</span>` + in2.map((v, i) =>
      `<button class="btn btn-sm ${v ? 'btn-warn' : ''}" data-arr="2" data-i="${i}">${i + 1}:${v}</button>`
    ).join("") : "");

    bBox.querySelectorAll("button").forEach(b => {
      b.onclick = () => {
        const i = Number(b.dataset.i);
        if (b.dataset.arr === "1") in1[i] ^= 1; else in2[i] ^= 1;
        render();
      };
    });
  }

  container.querySelector("#ff-q0").onclick = () => { initQ ^= 1; render(); };
  render();
};

/* Lecture 7 - Widget 3: 74HC4511 Seven-Segment, 74HC85 Comparator, 74HC283 Adder */
window.WIDGETS["w-lec7-msi"] = function (container) {
  let tab = "4511";
  let bcd = 5, lt = 1, bi = 1, le = 0, latched = 5;
  const segTable = {
    0:[1,1,1,1,1,1,0], 1:[0,1,1,0,0,0,0], 2:[1,1,0,1,1,0,1], 3:[1,1,1,1,0,0,1], 4:[0,1,1,0,0,1,1],
    5:[1,0,1,1,0,1,1], 6:[1,0,1,1,1,1,1], 7:[1,1,1,0,0,0,0], 8:[1,1,1,1,1,1,1], 9:[1,1,1,1,0,1,1]
  };
  const segNames = ["a","b","c","d","e","f","g"];
  let cmpA = 9, cmpB = 5, iGt = 0, iEq = 1, iLt = 0;
  let mode283 = "add", addA = 6, addB = 3, c0 = 0;
  const bin4 = n => n.toString(2).padStart(4, "0");

  container.innerHTML = `
    <div class="w-tabs">
      <button class="w-tab active" data-t="4511">74HC4511（七段显示译码）</button>
      <button class="w-tab" data-t="85">74HC85（4位数值比较器）</button>
      <button class="w-tab" data-t="283">74HC283（超前进位加法器）</button>
    </div>
    <div id="m7-p4511">
      <div class="w-between" style="margin-bottom:8px;">
        <div class="w-row">
          <button id="m7-dp" class="btn btn-sm">-1</button>
          <strong id="m7-dv" class="mono" style="color:var(--primary);">5 (0101)</strong>
          <button id="m7-dn" class="btn btn-sm btn-primary">+1</button>
          <button id="m7-d12" class="btn btn-sm">试伪码12</button>
        </div>
        <div class="w-row">
          <button id="m7-lt" class="btn btn-sm"></button>
          <button id="m7-bi" class="btn btn-sm"></button>
          <button id="m7-le" class="btn btn-sm"></button>
        </div>
      </div>
      <div class="w-panel scroll-x" id="m7-svg4511"></div>
      <div id="m7-msg4511" class="muted" style="margin-top:6px;"></div>
    </div>
    <div id="m7-p85" class="hidden">
      <div class="w-between" style="margin-bottom:8px;">
        <div class="w-row mono">
          <label class="w-row">A=<input id="m7-ca" type="range" min="0" max="15" value="9" style="width:90px;"/><strong id="m7-cav">9</strong></label>
          <label class="w-row">B=<input id="m7-cb" type="range" min="0" max="15" value="5" style="width:90px;"/><strong id="m7-cbv">5</strong></label>
          <button id="m7-ceq" class="btn btn-sm">设 A=B</button>
        </div>
        <div class="w-row mono">
          <span class="muted">级联：</span>
          <button id="m7-ig" class="btn btn-sm"></button>
          <button id="m7-ie" class="btn btn-sm"></button>
          <button id="m7-il" class="btn btn-sm"></button>
        </div>
      </div>
      <div class="w-panel scroll-x" id="m7-svg85"></div>
      <div id="m7-msg85" style="margin-top:6px;font-weight:700;"></div>
    </div>
    <div id="m7-p283" class="hidden">
      <div class="w-between" style="margin-bottom:8px;">
        <div class="w-row">
          <button class="btn btn-sm m7-283m" data-m="add">普通加法</button>
          <button class="btn btn-sm m7-283m" data-m="ex3">BCD→余3码(+0011)</button>
          <button class="btn btn-sm m7-283m" data-m="sub">补码减法(A-B)</button>
        </div>
        <div class="w-row mono">
          <label class="w-row">A=<input id="m7-aa" type="range" min="0" max="15" value="6" style="width:80px;"/><strong id="m7-aav">6</strong></label>
          <label class="w-row">B=<input id="m7-ab" type="range" min="0" max="15" value="3" style="width:80px;"/><strong id="m7-abv">3</strong></label>
          <button id="m7-c0" class="btn btn-sm"></button>
        </div>
      </div>
      <div class="w-panel scroll-x" id="m7-svg283"></div>
      <div id="m7-msg283" class="mono" style="margin-top:6px;font-weight:700;"></div>
    </div>
  `;

  function render() {
    ["4511","85","283"].forEach(k => {
      container.querySelector("#m7-p"+k).classList.toggle("hidden", tab !== k);
    });
    container.querySelectorAll(".w-tab").forEach(b => b.classList.toggle("active", b.dataset.t === tab));

    /* 74HC4511 */
    if (le === 0) latched = bcd;
    let segs = [0,0,0,0,0,0,0], stTxt = "";
    if (lt === 0) { segs = [1,1,1,1,1,1,1]; stTxt = "灯测试(LT'=0)：无视输入，全亮 8"; }
    else if (bi === 0) { segs = [0,0,0,0,0,0,0]; stTxt = "灭灯(BI'=0)：强制全灭"; }
    else if (latched >= 10) { segs = [0,0,0,0,0,0,0]; stTxt = `伪码 ${latched}(${bin4(latched)})：4511自动消隐全灭`; }
    else { segs = segTable[latched]; stTxt = le ? `锁存中(LE=1)：画面锁在 ${latched}` : `正常译码：显示十进制 ${latched}`; }

    container.querySelector("#m7-dv").textContent = `${bcd} (${bin4(bcd)})`;
    container.querySelector("#m7-lt").textContent = `LT'=${lt}`;
    container.querySelector("#m7-lt").className = "btn btn-sm " + (lt === 0 ? "btn-warn" : "");
    container.querySelector("#m7-bi").textContent = `BI'=${bi}`;
    container.querySelector("#m7-bi").className = "btn btn-sm " + (bi === 0 ? "btn-core" : "");
    container.querySelector("#m7-le").textContent = `LE=${le}`;
    container.querySelector("#m7-le").className = "btn btn-sm " + (le === 1 ? "btn-primary" : "");

    const segRects = [
      {x:432,y:40,w:56,h:10},{x:488,y:50,w:10,h:52},{x:488,y:112,w:10,h:52},
      {x:432,y:164,w:56,h:10},{x:422,y:112,w:10,h:52},{x:422,y:50,w:10,h:52},{x:432,y:102,w:56,h:10}
    ];
    container.querySelector("#m7-svg4511").innerHTML = `
      <svg width="548" height="206" viewBox="0 0 548 206" style="display:block;margin:0 auto;" class="mono">
        ${bin4(bcd).split("").map((b,i) => {
          const py = 36 + i*24;
          return `<text x="66" y="${py+4}" text-anchor="end" fill="${b==='1'?'var(--primary)':'var(--text)'}" font-size="11" font-weight="700">D${3-i}=${b}</text>
            <line x1="72" y1="${py}" x2="128" y2="${py}" stroke="${b==='1'?'var(--primary)':'var(--muted)'}" stroke-width="2.2"/>
            <text x="136" y="${py+4}" fill="var(--text)" font-size="10">D${3-i}</text>`;
        }).join("")}
        <text x="66" y="142" text-anchor="end" fill="${lt===0?'var(--warning)':'var(--muted)'}" font-size="10">LT'=${lt}</text>
        <line x1="72" y1="138" x2="120" y2="138" stroke="${lt===0?'var(--warning)':'var(--muted)'}" stroke-width="2"/><circle cx="124" cy="138" r="3.5" fill="var(--surface)" stroke="${lt===0?'var(--warning)':'var(--muted)'}" stroke-width="1.8"/>
        <text x="66" y="164" text-anchor="end" fill="${bi===0?'var(--danger)':'var(--muted)'}" font-size="10">BI'=${bi}</text>
        <line x1="72" y1="160" x2="120" y2="160" stroke="${bi===0?'var(--danger)':'var(--muted)'}" stroke-width="2"/><circle cx="124" cy="160" r="3.5" fill="var(--surface)" stroke="${bi===0?'var(--danger)':'var(--muted)'}" stroke-width="1.8"/>
        <text x="66" y="186" text-anchor="end" fill="${le===1?'var(--primary)':'var(--muted)'}" font-size="10">LE=${le}</text>
        <line x1="72" y1="182" x2="128" y2="182" stroke="${le===1?'var(--primary)':'var(--muted)'}" stroke-width="2"/>
        <rect x="128" y="16" width="156" height="178" rx="6" fill="var(--surface-2)" stroke="var(--primary)" stroke-width="2.2"/>
        <text x="206" y="96" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="800">74HC4511</text>
        <text x="206" y="114" text-anchor="middle" fill="var(--muted)" font-size="10">BCD七段显示译码器</text>
        <text x="206" y="132" text-anchor="middle" fill="var(--muted)" font-size="10">(驱动共阴极LED)</text>
        ${segNames.map((nm,i) => {
          const py = 32 + i*23, on = segs[i]===1;
          return `<text x="276" y="${py+4}" text-anchor="end" fill="var(--text)" font-size="10">${nm}</text>
            <line x1="284" y1="${py}" x2="368" y2="${py}" stroke="${on?'var(--danger)':'var(--border)'}" stroke-width="${on?2.6:1.4}"/>
            <text x="330" y="${py-3}" fill="${on?'var(--danger)':'var(--muted)'}" font-size="9" font-weight="${on?'800':'500'}">${nm}=${segs[i]}</text>`;
        }).join("")}
        <rect x="404" y="22" width="114" height="168" rx="8" fill="var(--bg)" stroke="var(--border)" stroke-width="2"/>
        ${segRects.map((r,i) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="4" fill="${segs[i]?'var(--danger)':'var(--surface-2)'}" opacity="${segs[i]?1:0.45}"/>`).join("")}
        <text x="461" y="203" text-anchor="middle" fill="var(--muted)" font-size="10">共阴极七段数码管</text>
      </svg>`;
    container.querySelector("#m7-msg4511").textContent = "💡 " + stTxt;

    /* 74HC85 */
    container.querySelector("#m7-cav").textContent = cmpA;
    container.querySelector("#m7-cbv").textContent = cmpB;
    container.querySelector("#m7-ig").textContent = `I>:${iGt}`; container.querySelector("#m7-ig").className = "btn btn-sm " + (iGt ? "btn-primary" : "");
    container.querySelector("#m7-ie").textContent = `I=:${iEq}`; container.querySelector("#m7-ie").className = "btn btn-sm " + (iEq ? "btn-primary" : "");
    container.querySelector("#m7-il").textContent = `I<:${iLt}`; container.querySelector("#m7-il").className = "btn btn-sm " + (iLt ? "btn-primary" : "");
    const bA = bin4(cmpA), bB = bin4(cmpB);
    let diffBit = -1;
    for (let i = 0; i < 4; i++) if (bA[i] !== bB[i]) { diffBit = 3 - i; break; }
    const fGt = cmpA > cmpB ? 1 : (cmpA === cmpB ? iGt : 0);
    const fEq = cmpA === cmpB ? iEq : 0;
    const fLt = cmpA < cmpB ? 1 : (cmpA === cmpB ? iLt : 0);

    container.querySelector("#m7-svg85").innerHTML = `
      <svg width="548" height="196" viewBox="0 0 548 196" style="display:block;margin:0 auto;" class="mono">
        ${[3,2,1,0].map((bi,idx) => {
          const py = 26 + idx*18, isDiff = bi === diffBit;
          return `<text x="68" y="${py+4}" text-anchor="end" fill="${isDiff?'var(--primary)':'var(--text)'}" font-size="10" font-weight="700">A${bi}=${bA[idx]}</text>
            <line x1="74" y1="${py}" x2="148" y2="${py}" stroke="${isDiff?'var(--primary)':'var(--muted)'}" stroke-width="${isDiff?2.6:1.6}"/>
            <text x="156" y="${py+4}" fill="var(--text)" font-size="10">A${bi}</text>
            <text x="68" y="${py+80}" text-anchor="end" fill="${isDiff?'var(--warning)':'var(--text)'}" font-size="10" font-weight="700">B${bi}=${bB[idx]}</text>
            <line x1="74" y1="${py+76}" x2="148" y2="${py+76}" stroke="${isDiff?'var(--warning)':'var(--muted)'}" stroke-width="${isDiff?2.6:1.6}"/>
            <text x="156" y="${py+80}" fill="var(--text)" font-size="10">B${bi}</text>`;
        }).join("")}
        <text x="112" y="182" text-anchor="middle" fill="var(--muted)" font-size="9">级联 I&gt;=${iGt}, I==${iEq}, I&lt;=${iLt}</text>
        <rect x="148" y="14" width="186" height="160" rx="6" fill="var(--surface-2)" stroke="var(--primary)" stroke-width="2.4"/>
        <text x="241" y="84" text-anchor="middle" fill="var(--text)" font-size="15" font-weight="800">74HC85</text>
        <text x="241" y="102" text-anchor="middle" fill="var(--muted)" font-size="11">4位数值比较器</text>
        <text x="241" y="122" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">A=${cmpA}(${bA}) vs B=${cmpB}(${bB})</text>
        ${[{lbl:"F(A&gt;B)",val:fGt,y:52},{lbl:"F(A=B)",val:fEq,y:96},{lbl:"F(A&lt;B)",val:fLt,y:140}].map(r => `
          <text x="326" y="${r.y+4}" text-anchor="end" fill="var(--text)" font-size="10">${r.lbl}</text>
          <line x1="334" y1="${r.y}" x2="416" y2="${r.y}" stroke="${r.val?'var(--success)':'var(--border)'}" stroke-width="${r.val?3:1.6}"/>
          <circle cx="436" cy="${r.y}" r="14" fill="${r.val?'var(--success)':'var(--bg)'}" stroke="${r.val?'var(--success)':'var(--border)'}" stroke-width="2"/>
          <text x="436" y="${r.y+4}" text-anchor="middle" fill="${r.val?'#fff':'var(--muted)'}" font-size="12" font-weight="800">${r.val}</text>
          <text x="458" y="${r.y+4}" fill="${r.val?'var(--success)':'var(--muted)'}" font-size="11" font-weight="700">${r.lbl}</text>`).join("")}
      </svg>`;
    const m85 = container.querySelector("#m7-msg85");
    if (diffBit >= 0) {
      m85.style.color = "var(--success)";
      m85.textContent = `✅ 最高不同位 A${diffBit} vs B${diffBit} 直接决出 ${cmpA > cmpB ? "A>B" : "A<B"}，低位与级联端忽略。`;
    } else {
      m85.style.color = "var(--primary)";
      m85.textContent = `ℹ️ 4 位全等！输出直接由级联输入端 (I>=${iGt}, I==${iEq}, I<=${iLt}) 决定。`;
    }

    /* 74HC283 */
    container.querySelectorAll(".m7-283m").forEach(b => {
      b.className = "btn btn-sm m7-283m " + (b.dataset.m === mode283 ? "btn-primary" : "");
    });
    const effB = mode283 === "ex3" ? 3 : (mode283 === "sub" ? (15 ^ addB) : addB);
    const effC0 = mode283 === "ex3" ? 0 : (mode283 === "sub" ? 1 : c0);
    const sumAll = addA + effB + effC0, sum4 = sumAll & 15, c4 = (sumAll >> 4) & 1;
    container.querySelector("#m7-aav").textContent = addA;
    container.querySelector("#m7-abv").textContent = mode283 === "ex3" ? "3" : addB;
    container.querySelector("#m7-c0").textContent = `C₀=${effC0}`;
    container.querySelector("#m7-c0").disabled = mode283 !== "add";
    container.querySelector("#m7-ab").disabled = mode283 === "ex3";

    const bsA = bin4(addA), bsB = bin4(effB), bsS = bin4(sum4);
    container.querySelector("#m7-svg283").innerHTML = `
      <svg width="548" height="192" viewBox="0 0 548 192" style="display:block;margin:0 auto;" class="mono">
        ${[3,2,1,0].map((bi,idx) => {
          const py = 26 + idx*18;
          return `<text x="72" y="${py+4}" text-anchor="end" fill="${bsA[idx]==='1'?'var(--primary)':'var(--text)'}" font-size="10" font-weight="700">A${bi}=${bsA[idx]}</text>
            <line x1="78" y1="${py}" x2="150" y2="${py}" stroke="${bsA[idx]==='1'?'var(--primary)':'var(--muted)'}" stroke-width="1.8"/>
            <text x="158" y="${py+4}" fill="var(--text)" font-size="10">A${bi}</text>
            <text x="72" y="${py+80}" text-anchor="end" fill="${bsB[idx]==='1'?'var(--warning)':'var(--text)'}" font-size="10" font-weight="700">${mode283==='sub'?'B'+bi+"'":'B'+bi}=${bsB[idx]}</text>
            <line x1="78" y1="${py+76}" x2="150" y2="${py+76}" stroke="${bsB[idx]==='1'?'var(--warning)':'var(--muted)'}" stroke-width="1.8"/>
            <text x="158" y="${py+80}" fill="var(--text)" font-size="10">B${bi}</text>`;
        }).join("")}
        <text x="242" y="182" text-anchor="middle" fill="${effC0?'var(--success)':'var(--muted)'}" font-size="11" font-weight="700">低位进位 C₀=${effC0}</text>
        <line x1="242" y1="158" x2="242" y2="170" stroke="${effC0?'var(--success)':'var(--muted)'}" stroke-width="2.2"/>
        <rect x="150" y="14" width="186" height="144" rx="6" fill="var(--surface-2)" stroke="var(--primary)" stroke-width="2.4"/>
        <text x="243" y="76" text-anchor="middle" fill="var(--text)" font-size="15" font-weight="800">74HC283</text>
        <text x="243" y="94" text-anchor="middle" fill="var(--muted)" font-size="10.5">4位超前进位加法器</text>
        <text x="243" y="114" text-anchor="middle" fill="var(--success)" font-size="11" font-weight="700">${addA}+${effB}+${effC0}=${sumAll}</text>
        ${[3,2,1,0].map((bi,idx) => {
          const py = 34 + idx*24;
          return `<text x="328" y="${py+4}" text-anchor="end" fill="var(--text)" font-size="10">S${bi}</text>
            <line x1="336" y1="${py}" x2="412" y2="${py}" stroke="${bsS[idx]==='1'?'var(--success)':'var(--muted)'}" stroke-width="2.4"/>
            <text x="418" y="${py+4}" fill="${bsS[idx]==='1'?'var(--success)':'var(--text)'}" font-size="11" font-weight="800">S${bi}=${bsS[idx]}</text>`;
        }).join("")}
        <text x="328" y="142" text-anchor="end" fill="var(--text)" font-size="10">C₄</text>
        <line x1="336" y1="138" x2="412" y2="138" stroke="${c4?'var(--danger)':'var(--muted)'}" stroke-width="2.6"/>
        <text x="418" y="142" fill="${c4?'var(--danger)':'var(--muted)'}" font-size="11" font-weight="800">进位 C₄=${c4}</text>
      </svg>`;
    container.querySelector("#m7-msg283").textContent = mode283 === "ex3"
      ? `✅ 8421 BCD→余3码：${bsA}(${addA}) + 0011 = ${bsS}(${sum4})`
      : (mode283 === "sub"
        ? `✅ 补码减法：A-B = A+B'+1 = ${addA}+${effB}+1 → S=${bsS}(${sum4}), C₄=${c4}${c4?" (正 +"+sum4+")":" (负 -"+(16-sum4)+")"}`
        : `✅ ${bsA}(${addA}) + ${bsB}(${effB}) + ${effC0} = ${c4}${bsS} (${sumAll})`);
  }

  container.querySelectorAll(".w-tab").forEach(b => { b.onclick = () => { tab = b.dataset.t; render(); }; });
  container.querySelector("#m7-dp").onclick = () => { bcd = (bcd + 15) % 16; render(); };
  container.querySelector("#m7-dn").onclick = () => { bcd = (bcd + 1) % 16; render(); };
  container.querySelector("#m7-d12").onclick = () => { bcd = 12; render(); };
  container.querySelector("#m7-lt").onclick = () => { lt ^= 1; render(); };
  container.querySelector("#m7-bi").onclick = () => { bi ^= 1; render(); };
  container.querySelector("#m7-le").onclick = () => { le ^= 1; render(); };
  container.querySelector("#m7-ca").oninput = e => { cmpA = Number(e.target.value); render(); };
  container.querySelector("#m7-cb").oninput = e => { cmpB = Number(e.target.value); render(); };
  container.querySelector("#m7-ceq").onclick = () => { cmpB = cmpA; render(); };
  container.querySelector("#m7-ig").onclick = () => { iGt ^= 1; render(); };
  container.querySelector("#m7-ie").onclick = () => { iEq ^= 1; render(); };
  container.querySelector("#m7-il").onclick = () => { iLt ^= 1; render(); };
  container.querySelectorAll(".m7-283m").forEach(b => { b.onclick = () => { mode283 = b.dataset.m; render(); }; });
  container.querySelector("#m7-aa").oninput = e => { addA = Number(e.target.value); render(); };
  container.querySelector("#m7-ab").oninput = e => { addB = Number(e.target.value); render(); };
  container.querySelector("#m7-c0").onclick = () => { c0 ^= 1; render(); };
  render();
};

/* Lecture 7 - Widget 4: Combinational PLD (PROM / PAL / PLA) Dot-Matrix Lab */
window.WIDGETS["w-lec7-pld"] = function (container) {
  let mode = "pla";
  const colNames = ["A", "A'", "B", "B'"];
  let andFuses = [[0,1,1,0],[1,0,0,1],[1,0,1,0],[0,1,0,1]];
  let orFuses = [[1,1,0,0],[0,0,1,0]];

  container.innerHTML = `
    <div class="w-tabs">
      <button class="w-tab" data-m="prom">PROM (与固定• / 或可编×)</button>
      <button class="w-tab" data-m="pal">PAL (与可编× / 或固定•)</button>
      <button class="w-tab active" data-m="pla">PLA (与/或均可编×)</button>
    </div>
    <div class="w-panel scroll-x" id="pld-svg"></div>
    <div class="w-panel mono" id="pld-out" style="margin-top:8px;"></div>
  `;

  function render() {
    container.querySelectorAll(".w-tab").forEach(b => b.classList.toggle("active", b.dataset.m === mode));
    const andFixed = mode === "prom", orFixed = mode === "pal";
    const pTerms = andFuses.map(r => r.map((v,ci) => v ? colNames[ci] : null).filter(Boolean).join("") || "1");
    const inX = [110,146,182,218], pY = [56,86,116,146], orX = [386,434];
    let grid = "";
    inX.forEach((x, ci) => {
      grid += `<text x="${x}" y="22" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">${colNames[ci]}</text><line x1="${x}" y1="28" x2="${x}" y2="162" stroke="var(--muted)" stroke-width="1.5"/>`;
    });
    pY.forEach((y, ri) => {
      grid += `<line x1="86" y1="${y}" x2="254" y2="${y}" stroke="var(--text)" stroke-width="1.6"/>
        <path d="M 254 ${y-10} L 266 ${y-10} A 10 10 0 0 1 266 ${y+10} L 254 ${y+10} Z" fill="var(--surface-2)" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="264" y="${y+3}" text-anchor="middle" fill="var(--text)" font-size="8.5" font-weight="700">&amp;</text>
        <line x1="276" y1="${y}" x2="462" y2="${y}" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="336" y="${y-4}" text-anchor="middle" fill="var(--primary)" font-size="9.5" font-weight="700">P${ri}=${pTerms[ri]}</text>`;
      inX.forEach((x, ci) => {
        const on = andFuses[ri][ci] === 1;
        const sym = andFixed ? (on ? `<circle cx="${x}" cy="${y}" r="4" fill="var(--text)"/>` : "") : (on ? `<text x="${x}" y="${y+5}" text-anchor="middle" fill="var(--primary)" font-size="15" font-weight="800">×</text>` : `<circle cx="${x}" cy="${y}" r="2.2" fill="var(--border)"/>`);
        grid += `<g class="p-and" data-r="${ri}" data-c="${ci}" style="cursor:${andFixed?'default':'pointer'};"><rect x="${x-12}" y="${y-12}" width="24" height="24" fill="transparent"/>${sym}</g>`;
      });
    });
    orX.forEach((x, oi) => {
      grid += `<line x1="${x}" y1="40" x2="${x}" y2="162" stroke="var(--success)" stroke-width="1.5"/>
        <path d="M ${x-14} 162 Q ${x} 170 ${x+14} 162 Q ${x+14} 182 ${x} 194 Q ${x-14} 182 ${x-14} 162 Z" fill="var(--surface-2)" stroke="var(--success)" stroke-width="1.8"/>
        <text x="${x}" y="208" text-anchor="middle" fill="var(--success)" font-size="11" font-weight="800">L${oi+1}${oi===0?'(S)':'(Co)'}</text>`;
      pY.forEach((y, ri) => {
        const on = orFuses[oi][ri] === 1;
        const sym = orFixed ? (on ? `<circle cx="${x}" cy="${y}" r="4" fill="var(--text)"/>` : "") : (on ? `<text x="${x}" y="${y+5}" text-anchor="middle" fill="var(--success)" font-size="15" font-weight="800">×</text>` : `<circle cx="${x}" cy="${y}" r="2.2" fill="var(--border)"/>`);
        grid += `<g class="p-or" data-o="${oi}" data-r="${ri}" style="cursor:${orFixed?'default':'pointer'};"><rect x="${x-12}" y="${y-12}" width="24" height="24" fill="transparent"/>${sym}</g>`;
      });
    });

    const svgEl = container.querySelector("#pld-svg");
    svgEl.innerHTML = `<svg width="500" height="218" viewBox="0 0 500 218" style="display:block;margin:0 auto;" class="mono">
      <text x="164" y="182" text-anchor="middle" fill="${andFixed?'var(--muted)':'var(--primary)'}" font-size="10.5" font-weight="800">${andFixed?"与阵列：固定死焊(•)":"与阵列：可编程(点击×)"}</text>
      <text x="410" y="32" text-anchor="middle" fill="${orFixed?'var(--muted)':'var(--success)'}" font-size="10.5" font-weight="800">${orFixed?"或阵列：固定(•)":"或阵列：可编程(点击×)"}</text>
      ${grid}
    </svg>`;
    svgEl.querySelectorAll(".p-and").forEach(g => { if (!andFixed) g.onclick = () => { andFuses[Number(g.dataset.r)][Number(g.dataset.c)] ^= 1; render(); }; });
    svgEl.querySelectorAll(".p-or").forEach(g => { if (!orFixed) g.onclick = () => { orFuses[Number(g.dataset.o)][Number(g.dataset.r)] ^= 1; render(); }; });

    const ex = orFuses.map((r, oi) => `L${oi+1} = ${r.map((v, ri) => v ? pTerms[ri] : null).filter(Boolean).join(" + ") || "0"}`);
    const note = mode === "prom" ? "PROM：与阵固定译出全部最小项，或阵可编程" : (mode === "pal" ? "PAL：与阵可编程，或阵固定" : "PLA：与/或阵列都可编程（默认实现半加器 S 与 Co）");
    container.querySelector("#pld-out").innerHTML = `<strong style="color:var(--primary);">${ex[0]}</strong> ｜ <strong style="color:var(--success);">${ex[1]}</strong><div class="muted">${note}</div>`;
  }

  container.querySelectorAll(".w-tab").forEach(b => { b.onclick = () => { mode = b.dataset.m; render(); }; });
  render();
};
