(function () {
  const THEME_KEY = "cv_study_theme";
  const PROG_KEY = "cv_study_progress_v1";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.textContent = theme === "dark" ? "☀️ الوضع الفاتح" : "🌙 الوضع الداكن";
    }
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "dark";
    applyTheme(saved);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "dark";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }
  }

  function getProgress() {
    try {
      return JSON.parse(localStorage.getItem(PROG_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function setSessionDone(sessionId, done) {
    const p = getProgress();
    p[sessionId] = !!done;
    localStorage.setItem(PROG_KEY, JSON.stringify(p));
    renderProgressUI();
  }

  function renderProgressUI() {
    const p = getProgress();
    const activeIds = ["s1", "s2", "s3", "s4", "s6"];
    const total = activeIds.length;
    let count = 0;
    for (const id of activeIds) {
      if (p[id]) count++;
      const badge = document.querySelector(`[data-session-badge="${id}"]`);
      if (badge) {
        badge.textContent = p[id] ? "✅ مكتمل" : "⏳ قيد الدراسة";
      }
    }
    const bar = document.getElementById("overall-progress-fill");
    const txt = document.getElementById("overall-progress-text");
    if (bar) bar.style.width = Math.round((count / total) * 100) + "%";
    if (txt) txt.textContent = `${count} / ${total} جلسات مكتملة (${Math.round((count / total) * 100)}%)`;

    const toggleBtn = document.getElementById("session-complete-btn");
    if (toggleBtn) {
      const sid = toggleBtn.dataset.session;
      const isDone = !!p[sid];
      toggleBtn.textContent = isDone ? "✅ تم إنهاء الجلسة (اضغط للإلغاء)" : "⬜ تحديد الجلسة كمكتملة";
      toggleBtn.classList.toggle("btn-success", isDone);
    }
  }

  function initCopyButtons() {
    document.querySelectorAll(".code-block").forEach((block) => {
      const btn = block.querySelector(".copy-btn");
      const pre = block.querySelector("pre");
      if (!btn || !pre) return;
      btn.addEventListener("click", () => {
        navigator.clipboard.writeText(pre.innerText).then(() => {
          const old = btn.textContent;
          btn.textContent = "Copied!";
          setTimeout(() => (btn.textContent = old), 1400);
        });
      });
    });
  }

  window.initMCQ = function (containerId, questions) {
    const root = document.getElementById(containerId);
    if (!root) return;
    let score = 0;
    const answered = new Set();

    const header = document.createElement("div");
    header.className = "callout";
    header.innerHTML = `<span class="callout-title">النتيجة الحالية: <span id="${containerId}-score">0</span> / ${questions.length}</span>`;
    root.appendChild(header);

    questions.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "mcq-item";
      card.innerHTML = `
        <div class="mcq-q">${idx + 1}. ${item.q}</div>
        <div class="mcq-options"></div>
        <div class="mcq-exp"></div>
      `;
      const optsDiv = card.querySelector(".mcq-options");
      const expDiv = card.querySelector(".mcq-exp");

      item.options.forEach((optText, oIdx) => {
        const btn = document.createElement("button");
        btn.className = "mcq-opt";
        btn.type = "button";
        btn.innerHTML = optText;
        btn.addEventListener("click", () => {
          if (answered.has(idx)) return;
          answered.add(idx);
          const allBtns = optsDiv.querySelectorAll("button");
          allBtns.forEach((b, bIdx) => {
            b.disabled = true;
            if (bIdx === item.answer) b.classList.add("is-correct");
          });
          if (oIdx === item.answer) {
            score++;
            expDiv.innerHTML = `<strong>✅ إجابة صحيحة!</strong><br>${item.explain}`;
          } else {
            btn.classList.add("is-wrong");
            expDiv.innerHTML = `<strong>❌ إجابة غير صحيحة.</strong><br>${item.explain}`;
          }
          expDiv.classList.add("show");
          const scoreEl = document.getElementById(`${containerId}-score`);
          if (scoreEl) scoreEl.textContent = String(score);
        });
        optsDiv.appendChild(btn);
      });

      root.appendChild(card);
    });
  };

  window.initCodeFill = function (containerId) {
    const root = document.getElementById(containerId);
    if (!root) return;
    const checkBtn = root.querySelector(".check-fill-btn");
    const revealBtn = root.querySelector(".reveal-fill-btn");
    const resetBtn = root.querySelector(".reset-fill-btn");
    const solBox = root.querySelector(".solution-box");
    const statusEl = root.querySelector(".fill-status");
    const inputs = root.querySelectorAll(".blank-input");

    if (checkBtn) {
      checkBtn.addEventListener("click", () => {
        let ok = 0;
        inputs.forEach((inp) => {
          const expected = (inp.dataset.answer || "").split("|").map((s) => s.trim());
          const val = inp.value.trim();
          inp.classList.remove("correct", "wrong");
          if (expected.includes(val)) {
            inp.classList.add("correct");
            ok++;
          } else {
            inp.classList.add("wrong");
          }
        });
        if (statusEl) {
          statusEl.textContent = `النتيجة: ${ok} من ${inputs.length} فراغات صحيحة.`;
        }
      });
    }

    if (revealBtn && solBox) {
      revealBtn.addEventListener("click", () => {
        solBox.classList.toggle("open");
        inputs.forEach((inp) => {
          const primary = (inp.dataset.answer || "").split("|")[0].trim();
          inp.value = primary;
          inp.classList.remove("wrong");
          inp.classList.add("correct");
        });
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        inputs.forEach((inp) => {
          inp.value = "";
          inp.classList.remove("correct", "wrong");
        });
        if (solBox) solBox.classList.remove("open");
        if (statusEl) statusEl.textContent = "";
      });
    }
  };

  window.initFlashcards = function (containerId, cards) {
    const root = document.getElementById(containerId);
    if (!root || !cards.length) return;
    let idx = 0;
    let flipped = false;

    root.innerHTML = `
      <div class="flashcard-wrap">
        <div class="flashcard" tabindex="0">
          <span class="flashcard-tag"></span>
          <div class="flashcard-body" style="font-size:1.08rem;font-weight:600;"></div>
          <small style="color:var(--text-muted)">اضغط على البطاقة لقلبها</small>
        </div>
        <div class="flashcard-nav">
          <button type="button" class="btn fc-prev">◀ السابق</button>
          <span class="fc-counter" style="align-self:center;font-size:0.9rem;"></span>
          <button type="button" class="btn fc-next">التالي ▶</button>
          <button type="button" class="btn fc-shuffle">🔀 خلط</button>
        </div>
      </div>
    `;

    const cardEl = root.querySelector(".flashcard");
    const tagEl = root.querySelector(".flashcard-tag");
    const bodyEl = root.querySelector(".flashcard-body");
    const counterEl = root.querySelector(".fc-counter");

    function render() {
      const c = cards[idx];
      tagEl.textContent = flipped ? "الإجابة / الشرح" : `مصطلح / سؤال (${c.tag || "مفهوم"})`;
      bodyEl.innerHTML = flipped ? c.back : c.front;
      counterEl.textContent = `${idx + 1} / ${cards.length}`;
    }

    cardEl.addEventListener("click", () => {
      flipped = !flipped;
      render();
    });
    root.querySelector(".fc-prev").addEventListener("click", () => {
      idx = (idx - 1 + cards.length) % cards.length;
      flipped = false;
      render();
    });
    root.querySelector(".fc-next").addEventListener("click", () => {
      idx = (idx + 1) % cards.length;
      flipped = false;
      render();
    });
    root.querySelector(".fc-shuffle").addEventListener("click", () => {
      for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
      }
      idx = 0;
      flipped = false;
      render();
    });

    render();
  };

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initCopyButtons();
    renderProgressUI();

    const toggleBtn = document.getElementById("session-complete-btn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const sid = toggleBtn.dataset.session;
        const p = getProgress();
        setSessionDone(sid, !p[sid]);
      });
    }
  });
})();
