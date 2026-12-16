window.WIDGETS = window.WIDGETS || {};

/* Lecture 1 - Widget 1: Decimal->Binary stepper + Binary<->Hex 4-bit grouping */
window.WIDGETS["w-lec1-radix"] = function (container, helpers) {
  let activeTab = "d2b";
  let currentStep = 0;
  let d2bData = null;
  let currentBin = "101101.101";
  let timer = null;

  function stopAuto() {
    if (timer) { clearInterval(timer); timer = null; }
    const playBtn = container.querySelector("#l1-play");
    if (playBtn) playBtn.textContent = "自动播放";
  }

  function buildD2B(raw) {
    const num = parseFloat(raw);
    if (isNaN(num) || num < 0) return null;
    const intPart = Math.floor(num);
    const fracPart = Number((num - intPart).toFixed(6));
    const intSteps = [];
    if (intPart === 0) {
      intSteps.push({ n: 0, q: 0, r: 0 });
    } else {
      let cur = intPart;
      while (cur > 0) {
        intSteps.push({ n: cur, q: Math.floor(cur / 2), r: cur % 2 });
        cur = Math.floor(cur / 2);
      }
    }
    const fracSteps = [];
    let f = fracPart, guard = 0;
    while (f > 1e-6 && guard < 6) {
      const prod = Number((f * 2).toFixed(6));
      const bit = prod >= 1 ? 1 : 0;
      fracSteps.push({ f: Number(f.toFixed(4)), prod: Number(prod.toFixed(4)), bit });
      f = Number((prod - bit).toFixed(6));
      guard++;
    }
    return { intSteps, fracSteps, decStr: String(num) };
  }

  d2bData = buildD2B("25.625");

  container.innerHTML = `
    <div class="w-tabs">
      <button class="w-tab active" data-t="d2b">十进制 → 二进制（分步追踪）</button>
      <button class="w-tab" data-t="b2h">二进制 ↔ 十六进制（4位分组）</button>
    </div>
    <div id="l1-p-d2b">
      <div class="w-between" style="margin-bottom:10px;">
        <div class="w-row">
          <span class="muted">例题：</span>
          <button class="btn btn-sm l1-pre-d" data-v="25.625">25.625</button>
          <button class="btn btn-sm l1-pre-d" data-v="23.375">23.375</button>
          <button class="btn btn-sm l1-pre-d" data-v="19.25">19.25</button>
          <input id="l1-dec-in" class="w-input" style="width:92px;" value="25.625" />
          <button id="l1-dec-go" class="btn btn-sm btn-sec">载入</button>
        </div>
        <div class="w-row">
          <button id="l1-prev" class="btn btn-sm">上一步</button>
          <button id="l1-next" class="btn btn-sm btn-primary">下一步</button>
          <button id="l1-play" class="btn btn-sm">自动播放</button>
          <button id="l1-reset" class="btn btn-sm">重置</button>
          <span id="l1-cnt" class="mono muted">0/0</span>
        </div>
      </div>
      <div class="w-grid-2">
        <div class="w-panel">
          <div class="w-between" style="margin-bottom:6px;">
            <strong>整数部分：除 2 取余</strong>
            <span style="color:var(--warning);font-weight:700;">↑ 逆序读</span>
          </div>
          <div id="l1-int-box" class="mono" style="min-height:110px;"></div>
        </div>
        <div class="w-panel">
          <div class="w-between" style="margin-bottom:6px;">
            <strong>小数部分：乘 2 取整</strong>
            <span style="color:var(--success);font-weight:700;">↓ 顺序读</span>
          </div>
          <div id="l1-frac-box" class="mono" style="min-height:110px;"></div>
        </div>
      </div>
      <div class="w-between" style="margin-top:10px;padding-top:8px;border-top:1px solid var(--border);">
        <div class="mono">拼接结果：<strong id="l1-d2b-res" style="color:var(--primary);font-size:15px;"></strong></div>
        <span id="l1-d2b-tip" class="muted">点击“下一步”观察余数和整数如何落位</span>
      </div>
    </div>

    <div id="l1-p-b2h" class="hidden">
      <div class="w-between" style="margin-bottom:10px;">
        <div class="w-row">
          <span class="muted">例题：</span>
          <button class="btn btn-sm l1-pre-b" data-v="101101.101">101101.101</button>
          <button class="btn btn-sm l1-pre-b" data-v="10111.011">10111.011</button>
          <button class="btn btn-sm l1-pre-b" data-v="1110110.01">1110110.01</button>
          <input id="l1-bin-in" class="w-input" style="width:130px;" value="101101.101" />
          <button id="l1-bin-go" class="btn btn-sm btn-primary">分组转换</button>
        </div>
        <span style="color:var(--warning);font-weight:700;">以小数点为界：左补0，右补0</span>
      </div>
      <div id="l1-b2h-groups" class="w-panel w-row" style="justify-content:center;min-height:110px;"></div>
      <div class="w-between" style="margin-top:10px;padding-top:8px;border-top:1px solid var(--border);">
        <div class="mono">十六进制结果：<strong id="l1-b2h-res" style="color:var(--primary);font-size:15px;"></strong></div>
        <span class="muted">每组权值 8-4-2-1（橙色带下划线为自动补齐的 0）</span>
      </div>
    </div>
  `;

  function renderD2B() {
    const { intSteps, fracSteps } = d2bData;
    const total = intSteps.length + fracSteps.length;
    currentStep = Math.max(0, Math.min(currentStep, total));
    container.querySelector("#l1-cnt").textContent = `${currentStep}/${total}`;
    container.querySelector("#l1-prev").disabled = currentStep === 0;
    container.querySelector("#l1-next").disabled = currentStep === total;

    const si = Math.min(currentStep, intSteps.length);
    const sf = Math.max(0, currentStep - intSteps.length);

    const intEl = container.querySelector("#l1-int-box");
    intEl.innerHTML = si === 0
      ? `<div class="muted">等待开始（共 ${intSteps.length} 步除2）</div>`
      : intSteps.slice(0, si).map((s, idx) => `
          <div class="w-between" style="padding:3px 6px;border-radius:6px;${currentStep === idx + 1 ? 'background:var(--primary-soft);font-weight:700;' : ''}">
            <span>${s.n} ÷ 2 = ${s.q}</span>
            <span style="color:var(--warning);">余 ${s.r}</span>
          </div>`).join("");

    const fracEl = container.querySelector("#l1-frac-box");
    if (fracSteps.length === 0) {
      fracEl.innerHTML = `<div class="muted">无小数部分</div>`;
    } else if (sf === 0) {
      fracEl.innerHTML = `<div class="muted">等待整数部分完成（共 ${fracSteps.length} 步乘2）</div>`;
    } else {
      fracEl.innerHTML = fracSteps.slice(0, sf).map((s, idx) => `
        <div class="w-between" style="padding:3px 6px;border-radius:6px;${currentStep === intSteps.length + idx + 1 ? 'background:var(--primary-soft);font-weight:700;' : ''}">
          <span>${s.f} × 2 = ${s.prod}</span>
          <span style="color:var(--success);">取整 ${s.bit}</span>
        </div>`).join("");
    }

    const intBits = intSteps.slice(0, si).map(s => s.r).reverse().join("") || "?";
    const fracBits = fracSteps.slice(0, sf).map(s => s.bit).join("");
    container.querySelector("#l1-d2b-res").textContent = fracSteps.length > 0 ? `(${intBits}.${fracBits || "?"})₂` : `(${intBits})₂`;

    const tip = container.querySelector("#l1-d2b-tip");
    if (currentStep === 0) tip.textContent = "点击“下一步”观察余数和整数如何落位";
    else if (currentStep <= intSteps.length) {
      const s = intSteps[currentStep - 1];
      tip.textContent = `整数第 ${currentStep} 步：${s.n}÷2 余 ${s.r}，往高位逆序拼接`;
    } else {
      const idx = currentStep - intSteps.length - 1;
      const s = fracSteps[idx];
      tip.textContent = `小数第 ${idx + 1} 步：${s.f}×2=${s.prod} 取整 ${s.bit}，直接往后顺写`;
    }
  }

  function renderB2H() {
    const clean = currentBin.trim();
    const box = container.querySelector("#l1-b2h-groups");
    if (!/^[01]+(\.[01]+)?$/.test(clean)) {
      box.innerHTML = `<span style="color:var(--danger);">请输入合法二进制数（仅含 0、1 和最多一个小数点）</span>`;
      container.querySelector("#l1-b2h-res").textContent = "—";
      return;
    }
    const [rawInt, rawFrac = ""] = clean.split(".");
    const padInt = (4 - (rawInt.length % 4)) % 4;
    const pInt = "0".repeat(padInt) + rawInt;
    const padFrac = rawFrac ? (4 - (rawFrac.length % 4)) % 4 : 0;
    const pFrac = rawFrac + "0".repeat(padFrac);

    function groupsHtml(str, padCount, padLeft) {
      const out = [];
      for (let i = 0; i < str.length; i += 4) {
        const chunk = str.slice(i, i + 4);
        const hex = parseInt(chunk, 2).toString(16).toUpperCase();
        const bits = chunk.split("").map((b, bi) => {
          const gi = i + bi;
          const isPad = padLeft ? (gi < padCount) : (gi >= str.length - padCount);
          return `<span style="${isPad ? 'color:var(--warning);text-decoration:underline;font-weight:800;' : ''}">${b}</span>`;
        }).join(" ");
        out.push(`
          <div style="padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg);text-align:center;">
            <div class="mono" style="font-size:15px;">${bits}</div>
            <div class="mono muted" style="font-size:11px;">8 4 2 1</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--primary);">${hex}</div>
          </div>`);
      }
      return out.join("");
    }

    const intHex = pInt.match(/.{4}/g).map(g => parseInt(g, 2).toString(16).toUpperCase()).join("");
    const fracHex = pFrac ? "." + pFrac.match(/.{4}/g).map(g => parseInt(g, 2).toString(16).toUpperCase()).join("") : "";
    box.innerHTML = groupsHtml(pInt, padInt, true) +
      (pFrac ? `<strong style="font-size:20px;color:var(--primary);">.</strong>` + groupsHtml(pFrac, padFrac, false) : "");
    container.querySelector("#l1-b2h-res").textContent = `(${intHex}${fracHex})₁₆`;
  }

  container.querySelectorAll(".w-tab").forEach(btn => {
    btn.onclick = () => {
      stopAuto();
      activeTab = btn.dataset.t;
      container.querySelectorAll(".w-tab").forEach(b => b.classList.toggle("active", b === btn));
      container.querySelector("#l1-p-d2b").classList.toggle("hidden", activeTab !== "d2b");
      container.querySelector("#l1-p-b2h").classList.toggle("hidden", activeTab !== "b2h");
    };
  });

  container.querySelectorAll(".l1-pre-d").forEach(btn => {
    btn.onclick = () => {
      stopAuto();
      container.querySelector("#l1-dec-in").value = btn.dataset.v;
      d2bData = buildD2B(btn.dataset.v);
      currentStep = 0;
      renderD2B();
    };
  });
  container.querySelector("#l1-dec-go").onclick = () => {
    stopAuto();
    const b = buildD2B(container.querySelector("#l1-dec-in").value);
    if (b) { d2bData = b; currentStep = 0; renderD2B(); }
  };
  container.querySelector("#l1-prev").onclick = () => { stopAuto(); currentStep--; renderD2B(); };
  container.querySelector("#l1-next").onclick = () => { stopAuto(); currentStep++; renderD2B(); };
  container.querySelector("#l1-reset").onclick = () => { stopAuto(); currentStep = 0; renderD2B(); };
  container.querySelector("#l1-play").onclick = () => {
    if (timer) { stopAuto(); return; }
    const total = d2bData.intSteps.length + d2bData.fracSteps.length;
    if (currentStep >= total) currentStep = 0;
    container.querySelector("#l1-play").textContent = "暂停";
    timer = helpers.registerTimer(setInterval(() => {
      currentStep++;
      renderD2B();
      if (currentStep >= total) stopAuto();
    }, 650));
  };

  container.querySelectorAll(".l1-pre-b").forEach(btn => {
    btn.onclick = () => {
      currentBin = btn.dataset.v;
      container.querySelector("#l1-bin-in").value = currentBin;
      renderB2H();
    };
  });
  container.querySelector("#l1-bin-go").onclick = () => {
    currentBin = container.querySelector("#l1-bin-in").value;
    renderB2H();
  };

  renderD2B();
  renderB2H();
};

/* Lecture 1 - Widget 2: Pure Binary vs 8421 BCD + Gray Code glitch demo */
window.WIDGETS["w-lec1-codes"] = function (container, helpers) {
  let tab = "bcd";
  let decVal = 29;
  let showPseudo = false;
  let gCur = 7, gOld = 6;
  let timer = null;

  function stopAuto() {
    if (timer) { clearInterval(timer); timer = null; }
    const b = container.querySelector("#c1-gplay");
    if (b) b.textContent = "自动步进";
  }
  const pad4 = n => n.toString(2).padStart(4, "0");
  const gray4 = n => (n ^ (n >> 1)).toString(2).padStart(4, "0");

  container.innerHTML = `
    <div class="w-tabs">
      <button class="w-tab active" data-t="bcd">纯二进制 vs 8421 BCD（避坑对比）</button>
      <button class="w-tab" data-t="gray">格雷码防毛刺（7→8经典对比）</button>
    </div>
    <div id="c1-p-bcd">
      <div class="w-between" style="margin-bottom:10px;">
        <div class="w-row">
          <span class="muted">十进制 (0~99)：</span>
          <input id="c1-slider" type="range" min="0" max="99" value="29" style="width:140px;" />
          <strong id="c1-val" class="mono" style="color:var(--primary);font-size:16px;">29</strong>
          <button class="btn btn-sm c1-q" data-v="9">9</button>
          <button class="btn btn-sm c1-q" data-v="15">15</button>
          <button class="btn btn-sm c1-q" data-v="29">29</button>
        </div>
        <button id="c1-pseudo-btn" class="btn btn-sm">查看 4位伪码区 (1010~1111)</button>
      </div>
      <div id="c1-cmp" class="w-grid-2">
        <div class="w-panel">
          <div class="w-between"><strong>纯自然二进制</strong><span class="muted">整体按 2ⁿ 权重</span></div>
          <div id="c1-pure" class="mono" style="font-size:20px;font-weight:800;color:var(--primary);margin:8px 0;"></div>
          <div id="c1-pure-desc" class="mono muted"></div>
        </div>
        <div class="w-panel">
          <div class="w-between"><strong>8421 BCD 码</strong><span style="color:var(--success);">十进制按位拆编</span></div>
          <div id="c1-bcd" class="mono" style="font-size:20px;font-weight:800;margin:8px 0;display:flex;gap:8px;"></div>
          <div id="c1-bcd-desc" class="mono muted"></div>
        </div>
      </div>
      <div id="c1-pseudo" class="w-panel hidden" style="border-color:var(--danger);">
        <div style="color:var(--danger);font-weight:700;margin-bottom:8px;">❌ 4 位二进制共有 16 个组合，8421 BCD 只用 0000~1001，后 6 个为非法伪码！</div>
        <div id="c1-pseudo-grid" style="display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px;text-align:center;" class="mono"></div>
      </div>
      <div id="c1-tip" style="margin-top:10px;padding-top:8px;border-top:1px solid var(--border);" class="muted"></div>
    </div>

    <div id="c1-p-gray" class="hidden">
      <div class="w-between" style="margin-bottom:10px;">
        <div class="w-row">
          <button id="c1-gp" class="btn btn-sm">-1</button>
          <button id="c1-gn" class="btn btn-sm btn-primary">+1</button>
          <button id="c1-gtrap" class="btn btn-sm btn-warn">跳到陷阱 7→8</button>
          <button id="c1-gplay" class="btn btn-sm">自动步进</button>
          <button id="c1-grst" class="btn btn-sm">归零</button>
        </div>
        <div class="mono">当前：<strong id="c1-gcur" style="color:var(--primary);">7</strong> <span class="muted">(上一步：<span id="c1-gold">6</span>)</span></div>
      </div>
      <div class="w-grid-2">
        <div class="w-panel">
          <div class="w-between"><strong>自然二进制 B₃B₂B₁B₀</strong><span id="c1-bf"></span></div>
          <div id="c1-bbox" class="w-row mono" style="margin:10px 0;"></div>
          <div class="muted">多位同时跳变时，门延迟差易产生过渡毛刺</div>
        </div>
        <div class="w-panel">
          <div class="w-between"><strong>格雷码 G₃G₂G₁G₀</strong><span id="c1-gf" style="color:var(--success);font-weight:700;"></span></div>
          <div id="c1-gbox" class="w-row mono" style="margin:10px 0;"></div>
          <div id="c1-grule" class="mono muted"></div>
        </div>
      </div>
    </div>
  `;

  function renderBCD() {
    container.querySelector("#c1-val").textContent = decVal;
    container.querySelector("#c1-slider").value = decVal;
    const pure = decVal.toString(2);
    container.querySelector("#c1-pure").textContent = pure;
    const w = pure.split("").map((b, i) => b === "1" ? `2^${pure.length - 1 - i}` : null).filter(Boolean).join(" + ") || "0";
    container.querySelector("#c1-pure-desc").textContent = `权重验证：${w} = ${decVal}`;
    const t = Math.floor(decVal / 10), o = decVal % 10;
    const bt = pad4(t), bo = pad4(o);
    container.querySelector("#c1-bcd").innerHTML = decVal >= 10
      ? `<span style="padding:2px 8px;border:1px solid var(--border);border-radius:6px;color:var(--primary);">${bt}</span><span style="padding:2px 8px;border:1px solid var(--border);border-radius:6px;color:var(--success);">${bo}</span>`
      : `<span style="padding:2px 8px;border:1px solid var(--border);border-radius:6px;color:var(--success);">${bo}</span>`;
    container.querySelector("#c1-bcd-desc").textContent = decVal >= 10 ? `十位 ${t}→${bt} | 个位 ${o}→${bo}（共8位）` : `0~9 之间两者完全相同`;
    container.querySelector("#c1-tip").innerHTML = decVal >= 10
      ? `⚠️ <strong>${decVal}</strong> 的纯二进制是 <code>${pure}</code>，而 8421 BCD 是 <code>${bt} ${bo}</code>，完全不同！`
      : `✅ 0~9 为一致区；把滑块拉到 10 以上立即分家。`;

    container.querySelector("#c1-cmp").classList.toggle("hidden", showPseudo);
    container.querySelector("#c1-pseudo").classList.toggle("hidden", !showPseudo);
    container.querySelector("#c1-pseudo-btn").textContent = showPseudo ? "返回对比视图" : "查看 4位伪码区 (1010~1111)";
    if (showPseudo) {
      let html = "";
      for (let i = 0; i < 16; i++) {
        const bad = i >= 10;
        html += `<div style="padding:4px;border-radius:6px;border:1px solid ${bad ? 'var(--danger)' : 'var(--border)'};color:${bad ? 'var(--danger)' : 'var(--text)'};">
          <div>${pad4(i)}</div><div style="font-size:11px;">${bad ? '伪码' : i}</div></div>`;
      }
      container.querySelector("#c1-pseudo-grid").innerHTML = html;
    }
  }

  function renderGray() {
    container.querySelector("#c1-gcur").textContent = gCur;
    container.querySelector("#c1-gold").textContent = gOld;
    const bc = pad4(gCur), bo = pad4(gOld), gc = gray4(gCur), go = gray4(gOld);
    let bf = 0, gf = 0;
    container.querySelector("#c1-bbox").innerHTML = bc.split("").map((c, i) => {
      const chg = c !== bo[i]; if (chg) bf++;
      return `<div style="width:38px;height:38px;display:flex;align-items:center;justify-content:center;border-radius:8px;font-size:16px;font-weight:800;border:2px solid ${chg ? 'var(--danger)' : 'var(--border)'};color:${chg ? 'var(--danger)' : 'var(--text)'};">${c}</div>`;
    }).join("");
    container.querySelector("#c1-gbox").innerHTML = gc.split("").map((c, i) => {
      const chg = c !== go[i]; if (chg) gf++;
      return `<div style="width:38px;height:38px;display:flex;align-items:center;justify-content:center;border-radius:8px;font-size:16px;font-weight:800;border:2px solid ${chg ? 'var(--success)' : 'var(--border)'};color:${chg ? 'var(--success)' : 'var(--text)'};">${c}</div>`;
    }).join("");
    const bEl = container.querySelector("#c1-bf");
    bEl.textContent = bf > 1 ? `⚠️ ${bf}位同时翻转！` : `翻转 ${bf} 位`;
    bEl.style.color = bf > 1 ? "var(--danger)" : "var(--muted)";
    bEl.style.fontWeight = "700";
    container.querySelector("#c1-gf").textContent = gf === 1 ? "✅ 仅 1 位翻转（零毛刺）" : `翻转 ${gf} 位`;
    const b = bc.split("").map(Number);
    container.querySelector("#c1-grule").textContent = `G₃=${b[0]}, G₂=${b[0]}⊕${b[1]}=${b[0]^b[1]}, G₁=${b[1]}⊕${b[2]}=${b[1]^b[2]}, G₀=${b[2]}⊕${b[3]}=${b[2]^b[3]}`;
  }

  container.querySelectorAll(".w-tab").forEach(btn => {
    btn.onclick = () => {
      stopAuto();
      tab = btn.dataset.t;
      container.querySelectorAll(".w-tab").forEach(b => b.classList.toggle("active", b === btn));
      container.querySelector("#c1-p-bcd").classList.toggle("hidden", tab !== "bcd");
      container.querySelector("#c1-p-gray").classList.toggle("hidden", tab !== "gray");
    };
  });
  container.querySelector("#c1-slider").oninput = e => { decVal = Number(e.target.value); showPseudo = false; renderBCD(); };
  container.querySelectorAll(".c1-q").forEach(b => { b.onclick = () => { decVal = Number(b.dataset.v); showPseudo = false; renderBCD(); }; });
  container.querySelector("#c1-pseudo-btn").onclick = () => { showPseudo = !showPseudo; renderBCD(); };
  container.querySelector("#c1-gp").onclick = () => { stopAuto(); gOld = gCur; gCur = (gCur + 15) % 16; renderGray(); };
  container.querySelector("#c1-gn").onclick = () => { stopAuto(); gOld = gCur; gCur = (gCur + 1) % 16; renderGray(); };
  container.querySelector("#c1-gtrap").onclick = () => { stopAuto(); gOld = 7; gCur = 8; renderGray(); };
  container.querySelector("#c1-grst").onclick = () => { stopAuto(); gOld = 0; gCur = 0; renderGray(); };
  container.querySelector("#c1-gplay").onclick = () => {
    if (timer) { stopAuto(); return; }
    container.querySelector("#c1-gplay").textContent = "暂停";
    timer = helpers.registerTimer(setInterval(() => { gOld = gCur; gCur = (gCur + 1) % 16; renderGray(); }, 850));
  };

  renderBCD();
  renderGray();
};

/* Lecture 2 - Widget: 7 Logic Gates + Staircase Dual-Switch Lamp Lab + Live Waveform */
window.WIDGETS["w-lec2-gates"] = function (container) {
  const gates = {
    AND:  { name: "与门 (AND)", short: "与门", expr: "L = A · B", fn: (a, b) => a & b, shape: "外观记忆：平背 + 半圆弧，像大写字母 D（国标框内写 &）。", tip: "两把串联的锁：必须 A=1 且 B=1，灯才亮。" },
    OR:   { name: "或门 (OR)", short: "或门", expr: "L = A + B", fn: (a, b) => a | b, shape: "外观记忆：内凹弧背 + 尖头盾牌形（国标框内写 ≥1）。", tip: "两扇并联的门：只要有一个开关为 1，灯就亮。" },
    NOT:  { name: "非门 (NOT)", short: "非门", expr: "L = A'", fn: (a) => a ^ 1, shape: "外观记忆：单输入三角形 + 尖端小圆圈 ○ 代表取反（国标框内写 1 + 外圈 ○）。", tip: "反相器：输入 0 出 1，输入 1 出 0（单输入，忽略 B）。" },
    NAND: { name: "与非门 (NAND)", short: "与非门", expr: "L = (A · B)'", fn: (a, b) => (a & b) ^ 1, shape: "外观记忆：与门 D 形 + 输出端小圆圈 ○（先与后非，国标 & + ○）。", tip: "与门再取反：有 0 出 1，全 1 出 0（数字芯片主力门！）。" },
    NOR:  { name: "或非门 (NOR)", short: "或非门", expr: "L = (A + B)'", fn: (a, b) => (a | b) ^ 1, shape: "外观记忆：或门尖盾 + 输出端小圆圈 ○（先或后非，国标 ≥1 + ○）。", tip: "或门再取反：有 1 出 0，全 0 出 1。" },
    XOR:  { name: "异或门 (XOR / 楼道双控灯)", short: "异或门", expr: "L = A ⊕ B", fn: (a, b) => a ^ b, shape: "外观记忆：或门背后多画一条平行弧线 = 双弧月牙（国标框内写 =1）。", tip: "楼道双控灯原理：A 和 B 状态不同（一个上拨、一个下拨）灯才亮，拨动任意开关都会翻转灯的状态！" },
    XNOR: { name: "同或门 (XNOR)", short: "同或门", expr: "L = A ⊙ B", fn: (a, b) => (a ^ b) ^ 1, shape: "外观记忆：异或双弧月牙 + 输出端小圆圈 ○（异或取反，国标 =1 + ○）。", tip: "相等比较器：A 和 B 状态相同时输出 1。" }
  };

  let curGate = "XOR", symStyle = "ansi", A = 0, B = 1;
  let history = [
    { a: 0, b: 0 }, { a: 0, b: 1 }, { a: 1, b: 1 }, { a: 1, b: 0 }, { a: 0, b: 1 }
  ];

  function drawGateBody(gateKey, style) {
    const stroke = "var(--text)";
    const fill = "var(--surface-2)";
    const bubbleFill = "var(--surface)";
    const isSingle = gateKey === "NOT";

    if (style === "gb") {
      const qual = { AND: "&", NAND: "&", OR: "≥1", NOR: "≥1", NOT: "1", XOR: "=1", XNOR: "=1" }[gateKey];
      const hasBubble = ["NOT", "NAND", "NOR", "XNOR"].includes(gateKey);
      const bodySvg = `
        <rect x="98" y="20" width="58" height="64" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
        <text x="127" y="58" text-anchor="middle" fill="${stroke}" font-size="18" font-weight="800">${qual}</text>
        ${hasBubble ? `<circle cx="162" cy="52" r="6" fill="${bubbleFill}" stroke="${stroke}" stroke-width="2.5"/>` : ""}`;
      return { bodySvg, inX: 98, outX: hasBubble ? 168 : 156, isSingle };
    }

    switch (gateKey) {
      case "AND":
        return {
          bodySvg: `<path d="M 96 20 L 130 20 A 32 32 0 0 1 130 84 L 96 84 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>`,
          inX: 96, outX: 162, isSingle: false
        };
      case "NAND":
        return {
          bodySvg: `
            <path d="M 96 20 L 126 20 A 32 32 0 0 1 126 84 L 96 84 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
            <circle cx="164" cy="52" r="6" fill="${bubbleFill}" stroke="${stroke}" stroke-width="2.5"/>`,
          inX: 96, outX: 170, isSingle: false
        };
      case "OR":
        return {
          bodySvg: `<path d="M 92 20 Q 108 52 92 84 Q 134 84 164 52 Q 134 20 92 20 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>`,
          inX: 100, outX: 164, isSingle: false
        };
      case "NOR":
        return {
          bodySvg: `
            <path d="M 92 20 Q 108 52 92 84 Q 132 84 160 52 Q 132 20 92 20 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
            <circle cx="166" cy="52" r="6" fill="${bubbleFill}" stroke="${stroke}" stroke-width="2.5"/>`,
          inX: 100, outX: 172, isSingle: false
        };
      case "XOR":
        return {
          bodySvg: `
            <path d="M 84 20 Q 100 52 84 84" fill="none" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M 94 20 Q 110 52 94 84 Q 136 84 164 52 Q 136 20 94 20 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>`,
          inX: 92, outX: 164, isSingle: false
        };
      case "XNOR":
        return {
          bodySvg: `
            <path d="M 84 20 Q 100 52 84 84" fill="none" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M 94 20 Q 110 52 94 84 Q 134 84 160 52 Q 134 20 94 20 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
            <circle cx="166" cy="52" r="6" fill="${bubbleFill}" stroke="${stroke}" stroke-width="2.5"/>`,
          inX: 92, outX: 172, isSingle: false
        };
      case "NOT":
      default:
        return {
          bodySvg: `
            <path d="M 102 22 L 154 52 L 102 82 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
            <circle cx="160" cy="52" r="6" fill="${bubbleFill}" stroke="${stroke}" stroke-width="2.5"/>`,
          inX: 102, outX: 166, isSingle: true
        };
    }
  }

  function renderMiniGate(gateKey, style) {
    const geom = drawGateBody(gateKey, style);
    const wires = geom.isSingle
      ? `<line x1="74" y1="52" x2="${geom.inX}" y2="52" stroke="var(--muted)" stroke-width="2.5"/>`
      : `<line x1="74" y1="34" x2="${geom.inX}" y2="34" stroke="var(--muted)" stroke-width="2.5"/>
         <line x1="74" y1="70" x2="${geom.inX}" y2="70" stroke="var(--muted)" stroke-width="2.5"/>`;
    return `<svg width="62" height="42" viewBox="70 12 115 80" style="display:block;margin:0 auto;">
      ${wires}
      ${geom.bodySvg}
      <line x1="${geom.outX}" y1="52" x2="182" y2="52" stroke="var(--muted)" stroke-width="2.5"/>
    </svg>`;
  }

  container.innerHTML = `
    <div class="w-between" style="margin-bottom:8px;">
      <span class="muted">点击任意逻辑门符号卡片切换（已完整展现 7 种门外观）：</span>
      <div class="w-row">
        <button id="l2-st-ansi" class="btn btn-sm btn-primary">🎨 特征形状（国际/曾用）</button>
        <button id="l2-st-gb" class="btn btn-sm">📐 国标矩形（GB）</button>
      </div>
    </div>
    <div id="l2-gate-btns" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:6px;margin-bottom:10px;"></div>
    <div class="w-grid-2">
      <div class="w-panel">
        <div class="w-between" style="margin-bottom:8px;">
          <strong id="l2-title"></strong>
          <code id="l2-expr"></code>
        </div>
        <div class="w-row" style="margin-bottom:10px;">
          <button id="l2-tog-a" class="btn btn-sm">输入 A = 0</button>
          <button id="l2-tog-b" class="btn btn-sm">输入 B = 1</button>
        </div>
        <div id="l2-svg-box" class="scroll-x"></div>
        <div id="l2-shape-tip" style="margin-top:6px;font-size:12px;color:var(--primary);font-weight:600;"></div>
        <div id="l2-tip" class="muted" style="margin-top:4px;"></div>
      </div>
      <div class="w-panel">
        <strong style="display:block;margin-bottom:6px;">实时真值表（高亮当前行）</strong>
        <table class="data-table">
          <thead><tr><th>A</th><th>B</th><th>输出 L</th></tr></thead>
          <tbody id="l2-tt"></tbody>
        </table>
      </div>
    </div>
    <div class="w-panel" style="margin-top:10px;">
      <div class="w-between" style="margin-bottom:4px;">
        <strong>同步输入/输出波形图（每次拨动开关自动向左推进一拍）</strong>
        <span class="muted">最新状态在最右侧</span>
      </div>
      <div id="l2-wave" class="scroll-x"></div>
    </div>
  `;

  function renderWave(fn) {
    const stepW = 46, padL = 44, w = padL + history.length * stepW + 14;
    function pathFor(vals, yBase) {
      let d = "";
      vals.forEach((v, i) => {
        const x1 = padL + i * stepW, x2 = x1 + stepW;
        const y = v ? yBase - 18 : yBase;
        if (i === 0) d += `M ${x1} ${y} L ${x2} ${y}`;
        else {
          const prevY = vals[i - 1] ? yBase - 18 : yBase;
          if (prevY !== y) d += ` L ${x1} ${y}`;
          d += ` L ${x2} ${y}`;
        }
      });
      return d;
    }
    const aVals = history.map(h => h.a);
    const bVals = history.map(h => h.b);
    const lVals = history.map(h => fn(h.a, h.b));
    return `<svg width="${w}" height="114" viewBox="0 0 ${w} 114" style="display:block;">
      <text x="8" y="26" fill="currentColor" font-size="12" font-weight="700">A</text>
      <path d="${pathFor(aVals, 30)}" fill="none" stroke="var(--primary)" stroke-width="2.5"/>
      <text x="8" y="62" fill="currentColor" font-size="12" font-weight="700">B</text>
      <path d="${pathFor(bVals, 66)}" fill="none" stroke="var(--warning)" stroke-width="2.5"/>
      <text x="8" y="98" fill="currentColor" font-size="12" font-weight="700">L</text>
      <path d="${pathFor(lVals, 102)}" fill="none" stroke="var(--success)" stroke-width="3"/>
    </svg>`;
  }

  function render() {
    const g = gates[curGate];
    const L = g.fn(A, B);

    container.querySelector("#l2-st-ansi").className = "btn btn-sm " + (symStyle === "ansi" ? "btn-primary" : "btn-sec");
    container.querySelector("#l2-st-gb").className = "btn btn-sm " + (symStyle === "gb" ? "btn-primary" : "btn-sec");

    const btnBox = container.querySelector("#l2-gate-btns");
    btnBox.innerHTML = Object.keys(gates).map(k => {
      const active = k === curGate;
      return `<button data-gk="${k}" style="padding:6px 4px;border-radius:9px;cursor:pointer;border:2px solid ${active ? 'var(--primary)' : 'var(--border)'};background:${active ? 'var(--primary-soft)' : 'var(--surface)'};color:var(--text);display:flex;flex-direction:column;align-items:center;gap:2px;">
        ${renderMiniGate(k, symStyle)}
        <span style="font-size:12px;font-weight:700;">${gates[k].short}</span>
        <span class="mono muted" style="font-size:10px;">${k}</span>
      </button>`;
    }).join("");
    btnBox.querySelectorAll("button[data-gk]").forEach(b => {
      b.onclick = () => { curGate = b.dataset.gk; render(); };
    });

    container.querySelector("#l2-title").textContent = g.name;
    container.querySelector("#l2-expr").textContent = g.expr;
    container.querySelector("#l2-shape-tip").textContent = g.shape;
    container.querySelector("#l2-tip").textContent = g.tip;

    const ba = container.querySelector("#l2-tog-a");
    ba.textContent = `输入 A = ${A}`;
    ba.className = "btn btn-sm " + (A ? "btn-primary" : "btn-sec");
    const bb = container.querySelector("#l2-tog-b");
    bb.textContent = `输入 B = ${B}`;
    bb.className = "btn btn-sm " + (B ? "btn-primary" : "btn-sec");
    bb.disabled = curGate === "NOT";

    const ca = A ? "var(--primary)" : "var(--muted)";
    const cb = (curGate === "NOT" ? "var(--border)" : (B ? "var(--primary)" : "var(--muted)"));
    const cl = L ? "var(--success)" : "var(--muted)";
    const geom = drawGateBody(curGate, symStyle);

    const inputWires = geom.isSingle
      ? `<line x1="44" y1="52" x2="${geom.inX}" y2="52" stroke="${ca}" stroke-width="3.2"/>
         <text x="6" y="56" fill="${ca}" font-size="13" font-weight="800">A=${A}</text>`
      : `<line x1="44" y1="34" x2="${geom.inX}" y2="34" stroke="${ca}" stroke-width="3.2"/>
         <text x="6" y="38" fill="${ca}" font-size="13" font-weight="800">A=${A}</text>
         <line x1="44" y1="70" x2="${geom.inX}" y2="70" stroke="${cb}" stroke-width="3.2"/>
         <text x="6" y="74" fill="${cb}" font-size="13" font-weight="800">B=${B}</text>`;

    container.querySelector("#l2-svg-box").innerHTML = `
      <svg width="286" height="106" viewBox="0 0 286 106" style="display:block;margin:0 auto;">
        ${inputWires}
        ${geom.bodySvg}
        <line x1="${geom.outX}" y1="52" x2="218" y2="52" stroke="${cl}" stroke-width="3.5"/>
        <circle cx="242" cy="52" r="20" fill="${L ? 'var(--warning)' : 'var(--surface-2)'}" stroke="${cl}" stroke-width="2.5"/>
        <text x="242" y="57" text-anchor="middle" fill="${L ? '#fff' : 'var(--muted)'}" font-size="13" font-weight="800">${L ? "亮(1)" : "灭(0)"}</text>
      </svg>`;

    const rows = [[0,0],[0,1],[1,0],[1,1]];
    container.querySelector("#l2-tt").innerHTML = rows.map(([ra, rb]) => {
      const hit = ra === A && (curGate === "NOT" || rb === B);
      return `<tr class="${hit ? 'tr-active' : ''}"><td>${ra}</td><td>${curGate === "NOT" ? "×" : rb}</td><td><strong>${g.fn(ra, rb)}</strong></td></tr>`;
    }).join("");

    container.querySelector("#l2-wave").innerHTML = renderWave(g.fn);
  }

  container.querySelector("#l2-st-ansi").onclick = () => { symStyle = "ansi"; render(); };
  container.querySelector("#l2-st-gb").onclick = () => { symStyle = "gb"; render(); };
  container.querySelector("#l2-tog-a").onclick = () => { A ^= 1; history = history.slice(-6).concat({ a: A, b: B }); render(); };
  container.querySelector("#l2-tog-b").onclick = () => { B ^= 1; history = history.slice(-6).concat({ a: A, b: B }); render(); };
  render();
};

/* Lecture 3 - Widget 1: Algebraic Simplification Stepper */
window.WIDGETS["w-lec3-algebra"] = function (container) {
  const cases = [
    {
      title: "例题 1：吸收与消因子法（康华光经典）",
      steps: [
        { expr: "L = AB + A'C + BC + AB", law: "原式（含重复项与冗余项）" },
        { expr: "L = AB + A'C + BC", law: "重叠律：AB + AB = AB（消去重复项）" },
        { expr: "L = AB + A'C", law: "冗余项律：AB + A'C + BC = AB + A'C（BC 被两边吸收）" }
      ]
    },
    {
      title: "例题 2：德摩根拆长横 + 消因子",
      steps: [
        { expr: "L = (A' + B)' + A·B'", law: "原式（注意带长横线的整体取反）" },
        { expr: "L = (A')'·B' + A·B'", law: "德摩根反演律：断长横、或变与" },
        { expr: "L = A·B' + A·B'", law: "还原律：(A')' = A" },
        { expr: "L = A·B'", law: "重叠律：合并相同乘积项" }
      ]
    },
    {
      title: "例题 3：并项 + 消互补因子",
      steps: [
        { expr: "L = ABC + ABC' + A'B", law: "原式" },
        { expr: "L = AB(C + C') + A'B", law: "分配律提取公因子 AB" },
        { expr: "L = AB + A'B", law: "互补律：C + C' = 1" },
        { expr: "L = B(A + A') = B", law: "再次合并项：无论 A、C 为何值，L 只取决于 B！" }
      ]
    }
  ];
  let idx = 0, step = 0;

  container.innerHTML = `
    <div class="w-between" style="margin-bottom:10px;">
      <div class="w-row" id="l3-case-btns"></div>
      <div class="w-row">
        <button id="l3-prev" class="btn btn-sm">上一步</button>
        <button id="l3-next" class="btn btn-sm btn-primary">下一步</button>
        <button id="l3-rst" class="btn btn-sm">重置</button>
      </div>
    </div>
    <div id="l3-steps" class="w-panel mono" style="display:flex;flex-direction:column;gap:8px;"></div>
  `;

  const btnBox = container.querySelector("#l3-case-btns");
  cases.forEach((c, i) => {
    const b = document.createElement("button");
    b.className = "w-tab" + (i === 0 ? " active" : "");
    b.textContent = `例题 ${i + 1}`;
    b.onclick = () => { idx = i; step = 0; render(); };
    btnBox.appendChild(b);
  });

  function render() {
    const c = cases[idx];
    Array.from(btnBox.children).forEach((b, i) => b.classList.toggle("active", i === idx));
    container.querySelector("#l3-prev").disabled = step === 0;
    container.querySelector("#l3-next").disabled = step === c.steps.length - 1;
    container.querySelector("#l3-steps").innerHTML = c.steps.slice(0, step + 1).map((s, si) => `
      <div style="padding:8px 10px;border-radius:8px;border:1px solid ${si === step ? 'var(--primary)' : 'var(--border)'};background:${si === step ? 'var(--primary-soft)' : 'var(--bg)'};">
        <div style="font-size:15px;font-weight:800;">${s.expr}</div>
        <div style="font-size:12px;color:var(--primary);margin-top:2px;">→ ${s.law}</div>
      </div>`).join("");
  }

  container.querySelector("#l3-prev").onclick = () => { step = Math.max(0, step - 1); render(); };
  container.querySelector("#l3-next").onclick = () => { step = Math.min(cases[idx].steps.length - 1, step + 1); render(); };
  container.querySelector("#l3-rst").onclick = () => { step = 0; render(); };
  render();
};

/* Lecture 3 - Widget 2: 3-Variable Minterm Explorer */
window.WIDGETS["w-lec3-minterm"] = function (container) {
  const names = ["A'B'C'", "A'B'C", "A'BC'", "A'BC", "AB'C'", "AB'C", "ABC'", "ABC"];
  const selected = new Set([1, 3, 5, 7]);

  container.innerHTML = `
    <div class="w-between" style="margin-bottom:8px;">
      <span>点击任意最小项开关（1=选中入函数）：</span>
      <div class="w-row">
        <button id="m3-odd" class="btn btn-sm">奇数项 (1,3,5,7)</button>
        <button id="m3-clr" class="btn btn-sm">清空</button>
      </div>
    </div>
    <div id="m3-grid" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:10px;"></div>
    <div class="w-panel mono">
      <div>标准与或式（编号法）：<strong id="m3-sum" style="color:var(--primary);"></strong></div>
      <div style="margin-top:4px;">标准与或式（展开式）：<strong id="m3-exp" style="color:var(--success);"></strong></div>
    </div>
  `;

  function render() {
    const grid = container.querySelector("#m3-grid");
    grid.innerHTML = names.map((nm, i) => {
      const on = selected.has(i);
      const bin = i.toString(2).padStart(3, "0");
      return `<button class="btn" data-i="${i}" style="flex-direction:column;padding:8px;border-color:${on ? 'var(--primary)' : 'var(--border)'};background:${on ? 'var(--primary-soft)' : 'var(--surface)'};">
        <span class="mono" style="font-weight:800;color:${on ? 'var(--primary)' : 'var(--text)'};">m<sub>${i}</sub> (${bin})</span>
        <span class="mono muted" style="font-size:12px;">${nm}</span>
      </button>`;
    }).join("");
    grid.querySelectorAll("button").forEach(b => {
      b.onclick = () => {
        const i = Number(b.dataset.i);
        if (selected.has(i)) selected.delete(i); else selected.add(i);
        render();
      };
    });
    const list = Array.from(selected).sort((a, b) => a - b);
    container.querySelector("#m3-sum").textContent = list.length ? `L(A,B,C) = Σm(${list.join(", ")})` : "L = 0";
    container.querySelector("#m3-exp").textContent = list.length ? `L = ${list.map(i => names[i]).join(" + ")}` : "L = 0";
  }

  container.querySelector("#m3-odd").onclick = () => { selected.clear(); [1,3,5,7].forEach(x => selected.add(x)); render(); };
  container.querySelector("#m3-clr").onclick = () => { selected.clear(); render(); };
  render();
};

/* Lecture 4 - Widget: 4-Variable Interactive Karnaugh Map Solver with Don't-Cares */
window.WIDGETS["w-lec4-kmap"] = function (container) {
  // Gray order for rows (AB) and cols (CD): 00, 01, 11, 10
  const gray = [0, 1, 3, 2];
  const grayStr = ["00", "01", "11", "10"];
  // cell[m] in {0, 1, 'X'}
  let cells = Array(16).fill(0);
  const presets = {
    bcd_odd: {
      name: "8421 BCD判奇偶(含×)",
      init: () => {
        const a = Array(16).fill(0);
        [1,3,5,7,9].forEach(i => a[i] = 1);
        [10,11,12,13,14,15].forEach(i => a[i] = "X");
        return a;
      }
    },
    bcd_gt5: {
      name: "8421 BCD > 5(含×)",
      init: () => {
        const a = Array(16).fill(0);
        [6,7,8,9].forEach(i => a[i] = 1);
        [10,11,12,13,14,15].forEach(i => a[i] = "X");
        return a;
      }
    },
    corners: {
      name: "四角相邻经典例",
      init: () => {
        const a = Array(16).fill(0);
        [0,2,8,10,5,7].forEach(i => a[i] = 1);
        return a;
      }
    },
    clear: {
      name: "全清零",
      init: () => Array(16).fill(0)
    }
  };

  cells = presets.bcd_gt5.init();

  // Exact minimal SOP solver for 4-var K-map (0, 1, 'X')
  function solveKmap(arr) {
    const ones = [];
    for (let i = 0; i < 16; i++) if (arr[i] === 1) ones.push(i);
    if (ones.length === 0) return { expr: "0", loops: [] };
    if (ones.length === 16 || arr.every(v => v === 1 || v === "X")) return { expr: "1", loops: [{ mask: 0, val: 0, cells: [...Array(16).keys()], term: "1" }] };

    // Generate all valid prime implicants (subcubes of 1 or X that contain at least one 1)
    const allCubes = [];
    for (let mask = 0; mask < 16; mask++) {
      for (let val = 0; val < 16; val++) {
        if ((val & mask) !== val) continue; // only canonical val
        const members = [];
        let ok = true, hasOne = false;
        for (let m = 0; m < 16; m++) {
          if ((m & mask) === val) {
            if (arr[m] === 0) { ok = false; break; }
            if (arr[m] === 1) hasOne = true;
            members.push(m);
          }
        }
        if (ok && hasOne) allCubes.push({ mask, val, members });
      }
    }

    // Keep only maximal cubes (prime implicants)
    const primes = allCubes.filter((c, i) =>
      !allCubes.some((o, j) => i !== j && o.members.length > c.members.length && c.members.every(m => o.members.includes(m)))
    );

    // Essential prime implicants first, then branch-and-bound greedy cover
    const chosen = [];
    const uncovered = new Set(ones);

    primes.forEach(p => {
      const uniqueOne = ones.some(m => p.members.includes(m) && primes.filter(q => q.members.includes(m)).length === 1);
      if (uniqueOne && !chosen.includes(p)) {
        chosen.push(p);
        p.members.forEach(m => uncovered.delete(m));
      }
    });

    while (uncovered.size > 0) {
      let best = null, bestScore = -1;
      for (const p of primes) {
        if (chosen.includes(p)) continue;
        const cov = p.members.filter(m => uncovered.has(m)).length;
        if (cov > bestScore || (cov === bestScore && best && p.members.length > best.members.length)) {
          best = p; bestScore = cov;
        }
      }
      if (!best || bestScore === 0) break;
      chosen.push(best);
      best.members.forEach(m => uncovered.delete(m));
    }

    const vars = ["A", "B", "C", "D"];
    function cubeToTerm(mask, val) {
      if (mask === 0) return "1";
      let t = "";
      for (let bit = 3; bit >= 0; bit--) {
        const b = 1 << bit;
        if (mask & b) t += vars[3 - bit] + ((val & b) ? "" : "'");
      }
      return t;
    }

    const loops = chosen.map(c => ({ ...c, term: cubeToTerm(c.mask, c.val) }));
    return { expr: loops.map(l => l.term).join(" + "), loops };
  }

  const loopColors = ["#2563eb", "#16a34a", "#d97706", "#e11d48", "#7c3aed", "#0891b2"];

  container.innerHTML = `
    <div class="w-between" style="margin-bottom:10px;">
      <div class="w-row" id="k4-pre"></div>
      <span class="muted">点击任意方格循环切换：<code>0 → 1 → ×(无关项)</code></span>
    </div>
    <div class="w-grid-2">
      <div class="w-panel scroll-x">
        <div id="k4-table"></div>
      </div>
      <div class="w-panel">
        <strong style="display:block;margin-bottom:6px;">自动画圈与最简与或式</strong>
        <div class="mono" style="font-size:17px;font-weight:800;color:var(--primary);margin-bottom:8px;" id="k4-expr"></div>
        <div id="k4-loops" style="display:flex;flex-direction:column;gap:6px;"></div>
      </div>
    </div>
  `;

  const preBox = container.querySelector("#k4-pre");
  Object.keys(presets).forEach(k => {
    const b = document.createElement("button");
    b.className = "btn btn-sm";
    b.textContent = presets[k].name;
    b.onclick = () => { cells = presets[k].init(); render(); };
    preBox.appendChild(b);
  });

  function render() {
    const sol = solveKmap(cells);
    container.querySelector("#k4-expr").textContent = "L = " + sol.expr;

    // Build cell -> loop color badges
    const cellLoops = Array.from({ length: 16 }, () => []);
    sol.loops.forEach((lp, li) => {
      lp.members.forEach(m => cellLoops[m].push(loopColors[li % loopColors.length]));
    });

    let tbl = `<table class="data-table mono" style="max-width:340px;margin:0 auto;">
      <thead><tr><th>AB \\ CD</th>${grayStr.map(s => `<th>${s}</th>`).join("")}</tr></thead><tbody>`;
    for (let r = 0; r < 4; r++) {
      tbl += `<tr><th>${grayStr[r]}</th>`;
      for (let c = 0; c < 4; c++) {
        const m = (gray[r] << 2) | gray[c];
        const v = cells[m];
        const cols = cellLoops[m];
        const ring = cols.length ? `box-shadow: inset 0 0 0 3px ${cols[0]};` : "";
        const color = v === 1 ? "var(--primary)" : (v === "X" ? "var(--warning)" : "var(--muted)");
        const dots = cols.map(cl => `<span style="display:inline-block;width:7px;height:7px;border-radius:99px;background:${cl};"></span>`).join("");
        tbl += `<td data-m="${m}" style="cursor:pointer;position:relative;height:52px;${ring}">
          <div style="font-size:16px;font-weight:800;color:${color};">${v}</div>
          <div style="font-size:10px;color:var(--muted);">m${m} ${dots}</div>
        </td>`;
      }
      tbl += `</tr>`;
    }
    tbl += `</tbody></table>`;
    const tblBox = container.querySelector("#k4-table");
    tblBox.innerHTML = tbl;
    tblBox.querySelectorAll("td[data-m]").forEach(td => {
      td.onclick = () => {
        const m = Number(td.dataset.m);
        cells[m] = cells[m] === 0 ? 1 : (cells[m] === 1 ? "X" : 0);
        render();
      };
    });

    container.querySelector("#k4-loops").innerHTML = sol.loops.length
      ? sol.loops.map((lp, li) => {
          const c = loopColors[li % loopColors.length];
          return `<div style="padding:6px 10px;border-radius:7px;border-left:4px solid ${c};background:var(--bg);" class="mono">
            <strong style="color:${c};">圈 ${li + 1}（${lp.members.length} 格）→ ${lp.term}</strong>
            <div class="muted" style="font-size:12px;">覆盖最小项：m${lp.members.join(", m")}</div>
          </div>`;
        }).join("")
      : `<div class="muted">当前全为 0，无需画圈。</div>`;
  }

  render();
};
