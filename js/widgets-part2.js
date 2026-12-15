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

/* Lecture 7 - Widget 1: 74HC138 3-to-8 Decoder + NAND Logic Builder */
window.WIDGETS["w-lec7-138"] = function (container) {
  let s1 = 1, s2 = 0, s3 = 0;
  let a2 = 0, a1 = 1, a0 = 1;
  const hooked = new Set([1, 3, 5]); // connected to NAND gate

  container.innerHTML = `
    <div class="w-grid-2">
      <div class="w-panel">
        <strong>① 使能端 (必须 1, 0, 0 才工作)</strong>
        <div class="w-row" style="margin:8px 0;">
          <button id="d138-s1" class="btn btn-sm"></button>
          <button id="d138-s2" class="btn btn-sm"></button>
          <button id="d138-s3" class="btn btn-sm"></button>
        </div>
        <strong>② 地址输入 A₂ A₁ A₀</strong>
        <div class="w-row" style="margin:8px 0;">
          <button id="d138-a2" class="btn btn-sm"></button>
          <button id="d138-a1" class="btn btn-sm"></button>
          <button id="d138-a0" class="btn btn-sm"></button>
        </div>
        <div id="d138-status" style="font-weight:700;margin-top:6px;"></div>
      </div>
      <div class="w-panel">
        <strong>③ 低有效输出 Y₀'~Y₇'（勾选接入后端与非门）</strong>
        <div id="d138-outs" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:8px 0;"></div>
        <div class="mono" id="d138-nand" style="padding:8px;border-radius:8px;background:var(--bg);border:1px solid var(--border);"></div>
      </div>
    </div>
  `;

  function render() {
    const enabled = s1 === 1 && s2 === 0 && s3 === 0;
    const addr = (a2 << 2) | (a1 << 1) | a0;

    const b1 = container.querySelector("#d138-s1"); b1.textContent = `S₁=${s1}`; b1.className = "btn btn-sm " + (s1 ? "btn-success" : "btn-sec");
    const b2 = container.querySelector("#d138-s2"); b2.textContent = `S₂'=${s2}`; b2.className = "btn btn-sm " + (s2 === 0 ? "btn-success" : "btn-sec");
    const b3 = container.querySelector("#d138-s3"); b3.textContent = `S₃'=${s3}`; b3.className = "btn btn-sm " + (s3 === 0 ? "btn-success" : "btn-sec");

    container.querySelector("#d138-a2").textContent = `A₂=${a2}`;
    container.querySelector("#d138-a1").textContent = `A₁=${a1}`;
    container.querySelector("#d138-a0").textContent = `A₀=${a0}`;

    const st = container.querySelector("#d138-status");
    if (enabled) {
      st.style.color = "var(--success)";
      st.textContent = `✅ 使能有效！地址 ${a2}${a1}${a0} = ${addr}，仅 Y${addr}' = 0（低电平选中），其余全为 1。`;
    } else {
      st.style.color = "var(--danger)";
      st.textContent = "❌ 芯片被禁止！使能条件不满足（需 S₁=1, S₂'=0, S₃'=0），所有输出锁定为 1。";
    }

    const outBox = container.querySelector("#d138-outs");
    let html = "";
    for (let i = 0; i < 8; i++) {
      const val = enabled && i === addr ? 0 : 1;
      const isHooked = hooked.has(i);
      html += `<div style="padding:6px;border-radius:7px;text-align:center;border:1px solid ${val === 0 ? 'var(--core)' : 'var(--border)'};background:${val === 0 ? 'var(--core-soft)' : 'var(--bg)'};">
        <div class="mono" style="font-weight:800;color:${val === 0 ? 'var(--core)' : 'var(--text)'};">Y<sub>${i}</sub>'=${val}</div>
        <label style="font-size:11px;cursor:pointer;"><input type="checkbox" data-i="${i}" ${isHooked ? "checked" : ""}/> 接与非</label>
      </div>`;
    }
    outBox.innerHTML = html;
    outBox.querySelectorAll("input[type=checkbox]").forEach(cb => {
      cb.onchange = () => {
        const i = Number(cb.dataset.i);
        if (cb.checked) hooked.add(i); else hooked.delete(i);
        render();
      };
    });

    const list = Array.from(hooked).sort((a, b) => a - b);
    const lOut = list.length === 0 ? 0 : (enabled && hooked.has(addr) ? 1 : 0);
    container.querySelector("#d138-nand").innerHTML = list.length
      ? `后端与非门实现函数：<strong>L = Σm(${list.join(", ")})</strong> → 当前输出 <strong style="color:${lOut ? 'var(--success)' : 'var(--muted)'};">L = ${lOut}</strong>`
      : `请勾选至少 1 个 Y<sub>i</sub>' 接入与非门`;
  }

  container.querySelector("#d138-s1").onclick = () => { s1 ^= 1; render(); };
  container.querySelector("#d138-s2").onclick = () => { s2 ^= 1; render(); };
  container.querySelector("#d138-s3").onclick = () => { s3 ^= 1; render(); };
  container.querySelector("#d138-a2").onclick = () => { a2 ^= 1; render(); };
  container.querySelector("#d138-a1").onclick = () => { a1 ^= 1; render(); };
  container.querySelector("#d138-a0").onclick = () => { a0 ^= 1; render(); };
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
        <strong>② 74HC151 实时选通结果（S'=0 有效）</strong>
        <div id="mux-wire" class="mono" style="margin:10px 0;padding:10px;border-radius:8px;background:var(--bg);border:1px solid var(--border);"></div>
        <div class="muted">选址线 A₂A₁A₀ 接高三位 (A,B,C)，第四位变量 D 降维放进数据端 D₀~D₇，1 颗芯片轻松搞定 4 变量函数！</div>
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
    container.querySelector("#mux-wire").innerHTML = `
      <div>函数：<strong>${presets[pidx].name}</strong></div>
      <div style="margin-top:6px;">地址 A₂A₁A₀ = ${A}${B}${C} → 选中通道 <strong style="color:var(--core);">D<sub>${sel}</sub> = ${chosenRule}</strong></div>
      <div style="margin-top:6px;">代入 D = ${D} → MUX 输出 <strong style="color:var(--success);font-size:16px;">Y = ${yOut}</strong>（与原真值表值 ${expected} 一致 ✅）</div>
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
    <div class="w-panel scroll-x">
      <div id="ff-wave"></div>
      <div id="ff-in-btns" class="w-row" style="margin-top:8px;"></div>
    </div>
    <div id="ff-desc" class="muted" style="margin-top:6px;"></div>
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
    container.querySelector("#ff-desc").textContent = typeMeta[ffType].desc;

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
