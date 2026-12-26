// ========================================
// SUMMARY.JS - الملخصات التفاعلية (خطاطات)
// المحتوى في js/lessons.js
// ========================================
const sumCtx = { id: null, idx: 0, celebrate: false };

function sEsc(s) { return sanitizeHTML(s == null ? '' : String(s)); }
function sFmt(s) { return sEsc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>'); }

// ---------- حفظ التقدم ----------
function loadLearn() {
    try {
        const l = JSON.parse(localStorage.getItem('heptaLearn') || 'null');
        if (l && l.lessons) { l.streak = l.streak || { last: '', n: 0 }; return l; }
    } catch (e) {}
    return { lessons: {}, xp: 0, streak: { last: '', n: 0 }, last: null };
}
function saveLearn(l) {
    localStorage.setItem('heptaLearn', JSON.stringify(l));
    if (typeof schedulePush === 'function') schedulePush();
}
function localDay(back) {
    const d = new Date(Date.now() - (back || 0) * 86400000);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function bumpStreak(l) {
    const t = localDay(0);
    if (l.streak.last === t) return;
    l.streak.n = (l.streak.last === localDay(1)) ? (l.streak.n || 0) + 1 : 1;
    l.streak.last = t;
}
function touchStreak() {
    const l = loadLearn(), before = l.streak.last;
    bumpStreak(l);
    if (l.streak.last !== before) saveLearn(l);
}
function lessonRec(l, id) {
    if (!l.lessons[id]) l.lessons[id] = { done: [], checks: {} };
    if (!l.lessons[id].checks) l.lessons[id].checks = {};
    return l.lessons[id];
}
function sumToast(text) {
    let t = document.getElementById('sumToast');
    if (!t) { t = document.createElement('div'); t.id = 'sumToast'; document.body.appendChild(t); }
    t.textContent = text;
    t.classList.add('show');
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove('show'), 1400);
}

// ---------- فتح الدرس ----------
function openSummary(id, idx) {
    const L = LESSONS[id];
    if (!L) return;
    const rec = (loadLearn().lessons[id]) || { done: [] };
    sumCtx.id = id;
    sumCtx.celebrate = false;
    if (typeof idx === 'number') sumCtx.idx = idx;
    else { const next = L.paragraphs.findIndex((p, i) => !rec.done.includes(i)); sumCtx.idx = next < 0 ? 0 : next; }
    trackActivity('Résumés', L.fr, 'Consulté');
    renderSummary();
    navigateTo('summaryPage');
}

function gotoParagraph(i) {
    sumCtx.idx = i;
    sumCtx.celebrate = false;
    renderSummary();
    window.scrollTo(0, 0);
}

// ---------- العرض ----------
function renderSummary() {
    const L = LESSONS[sumCtx.id];
    const learn = loadLearn();
    const done = (learn.lessons[sumCtx.id] || {}).done || [];
    const p = L.paragraphs[sumCtx.idx];
    const total = L.paragraphs.length;
    const chips = L.paragraphs.map((q, i) =>
        `<button class="sum-chip${i === sumCtx.idx ? ' active' : ''}${done.includes(i) ? ' done' : ''}" onclick="gotoParagraph(${i})" title="${sEsc(q.fr)}">${done.includes(i) ? '✓' : i + 1}</button>`).join('');
    const banner = sumCtx.celebrate
        ? `<div class="sum-celebrate">🎉 أتممت الدرس! حصلت على +30 نقطة<br><button class="btn btn-primary" onclick="backFrom('dashboard')" style="margin-top:12px;padding:10px 24px;">العودة إلى الوحدة واختبر نفسك ✍️</button></div>` : '';
    const isDone = done.includes(sumCtx.idx);
    document.getElementById('summaryBody').innerHTML = `
        <div class="sum-head" style="--c:${L.color}">
            <div class="sum-icon">${L.icon}</div>
            <div><h2>${sEsc(L.fr)}</h2><p>${sEsc(L.ar)}</p></div>
        </div>
        <div class="sum-progress"><div style="width:${Math.round(done.length / total * 100)}%"></div></div>
        <div class="sum-meta">${done.length} / ${total} فقرات مكتملة • ⭐ ${learn.xp || 0} نقطة</div>
        ${banner}
        <div class="sum-chips">${chips}</div>
        <div class="sum-par">
            <h3>${sEsc(p.fr)}</h3><p class="sum-ar">${sEsc(p.ar)}</p>
            ${p.blocks.map((b, i) => renderBlock(b, i)).join('')}
        </div>
        <button class="btn ${isDone ? 'btn-ghost' : 'btn-primary'}" id="sumFinish" onclick="finishParagraph()" style="width:100%;margin:6px 0 14px;">${isDone ? '✓ فقرة مكتملة' : '✅ أنهيت هذه الفقرة (+10 نقاط)'}</button>
        <div class="sum-nav">
            <button class="btn btn-ghost" onclick="gotoParagraph(${sumCtx.idx - 1})" ${sumCtx.idx === 0 ? 'disabled' : ''}>→ السابق</button>
            <button class="btn btn-ghost" onclick="gotoParagraph(${sumCtx.idx + 1})" ${sumCtx.idx === total - 1 ? 'disabled' : ''}>التالي ←</button>
        </div>`;
}

function blockTitle(b) { return b.title ? `<div class="sum-block-title">${sEsc(b.title)}</div>` : ''; }

function renderBlock(b, bi) {
    const L = LESSONS[sumCtx.id];
    switch (b.type) {
        case 'points':
            return `<div class="sum-block">${blockTitle(b)}<ul class="sum-points">${b.items.map(t => `<li>${sFmt(t)}</li>`).join('')}</ul></div>`;
        case 'map':
            return `<div class="sum-block">${blockTitle(b)}
                <div class="sum-root">${b.root.icon || ''} ${sEsc(b.root.fr)}<small>${sEsc(b.root.ar || '')}</small></div>
                <div class="sum-hint">👆 اضغط على كل فرع لتكتشف تفاصيله</div>
                <div class="sum-branches">${b.branches.map(br => `
                    <div class="sum-branch" onclick="this.classList.toggle('open')" style="--c:${br.color || L.color}">
                        <div class="sum-branch-h"><span class="sum-bi">${br.icon || '•'}</span><div><b>${sEsc(br.fr)}</b><small>${sEsc(br.ar || '')}</small></div><i>▾</i></div>
                        <div class="sum-branch-b">${br.note ? `<p>${sFmt(br.note)}</p>` : ''}${(br.children || []).map(c => `
                            <div class="sum-leaf"><b>${sEsc(c.fr)}</b>${c.ar ? `<small>${sEsc(c.ar)}</small>` : ''}${c.note ? `<p>${sFmt(c.note)}</p>` : ''}</div>`).join('')}</div>
                    </div>`).join('')}</div></div>`;
        case 'flow':
            return `<div class="sum-block">${blockTitle(b)}
                <div class="sum-flow" id="flow-${bi}">${b.steps.map((s, j) => `
                    <div class="sum-step" onclick="this.classList.toggle('open')">
                        <div class="sum-step-n">${j + 1}</div>
                        <div class="sum-step-t"><b>${s.icon || ''} ${sEsc(s.fr)}</b>${s.ar ? `<small>${sEsc(s.ar)}</small>` : ''}<p>${sFmt(s.note || '')}</p></div>
                    </div>${j < b.steps.length - 1 ? '<div class="sum-arrow">⬇</div>' : ''}`).join('')}</div>
                <button class="sum-btn" onclick="playFlow(${bi})">▶ شغّل المسار خطوة بخطوة</button></div>`;
        case 'compare':
            return `<div class="sum-block">${blockTitle(b)}
                <div class="sum-scroll"><table class="sum-table" id="cmp-${bi}"><thead><tr><th></th>${b.cols.map(c => `<th>${sEsc(c)}</th>`).join('')}</tr></thead>
                <tbody>${b.rows.map(r => `<tr><th>${sEsc(r.label)}</th>${r.cells.map(c => `<td class="c" onclick="this.classList.toggle('hid')">${sFmt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
                <button class="sum-btn" onclick="cmpToggle(${bi})">🙈 أخفِ الأجوبة لتختبر نفسك (اضغط خانة لإظهارها)</button></div>`;
        case 'cards':
            return `<div class="sum-block">${blockTitle(b)}<div class="sum-hint">👆 اضغط على البطاقة لتقلبها</div>
                <div class="sum-cards">${b.items.map(it => `<div class="sum-flip" onclick="this.classList.toggle('flipped')">
                    <div class="f">${sFmt(it.front)}</div><div class="b">${sFmt(it.back)}</div></div>`).join('')}</div></div>`;
        case 'check':
            return `<div class="sum-block sum-check">${blockTitle(b) || '<div class="sum-block-title">🧠 اختبر نفسك</div>'}${b.items.map((q, qi) => `
                <div class="sum-q" id="chk-${bi}-${qi}"><div class="sum-qt">${sFmt(q.q)}</div>
                ${q.options.map((o, oi) => `<button class="sum-opt" onclick="sumAnswer(${bi},${qi},${oi})">${sFmt(o)}</button>`).join('')}
                <div class="sum-why" style="display:none"></div></div>`).join('')}</div>`;
        case 'schema':
            return `<div class="sum-block">${blockTitle(b)}<div class="sum-hint">👆 اضغط على أي عنصر في الخطاطة</div>
                <div id="sch-${bi}">${schemaSvg(b, bi)}</div>
                <div class="sum-cap" id="schcap-${bi}">اختر عنصرًا لتظهر شروحاته هنا.</div></div>`;
        case 'abo':
            return `<div class="sum-block">${blockTitle(b)}
                <div class="sum-abo"><label>المتبرع<select id="abo-d-${bi}">${['A', 'B', 'AB', 'O'].map(g => `<option>${g}</option>`).join('')}</select></label>
                <span>➜</span>
                <label>المتلقي<select id="abo-r-${bi}">${['A', 'B', 'AB', 'O'].map(g => `<option>${g}</option>`).join('')}</select></label></div>
                <button class="sum-btn" onclick="aboRun(${bi})">🩸 جرّب التحاقن</button>
                <div class="sum-cap" id="abo-out-${bi}">اختر الفصيلتين ثم اضغط «جرّب التحاقن».</div></div>`;
    }
    return '';
}

// ---------- التفاعلات ----------
function playFlow(bi) {
    const steps = document.querySelectorAll('#flow-' + bi + ' .sum-step');
    steps.forEach(s => s.classList.remove('lit', 'open'));
    steps.forEach((s, i) => setTimeout(() => {
        steps.forEach(x => x.classList.remove('lit'));
        s.classList.add('lit', 'open');
        s.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, i * 1100));
}

function cmpToggle(bi) {
    const cells = document.querySelectorAll('#cmp-' + bi + ' td.c');
    const anyShown = [...cells].some(c => !c.classList.contains('hid'));
    cells.forEach(c => c.classList.toggle('hid', anyShown));
}

function sumAnswer(bi, qi, oi) {
    const L = LESSONS[sumCtx.id];
    const q = L.paragraphs[sumCtx.idx].blocks[bi].items[qi];
    const wrap = document.getElementById(`chk-${bi}-${qi}`);
    if (!wrap || wrap.dataset.done) return;
    wrap.dataset.done = '1';
    wrap.querySelectorAll('.sum-opt').forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.answer) btn.classList.add('ok');
        else if (i === oi) btn.classList.add('bad');
    });
    const right = oi === q.answer;
    const why = wrap.querySelector('.sum-why');
    why.style.display = 'block';
    why.innerHTML = (right ? '✅ ' : '❌ ') + sFmt(q.why || '');
    if (right) {
        const l = loadLearn(), rec = lessonRec(l, sumCtx.id), key = sumCtx.idx + '.' + bi + '.' + qi;
        if (!rec.checks[key]) {
            rec.checks[key] = 1; l.xp = (l.xp || 0) + 5; bumpStreak(l); saveLearn(l);
            sumToast('+5 ⭐');
        }
    }
}

function schemaSvg(b, bi) {
    const W = b.w || 340, H = b.h || 260;
    const ctr = n => ({ x: n.x + n.w / 2, y: n.y + n.h / 2 });
    const edge = (n, t) => {
        const c = ctr(n), dx = t.x - c.x, dy = t.y - c.y;
        const sx = dx ? (n.w / 2) / Math.abs(dx) : Infinity, sy = dy ? (n.h / 2) / Math.abs(dy) : Infinity;
        const s = Math.min(sx, sy);
        return { x: c.x + dx * s, y: c.y + dy * s };
    };
    const links = (b.links || []).map(([a, z]) => {
        const A = b.nodes[a], Z = b.nodes[z], p = edge(A, ctr(Z)), q = edge(Z, ctr(A));
        return `<line x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}" stroke="rgba(255,255,255,.6)" stroke-width="2.5" marker-end="url(#arr${bi})"/>`;
    }).join('');
    const nodes = b.nodes.map((n, j) => {
        const lines = String(n.label).split('\n');
        const y0 = n.y + n.h / 2 - (lines.length - 1) * 8 + 4;
        return `<g class="sum-node" onclick="schemaTap(${bi},${j})"><rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="12" fill="${n.color || '#6366f1'}"/>` +
            lines.map((t, k) => `<text x="${n.x + n.w / 2}" y="${y0 + k * 16}" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">${sEsc(t)}</text>`).join('') + '</g>';
    }).join('');
    return `<svg viewBox="0 0 ${W} ${H}" class="sum-svg"><defs><marker id="arr${bi}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="rgba(255,255,255,.85)"/></marker></defs>${links}${nodes}</svg>`;
}

function schemaTap(bi, j) {
    const n = LESSONS[sumCtx.id].paragraphs[sumCtx.idx].blocks[bi].nodes[j];
    document.querySelectorAll('#sch-' + bi + ' .sum-node').forEach((g, k) => g.classList.toggle('sel', k === j));
    document.getElementById('schcap-' + bi).innerHTML = '<b>' + sEsc(String(n.label).replace(/\n/g, ' ')) + '</b><br>' + sFmt(n.note || '');
}

const ABO_ANTIGENS = { A: ['A'], B: ['B'], AB: ['A', 'B'], O: [] };
function aboRun(bi) {
    const d = document.getElementById('abo-d-' + bi).value, r = document.getElementById('abo-r-' + bi).value;
    const bad = ABO_ANTIGENS[d].filter(x => !ABO_ANTIGENS[r].includes(x));
    const out = document.getElementById('abo-out-' + bi);
    if (bad.length) {
        out.innerHTML = `❌ <b>Agglutination !</b> (تلزّن خطير)<br>Les hématies du donneur portent l'agglutinogène <b>${bad.join(' et ')}</b>, et le plasma du receveur ${r} contient l'agglutinine <b>anti-${bad[0]}</b>.`;
    } else {
        out.innerHTML = `✅ <b>Transfusion compatible</b> (متوافقة)<br>Aucune agglutinine du receveur ${r} ne reconnaît un agglutinogène du donneur ${d}.`;
    }
}

function finishParagraph() {
    const L = LESSONS[sumCtx.id], l = loadLearn(), rec = lessonRec(l, sumCtx.id);
    let gain = 0;
    if (!rec.done.includes(sumCtx.idx)) {
        rec.done.push(sumCtx.idx); gain += 10;
        if (rec.done.length === L.paragraphs.length) { gain += 20; sumCtx.celebrate = true; }
    }
    l.xp = (l.xp || 0) + gain;
    l.last = { id: sumCtx.id, idx: Math.min(sumCtx.idx + 1, L.paragraphs.length - 1) };
    bumpStreak(l);
    saveLearn(l);
    trackActivity('Résumés', L.fr + ' ' + (sumCtx.idx + 1) + '/' + L.paragraphs.length, 'Terminé');
    sumToast(gain ? '+' + gain + ' ⭐' : 'تم ✓');
    if (sumCtx.idx < L.paragraphs.length - 1 && !sumCtx.celebrate) sumCtx.idx++;
    renderSummary();
    window.scrollTo(0, 0);
}

// ---------- بطاقة التقدم في الصفحة الرئيسية ----------
function renderProgressCard() {
    const grid = document.getElementById('levelCards');
    if (!grid) return;
    let box = document.getElementById('progressCard');
    if (!box) { box = document.createElement('div'); box.id = 'progressCard'; grid.parentNode.insertBefore(box, grid); }
    const l = loadLearn();
    let doneN = 0, totalN = 0;
    Object.keys(LESSONS).forEach(id => { totalN += LESSONS[id].paragraphs.length; doneN += ((l.lessons[id] || {}).done || []).length; });
    let stars = 0;
    try { stars = Object.values((loadProgress().levelStars) || {}).reduce((a, b) => a + b, 0); } catch (e) {}
    const streak = (l.streak.last === localDay(0) || l.streak.last === localDay(1)) ? (l.streak.n || 0) : 0;
    const last = l.last && LESSONS[l.last.id] ? l.last : null;
    const target = last || { id: 'nervous', idx: 0 };
    const cont = `<button class="btn btn-primary" onclick="openSummary('${target.id}', ${target.idx})" style="width:100%;margin-top:14px;">${last ? '▶ تابع: ' + sEsc(LESSONS[target.id].fr) : '🚀 ابدأ أول درس: ' + sEsc(LESSONS[target.id].fr)}</button>`;
    box.className = 'prog-card';
    box.innerHTML = `
        <div class="prog-hi">👋 مرحبًا ${sEsc(gameState.playerName && gameState.playerName !== 'Player' ? gameState.playerName : '')}</div>
        <div class="prog-stats">
            <div><span>🔥</span><b>${streak}</b><small>أيام متتالية</small></div>
            <div><span>⭐</span><b>${l.xp || 0}</b><small>نقاط الدراسة</small></div>
            <div><span>📖</span><b>${doneN}/${totalN}</b><small>فقرات مكتملة</small></div>
            <div><span>🎮</span><b>${stars}</b><small>نجوم اللعبة</small></div>
        </div>${cont}`;
}
