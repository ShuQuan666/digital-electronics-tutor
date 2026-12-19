window.WIDGETS = window.WIDGETS || {};

/* Lecture 9 - Widget 1: Sync FSM State Diagram & Self-Starting Check */
window.WIDGETS["w-lec9-fsm"] = function (container, helpers) {
  const circuits = {
    mod5_ok: {
      name: "例1：模5同步计数器（能自启动 ✅）",
      eq: "D₂ = Q₁Q₀,  D₁ = Q₁⊕Q₀,  D₀ = Q₂'Q₀'  (CP↑ 同步触发)",
      valid: [0, 1, 2, 3, 4],
      next: s => {
        const q2 = (s >> 2) & 1, q1 = (s >> 1) & 1, q0 = s & 1;
        const d2 = q1 & q0, d1 = q1 ^ q0, d0 = (q2 ^ 1) & (q0 ^ 1);
        return (d2 << 2) | (d1 << 1) | d0;
      },
      tip: "主循环为 000→001→010→011→100→000（模5）。无效态 101→010、110→001、111→000，全部能自动回到主循环 → 能自启动！"
    },
    dead_loop: {
      name: "例2：含孤立死循环反例（不能自启动 ❌）",
      eq: "设计故障示例：有效循环 0→1→2→3→0，但 4↔5、6→6 死循环",
      valid: [0, 1, 2, 3],
      next: s => {
        const map = { 0: 1, 1: 2, 2: 3, 3: 0, 4: 5, 5: 4, 6: 6, 7: 5 };
        return map[s];
      },
      tip: "⚠️ 一旦受干扰掉进 100(4)、101(5)、110(6) 或 111(7)，永远在外面死循环转圈，再也回不到 0~3 主循环 → 不能自启动！"
    }
  };

  let cid = "mod5_ok", cur = 0, prev = null, timer = null;
  function stopAuto() {
    if (timer) { clearInterval(timer); timer = null; }
    const b = container.querySelector("#fsm-play");
    if (b) b.textContent = "自动脉冲";
  }

  // Circle positions for states 0..7
  const pos = [
    [60, 46], [140, 46], [220, 46], [220, 128],
    [140, 128], [60, 128], [100, 198], [180, 198]
  ];
  const bin3 = n => n.toString(2).padStart(3, "0");

  container.innerHTML = `
    <div class="w-between" style="margin-bottom:10px;">
      <div class="w-row" id="fsm-c-btns"></div>
      <div class="w-row">
        <button id="fsm-step" class="btn btn-sm btn-primary">打 1 个 CP↑</button>
        <button id="fsm-play" class="btn btn-sm">自动脉冲</button>
        <button id="fsm-rst" class="btn btn-sm">归零 (000)</button>
      </div>
    </div>
    <div class="w-panel mono" id="fsm-eq" style="margin-bottom:10px;"></div>
    <div class="w-grid-2">
      <div class="w-panel scroll-x">
        <div class="muted" style="margin-bottom:4px;">点击任意状态圆圈（包含灰色无效态！）可把它设为干扰初态：</div>
        <div id="fsm-svg"></div>
      </div>
      <div class="w-panel scroll-x">
        <strong>全状态转换表（高亮当前跳转行）</strong>
        <table class="data-table mono" style="margin-top:6px;">
          <thead><tr><th>现态 Q₂Q₁Q₀</th><th>次态 Q₂⁺Q₁⁺Q₀⁺</th><th>所属轨道</th></tr></thead>
          <tbody id="fsm-tt"></tbody>
        </table>
      </div>
    </div>
    <div id="fsm-tip" style="margin-top:8px;font-weight:600;"></div>
  `;

  const cbox = container.querySelector("#fsm-c-btns");
  Object.keys(circuits).forEach(k => {
    const b = document.createElement("button");
    b.className = "w-tab" + (k === cid ? " active" : "");
    b.textContent = circuits[k].name.split("（")[0];
    b.onclick = () => { stopAuto(); cid = k; cur = 0; prev = null; render(); };
    cbox.appendChild(b);
  });

  function render() {
    const c = circuits[cid];
    Array.from(cbox.children).forEach((b, idx) => b.classList.toggle("active", Object.keys(circuits)[idx] === cid));
    container.querySelector("#fsm-eq").textContent = "状态方程：" + c.eq;

    const tipEl = container.querySelector("#fsm-tip");
    tipEl.style.color = cid === "mod5_ok" ? "var(--success)" : "var(--danger)";
    tipEl.textContent = c.tip;

    // SVG State Diagram
    let arrows = "";
    for (let s = 0; s < 8; s++) {
      const ns = c.next(s);
      const [x1, y1] = pos[s], [x2, y2] = pos[ns];
      const isCurEdge = prev === s && cur === ns;
      const stroke = isCurEdge ? "var(--core)" : (c.valid.includes(s) ? "var(--primary)" : "var(--muted)");
      const sw = isCurEdge ? 3 : 1.6;
      if (s === ns) {
        arrows += `<circle cx="${x1}" cy="${y1 - 24}" r="11" fill="none" stroke="${stroke}" stroke-width="${sw}"/>`;
      } else {
        const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
        const sx = x1 + (dx / len) * 20, sy = y1 + (dy / len) * 20;
        const ex = x2 - (dx / len) * 22, ey = y2 - (dy / len) * 22;
        arrows += `<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="${stroke}" stroke-width="${sw}" marker-end="url(#arr)"/>`;
      }
    }

    let nodes = "";
    for (let s = 0; s < 8; s++) {
      const [x, y] = pos[s];
      const isCur = s === cur;
      const isValid = c.valid.includes(s);
      const fill = isCur ? "var(--core)" : (isValid ? "var(--primary-soft)" : "var(--surface-2)");
      const stroke = isCur ? "var(--core)" : (isValid ? "var(--primary)" : "var(--border)");
      const txtCol = isCur ? "#fff" : "var(--text)";
      nodes += `<g data-s="${s}" style="cursor:pointer;">
        <circle cx="${x}" cy="${y}" r="20" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
        <text x="${x}" y="${y + 4}" text-anchor="middle" fill="${txtCol}" font-size="12" font-weight="800" class="mono">${bin3(s)}</text>
      </g>`;
    }

    const svgBox = container.querySelector("#fsm-svg");
    svgBox.innerHTML = `
      <svg width="280" height="236" viewBox="0 0 280 236" style="display:block;margin:0 auto;">
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)"/>
          </marker>
        </defs>
        ${arrows}
        ${nodes}
      </svg>`;
    svgBox.querySelectorAll("g[data-s]").forEach(g => {
      g.onclick = () => { stopAuto(); prev = null; cur = Number(g.dataset.s); render(); };
    });

    let rows = "";
    for (let s = 0; s < 8; s++) {
      const ns = c.next(s);
      const isValid = c.valid.includes(s);
      rows += `<tr class="${s === cur ? 'tr-active' : ''}">
        <td>${bin3(s)} (${s})</td>
        <td>${bin3(ns)} (${ns})</td>
        <td style="color:${isValid ? 'var(--success)' : 'var(--warning)'};">${isValid ? "有效主循环" : "无效状态"}</td>
      </tr>`;
    }
    container.querySelector("#fsm-tt").innerHTML = rows;
  }

  container.querySelector("#fsm-step").onclick = () => { stopAuto(); prev = cur; cur = circuits[cid].next(cur); render(); };
  container.querySelector("#fsm-rst").onclick = () => { stopAuto(); prev = null; cur = 0; render(); };
  container.querySelector("#fsm-play").onclick = () => {
    if (timer) { stopAuto(); return; }
    container.querySelector("#fsm-play").textContent = "暂停";
    timer = helpers.registerTimer(setInterval(() => { prev = cur; cur = circuits[cid].next(cur); render(); }, 800));
  };
  render();
};

/* Lecture 9 - Widget 2: Sync vs Async Ripple Counter Comparison */
window.WIDGETS["w-lec9-async"] = function (container) {
  let count = 3; // 0..7
  container.innerHTML = `
    <div class="w-between" style="margin-bottom:10px;">
      <div class="w-row">
        <button id="as-step" class="btn btn-sm btn-primary">打 1 个 CP↑（观察 3→4 进位！）</button>
        <button id="as-3" class="btn btn-sm btn-warn">跳到 011 (3)</button>
        <button id="as-rst" class="btn btn-sm">归零</button>
      </div>
      <span class="mono">目标新计数值：<strong id="as-val" style="color:var(--primary);"></strong></span>
    </div>
    <div class="w-grid-2">
      <div class="w-panel">
        <strong>同步计数器（齐步走方阵）</strong>
        <div id="as-sync" style="margin:10px 0;"></div>
        <div class="muted">3 个触发器共用 1 根 CP，翻转全部发生在同一瞬间 (Δt ≈ 1级门延迟)。</div>
      </div>
      <div class="w-panel">
        <strong>异步计数器（多米诺骨牌纹波）</strong>
        <div id="as-async" style="margin:10px 0;"></div>
        <div class="muted" id="as-ripple-msg"></div>
      </div>
    </div>
  `;

  function render(oldVal) {
    const bin = n => n.toString(2).padStart(3, "0");
    const curS = bin(count), oldS = bin(oldVal);
    container.querySelector("#as-val").textContent = `${curS} (${count})`;

    const box = (bit, idx, label, delayTxt, isAsync) => `
      <div style="flex:1;padding:8px;border-radius:8px;text-align:center;border:1px solid ${bit !== oldS[idx] ? 'var(--core)' : 'var(--border)'};background:var(--bg);">
        <div class="muted" style="font-size:11px;">${label}</div>
        <div class="mono" style="font-size:18px;font-weight:800;color:${bit !== oldS[idx] ? 'var(--core)' : 'var(--text)'};">${bit}</div>
        <div style="font-size:11px;color:${isAsync ? 'var(--warning)' : 'var(--success)'};">${delayTxt}</div>
      </div>`;

    container.querySelector("#as-sync").innerHTML = `<div class="w-row">
      ${box(curS[0], 0, "Q₂ (高位)", "同时 @t₀", false)}
      ${box(curS[1], 1, "Q₁ (中位)", "同时 @t₀", false)}
      ${box(curS[2], 2, "Q₀ (低位)", "同时 @t₀", false)}
    </div>`;

    container.querySelector("#as-async").innerHTML = `<div class="w-row">
      ${box(curS[0], 0, "Q₂ (听Q₁↓)", "延迟 3·Δt", true)}
      ${box(curS[1], 1, "Q₁ (听Q₀↓)", "延迟 2·Δt", true)}
      ${box(curS[2], 2, "Q₀ (听CP↓)", "延迟 1·Δt", true)}
    </div>`;

    const msg = container.querySelector("#as-ripple-msg");
    msg.innerHTML = oldVal === 3 && count === 4
      ? `<span style="color:var(--danger);font-weight:700;">⚡ 看 011→100 瞬间：Q₀ 先变 0 (成 010) → 1步后 Q₁ 变 0 (成 000) → 再 1 步 Q₂ 才变 1 (成 100)，途中冒出 010、000 假状态！</span>`
      : `Q₁ 必须等 Q₀ 下降沿才动，Q₂ 必须等 Q₁ 下降沿才动，像多米诺骨牌向右传导延迟。`;
  }

  container.querySelector("#as-step").onclick = () => { const old = count; count = (count + 1) % 8; render(old); };
  container.querySelector("#as-3").onclick = () => { count = 3; render(3); };
  container.querySelector("#as-rst").onclick = () => { count = 0; render(0); };
  render(3);
};

/* Lecture 10 - Widget 1: 74HC161 Arbitrary Mod-N Counter (Async Clear vs Sync Load) */
window.WIDGETS["w-lec10-161"] = function (container, helpers) {
  let modN = 6;
  let method = "clear"; // "clear" | "load"
  let q = 0;
  let history = [0];
  let timer = null;

  function stopAuto() {
    if (timer) { clearInterval(timer); timer = null; }
    const b = container.querySelector("#c161-play");
    if (b) b.textContent = "自动计数";
  }

  const bin4 = n => n.toString(2).padStart(4, "0");
  function gateExpr(val) {
    const bits = [];
    if (val & 8) bits.push("Q₃");
    if (val & 4) bits.push("Q₂");
    if (val & 2) bits.push("Q₁");
    if (val & 1) bits.push("Q₀");
    return `(${bits.join("·") || "1"})'`;
  }

  container.innerHTML = `
    <div class="w-between" style="margin-bottom:10px;">
      <div class="w-row">
        <span>目标进制 N：</span>
        <button class="btn btn-sm m161-n" data-n="6">6进制</button>
        <button class="btn btn-sm m161-n" data-n="10">10进制</button>
        <button class="btn btn-sm m161-n" data-n="12">12进制</button>
        <span style="margin-left:6px;">接法：</span>
        <button id="m161-clr" class="btn btn-sm">异步清零法 (CR')</button>
        <button id="m161-ld" class="btn btn-sm">同步置数法 (LD')</button>
      </div>
      <div class="w-row">
        <button id="c161-step" class="btn btn-sm btn-primary">打 1 个 CP↑</button>
        <button id="c161-play" class="btn btn-sm">自动计数</button>
        <button id="c161-rst" class="btn btn-sm">归零</button>
      </div>
    </div>
    <div class="w-grid-2">
      <div class="w-panel">
        <div class="scroll-x" id="c161-svg" style="margin-bottom:8px;"></div>
        <div id="c161-wire" class="mono" style="margin-bottom:8px;font-size:12px;"></div>
        <div id="c161-msg" style="padding:8px 10px;border-radius:8px;font-weight:700;"></div>
      </div>
      <div class="w-panel">
        <strong>状态序列与循环监控</strong>
        <div id="c161-leds" class="w-row" style="justify-content:center;gap:8px;margin:10px 0;"></div>
        <div id="c161-seq" class="mono" style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px;"></div>
        <div id="c161-hist" class="mono muted" style="margin-top:10px;border-top:1px solid var(--border);padding-top:8px;"></div>
      </div>
    </div>
  `;

  function stepPulse() {
    if (method === "clear") {
      const next = (q + 1) % 16;
      if (next === modN) {
        // Show transient state briefly then clear asynchronously
        history.push(`${next}(瞬态)→0`);
        if (history.length > 8) history.shift();
        q = 0;
        render(next);
        return;
      }
      q = next;
      history.push(q);
    } else {
      if (q === modN - 1) {
        q = 0;
      } else {
        q = (q + 1) % 16;
      }
      history.push(q);
    }
    if (history.length > 8) history.shift();
    render(null);
  }

  function render(transientVal) {
    container.querySelectorAll(".m161-n").forEach(b => b.className = "btn btn-sm m161-n " + (Number(b.dataset.n) === modN ? "btn-core" : ""));
    container.querySelector("#m161-clr").className = "btn btn-sm " + (method === "clear" ? "btn-primary" : "");
    container.querySelector("#m161-ld").className = "btn btn-sm " + (method === "load" ? "btn-primary" : "");

    const targetCode = method === "clear" ? modN : modN - 1;
    const fbSignal = gateExpr(targetCode);
    container.querySelector("#c161-wire").innerHTML = method === "clear"
      ? `<div>反馈清零法：译码 <strong>S<sub>${modN}</sub> = ${bin4(modN)}</strong> → <code>CR' = ${fbSignal}</code>（LD'=1, CTP=CTT=1）</div>`
      : `<div>反馈置数法：译码 <strong>S<sub>${modN - 1}</sub> = ${bin4(modN - 1)}</strong> → <code>LD' = ${fbSignal}</code>，D₃D₂D₁D₀ = 0000（CR'=1, CTP=CTT=1）</div>`;

    const bits = bin4(q).split("");
    const fbIsLow = transientVal !== null || (method === "load" && q === modN - 1);
    const fbCol = fbIsLow ? "var(--danger)" : "var(--success)";
    const fbY = method === "clear" ? 46 : 74;
    container.querySelector("#c161-svg").innerHTML = `
      <svg width="390" height="196" viewBox="0 0 390 196" style="display:block;margin:0 auto;" class="mono">
        <!-- Chip 74HC161 -->
        <rect x="112" y="24" width="150" height="132" rx="6" fill="var(--surface-2)" stroke="var(--primary)" stroke-width="2.2"/>
        <text x="187" y="84" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="800">74HC161</text>
        <text x="187" y="102" text-anchor="middle" fill="var(--muted)" font-size="10">4位二进制同步计数器</text>
        <!-- Control inputs -->
        <text x="120" y="50" fill="var(--text)" font-size="10">CR'</text>
        <circle cx="107" cy="46" r="4" fill="var(--surface)" stroke="${method==='clear'?fbCol:'var(--success)'}" stroke-width="2"/>
        ${method==='clear' ? "" : `<line x1="72" y1="46" x2="103" y2="46" stroke="var(--success)" stroke-width="2"/><text x="66" y="50" text-anchor="end" fill="var(--success)" font-size="10">1</text>`}
        <text x="120" y="78" fill="var(--text)" font-size="10">LD'</text>
        <circle cx="107" cy="74" r="4" fill="var(--surface)" stroke="${method==='load'?fbCol:'var(--success)'}" stroke-width="2"/>
        ${method==='load' ? "" : `<line x1="72" y1="74" x2="103" y2="74" stroke="var(--success)" stroke-width="2"/><text x="66" y="78" text-anchor="end" fill="var(--success)" font-size="10">1</text>`}
        <text x="120" y="108" fill="var(--text)" font-size="10">CTP/CTT</text>
        <line x1="72" y1="104" x2="112" y2="104" stroke="var(--success)" stroke-width="2"/>
        <text x="66" y="108" text-anchor="end" fill="var(--success)" font-size="10">1</text>
        <polygon points="112,130 122,136 112,142" fill="none" stroke="var(--text)" stroke-width="1.6"/>
        <line x1="72" y1="136" x2="112" y2="136" stroke="var(--warning)" stroke-width="2.2"/>
        <text x="66" y="140" text-anchor="end" fill="var(--warning)" font-size="10" font-weight="700">CP↑</text>
        <!-- Outputs Q3~Q0 -->
        ${bits.map((b, i) => {
          const py = 46 + i * 26;
          const bitMask = 1 << (3 - i);
          const tapped = (targetCode & bitMask) !== 0;
          return `<text x="254" y="${py+4}" text-anchor="end" fill="var(--text)" font-size="10">Q${3-i}</text>
            <line x1="262" y1="${py}" x2="318" y2="${py}" stroke="${b==='1'?'var(--primary)':'var(--muted)'}" stroke-width="${tapped?2.4:1.6}"/>
            <text x="324" y="${py+4}" fill="${b==='1'?'var(--primary)':'var(--muted)'}" font-size="11" font-weight="800">${b}${tapped?'●':''}</text>`;
        }).join("")}
        <!-- Feedback NAND gate below -->
        <text x="282" y="176" text-anchor="end" fill="${fbCol}" font-size="10" font-weight="700">译${targetCode}(${bin4(targetCode)})</text>
        <path d="M 192 164 L 210 164 A 12 12 0 0 1 210 188 L 192 188 Z" fill="var(--surface-2)" stroke="${fbCol}" stroke-width="2" transform="rotate(180 206 176)"/>
        <circle cx="192" cy="176" r="4" fill="var(--surface)" stroke="${fbCol}" stroke-width="2"/>
        <polyline points="292,126 292,176 226,176" fill="none" stroke="${fbCol}" stroke-width="2" stroke-dasharray="4 3"/>
        <polyline points="188,176 42,176 42,${fbY} 103,${fbY}" fill="none" stroke="${fbCol}" stroke-width="2.4"/>
        <text x="12" y="${fbY+4}" fill="${fbCol}" font-size="10" font-weight="800">${fbIsLow?'0!':'1'}</text>
      </svg>`;
    container.querySelector("#c161-leds").innerHTML = bits.map((b, i) => `
      <div style="width:52px;padding:8px 4px;border-radius:9px;text-align:center;border:2px solid ${b === '1' ? 'var(--primary)' : 'var(--border)'};background:${b === '1' ? 'var(--primary-soft)' : 'var(--bg)'};">
        <div class="muted" style="font-size:11px;">Q<sub>${3 - i}</sub></div>
        <div class="mono" style="font-size:20px;font-weight:800;">${b}</div>
      </div>`).join("");

    const msg = container.querySelector("#c161-msg");
    if (transientVal !== null) {
      msg.style.background = "var(--danger-soft)";
      msg.style.color = "var(--danger)";
      msg.textContent = `⚡ 刚刚跳到过渡态 ${bin4(transientVal)} (${transientVal}) → CR' 瞬间变 0，不等时钟立刻异步清回 0000！（产生极短毛刺）`;
    } else if (method === "load" && q === modN - 1) {
      msg.style.background = "var(--success-soft)";
      msg.style.color = "var(--success)";
      msg.textContent = `✅ 已到达 S_{N-1}=${bin4(q)} (${q})，LD' 已经提前拉低为 0！再打 1 个 CP↑ 将同步平稳置入 0000，无任何毛刺！`;
    } else {
      msg.style.background = "var(--surface-2)";
      msg.style.color = "var(--text)";
      msg.textContent = `当前稳态：${bin4(q)} (${q}) ｜ 清零/置数端均为高电平 1，下个 CP↑ 正常加 1。`;
    }

    let seqHtml = "";
    for (let i = 0; i < modN; i++) {
      const act = i === q;
      seqHtml += `<span style="padding:3px 7px;border-radius:6px;border:1px solid ${act ? 'var(--core)' : 'var(--border)'};background:${act ? 'var(--core)' : 'var(--bg)'};color:${act ? '#fff' : 'var(--text)'};">${i} (${bin4(i)})</span>`;
    }
    if (method === "clear") {
      seqHtml += `<span style="padding:3px 7px;border-radius:6px;border:1px dashed var(--danger);color:var(--danger);">⚡${modN} (${bin4(modN)}瞬态清零)</span>`;
    }
    container.querySelector("#c161-seq").innerHTML = seqHtml;
    container.querySelector("#c161-hist").textContent = "最近计数轨迹：" + history.join(" → ");
  }

  container.querySelectorAll(".m161-n").forEach(b => {
    b.onclick = () => { stopAuto(); modN = Number(b.dataset.n); q = 0; history = [0]; render(null); };
  });
  container.querySelector("#m161-clr").onclick = () => { stopAuto(); method = "clear"; q = 0; history = [0]; render(null); };
  container.querySelector("#m161-ld").onclick = () => { stopAuto(); method = "load"; q = 0; history = [0]; render(null); };
  container.querySelector("#c161-step").onclick = () => { stopAuto(); stepPulse(); };
  container.querySelector("#c161-rst").onclick = () => { stopAuto(); q = 0; history = [0]; render(null); };
  container.querySelector("#c161-play").onclick = () => {
    if (timer) { stopAuto(); return; }
    container.querySelector("#c161-play").textContent = "暂停";
    timer = helpers.registerTimer(setInterval(stepPulse, 850));
  };
  render(null);
};

/* Lecture 10 - Widget 2: 74HC194 4-bit Bidirectional Shift Register */
window.WIDGETS["w-lec10-194"] = function (container) {
  let s1 = 0, s0 = 1, dsr = 1, dsl = 0;
  let q = [1, 0, 0, 0]; // Q0 Q1 Q2 Q3 (left to right = MSB->LSB in shift view)
  let par = [1, 0, 1, 0];

  container.innerHTML = `
    <div class="w-between" style="margin-bottom:10px;">
      <div class="w-row">
        <span>控制端 (S₁S₀)：</span>
        <button class="btn btn-sm m194-m" data-m="00">00 保持</button>
        <button class="btn btn-sm m194-m" data-m="01">01 右移</button>
        <button class="btn btn-sm m194-m" data-m="10">10 左移</button>
        <button class="btn btn-sm m194-m" data-m="11">11 并行置数</button>
      </div>
      <div class="w-row">
        <button id="m194-cp" class="btn btn-sm btn-primary">打 1 个 CP↑</button>
        <button id="m194-ring" class="btn btn-sm btn-warn">自动环形右移 (Q₃→D_SR)</button>
      </div>
    </div>
    <div class="w-panel">
      <div class="scroll-x" id="m194-svg" style="margin-bottom:8px;"></div>
      <div class="w-between" style="margin-bottom:10px;">
        <button id="m194-dsr" class="btn btn-sm">右移串入 D_SR = 1</button>
        <div id="m194-qs" class="w-row mono"></div>
        <button id="m194-dsl" class="btn btn-sm">左移串入 D_SL = 0</button>
      </div>
      <div class="w-between">
        <span class="muted">并行预置数据 D₀~D₃ (S₁S₀=11时载入)：</span>
        <div id="m194-pars" class="w-row mono"></div>
      </div>
    </div>
  `;

  function render() {
    const mode = `${s1}${s0}`;
    container.querySelectorAll(".m194-m").forEach(b => b.className = "btn btn-sm m194-m " + (b.dataset.m === mode ? "btn-primary" : ""));
    container.querySelector("#m194-dsr").textContent = `右移串入 D_SR=${dsr}`;
    container.querySelector("#m194-dsl").textContent = `左移串入 D_SL=${dsl}`;

    const arrowTxt = mode === "01" ? "→ 右移 (D_SR→Q₀→Q₁→Q₂→Q₃)" : (mode === "10" ? "← 左移 (Q₀←Q₁←Q₂←Q₃←D_SL)" : (mode === "11" ? "↓ 并行置数 (D₀~D₃→Q₀~Q₃)" : "⏸ 保持不变"));
    container.querySelector("#m194-svg").innerHTML = `
      <svg width="420" height="122" viewBox="0 0 420 122" style="display:block;margin:0 auto;" class="mono">
        <rect x="86" y="24" width="248" height="68" rx="6" fill="var(--surface-2)" stroke="var(--primary)" stroke-width="2.2"/>
        <text x="210" y="50" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="800">74HC194 (4位双向移位寄存器)</text>
        <text x="210" y="70" text-anchor="middle" fill="var(--primary)" font-size="10.5" font-weight="700">${arrowTxt}</text>
        <line x1="20" y1="58" x2="86" y2="58" stroke="${mode==='01'?'var(--success)':'var(--muted)'}" stroke-width="2.2"/>
        <text x="16" y="52" fill="${mode==='01'?'var(--success)':'var(--muted)'}" font-size="10" font-weight="700">D_SR=${dsr}</text>
        <line x1="334" y1="58" x2="400" y2="58" stroke="${mode==='10'?'var(--success)':'var(--muted)'}" stroke-width="2.2"/>
        <text x="342" y="52" fill="${mode==='10'?'var(--success)':'var(--muted)'}" font-size="10" font-weight="700">D_SL=${dsl}</text>
        ${q.map((v, i) => `<line x1="${126+i*56}" y1="6" x2="${126+i*56}" y2="24" stroke="var(--muted)" stroke-width="1.8"/><text x="${126+i*56}" y="16" text-anchor="middle" fill="var(--muted)" font-size="10">D${i}=${par[i]}</text>
          <line x1="${126+i*56}" y1="92" x2="${126+i*56}" y2="108" stroke="${v?'var(--success)':'var(--muted)'}" stroke-width="2.2"/><text x="${126+i*56}" y="119" text-anchor="middle" fill="${v?'var(--success)':'var(--text)'}" font-size="11" font-weight="800">Q${i}=${v}</text>`).join("")}
      </svg>`;
    container.querySelector("#m194-qs").innerHTML = q.map((v, i) => `
      <div style="width:46px;padding:6px;border-radius:8px;text-align:center;border:2px solid ${v ? 'var(--success)' : 'var(--border)'};background:${v ? 'var(--success-soft)' : 'var(--bg)'};">
        <div class="muted" style="font-size:11px;">Q<sub>${i}</sub></div>
        <div style="font-size:18px;font-weight:800;">${v}</div>
      </div>`).join(" → ");

    const pBox = container.querySelector("#m194-pars");
    pBox.innerHTML = par.map((v, i) => `<button class="btn btn-sm ${v ? 'btn-primary' : ''}" data-pi="${i}">D${i}=${v}</button>`).join("");
    pBox.querySelectorAll("button").forEach(b => { b.onclick = () => { par[Number(b.dataset.pi)] ^= 1; render(); }; });
  }

  container.querySelectorAll(".m194-m").forEach(b => {
    b.onclick = () => { s1 = Number(b.dataset.m[0]); s0 = Number(b.dataset.m[1]); render(); };
  });
  container.querySelector("#m194-dsr").onclick = () => { dsr ^= 1; render(); };
  container.querySelector("#m194-dsl").onclick = () => { dsl ^= 1; render(); };
  container.querySelector("#m194-cp").onclick = () => {
    const m = `${s1}${s0}`;
    if (m === "01") q = [dsr, q[0], q[1], q[2]];
    else if (m === "10") q = [q[1], q[2], q[3], dsl];
    else if (m === "11") q = [...par];
    render();
  };
  container.querySelector("#m194-ring").onclick = () => {
    s1 = 0; s0 = 1;
    q = [q[3], q[0], q[1], q[2]];
    render();
  };
  render();
};

/* Lecture 11 - Widget 1: Memory Bit vs Word Expansion */
window.WIDGETS["w-lec11-mem"] = function (container) {
  let mode = "word"; // "bit" | "word"
  let addrHi = 0;

  container.innerHTML = `
    <div class="w-tabs">
      <button class="w-tab active" data-m="word">字扩展：2片 256×8 → 512×8（高位地址选片）</button>
      <button class="w-tab" data-m="bit">位扩展：2片 256×4 → 256×8（地址并联、数据拼宽）</button>
    </div>
    <div class="w-panel" id="mem-view"></div>
  `;

  function render() {
    container.querySelectorAll(".w-tab").forEach(b => b.classList.toggle("active", b.dataset.m === mode));
    const v = container.querySelector("#mem-view");
    if (mode === "bit") {
      v.innerHTML = `
        <div style="margin-bottom:8px;font-weight:700;color:var(--primary);">✅ 位扩展：字数都是 256 不变，只需把两片的 8 根地址线和片选 CS' 全并在一起，数据线拼出 8 位！</div>
        <div class="w-grid-2 mono">
          <div class="w-panel" style="border-color:var(--primary);">
            <strong>芯片 1 (256 × 4)</strong>
            <div>地址输入：A₇ ~ A₀（共用）</div>
            <div>片选：CS' = 0（同时选中）</div>
            <div style="color:var(--success);font-weight:700;">负责输出：低 4 位 D₃ ~ D₀</div>
          </div>
          <div class="w-panel" style="border-color:var(--primary);">
            <strong>芯片 2 (256 × 4)</strong>
            <div>地址输入：A₇ ~ A₀（共用）</div>
            <div>片选：CS' = 0（同时选中）</div>
            <div style="color:var(--success);font-weight:700;">负责输出：高 4 位 D₇ ~ D₄</div>
          </div>
        </div>`;
    } else {
      v.innerHTML = `
        <div class="w-between" style="margin-bottom:8px;">
          <strong style="color:var(--primary);">✅ 字扩展：多出第 9 根高位地址线 A₈，用来轮流选中 2 片！</strong>
          <button id="mem-a8" class="btn btn-sm btn-primary">切换高位地址 A₈ = ${addrHi}</button>
        </div>
        <div class="w-grid-2 mono">
          <div class="w-panel" style="border-color:${addrHi === 0 ? 'var(--success)' : 'var(--border)'};background:${addrHi === 0 ? 'var(--success-soft)' : 'var(--bg)'};">
            <strong>芯片 1 (0~255号地址)</strong>
            <div>片选 CS₁' = A₈ = ${addrHi} → <strong>${addrHi === 0 ? "✅ 被选中读写" : "⏸️ 高阻休眠"}</strong></div>
            <div>数据输出：D₇ ~ D₀（并联共用）</div>
          </div>
          <div class="w-panel" style="border-color:${addrHi === 1 ? 'var(--success)' : 'var(--border)'};background:${addrHi === 1 ? 'var(--success-soft)' : 'var(--bg)'};">
            <strong>芯片 2 (256~511号地址)</strong>
            <div>片选 CS₂' = A₈' = ${addrHi ^ 1} → <strong>${addrHi === 1 ? "✅ 被选中读写" : "⏸️ 高阻休眠"}</strong></div>
            <div>数据输出：D₇ ~ D₀（并联共用）</div>
          </div>
        </div>`;
      v.querySelector("#mem-a8").onclick = () => { addrHi ^= 1; render(); };
    }
  }
  container.querySelectorAll(".w-tab").forEach(b => { b.onclick = () => { mode = b.dataset.m; render(); }; });
  render();
};

/* Lecture 11 - Widget 2: FPGA 2-Input LUT Cube */
window.WIDGETS["w-lec11-lut"] = function (container) {
  let sram = [0, 1, 1, 0]; // default XOR
  let A = 0, B = 1;

  container.innerHTML = `
    <div class="w-between" style="margin-bottom:10px;">
      <div class="w-row">
        <span>一键变身：</span>
        <button class="btn btn-sm lut-p" data-v="0,0,0,1">与门</button>
        <button class="btn btn-sm lut-p" data-v="0,1,1,1">或门</button>
        <button class="btn btn-sm lut-p" data-v="0,1,1,0">异或门</button>
        <button class="btn btn-sm lut-p" data-v="1,0,0,1">同或门</button>
      </div>
      <div class="w-row">
        <button id="lut-a" class="btn btn-sm">输入 A=0</button>
        <button id="lut-b" class="btn btn-sm">输入 B=1</button>
      </div>
    </div>
    <div class="w-grid-2">
      <div class="w-panel">
        <strong>LUT 内部 4 格 SRAM 存储器（点击改存值）</strong>
        <div id="lut-cells" style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;" class="mono"></div>
      </div>
      <div class="w-panel" id="lut-res"></div>
    </div>
  `;

  function render() {
    container.querySelector("#lut-a").textContent = `输入 A=${A}`;
    container.querySelector("#lut-b").textContent = `输入 B=${B}`;
    const idx = (A << 1) | B;
    const cbox = container.querySelector("#lut-cells");
    cbox.innerHTML = sram.map((v, i) => `
      <button class="btn" data-i="${i}" style="border-color:${i === idx ? 'var(--core)' : 'var(--border)'};background:${i === idx ? 'var(--core-soft)' : 'var(--bg)'};">
        地址 ${i.toString(2).padStart(2, "0")} → 存 <strong>${v}</strong>
      </button>`).join("");
    cbox.querySelectorAll("button").forEach(b => {
      b.onclick = () => { sram[Number(b.dataset.i)] ^= 1; render(); };
    });
    container.querySelector("#lut-res").innerHTML = `
      <strong>FPGA 查找表工作原理</strong>
      <p style="margin:6px 0;">外部输入 <code>AB = ${A}${B}</code> 当作地址，直接查第 <strong>${idx}</strong> 格 SRAM，输出 <strong style="color:var(--success);font-size:18px;">L = ${sram[idx]}</strong>。</p>
      <div class="muted">不用改焊电路，改写这 4 个 SRAM 比特，就能瞬间变成任何 2 输入逻辑门！</div>`;
  }

  container.querySelectorAll(".lut-p").forEach(b => { b.onclick = () => { sram = b.dataset.v.split(",").map(Number); render(); }; });
  container.querySelector("#lut-a").onclick = () => { A ^= 1; render(); };
  container.querySelector("#lut-b").onclick = () => { B ^= 1; render(); };
  render();
};

/* Lecture 12 - Widget 1: 555 Timer Three Modes + Real-time Waveform & Formula Calc */
window.WIDGETS["w-lec12-555"] = function (container) {
  let mode = "astable"; // schmitt | mono | astable
  let r1 = 10, r2 = 20, cap = 10; // kOhm, uF

  container.innerHTML = `
    <div class="w-tabs">
      <button class="w-tab active" data-m="astable">多谐振荡器（自激方波）</button>
      <button class="w-tab" data-m="mono">单稳态触发器（定时脉宽）</button>
      <button class="w-tab" data-m="schmitt">施密特触发器（回差整形）</button>
    </div>
    <div id="t555-ctrl" class="w-row" style="margin-bottom:10px;">
      <label class="w-row">R₁(kΩ): <input id="t555-r1" type="range" min="1" max="50" value="10" style="width:90px;"/><span id="t555-r1v" class="mono">10</span></label>
      <label class="w-row" id="t555-r2-wrap">R₂(kΩ): <input id="t555-r2" type="range" min="1" max="50" value="20" style="width:90px;"/><span id="t555-r2v" class="mono">20</span></label>
      <label class="w-row">C(μF): <input id="t555-c" type="range" min="1" max="50" value="10" style="width:90px;"/><span id="t555-cv" class="mono">10</span></label>
    </div>
    <div class="w-grid-2">
      <div class="w-panel scroll-x" id="t555-svg"></div>
      <div class="w-panel mono" id="t555-calc"></div>
    </div>
    <div class="w-panel scroll-x" style="margin-top:8px;">
      <strong style="display:block;margin-bottom:4px;font-size:12px;">555 定时器内部原理框图（记住三只 5kΩ 电阻！）</strong>
      <svg width="420" height="122" viewBox="0 0 420 122" style="display:block;margin:0 auto;" class="mono">
        <rect x="66" y="10" width="286" height="104" rx="6" fill="var(--surface-2)" stroke="var(--primary)" stroke-width="2"/>
        <text x="90" y="21" fill="var(--danger)" font-size="9" font-weight="700">Vcc(8)</text>
        <line x1="108" y1="24" x2="108" y2="96" stroke="var(--text)" stroke-width="1.8"/>
        <rect x="100" y="28" width="16" height="16" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/><text x="120" y="40" fill="var(--muted)" font-size="9">5kΩ</text>
        <circle cx="108" cy="48" r="2.5" fill="var(--danger)"/><text x="122" y="51" fill="var(--danger)" font-size="9" font-weight="700">2/3Vcc</text>
        <rect x="100" y="54" width="16" height="16" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/><text x="120" y="66" fill="var(--muted)" font-size="9">5kΩ</text>
        <circle cx="108" cy="74" r="2.5" fill="var(--warning)"/><text x="122" y="77" fill="var(--warning)" font-size="9" font-weight="700">1/3Vcc</text>
        <rect x="100" y="80" width="16" height="16" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/><text x="120" y="92" fill="var(--muted)" font-size="9">5kΩ</text>
        <text x="108" y="108" text-anchor="middle" fill="var(--muted)" font-size="9">GND(1)</text>
        <polygon points="184,30 184,58 214,44" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/><text x="193" y="47" fill="var(--text)" font-size="9" font-weight="700">C1</text>
        <polygon points="184,66 184,94 214,80" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/><text x="193" y="83" fill="var(--text)" font-size="9" font-weight="700">C2</text>
        <line x1="16" y1="36" x2="184" y2="36" stroke="var(--primary)" stroke-width="1.8"/><text x="8" y="40" fill="var(--primary)" font-size="9" font-weight="700">6脚TH</text>
        <line x1="16" y1="88" x2="184" y2="88" stroke="var(--warning)" stroke-width="1.8"/><text x="8" y="92" fill="var(--warning)" font-size="9" font-weight="700">2脚TR</text>
        <rect x="234" y="36" width="54" height="50" rx="4" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
        <text x="261" y="59" text-anchor="middle" fill="var(--text)" font-size="9.5" font-weight="800">SR锁存</text>
        <text x="261" y="73" text-anchor="middle" fill="var(--muted)" font-size="8.5">+反相器</text>
        <line x1="214" y1="44" x2="234" y2="44" stroke="var(--text)" stroke-width="1.5"/>
        <line x1="214" y1="80" x2="234" y2="80" stroke="var(--text)" stroke-width="1.5"/>
        <line x1="288" y1="54" x2="368" y2="54" stroke="var(--success)" stroke-width="2.4"/><text x="372" y="58" fill="var(--success)" font-size="10" font-weight="800">3脚 u_O</text>
        <line x1="288" y1="78" x2="368" y2="78" stroke="var(--muted)" stroke-width="1.8" stroke-dasharray="3 2"/><text x="372" y="82" fill="var(--muted)" font-size="9">7脚放电</text>
      </svg>
    </div>
  `;

  function render() {
    container.querySelectorAll(".w-tab").forEach(b => b.classList.toggle("active", b.dataset.m === mode));
    container.querySelector("#t555-ctrl").classList.toggle("hidden", mode === "schmitt");
    container.querySelector("#t555-r2-wrap").classList.toggle("hidden", mode !== "astable");
    container.querySelector("#t555-r1v").textContent = r1;
    container.querySelector("#t555-r2v").textContent = r2;
    container.querySelector("#t555-cv").textContent = cap;

    const svgEl = container.querySelector("#t555-svg");
    const calcEl = container.querySelector("#t555-calc");

    if (mode === "astable") {
      const tph = 0.7 * (r1 + r2) * cap; // ms (kΩ * uF = ms)
      const tpl = 0.7 * r2 * cap;
      const T = tph + tpl;
      const freq = 1000 / T;
      const duty = (tph / T) * 100;
      svgEl.innerHTML = `<svg width="310" height="150" viewBox="0 0 310 150" style="display:block;margin:0 auto;">
        <line x1="35" y1="22" x2="295" y2="22" stroke="var(--danger)" stroke-dasharray="4 3"/><text x="4" y="26" fill="var(--danger)" font-size="11">2/3Vcc</text>
        <line x1="35" y1="62" x2="295" y2="62" stroke="var(--warning)" stroke-dasharray="4 3"/><text x="4" y="66" fill="var(--warning)" font-size="11">1/3Vcc</text>
        <path d="M 35 62 Q 70 28 115 22 L 155 62 Q 190 28 235 22 L 275 62" fill="none" stroke="var(--primary)" stroke-width="2.5"/>
        <text x="4" y="96" fill="var(--text)" font-size="11" font-weight="700">u_O</text>
        <path d="M 35 130 L 35 96 L 115 96 L 115 130 L 155 130 L 155 96 L 235 96 L 235 130 L 275 130" fill="none" stroke="var(--success)" stroke-width="3"/>
      </svg>`;
      calcEl.innerHTML = `
        <div><strong>555 多谐振荡器参数实时算</strong></div>
        <div style="margin-top:6px;">高电平 t<sub>PH</sub> ≈ 0.7(R₁+R₂)C = <strong>${tph.toFixed(1)} ms</strong></div>
        <div>低电平 t<sub>PL</sub> ≈ 0.7 R₂C = <strong>${tpl.toFixed(1)} ms</strong></div>
        <div>总周期 T = <strong style="color:var(--primary);">${T.toFixed(1)} ms</strong></div>
        <div>频率 f = 1/T = <strong style="color:var(--success);">${freq.toFixed(2)} Hz</strong></div>
        <div>占空比 q = <strong>${duty.toFixed(1)}%</strong>（恒大于 50%）</div>`;
    } else if (mode === "mono") {
      const tw = 1.1 * r1 * cap;
      svgEl.innerHTML = `<svg width="310" height="150" viewBox="0 0 310 150" style="display:block;margin:0 auto;">
        <text x="4" y="34" fill="var(--warning)" font-size="11" font-weight="700">触发</text>
        <path d="M 35 22 L 65 22 L 65 44 L 85 44 L 85 22 L 285 22" fill="none" stroke="var(--warning)" stroke-width="2.2"/>
        <line x1="35" y1="58" x2="285" y2="58" stroke="var(--danger)" stroke-dasharray="4 3"/><text x="4" y="62" fill="var(--danger)" font-size="11">2/3Vcc</text>
        <path d="M 35 90 L 65 90 Q 110 62 175 58 L 175 90 L 285 90" fill="none" stroke="var(--primary)" stroke-width="2.5"/>
        <text x="4" y="132" fill="var(--success)" font-size="11" font-weight="700">u_O</text>
        <path d="M 35 136 L 65 136 L 65 104 L 175 104 L 175 136 L 285 136" fill="none" stroke="var(--success)" stroke-width="3"/>
      </svg>`;
      calcEl.innerHTML = `
        <div><strong>555 单稳态触发器（定宽脉冲）</strong></div>
        <div style="margin-top:8px;">脉冲宽度 t<sub>w</sub> ≈ 1.1 R₁·C</div>
        <div style="margin-top:4px;">= 1.1 × ${r1}kΩ × ${cap}μF = <strong style="color:var(--primary);font-size:16px;">${tw.toFixed(1)} ms</strong></div>
        <div class="muted" style="margin-top:8px;">无论负触发脉冲多窄，输出高电平都严格维持 ${tw.toFixed(1)} ms 后自动归零。</div>`;
    } else {
      svgEl.innerHTML = `<svg width="310" height="150" viewBox="0 0 310 150" style="display:block;margin:0 auto;">
        <line x1="35" y1="30" x2="290" y2="30" stroke="var(--danger)" stroke-dasharray="4 3"/><text x="2" y="34" fill="var(--danger)" font-size="11">VT+=2/3</text>
        <line x1="35" y1="68" x2="290" y2="68" stroke="var(--warning)" stroke-dasharray="4 3"/><text x="2" y="72" fill="var(--warning)" font-size="11">VT-=1/3</text>
        <path d="M 35 80 Q 85 10 140 20 T 240 75 T 290 25" fill="none" stroke="var(--primary)" stroke-width="2.5"/>
        <text x="4" y="128" fill="var(--success)" font-size="11" font-weight="700">整形方波</text>
        <path d="M 55 102 L 130 102 L 130 134 L 210 134 L 210 102 L 268 102" fill="none" stroke="var(--success)" stroke-width="3"/>
      </svg>`;
      calcEl.innerHTML = `
        <div><strong>555 施密特触发器（波形整形）</strong></div>
        <div style="margin-top:6px;">上限门槛 V<sub>T+</sub> = 2/3 V<sub>CC</sub></div>
        <div>下限门槛 V<sub>T-</sub> = 1/3 V<sub>CC</sub></div>
        <div>回差电压 ΔV<sub>T</sub> = <strong style="color:var(--success);">1/3 V<sub>CC</sub></strong></div>
        <div class="muted" style="margin-top:6px;">正因为有 1/3 Vcc 的安全滞回窗口，输入信号上叠加的微小抖动噪声完全不会引起输出误翻转！</div>`;
    }
  }

  container.querySelectorAll(".w-tab").forEach(b => { b.onclick = () => { mode = b.dataset.m; render(); }; });
  container.querySelector("#t555-r1").oninput = e => { r1 = Number(e.target.value); render(); };
  container.querySelector("#t555-r2").oninput = e => { r2 = Number(e.target.value); render(); };
  container.querySelector("#t555-c").oninput = e => { cap = Number(e.target.value); render(); };
  render();
};

/* Lecture 12 - Widget 2: 4-bit SAR ADC Binary Search Simulator */
window.WIDGETS["w-lec12-adc"] = function (container) {
  let vin = 10.6;
  let step = 0; // 0..4
  const weights = [8, 4, 2, 1];

  container.innerHTML = `
    <div class="w-between" style="margin-bottom:10px;">
      <div class="w-row">
        <span>待测模拟电压 V<sub>in</sub> (0~15.5V)：</span>
        <input id="adc-vin" type="range" min="0" max="15.5" step="0.5" value="10.6" style="width:140px;" />
        <strong id="adc-vin-v" class="mono" style="color:var(--primary);">10.6 V</strong>
      </div>
      <div class="w-row">
        <button id="adc-prev" class="btn btn-sm">上一步</button>
        <button id="adc-next" class="btn btn-sm btn-primary">试探下一位</button>
        <button id="adc-rst" class="btn btn-sm">重置</button>
      </div>
    </div>
    <div class="w-panel">
      <div id="adc-bits" class="w-row mono" style="justify-content:center;gap:12px;margin-bottom:10px;"></div>
      <div id="adc-log" class="mono" style="display:flex;flex-direction:column;gap:6px;"></div>
    </div>
  `;

  function render() {
    container.querySelector("#adc-vin-v").textContent = vin.toFixed(1) + " V";
    container.querySelector("#adc-prev").disabled = step === 0;
    container.querySelector("#adc-next").disabled = step === 4;

    let acc = 0;
    const decided = [];
    const logs = [];
    for (let i = 0; i < step; i++) {
      const w = weights[i];
      const trial = acc + w;
      const keep = trial <= vin;
      if (keep) acc = trial;
      decided.push(keep ? 1 : 0);
      logs.push(`第 ${i + 1} 拍试探权值 ${w}V：DAC输出=${trial}V ${keep ? "≤" : ">"} ${vin.toFixed(1)}V → <strong style="color:${keep ? 'var(--success)' : 'var(--danger)'};">${keep ? "保留为 1" : "太大了撤销清 0"}</strong>`);
    }

    container.querySelector("#adc-bits").innerHTML = weights.map((w, i) => {
      const val = i < step ? decided[i] : "?";
      return `<div style="width:68px;padding:8px;border-radius:9px;text-align:center;border:2px solid ${i < step ? 'var(--primary)' : 'var(--border)'};background:var(--bg);">
        <div class="muted" style="font-size:11px;">Bit${3 - i} (${w}V)</div>
        <div style="font-size:20px;font-weight:800;color:${val === 1 ? 'var(--success)' : (val === 0 ? 'var(--muted)' : 'var(--warning)')};">${val}</div>
      </div>`;
    }).join("");

    const resLine = step === 4
      ? `<div style="margin-top:6px;padding:8px;border-radius:8px;background:var(--success-soft);color:var(--success);font-weight:800;">✅ 转换完成！4 位数字编码 = (${decided.join("")})₂ = ${acc}V（量化误差 = ${(vin - acc).toFixed(1)}V）</div>`
      : `<div class="muted">点击“试探下一位”，从最高位 MSB (8V) 开始用二分法猜出最接近 V<sub>in</sub> 的 4 位二进制码。</div>`;

    container.querySelector("#adc-log").innerHTML = logs.map(l => `<div>${l}</div>`).join("") + resLine;
  }

  container.querySelector("#adc-vin").oninput = e => { vin = Number(e.target.value); step = 0; render(); };
  container.querySelector("#adc-prev").onclick = () => { step = Math.max(0, step - 1); render(); };
  container.querySelector("#adc-next").onclick = () => { step = Math.min(4, step + 1); render(); };
  container.querySelector("#adc-rst").onclick = () => { step = 0; render(); };
  render();
};
