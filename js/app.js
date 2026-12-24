(function () {
  const STORAGE_KEY = "de_tutor_v1";
  const lectures = (window.LECTURES || []).slice().sort((a, b) => a.id - b.id);
  const widgets = window.WIDGETS || {};
  const rules = window.EXAM_RULES || { notation: [], ch4Checklist: [], ch6Checklist: [] };
  const sprint = window.EXAM_SPRINT || null;

  let state = loadState();
  let filterMode = "all"; // "all" | "core"
  let searchQuery = "";
  let activeTimers = [];
  let sprintTab = "scope"; // "scope" | "exp" | "tpl" | "mock"

  function defaultState() {
    return {
      theme: window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
      completed: [],
      quizAnswers: {}, // { "1-0": chosenIdx }
      mistakes: [],    // [{ key: "1-0", lecId: 1, qIdx: 0, chosen: 2 }]
      savedBigProblems: [], // ["6-0", "9-2"]
      sprintDone: [] // ["m1", "m2", ...]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return { ...defaultState(), ...JSON.parse(raw) };
    } catch (_) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function clearAllTimers() {
    activeTimers.forEach(id => clearInterval(id));
    activeTimers = [];
  }

  const widgetHelpers = {
    registerTimer(id) {
      activeTimers.push(id);
      return id;
    }
  };

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function openDrawer(open) {
    const sb = document.getElementById("sidebar");
    const bd = document.getElementById("drawer-backdrop");
    if (!sb || !bd) return;
    sb.classList.toggle("open", open);
    bd.classList.toggle("hidden", !open);
  }

  function currentRoute() {
    const h = (location.hash || "#overview").replace(/^#/, "");
    return h || "overview";
  }

  function go(route) {
    location.hash = "#" + route;
  }

  function renderSidebar() {
    const doneCount = state.completed.length;
    const pct = Math.round((doneCount / lectures.length) * 100);
    document.getElementById("sidebar-progress-text").textContent = `${doneCount} / ${lectures.length} 讲`;
    document.getElementById("sidebar-progress-fill").style.width = `${pct}%`;
    document.getElementById("mistake-count-badge").textContent = state.mistakes.length + (state.savedBigProblems || []).length;

    document.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.filter === filterMode);
    });

    const route = currentRoute();
    document.querySelectorAll(".nav-pill").forEach(p => {
      p.classList.toggle("active", p.dataset.route === route);
    });

    const q = searchQuery.trim().toLowerCase();
    const listEl = document.getElementById("sidebar-list");
    const filtered = lectures.filter(l => {
      if (filterMode === "core" && l.level !== "core") return false;
      if (q) {
        const hay = `${l.title} ${l.chapter} ${l.summary} ${l.ppt}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    listEl.innerHTML = filtered.length ? filtered.map(l => {
      const isDone = state.completed.includes(l.id);
      const isActive = route === `lecture-${l.id}`;
      const isCore = l.level === "core";
      return `
        <button class="lec-nav-item ${isActive ? "active" : ""} ${isCore ? "is-core" : ""}" data-lec="${l.id}">
          <div class="lec-nav-top">
            <span class="muted">${l.chapter}</span>
            <span>${isDone ? "✅" : (isCore ? "🔥" : "📖")}</span>
          </div>
          <div class="lec-nav-title">第${l.id}讲 · ${l.title}</div>
        </button>`;
    }).join("") : `<div class="muted" style="padding:12px;">没有匹配的章节，清空搜索试试。</div>`;

    listEl.querySelectorAll(".lec-nav-item").forEach(b => {
      b.onclick = () => {
        openDrawer(false);
        go(`lecture-${b.dataset.lec}`);
      };
    });
  }

  function renderOverview(main) {
    const doneCount = state.completed.length;
    const coreLectures = lectures.filter(l => l.level === "core");

    main.innerHTML = `
      <section class="hero">
        <div class="w-between">
          <div>
            <span class="badge badge-core">🔥 考纲重点突出：第4章 &amp; 第6章</span>
            <h1>《数字电子技术基础（康华光第6版）》全书交互私教</h1>
            <p class="muted" style="margin:0;">零门槛生活类比 + 实时可动手交互动画 + 随堂自测与专属错题本。专为手机、iPad 与桌面端打造，离线也能秒开。</p>
          </div>
          <button class="btn btn-primary" id="ov-start">${doneCount === 0 ? "从第 1 讲开始 →" : "继续学习 →"}</button>
        </div>
      </section>

      ${sprint ? `
      <section class="sprint-banner">
        <div class="w-between">
          <div>
            <span class="badge badge-ext">🎯 12月21日老师划重点定制</span>
            <h2 style="margin:6px 0 4px;font-size:18px;">${sprint.title}</h2>
            <div class="muted" style="font-size:13px;">删掉 Ch7~10 不考内容 · 补齐 138/151/85 扩展动画 · 固化 Ch6 满分板书 · 含 <strong>100 分全真押题卷（7大题）</strong></div>
          </div>
          <button class="btn btn-warn" id="ov-sprint-btn">进入周四冲刺包 →</button>
        </div>
      </section>` : ""}

      <section class="card">
        <div class="w-between" style="margin-bottom:10px;">
          <h2 style="margin:0;font-size:17px;">🔥 考试核心突击入口（老师划重点：第4章 &amp; 第6章）</h2>
          <button class="btn btn-sm btn-core" id="ov-core-tab">展开核心专题</button>
        </div>
        <div class="grid-2">
          ${coreLectures.map(l => `
            <div class="box-core" style="margin:0;cursor:pointer;" data-go-lec="${l.id}">
              <div class="w-between">
                <strong>第${l.id}讲 · ${l.title}</strong>
                <span class="badge badge-core">${l.chapter}</span>
              </div>
              <div class="muted" style="font-size:13px;margin-top:4px;">${l.summary}</div>
            </div>`).join("")}
        </div>
      </section>

      <section class="card">
        <h2 style="margin:0 0 10px;font-size:17px;">🧭 1 屏看懂整本《数电》5 层知识金字塔</h2>
        <div class="grid-3">
          <div class="w-panel"><strong>1. 数学语言 (Ch1~2)</strong><div class="muted">第1~4讲：二进制/BCD/格雷码 → 逻辑门 → 公式与卡诺图化简</div></div>
          <div class="w-panel"><strong>2. 物理开关 (Ch3)</strong><div class="muted">第5讲：CMOS 互补开关、OD门线与、三态门、TTL 接口避坑</div></div>
          <div class="w-panel" style="border-color:var(--core);"><strong>3. 组合电路 🔥 (Ch4)</strong><div class="muted">第6~7讲：分析4步/设计5步、消毛刺、74138译码 &amp; 74151选择器</div></div>
          <div class="w-panel"><strong>4. 记忆元件 (Ch5)</strong><div class="muted">第8讲：SR锁存器 → 边沿 D / JK / T 触发器与波形画法</div></div>
          <div class="w-panel" style="border-color:var(--core);"><strong>5. 时序核心 🔥 (Ch6)</strong><div class="muted">第9~10讲：同步分析与自启动、74161任意进制清零/置数、74194移位</div></div>
          <div class="w-panel"><strong>6. 系统外设 (Ch7~10)</strong><div class="muted">第11~12讲：ROM/RAM扩展、FPGA LUT、555定时器、ADC/DAC</div></div>
        </div>
      </section>

      <section class="card">
        <div class="w-between" style="margin-bottom:10px;">
          <h2 style="margin:0;font-size:17px;">📚 全部 12 讲完整目录</h2>
          <span class="muted">已完成 ${doneCount} / ${lectures.length} 讲</span>
        </div>
        <div class="grid-2">
          ${lectures.map(l => {
            const done = state.completed.includes(l.id);
            const badgeCls = done ? "badge-done" : (l.level === "core" ? "badge-core" : (l.level === "extension" ? "badge-ext" : "badge-base"));
            return `
              <div class="w-panel" style="cursor:pointer;${l.level === 'core' ? 'border-color:var(--core);' : ''}" data-go-lec="${l.id}">
                <div class="w-between">
                  <span class="muted" style="font-size:12px;">${l.chapter} (${l.ppt})</span>
                  <span class="badge ${badgeCls}">${done ? "✅ 已通关" : l.badge}</span>
                </div>
                <strong style="display:block;margin:4px 0;font-size:15px;">第${l.id}讲 · ${l.title}</strong>
                <div class="muted" style="font-size:13px;">${l.summary}</div>
                ${l.bigProblems && l.bigProblems.length ? `<div style="margin-top:6px;"><span class="badge badge-base">🏆 含 ${l.bigProblems.length} 道综合大题</span></div>` : ""}
              </div>`;
          }).join("")}
        </div>
      </section>

      <section class="card">
        <h2 style="margin:0 0 6px;font-size:16px;">📱 手机 / iPad 看课小贴士</h2>
        <p class="muted" style="margin:0;">在 iPhone / iPad 的 Safari 浏览器打开本网址后，点击底部<strong>「分享」→「添加到主屏幕」</strong>，即可像原生学习 App 一样全屏沉浸看课，你的进度和错题会自动保存在设备本地。</p>
      </section>
    `;

    main.querySelector("#ov-start").onclick = () => {
      const next = lectures.find(l => !state.completed.includes(l.id)) || lectures[0];
      go(`lecture-${next.id}`);
    };
    main.querySelector("#ov-core-tab").onclick = () => go("core");
    const sbBtn = main.querySelector("#ov-sprint-btn");
    if (sbBtn) sbBtn.onclick = () => go("sprint");
    main.querySelectorAll("[data-go-lec]").forEach(el => {
      el.onclick = () => go(`lecture-${el.dataset.goLec}`);
    });
  }

  function renderCorePage(main) {
    const coreLectures = lectures.filter(l => l.level === "core");
    main.innerHTML = `
      <section class="card" style="border-color:var(--core);">
        <span class="badge badge-core">🔥 期末高分主战场</span>
        <h1 style="margin:8px 0 6px;font-size:21px;">考试核心专题：第 4 章（组合） &amp; 第 6 章（时序）</h1>
        <p class="muted" style="margin:0;">老师点名的核心大题主要集中在这 4 讲，每一讲都配了手把手步骤拆解和实时交互仿真器，建议反复操练直到自测全对！</p>
      </section>
      <div class="grid-2">
        ${coreLectures.map(l => `
          <div class="card" style="border-left:5px solid var(--core);cursor:pointer;" data-go-lec="${l.id}">
            <div class="w-between">
              <span class="badge badge-core">${l.chapter}</span>
              <span class="badge ${state.completed.includes(l.id) ? 'badge-done' : 'badge-base'}">${state.completed.includes(l.id) ? "✅ 已通关" : "待通关"}</span>
            </div>
            <h2 style="margin:8px 0 6px;font-size:17px;">第${l.id}讲 · ${l.title}</h2>
            <p class="muted" style="margin:0 0 10px;">${l.summary}</p>
            <button class="btn btn-sm btn-core">进入本讲精讲与交互实验 →</button>
          </div>`).join("")}
      </div>
      <section class="card">
        <h2 style="margin:0 0 10px;font-size:17px;">🚨 第4章 &amp; 第6章考前必背步骤模板</h2>
        <div class="grid-2">
          <div class="box-term" style="margin:0;">
            <span class="box-label">第4章 组合逻辑必考套路</span>
            <ul class="clean-list">${rules.ch4Checklist.map(x => `<li>${x}</li>`).join("")}</ul>
          </div>
          <div class="box-core" style="margin:0;">
            <span class="box-label">第6章 时序逻辑必考套路</span>
            <ul class="clean-list">${rules.ch6Checklist.map(x => `<li>${x}</li>`).join("")}</ul>
          </div>
        </div>
      </section>
    `;
    main.querySelectorAll("[data-go-lec]").forEach(el => {
      el.onclick = () => go(`lecture-${el.dataset.goLec}`);
    });
  }

  function renderMistakes(main) {
    const savedBps = state.savedBigProblems || [];
    main.innerHTML = `
      <section class="card">
        <div class="w-between">
          <div>
            <h1 style="margin:0 0 4px;font-size:20px;">📌 我的专属错题与大题二刷本</h1>
            <p class="muted" style="margin:0;">做错的选择题与你手动收藏的「期末综合大题」都会存放在这里，随时复盘清零。</p>
          </div>
          ${state.mistakes.length ? `<button id="clr-mistakes" class="btn btn-sm">清空错题记录</button>` : ""}
        </div>
      </section>
      <div id="mistake-list">
        ${state.mistakes.length === 0
          ? `<div class="card muted">🎉 目前还没有选择错题记录！</div>`
          : state.mistakes.map(m => {
              const lec = lectures.find(l => l.id === m.lecId);
              const qObj = lec && lec.quiz[m.qIdx];
              if (!qObj) return "";
              return `
                <div class="card" style="border-left:4px solid var(--danger);">
                  <div class="w-between" style="margin-bottom:6px;">
                    <span class="badge badge-core">第${lec.id}讲 · ${lec.title}</span>
                    <div class="w-row">
                      <button class="btn btn-sm" data-jump="${lec.id}">回本讲重学</button>
                      <button class="btn btn-sm btn-success" data-del="${m.key}">已掌握移出</button>
                    </div>
                  </div>
                  <div style="font-weight:700;margin-bottom:6px;">${qObj.q}</div>
                  <div style="color:var(--danger);font-size:13px;">你的错选：${qObj.options[m.chosen] || "未作答"}</div>
                  <div style="color:var(--success);font-size:13px;font-weight:700;">正确答案：${qObj.options[qObj.answer]}</div>
                  <div class="box-analogy" style="margin-top:8px;">
                    <span class="box-label">💡 1 句话记忆口诀</span>${qObj.hook}
                    <div class="muted" style="margin-top:4px;">${qObj.explain}</div>
                  </div>
                </div>`;
            }).join("")}
      </div>
      <section class="card">
        <h2 style="margin:0 0 8px;font-size:17px;">🏆 我收藏的大题二刷清单（${savedBps.length} 题）</h2>
        ${savedBps.length === 0
          ? `<div class="muted">暂无收藏大题。在各章节的「期末典型大题精练」点击「📌 收藏二刷」即可加入。</div>`
          : savedBps.map(bpKey => {
              const [lid, bidx] = bpKey.split("-").map(Number);
              const lec = lectures.find(l => l.id === lid);
              const bp = lec && lec.bigProblems && lec.bigProblems[bidx];
              if (!bp) return "";
              return `<div class="w-panel" style="margin-bottom:8px;">
                <div class="w-between">
                  <div><strong>第${lec.id}讲 · ${bp.title}</strong> <span class="muted">(${bp.type})</span></div>
                  <div class="w-row">
                    <button class="btn btn-sm btn-primary" data-jump="${lec.id}">前往练习</button>
                    <button class="btn btn-sm" data-del-bp="${bpKey}">移出</button>
                  </div>
                </div>
              </div>`;
            }).join("")}
      </section>
    `;

    const clr = main.querySelector("#clr-mistakes");
    if (clr) clr.onclick = () => { state.mistakes = []; saveState(); renderAll(); };
    main.querySelectorAll("[data-jump]").forEach(b => { b.onclick = () => go(`lecture-${b.dataset.jump}`); });
    main.querySelectorAll("[data-del]").forEach(b => {
      b.onclick = () => {
        state.mistakes = state.mistakes.filter(x => x.key !== b.dataset.del);
        saveState();
        renderAll();
      };
    });
    main.querySelectorAll("[data-del-bp]").forEach(b => {
      b.onclick = () => {
        state.savedBigProblems = (state.savedBigProblems || []).filter(k => k !== b.dataset.delBp);
        saveState();
        renderAll();
      };
    });
  }

  function renderCheatsheet(main) {
    main.innerHTML = `
      <section class="card">
        <h1 style="margin:0 0 6px;font-size:20px;">🚨 康华光第6版 · 考前规范与核心芯片速查卡</h1>
        <p class="muted" style="margin:0;">把平时作业和期末阅卷最容易丢分的符号规范、芯片使能条件、步骤模板浓缩在一页里。</p>
      </section>
      <section class="card">
        <h2 style="margin:0 0 8px;font-size:16px;">1. 教材书写规范与低级失分拦截</h2>
        <div class="grid-2">
          ${rules.notation.map(r => `<div class="w-panel"><strong style="color:var(--primary);">[${r.tag}]</strong> ${r.text}</div>`).join("")}
        </div>
      </section>
      <section class="card">
        <h2 style="margin:0 0 8px;font-size:16px;">2. 🔥 第4章 &amp; 第6章大题评分步骤清单</h2>
        <div class="grid-2">
          <div class="box-core" style="margin:0;"><span class="box-label">第4章 组合逻辑必考</span><ul class="clean-list">${rules.ch4Checklist.map(x => `<li>${x}</li>`).join("")}</ul></div>
          <div class="box-core" style="margin:0;"><span class="box-label">第6章 时序逻辑必考</span><ul class="clean-list">${rules.ch6Checklist.map(x => `<li>${x}</li>`).join("")}</ul></div>
        </div>
      </section>
      <section class="card scroll-x">
        <h2 style="margin:0 0 8px;font-size:16px;">3. 必考中规模集成芯片引脚速查表</h2>
        <table class="data-table">
          <thead><tr><th>型号</th><th>功能定位</th><th>使能/控制铁律</th><th>高频考法</th></tr></thead>
          <tbody>
            <tr><td class="mono"><strong>74HC138</strong></td><td>3-8 译码器</td><td><code>S₁=1, S₂'=0, S₃'=0</code></td><td>低有效输出 Yi' 接与非门实现 Σm</td></tr>
            <tr><td class="mono"><strong>74HC151</strong></td><td>8选1 数据选择器</td><td><code>S'=0</code></td><td>A₂A₁A₀ 接高3位，D₀~D₇ 填 0/1/D/D'</td></tr>
            <tr><td class="mono"><strong>74HC74</strong></td><td>双上升沿 D 触发器</td><td><code>SD', RD'</code> 低有效异步优先</td><td>时钟上升沿采样 D，可接 Q' 做二分频</td></tr>
            <tr><td class="mono"><strong>74HC161</strong></td><td>4位同步二进制计数器</td><td><code>CR'</code> 异步清零 &gt; <code>LD'</code> 同步置数</td><td>清零法译 S<sub>N</sub>；置数法译 S<sub>N-1</sub></td></tr>
            <tr><td class="mono"><strong>74HC194</strong></td><td>4位双向移位寄存器</td><td><code>S₁S₀</code>: 00停 01右 10左 11装数</td><td>接 Q₃ 回 D<sub>SR</sub> 组成环形计数器</td></tr>
            <tr><td class="mono"><strong>555 定时器</strong></td><td>波形产生与整形</td><td>门槛 <code>1/3 Vcc</code> 与 <code>2/3 Vcc</code></td><td>单稳 tw=1.1RC；多谐 T=0.7(R₁+2R₂)C</td></tr>
          </tbody>
        </table>
      </section>
    `;
  }

  function renderLecture(main, lec) {
    const isDone = state.completed.includes(lec.id);
    const badgeCls = lec.level === "core" ? "badge-core" : (lec.level === "extension" ? "badge-ext" : "badge-base");

    main.innerHTML = `
      <section class="card" style="${lec.level === 'core' ? 'border-top:4px solid var(--core);' : ''}">
        <div class="w-between">
          <div class="w-row">
            <span class="badge ${badgeCls}">${lec.badge}</span>
            <span class="muted mono" style="font-size:12px;">${lec.chapter} · 课件 ${lec.ppt}</span>
          </div>
          <button id="lec-done-btn" class="btn btn-sm ${isDone ? 'btn-success' : 'btn-primary'}">${isDone ? "✅ 已标记通关" : "标记本讲已掌握"}</button>
        </div>
        <h1 style="margin:8px 0 6px;font-size:21px;">第${lec.id}讲：${lec.title}</h1>
        <p class="muted" style="margin:0 0 10px;">${lec.summary}</p>
        <div class="box-term" style="margin:0;">
          <span class="box-label">🎯 本讲学习目标</span>
          <ul class="clean-list">${lec.objectives.map(o => `<li>${o}</li>`).join("")}</ul>
        </div>
      </section>

      ${lec.modules.map((m, mi) => `
        <section class="card">
          <h2 style="margin:0 0 10px;font-size:18px;">${m.title}</h2>
          <div class="box-analogy">
            <span class="box-label">💡 零门槛生活类比</span>
            ${m.analogy}
          </div>
          <div class="box-term">
            <span class="box-label">📘 康华光教材标准术语与核心公式</span>
            <ul class="clean-list">${m.concepts.map(c => `<li>${c}</li>`).join("")}</ul>
          </div>
          <div class="box-pitfall">
            <span class="box-label">🚨 作业 / 考试高频踩坑点</span>
            <ul class="clean-list">${m.pitfalls.map(p => `<li>${p}</li>`).join("")}</ul>
          </div>
          ${m.widgetId ? `
            <div class="widget-shell">
              <div class="widget-head">
                <span>⚡ ${m.widgetTitle || "交互演示"}</span>
                <span class="muted" style="font-weight:500;">可点击下方控件动手操作</span>
              </div>
              <div class="widget-body" id="mount-w-${lec.id}-${mi}"></div>
            </div>` : ""}
        </section>`).join("")}

      ${lec.verilogBonus ? `
        <section class="card">
          <details>
            <summary style="cursor:pointer;font-weight:700;">🧩 选修彩蛋：看看这章在 Verilog HDL 里长什么样（点击展开）</summary>
            <div style="margin-top:8px;">${lec.verilogBonus}</div>
          </details>
        </section>` : ""}

      ${lec.bigProblems && lec.bigProblems.length ? `
        <section class="card" style="${lec.level === 'core' ? 'border-color:var(--core);' : ''}">
          <div class="w-between" style="margin-bottom:10px;">
            <h2 style="margin:0;font-size:18px;">🏆 第${lec.id}讲 · 期末典型大题精练（共 ${lec.bigProblems.length} 题）</h2>
            <span class="muted">建议先自己在纸上写，再逐点击破步骤</span>
          </div>
          <div id="big-prob-box"></div>
        </section>` : ""}

      <section class="card">
        <div class="w-between" style="margin-bottom:10px;">
          <h2 style="margin:0;font-size:18px;">📝 第${lec.id}讲过关自测（共 ${lec.quiz.length} 题）</h2>
          <span class="muted">选错会自动存入「📌 错题本」</span>
        </div>
        <div id="quiz-box"></div>
      </section>

      <div class="w-between">
        <button id="lec-prev" class="btn" ${lec.id === 1 ? "disabled" : ""}>← 上一讲</button>
        <button id="lec-next" class="btn btn-primary" ${lec.id === lectures.length ? "disabled" : ""}>下一讲 →</button>
      </div>
    `;

    // Mount widgets directly below each module
    lec.modules.forEach((m, mi) => {
      if (m.widgetId && widgets[m.widgetId]) {
        const target = main.querySelector(`#mount-w-${lec.id}-${mi}`);
        if (target) widgets[m.widgetId](target, widgetHelpers);
      }
    });

    // Render Big Problems (step-by-step progressive reveal)
    if (lec.bigProblems && lec.bigProblems.length) {
      const bpBox = main.querySelector("#big-prob-box");
      const bpState = lec.bigProblems.map(() => ({ hint: false, shown: 0 }));

      function renderBigProblems() {
        const savedList = state.savedBigProblems || [];
        bpBox.innerHTML = lec.bigProblems.map((bp, bi) => {
          const st = bpState[bi];
          const bpKey = `${lec.id}-${bi}`;
          const isSaved = savedList.includes(bpKey);
          const total = bp.steps.length;
          return `
            <div class="big-problem-card ${lec.level === 'core' ? 'is-core-bp' : ''}">
              <div class="w-between">
                <strong style="font-size:15px;">${bp.title}</strong>
                <div class="w-row">
                  <span class="badge ${lec.level === 'core' ? 'badge-core' : 'badge-base'}">${bp.type}</span>
                  <button class="btn btn-sm ${isSaved ? 'btn-warn' : ''}" data-bp-save="${bpKey}">${isSaved ? "★ 已收藏二刷" : "📌 收藏二刷"}</button>
                </div>
              </div>
              <div class="bp-stem">${bp.stem}</div>
              ${bp.diagram ? `<div class="bp-diagram">${bp.diagram}</div>` : ""}
              <div class="w-row">
                <button class="btn btn-sm" data-bp-hint="${bi}">${st.hint ? "隐藏思路提示" : "💡 看思路提示"}</button>
                ${st.shown < total
                  ? `<button class="btn btn-sm btn-primary" data-bp-next="${bi}">👣 ${st.shown === 0 ? "展开第 1 步" : `展开第 ${st.shown + 1} 步`} (${st.shown}/${total})</button>`
                  : ""}
                <button class="btn btn-sm btn-sec" data-bp-all="${bi}">${st.shown >= total ? "🔄 收起重做" : "📖 一键看全解"}</button>
              </div>
              ${st.hint ? `<div class="bp-hint"><strong>💡 解题切入点：</strong>${bp.hint}</div>` : ""}
              ${st.shown > 0 ? `
                <div class="bp-steps">
                  ${bp.steps.slice(0, st.shown).map(s => `
                    <div class="bp-step">
                      <div class="bp-step-title">${s.t}</div>
                      <div>${s.body}</div>
                    </div>`).join("")}
                  ${st.shown >= total && bp.rubric ? `<div class="bp-rubric">${bp.rubric}</div>` : ""}
                </div>` : ""}
            </div>`;
        }).join("");

        bpBox.querySelectorAll("[data-bp-hint]").forEach(b => {
          b.onclick = () => { const i = Number(b.dataset.bpHint); bpState[i].hint = !bpState[i].hint; renderBigProblems(); };
        });
        bpBox.querySelectorAll("[data-bp-next]").forEach(b => {
          b.onclick = () => { const i = Number(b.dataset.bpNext); bpState[i].shown = Math.min(lec.bigProblems[i].steps.length, bpState[i].shown + 1); renderBigProblems(); };
        });
        bpBox.querySelectorAll("[data-bp-all]").forEach(b => {
          b.onclick = () => {
            const i = Number(b.dataset.bpAll);
            const tot = lec.bigProblems[i].steps.length;
            bpState[i].shown = bpState[i].shown >= tot ? 0 : tot;
            renderBigProblems();
          };
        });
        bpBox.querySelectorAll("[data-bp-save]").forEach(b => {
          b.onclick = () => {
            const k = b.dataset.bpSave;
            state.savedBigProblems = state.savedBigProblems || [];
            if (state.savedBigProblems.includes(k)) state.savedBigProblems = state.savedBigProblems.filter(x => x !== k);
            else state.savedBigProblems.push(k);
            saveState();
            renderSidebar();
            renderBigProblems();
          };
        });
      }
      renderBigProblems();
    }

    // Render Quiz
    const qBox = main.querySelector("#quiz-box");
    qBox.innerHTML = lec.quiz.map((qObj, qi) => {
      const key = `${lec.id}-${qi}`;
      const chosen = state.quizAnswers[key];
      const answered = chosen !== undefined;
      return `
        <div class="quiz-item">
          <div class="quiz-q">${qi + 1}. ${qObj.q}</div>
          <div class="quiz-opts">
            ${qObj.options.map((opt, oi) => {
              let cls = "quiz-opt";
              if (answered) {
                if (oi === qObj.answer) cls += " correct";
                else if (oi === chosen) cls += " wrong";
              }
              return `<button class="${cls}" data-qi="${qi}" data-oi="${oi}">${opt}</button>`;
            }).join("")}
          </div>
          ${answered ? `
            <div class="quiz-feedback">
              <strong style="color:${chosen === qObj.answer ? 'var(--success)' : 'var(--danger)'};">
                ${chosen === qObj.answer ? "✅ 回答正确！" : "❌ 答错了（已记入专属错题本）"}
              </strong>
              <div style="margin-top:4px;">${qObj.explain}</div>
              <div style="margin-top:4px;color:var(--primary);font-weight:700;">口诀：${qObj.hook}</div>
            </div>` : ""}
        </div>`;
    }).join("");

    qBox.querySelectorAll(".quiz-opt").forEach(btn => {
      btn.onclick = () => {
        const qi = Number(btn.dataset.qi);
        const oi = Number(btn.dataset.oi);
        const key = `${lec.id}-${qi}`;
        state.quizAnswers[key] = oi;
        const qObj = lec.quiz[qi];
        if (oi !== qObj.answer) {
          const existing = state.mistakes.find(m => m.key === key);
          if (existing) existing.chosen = oi;
          else state.mistakes.push({ key, lecId: lec.id, qIdx: qi, chosen: oi });
        } else {
          state.mistakes = state.mistakes.filter(m => m.key !== key);
        }
        // Auto-mark complete if all quiz questions in this lecture are answered correctly
        const allOk = lec.quiz.every((qq, idx) => state.quizAnswers[`${lec.id}-${idx}`] === qq.answer);
        if (allOk && !state.completed.includes(lec.id)) state.completed.push(lec.id);
        saveState();
        renderSidebar();
        renderLecture(main, lec);
      };
    });

    main.querySelector("#lec-done-btn").onclick = () => {
      if (state.completed.includes(lec.id)) state.completed = state.completed.filter(id => id !== lec.id);
      else state.completed.push(lec.id);
      saveState();
      renderAll();
    };
    main.querySelector("#lec-prev").onclick = () => { if (lec.id > 1) go(`lecture-${lec.id - 1}`); };
    main.querySelector("#lec-next").onclick = () => { if (lec.id < lectures.length) go(`lecture-${lec.id + 1}`); };
  }

  function updateMobileFooter(route) {
    const m = /^lecture-(\d+)$/.exec(route);
    const prevBtn = document.getElementById("footer-prev");
    const nextBtn = document.getElementById("footer-next");
    if (!m) {
      prevBtn.disabled = true;
      nextBtn.textContent = "开始学习 →";
      nextBtn.disabled = false;
      nextBtn.onclick = () => go("lecture-1");
    } else {
      const id = Number(m[1]);
      prevBtn.disabled = id <= 1;
      prevBtn.onclick = () => go(`lecture-${id - 1}`);
      nextBtn.disabled = id >= lectures.length;
      nextBtn.textContent = id >= lectures.length ? "已到末讲" : "下一讲 →";
      nextBtn.onclick = () => go(`lecture-${id + 1}`);
    }
  }

  function renderSprintPage(main) {
    if (!sprint) {
      main.innerHTML = `<section class="card">冲刺包数据未加载。</section>`;
      return;
    }
    const doneIds = state.sprintDone || [];
    const mockState = sprint.mockExam.map(() => ({ hint: false, shown: 0 }));

    function paint() {
      const doneNow = (state.sprintDone || []).length;
      main.innerHTML = `
        <section class="sprint-banner">
          <div class="w-between">
            <div>
              <span class="badge badge-ext">🎯 周四考前专项冲刺</span>
              <h1 style="margin:6px 0 4px;font-size:21px;">${sprint.title}</h1>
              <p class="muted" style="margin:0;font-size:13px;">${sprint.subtitle}</p>
            </div>
            <div class="w-row">
              <a class="btn btn-primary" href="exam-cheatsheet.pdf" target="_blank" download="数电考前小题记背点_地大期末版.pdf">📄 打开 / 下载 A4 小题记背 PDF</a>
              <span class="badge badge-done">押题已掌握 ${doneNow} / ${sprint.mockExam.length} 题</span>
            </div>
          </div>
        </section>

        <div class="sprint-tabs">
          <button class="sprint-tab ${sprintTab === 'scope' ? 'active' : ''}" data-spt="scope">📋 考纲红线与减负</button>
          <button class="sprint-tab ${sprintTab === 'exp' ? 'active' : ''}" data-spt="exp">🔬 Ch4 扩展动画</button>
          <button class="sprint-tab ${sprintTab === 'tpl' ? 'active' : ''}" data-spt="tpl">📝 Ch6 满分板书</button>
          <button class="sprint-tab ${sprintTab === 'mock' ? 'active' : ''}" data-spt="mock">🏆 100分全真押题卷</button>
        </div>

        <div id="sprint-body"></div>
      `;

      main.querySelectorAll("[data-spt]").forEach(b => {
        b.onclick = () => { sprintTab = b.dataset.spt; paint(); };
      });

      const body = main.querySelector("#sprint-body");
      if (sprintTab === "scope") {
        body.innerHTML = `
          <div class="grid-2">
            <section class="card" style="border-left:4px solid var(--core);">
              <h2 style="margin:0 0 8px;font-size:17px;">🔥 老师划重点 &amp; 阅卷红线</h2>
              <ul class="clean-list">${sprint.scope.mustDo.map(x => `<li>${x}</li>`).join("")}</ul>
            </section>
            <section class="card" style="border-left:4px solid var(--success);">
              <h2 style="margin:0 0 8px;font-size:17px;">✂️ 战略大减负（彻底不用看！）</h2>
              <ul class="clean-list">${sprint.scope.skipList.map(x => `<li>${x}</li>`).join("")}</ul>
            </section>
          </div>
          <section class="card" style="margin-top:14px;">
            <h2 style="margin:0 0 10px;font-size:17px;">✅ 周四必考核心知识点对账表</h2>
            <div class="scroll-x">
              <table class="data-table" style="text-align:left;">
                <thead><tr><th style="width:150px;">核心模块</th><th>老师录音点名必会内容</th></tr></thead>
                <tbody>
                  ${sprint.scope.checklist.map(r => `<tr><td style="font-weight:700;text-align:left;">${r.area}</td><td style="text-align:left;">${r.items}</td></tr>`).join("")}
                </tbody>
              </table>
            </div>
          </section>`;
      } else if (sprintTab === "exp") {
        body.innerHTML = `
          <section class="card">
            <h2 style="margin:0 0 6px;font-size:17px;">🔬 Ch4 三大老师点名扩展缺口 · 实时芯片连线实验室</h2>
            <p class="muted" style="margin:0 0 10px;">涵盖 74HC138 扩 4-16 &amp; 改 1-8 数据分配器、74HC151 字/位扩展、74HC85 串联 40ns vs 并联 20ns。</p>
            <div class="widget-shell">
              <div class="widget-head"><span>⚡ 交互扩展仿真台</span><span class="muted">切换顶部标签与电平开关</span></div>
              <div class="widget-body" id="mount-sprint-exp"></div>
            </div>
          </section>`;
        if (widgets["w-sprint-ch4-exp"]) {
          widgets["w-sprint-ch4-exp"](body.querySelector("#mount-sprint-exp"), widgetHelpers);
        }
      } else if (sprintTab === "tpl") {
        body.innerHTML = sprint.ch6Templates.map(t => `
          <section class="card" style="border-left:4px solid var(--primary);margin-bottom:14px;">
            <div class="w-between" style="margin-bottom:8px;">
              <h2 style="margin:0;font-size:16px;">${t.title}</h2>
              <span class="badge badge-base">${t.badge}</span>
            </div>
            <ul class="clean-list">${t.steps.map(s => `<li>${s}</li>`).join("")}</ul>
          </section>`).join("");
      } else {
        body.innerHTML = `<section class="card"><div class="w-between" style="margin-bottom:10px;"><h2 style="margin:0;font-size:17px;">🏆 2026 周四数电 100 分全真押题卷（7 大题）</h2><span class="muted">建议先在纸上写完过程，再逐步核对采分点</span></div><div id="mock-list"></div></section>`;
        const listEl = body.querySelector("#mock-list");
        function renderMock() {
          const saved = state.sprintDone || [];
          listEl.innerHTML = sprint.mockExam.map((q, qi) => {
            const st = mockState[qi];
            const isOk = saved.includes(q.id);
            const tot = q.steps.length;
            return `
              <div class="big-problem-card is-core-bp">
                <div class="w-between">
                  <strong style="font-size:15px;">${q.title}</strong>
                  <span class="badge badge-core">${q.tag}</span>
                </div>
                <div class="bp-stem">${q.stem}</div>
                <div class="w-row" style="margin-top:8px;">
                  <button class="btn btn-sm" data-mk-hint="${qi}">${st.hint ? "隐藏提示" : "💡 提示"}</button>
                  <button class="btn btn-sm btn-primary" data-mk-next="${qi}" ${st.shown >= tot ? "disabled" : ""}>下一步采分步骤 (${st.shown}/${tot})</button>
                  <button class="btn btn-sm" data-mk-all="${qi}">${st.shown >= tot ? "收起解析" : "展开全部满分过程"}</button>
                  <button class="btn btn-sm ${isOk ? 'btn-success' : 'btn-sec'}" data-mk-done="${q.id}">${isOk ? "✅ 已掌握" : "标为已掌握"}</button>
                </div>
                ${st.hint ? `<div class="bp-hint"><strong>💡 思路提示：</strong>${q.hint}</div>` : ""}
                ${st.shown > 0 ? `
                  <div class="bp-steps">
                    ${q.steps.slice(0, st.shown).map(s => `<div class="bp-step"><div class="bp-step-title">${s.t}</div><div>${s.body}</div></div>`).join("")}
                    ${st.shown >= tot && q.rubric ? `<div class="bp-rubric"><strong>🎯 阅卷采分点：</strong>${q.rubric}</div>` : ""}
                  </div>` : ""}
              </div>`;
          }).join("");

          listEl.querySelectorAll("[data-mk-hint]").forEach(b => {
            b.onclick = () => { const i = Number(b.dataset.mkHint); mockState[i].hint = !mockState[i].hint; renderMock(); };
          });
          listEl.querySelectorAll("[data-mk-next]").forEach(b => {
            b.onclick = () => { const i = Number(b.dataset.mkNext); mockState[i].shown = Math.min(sprint.mockExam[i].steps.length, mockState[i].shown + 1); renderMock(); };
          });
          listEl.querySelectorAll("[data-mk-all]").forEach(b => {
            b.onclick = () => { const i = Number(b.dataset.mkAll); const tot = sprint.mockExam[i].steps.length; mockState[i].shown = mockState[i].shown >= tot ? 0 : tot; renderMock(); };
          });
          listEl.querySelectorAll("[data-mk-done]").forEach(b => {
            b.onclick = () => {
              const id = b.dataset.mkDone;
              state.sprintDone = state.sprintDone || [];
              if (state.sprintDone.includes(id)) state.sprintDone = state.sprintDone.filter(x => x !== id);
              else state.sprintDone.push(id);
              saveState();
              renderMock();
              const badge = main.querySelector(".sprint-banner .badge-done");
              if (badge) badge.textContent = `押题已掌握 ${state.sprintDone.length} / ${sprint.mockExam.length} 题`;
            };
          });
        }
        renderMock();
      }
    }
    paint();
  }

  function renderAll() {
    clearAllTimers();
    const route = currentRoute();
    renderSidebar();
    updateMobileFooter(route);
    const main = document.getElementById("main-content");
    const m = /^lecture-(\d+)$/.exec(route);
    if (m) {
      const lec = lectures.find(l => l.id === Number(m[1])) || lectures[0];
      renderLecture(main, lec);
    } else if (route === "sprint") {
      renderSprintPage(main);
    } else if (route === "core") {
      renderCorePage(main);
    } else if (route === "mistakes") {
      renderMistakes(main);
    } else if (route === "cheatsheet") {
      renderCheatsheet(main);
    } else {
      renderOverview(main);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // Global event bindings
  document.getElementById("theme-toggle").onclick = () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  };
  document.getElementById("menu-toggle").onclick = () => openDrawer(true);
  document.getElementById("footer-toc").onclick = () => openDrawer(true);
  document.getElementById("drawer-backdrop").onclick = () => openDrawer(false);
  document.addEventListener("keydown", e => { if (e.key === "Escape") openDrawer(false); });

  document.querySelectorAll(".nav-pill").forEach(p => {
    p.onclick = () => { openDrawer(false); go(p.dataset.route); };
  });
  document.querySelectorAll(".filter-btn").forEach(b => {
    b.onclick = () => { filterMode = b.dataset.filter; renderSidebar(); };
  });
  document.getElementById("lecture-search").oninput = e => {
    searchQuery = e.target.value;
    renderSidebar();
  };

  window.addEventListener("hashchange", renderAll);
  applyTheme();
  renderAll();
})();
