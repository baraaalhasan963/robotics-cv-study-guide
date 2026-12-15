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

  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  window.initMCQ = function (containerId, questions, config = {}) {
    const root = document.getElementById(containerId);
    if (!root) return;
    root.innerHTML = "";

    const work = questions.map((item, origIdx) => {
      const tagged = item.options.map((txt, idx) => ({ txt, isRight: idx === item.answer }));
      shuffleArray(tagged);
      return {
        origIdx,
        q: item.q,
        options: tagged.map((t) => t.txt),
        answer: tagged.findIndex((t) => t.isRight),
        explain: item.explain
      };
    });

    if (config.shuffleQuestions) {
      shuffleArray(work);
    }

    let score = 0;
    const answered = new Map();
    const pageSize = config.pageSize || work.length;
    let currentPage = 0;
    const totalPages = Math.ceil(work.length / pageSize);

    const header = document.createElement("div");
    header.className = "callout";
    header.style.display = "flex";
    header.style.justifyContent = "space-between";
    header.style.alignItems = "center";
    header.style.flexWrap = "wrap";
    header.style.gap = "0.5rem";
    header.innerHTML = `
      <span class="callout-title" style="margin:0;">النتيجة: <span id="${containerId}-score">0</span> / ${work.length} (<span id="${containerId}-answered">0</span> مُجاب)</span>
      <button type="button" class="btn" id="${containerId}-reshuffle">🔀 إعادة خلط الأسئلة والخيارات</button>
    `;
    root.appendChild(header);

    const listWrap = document.createElement("div");
    root.appendChild(listWrap);

    const pager = document.createElement("div");
    pager.style.display = totalPages > 1 ? "flex" : "none";
    pager.style.justifyContent = "center";
    pager.style.gap = "0.5rem";
    pager.style.flexWrap = "wrap";
    pager.style.marginTop = "1rem";
    root.appendChild(pager);

    function renderPage() {
      listWrap.innerHTML = "";
      const start = currentPage * pageSize;
      const end = Math.min(start + pageSize, work.length);

      for (let idx = start; idx < end; idx++) {
        const item = work[idx];
        const card = document.createElement("div");
        card.className = "mcq-item";
        card.innerHTML = `
          <div class="mcq-q">${idx + 1}. ${item.q}</div>
          <div class="mcq-options"></div>
          <div class="mcq-exp"></div>
        `;
        const optsDiv = card.querySelector(".mcq-options");
        const expDiv = card.querySelector(".mcq-exp");
        const prevChoice = answered.get(idx);

        item.options.forEach((optText, oIdx) => {
          const btn = document.createElement("button");
          btn.className = "mcq-opt";
          btn.type = "button";
          btn.innerHTML = optText;
          if (prevChoice !== undefined) {
            btn.disabled = true;
            if (oIdx === item.answer) btn.classList.add("is-correct");
            else if (oIdx === prevChoice) btn.classList.add("is-wrong");
          }
          btn.addEventListener("click", () => {
            if (answered.has(idx)) return;
            answered.set(idx, oIdx);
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
              expDiv.innerHTML = `<strong>❌ إجابة خاطئة.</strong><br>${item.explain}`;
            }
            expDiv.classList.add("show");
            document.getElementById(`${containerId}-score`).textContent = String(score);
            document.getElementById(`${containerId}-answered`).textContent = String(answered.size);
          });
          optsDiv.appendChild(btn);
        });

        if (prevChoice !== undefined) {
          expDiv.innerHTML = (prevChoice === item.answer ? "<strong>✅ إجابة صحيحة!</strong><br>" : "<strong>❌ إجابة خاطئة.</strong><br>") + item.explain;
          expDiv.classList.add("show");
        }
        listWrap.appendChild(card);
      }

      if (totalPages > 1) {
        pager.innerHTML = "";
        for (let p = 0; p < totalPages; p++) {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "btn" + (p === currentPage ? " btn-primary" : "");
          b.textContent = `${p * pageSize + 1}–${Math.min((p + 1) * pageSize, work.length)}`;
          b.addEventListener("click", () => {
            currentPage = p;
            renderPage();
            root.scrollIntoView({ behavior: "smooth", block: "start" });
          });
          pager.appendChild(b);
        }
      }
    }

    document.getElementById(`${containerId}-reshuffle`).addEventListener("click", () => {
      window.initMCQ(containerId, questions, config);
    });

    renderPage();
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

  function highlightTextNode(node) {
    const text = node.nodeValue;
    if (!text || !text.trim()) return;
    const tokenRe = /(#.*$)|([rfbRFB]?(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'))|\b(from|import|as|def|class|return|if|elif|else|for|in|while|with|try|except|and|or|not|is|None|True|False|lambda|pass|break|continue|del)\b|\b(print|len|range|enumerate|zip|int|float|str|list|dict|set|tuple|super|max|min|sum|sorted|abs|np|plt|cv2|torch|nn|optim|transforms|filters|util|color|exposure|data|mp|measure|transform|draw|os)\b|\b(\d+(?:\.\d+)?)\b|\b([a-zA-Z_]\w*)(?=\s*\()|(%%?\w+|@\w+)/gm;

    const frag = document.createDocumentFragment();
    let lastIdx = 0;
    let match;
    while ((match = tokenRe.exec(text)) !== null) {
      if (match.index > lastIdx) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
      }
      const span = document.createElement("span");
      if (match[1]) span.className = "tok-cmt";
      else if (match[2]) span.className = "tok-str";
      else if (match[3]) span.className = "tok-kw";
      else if (match[4]) span.className = "tok-lib";
      else if (match[5]) span.className = "tok-num";
      else if (match[6]) span.className = "tok-fn";
      else if (match[7]) span.className = "tok-dec";
      span.textContent = match[0];
      frag.appendChild(span);
      lastIdx = tokenRe.lastIndex;
    }
    if (lastIdx < text.length) {
      frag.appendChild(document.createTextNode(text.slice(lastIdx)));
    }
    node.parentNode.replaceChild(frag, node);
  }

  function initSyntaxHighlight() {
    document.querySelectorAll(".code-block pre code").forEach((codeEl) => {
      const textNodes = [];
      const walker = document.createTreeWalker(codeEl, NodeFilter.SHOW_TEXT, null);
      let n;
      while ((n = walker.nextNode())) {
        textNodes.push(n);
      }
      textNodes.forEach(highlightTextNode);
    });
  }

  function initSiteComments() {
    const main = document.querySelector("main");
    if (!main) return;
    const COMMENTS_KEY = "cv_site_comments_v1";
    const pageId = location.pathname.split("/").pop() || "index.html";
    const pageTitle = document.title.split("—")[0].trim();

    function loadComments() {
      try { return JSON.parse(localStorage.getItem(COMMENTS_KEY) || "[]"); }
      catch { return []; }
    }
    function saveComments(arr) {
      localStorage.setItem(COMMENTS_KEY, JSON.stringify(arr));
    }

    const sec = document.createElement("section");
    sec.id = "site-comments";
    sec.className = "card comments-section";
    sec.innerHTML = `
      <h2>💬 التعليقات والملاحظات (على مستوى الموقع)</h2>
      <p style="color:var(--text-muted); font-size:0.92rem;">أضف تعليقك أو ملاحظتك الدراسية أو سؤالك هنا؛ تُحفظ التعليقات تلقائياً ويمكنك استعراضها عبر جميع صفحات الموقع أو تصديرها.</p>
      <form class="comment-form">
        <input type="text" id="cmt-author" placeholder="الاسم (اختياري، مثلاً: طالب)" />
        <textarea id="cmt-text" placeholder="اكتب تعليقك أو ملاحظتك حول هذه الجلسة..." required></textarea>
        <div style="display:flex; gap:0.6rem; flex-wrap:wrap; align-items:center;">
          <button type="submit" class="btn btn-primary">إضافة تعليق</button>
          <button type="button" id="cmt-scope-btn" class="btn">عرض: تعليقات هذه الصفحة</button>
          <button type="button" id="cmt-export-btn" class="btn">⬇ تصدير الملاحظات (TXT)</button>
        </div>
      </form>
      <div class="comment-list" id="cmt-list"></div>
    `;
    main.appendChild(sec);

    let showAll = false;
    const listEl = sec.querySelector("#cmt-list");
    const scopeBtn = sec.querySelector("#cmt-scope-btn");

    function render() {
      const all = loadComments();
      const items = showAll ? all : all.filter((c) => c.pageId === pageId);
      if (!items.length) {
        listEl.innerHTML = `<p style="color:var(--text-muted);">لا توجد تعليقات بعد ${showAll ? "في الموقع" : "في هذه الصفحة"}.</p>`;
        return;
      }
      listEl.innerHTML = "";
      items.slice().reverse().forEach((c) => {
        const div = document.createElement("div");
        div.className = "comment-item";
        const meta = document.createElement("div");
        meta.className = "comment-meta";
        const info = document.createElement("span");
        info.textContent = `${c.author || "طالب"} • ${c.pageTitle} • ${c.date}`;
        const del = document.createElement("button");
        del.className = "comment-del";
        del.type = "button";
        del.textContent = "حذف";
        del.addEventListener("click", () => {
          saveComments(loadComments().filter((x) => x.id !== c.id));
          render();
        });
        meta.appendChild(info);
        meta.appendChild(del);

        const body = document.createElement("div");
        body.style.whiteSpace = "pre-wrap";
        body.textContent = c.text;

        div.appendChild(meta);
        div.appendChild(body);
        listEl.appendChild(div);
      });
    }

    sec.querySelector(".comment-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const author = sec.querySelector("#cmt-author").value.trim();
      const text = sec.querySelector("#cmt-text").value.trim();
      if (!text) return;
      const all = loadComments();
      all.push({
        id: Date.now() + "-" + Math.random().toString(36).slice(2, 6),
        pageId,
        pageTitle,
        author: author || "طالب",
        text,
        date: new Date().toLocaleString("ar-SY")
      });
      saveComments(all);
      sec.querySelector("#cmt-text").value = "";
      render();
    });

    scopeBtn.addEventListener("click", () => {
      showAll = !showAll;
      scopeBtn.textContent = showAll ? "عرض: كل تعليقات الموقع" : "عرض: تعليقات هذه الصفحة";
      render();
    });

    sec.querySelector("#cmt-export-btn").addEventListener("click", () => {
      const all = loadComments();
      const txt = all.map((c) => `[${c.date}] (${c.pageTitle}) ${c.author}:\n${c.text}\n---`).join("\n\n");
      const blob = new Blob([txt || "لا توجد تعليقات."], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "study_guide_comments.txt";
      a.click();
    });

    render();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initSyntaxHighlight();
    initCopyButtons();
    renderProgressUI();
    initSiteComments();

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
