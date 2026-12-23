// ========================================
// CATALOG.JS - عرض المستويات والدورات والدروس
// ========================================
const catalogCtx = { level: null, sem: 1, unit: null };
let _lbFrom = 'levels';

function findUnit(id) {
    for (const lv of LEVELS) for (const sm of lv.semesters) for (const u of sm.units) {
        if (u.id === id) return { lv, sm, u };
    }
    return null;
}

function examCount(lv) {
    return (lv.exams || []).reduce((a, y) => a + y.items.filter(i => i.file).length, 0);
}

function levelStats(lv) {
    const st = { lessons: 0, series: 0, exams: examCount(lv), games: 0, quizzes: 0 };
    lv.semesters.forEach(sm => sm.units.forEach(u => {
        if (u.soon) return;
        st.lessons += (u.lessons || []).filter(l => !l.locked).length;
        st.series += (u.series || []).length;
        if (u.game) st.games++;
        if (u.quiz) st.quizzes++;
    }));
    return st;
}

function catalogSoon() {
    alert('🔒 هذا المحتوى غير متاح حالياً\n\nسيتم فتحه قريباً!');
}

function resetCatalogContext() {
    catalogCtx.level = null; catalogCtx.sem = 1; catalogCtx.unit = null;
}

function backFrom(defaultPage) {
    if (catalogCtx.unit) openUnit(catalogCtx.unit);
    else navigateTo(defaultPage || 'dashboard');
}

function backFromLeaderboard() {
    if (_lbFrom === 'levels') navigateTo('levelsScreen');
    else navigateTo('dashboard');
}

// ---------- الصفحة الرئيسية ----------
function renderDashboard() {
    const box = document.getElementById('levelCards');
    if (!box) return;
    box.innerHTML = LEVELS.map(lv => {
        const st = levelStats(lv);
        const parts = [];
        if (st.lessons) parts.push('📖 الدروس: ' + st.lessons);
        if (st.quizzes) parts.push('✍️ الاختبارات');
        if (st.games) parts.push('🎮 الألعاب');
        if (st.series) parts.push('📝 التمارين: ' + st.series);
        if (st.exams) parts.push('🎓 الامتحانات: ' + st.exams);
        return `<div class="card" onclick="openLevel('${lv.id}')" style="border-color:${lv.color}66;">
            <div class="card-icon" style="background:${lv.color};">${lv.icon}</div>
            <h3 class="card-title">${lv.code} — ${lv.title}</h3>
            <p class="card-description">${parts.length ? parts.join(' • ') : '🚧 المحتوى قيد الإعداد'}</p>
        </div>`;
    }).join('');
}

// ---------- صفحة المستوى ----------
// أول دورة فيها محتوى متاح (حتى لا يبدأ التلميذ بدورة فارغة)
function defaultSemester(lv) {
    const s = lv.semesters.find(sm => sm.units.some(u => !u.soon &&
        ((u.lessons || []).some(l => !l.locked) || u.quiz || u.game || (u.series || []).length)));
    return s ? s.n : 1;
}

function openLevel(id, sem) {
    const lv = LEVELS.find(l => l.id === id);
    if (!lv) return;
    catalogCtx.level = id;
    catalogCtx.sem = sem || defaultSemester(lv);
    catalogCtx.unit = null;
    renderLevelPage();
    navigateTo('levelPage');
}

function setSemester(n) {
    catalogCtx.sem = n;
    renderLevelPage();
}

function unitCard(u) {
    if (u.soon) {
        return `<div class="card soon" onclick="catalogSoon()">
            <div class="card-icon">${u.icon}</div>
            <h3 class="card-title">${u.fr}</h3>
            <p class="card-description">${u.ar}</p>
            <span class="badge">🔒 قريباً</span></div>`;
    }
    const open = (u.lessons || []).filter(l => !l.locked).length;
    const badges = [];
    if (u.lessons) badges.push('📖 ' + u.lessons.length + ' دروس' + (open < u.lessons.length ? ' (' + open + ' متاح)' : ''));
    if (u.quiz) badges.push('✍️ اختبارات');
    if (u.game) badges.push('🎮 لعبة');
    if (u.series && u.series.length) badges.push('📝 ' + u.series.length + ' سلسلة');
    return `<div class="card" onclick="openUnit('${u.id}')">
        <div class="card-icon">${u.icon}</div>
        <h3 class="card-title">${u.fr}</h3>
        <p class="card-description">${u.ar}</p>
        ${badges.map(b => `<span class="badge">${b}</span>`).join('')}</div>`;
}

function renderLevelPage() {
    const lv = LEVELS.find(l => l.id === catalogCtx.level);
    const sm = lv.semesters.find(s => s.n === catalogCtx.sem) || lv.semesters[0];
    const exams = lv.exams ? `<div class="card" onclick="openExams()" style="margin-bottom:28px;border-color:rgba(168,85,247,0.45);background:rgba(168,85,247,0.08);">
            <div class="card-icon" style="background:#a855f7;">🎓</div>
            <h3 class="card-title">الامتحانات الجهوية</h3>
            <p class="card-description">${examCount(lv)} امتحانًا • من ${lv.exams[lv.exams.length - 1].year} إلى ${lv.exams[0].year}</p></div>` : '';
    const units = sm.units.length
        ? `<div class="cards-grid">${sm.units.map(unitCard).join('')}</div>`
        : '<div class="muted-box">🚧 سيُضاف محتوى هذه الدورة قريباً</div>';
    document.getElementById('levelBody').innerHTML = `
        <div style="text-align:center;margin-bottom:24px;">
            <div style="font-size:54px;">${lv.icon}</div>
            <h2 style="font-size:28px;font-weight:800;margin:6px 0;">${lv.code} — ${lv.title}</h2>
        </div>
        <div class="tabs">${lv.semesters.map(s => `<button class="tab-btn${s.n === sm.n ? ' active' : ''}" onclick="setSemester(${s.n})">${s.n === 1 ? 'الدورة الأولى' : 'الدورة الثانية'}</button>`).join('')}</div>
        ${exams}${units}`;
}

// ---------- صفحة الوحدة ----------
function lessonCard(l) {
    if (l.locked) {
        return `<div class="card soon" onclick="catalogSoon()">
            <div class="card-icon">${l.icon}</div><h3 class="card-title">${l.fr}</h3>
            <p class="card-description">${l.ar}</p><span class="badge">🔒 قريباً</span></div>`;
    }
    return `<div class="card" onclick="${l.open}">
        <div class="card-icon">${l.icon}</div><h3 class="card-title">${l.fr}</h3>
        <p class="card-description">${l.ar}</p></div>`;
}

function resCard(icon, title, desc, action, color) {
    return `<div class="card" onclick="${action}" style="border-color:${color}66;">
        <div class="card-icon" style="background:${color};">${icon}</div>
        <h3 class="card-title">${title}</h3><p class="card-description">${desc}</p></div>`;
}

function soonBox(text) {
    return `<div class="muted-box">🚧 ${text}</div>`;
}

function unitHtml(lv, sm, u) {
    const lessons = (u.lessons && u.lessons.length)
        ? `<div class="cards-grid">${u.lessons.map(lessonCard).join('')}</div>` : soonBox('الدروس قيد الإعداد');
    const tests = [];
    if (u.quiz) tests.push(resCard('✍️', 'اختبارات معرفية', u.quiz.info, `navigateTo('${u.quiz.page}')`, '#10b981'));
    if (u.skills) tests.push(resCard('🎯', 'اختبارات مهارية', 'اختبر قدرتك على التطبيق', "navigateTo('skillTests')", '#06b6d4'));
    const games = u.game ? `<div class="cards-grid">${resCard('🎮', 'ألعاب تربوية', u.game.info, `navigateTo('${u.game.page}')`, '#f97316')}</div>` : soonBox('الألعاب التربوية قريباً');
    let exercises;
    if (u.series && u.series.length) {
        exercises = `<div class="pill-grid">${u.series.map(s => `<a class="pill" href="${s.file}" target="_blank" rel="noopener">📄 Série ${s.n}</a>`).join('')}</div>`;
    } else {
        exercises = soonBox((u.seriesSoon ? u.seriesSoon + ' • ' : '') + 'ملفات التمارين ستضاف قريباً');
    }
    return `
        <div class="crumbs">${lv.code} › ${sm.n === 1 ? 'الدورة الأولى' : 'الدورة الثانية'}</div>
        <div style="display:flex;align-items:center;gap:16px;margin-bottom:8px;">
            <div style="font-size:48px;">${u.icon}</div>
            <div><h2 style="font-size:26px;font-weight:800;margin:0;">${u.fr}</h2>
            <p style="color:var(--gray);margin-top:4px;">${u.ar}</p></div>
        </div>
        <h3 class="section-title">📖 الدروس</h3>${lessons}
        <h3 class="section-title">✍️ اختبر نفسك</h3>${tests.length ? `<div class="cards-grid">${tests.join('')}</div>` : soonBox('الاختبارات قريباً')}
        <h3 class="section-title">🎮 ألعاب تربوية</h3>${games}
        <h3 class="section-title">📝 التمارين</h3>${exercises}`;
}

function openUnit(id) {
    const f = findUnit(id);
    if (!f) return;
    if (f.u.soon) { catalogSoon(); return; }
    catalogCtx.level = f.lv.id;
    catalogCtx.sem = f.sm.n;
    catalogCtx.unit = id;
    document.getElementById('unitBody').innerHTML = unitHtml(f.lv, f.sm, f.u);
    navigateTo('unitPage');
}

// ---------- الامتحانات الجهوية ----------
function openExams() {
    const lv = LEVELS.find(l => l.id === catalogCtx.level) || LEVELS.find(l => l.exams);
    if (!lv || !lv.exams) return;
    catalogCtx.level = lv.id;
    catalogCtx.unit = null;
    const years = lv.exams.map(y => {
        const avail = y.items.filter(i => i.file).length;
        const items = y.items.map(i => i.file
            ? `<a class="pill" href="${i.file}" target="_blank" rel="noopener" style="background:rgba(168,85,247,0.12);border-color:rgba(168,85,247,0.3);">📄 ${i.label}</a>`
            : `<div class="pill" style="opacity:.45;cursor:not-allowed;background:rgba(255,255,255,0.04);border-color:rgba(255,255,255,0.1);" title="قريباً">📄 ${i.label}</div>`).join('');
        return `<div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:16px;margin-bottom:14px;overflow:hidden;">
            <div onclick="toggleYearSection('${y.year}')" style="display:flex;justify-content:space-between;align-items:center;padding:18px 20px;cursor:pointer;">
                <div><h4 style="font-size:20px;margin:0;">📅 ${y.year}</h4>
                <span style="font-size:13px;color:var(--gray);">${avail} امتحانًا متاحًا</span></div>
                <div id="year${y.year}Arrow" style="transition:transform .3s;">▼</div>
            </div>
            <div id="year${y.year}Content" style="display:none;padding:0 20px 20px;"><div class="pill-grid" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr));">${items}</div></div>
        </div>`;
    }).join('');
    document.getElementById('examsBody').innerHTML = `
        <div class="crumbs">${lv.code}</div>
        <h2 style="font-size:26px;font-weight:800;margin-bottom:6px;">🎓 الامتحانات الجهوية</h2>
        <p style="color:var(--gray);margin-bottom:22px;">${examCount(lv)} امتحانًا • من ${lv.exams[lv.exams.length - 1].year} إلى ${lv.exams[0].year}</p>${years}`;
    navigateTo('examsPage');
}
