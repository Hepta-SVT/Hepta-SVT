// ========================================
// AUTH.JS - حسابات التلاميذ (Supabase)
// ========================================
// مفتاح عمومي (publishable): آمن في الكود، والحماية الفعلية بقواعد RLS في قاعدة البيانات.
const SUPABASE_URL = 'https://qfpfyyxigeyenqhqmpgf.supabase.co';
const SUPABASE_KEY = 'sb_publishable_pmW3FWu3MRUt-TNArYyStg_Uq3ASt_c';
const EMAIL_DOMAIN = 'hepta.svt';
const USERNAME_RE = /^[A-Za-z0-9_]{3,20}$/;
const RESERVED_NAMES = ['admin','administrator','administrateur','prof','professeur','teacher','hepta','heptasvt','hepta_svt','svt','moderator','support','abdo'];
const MIN_CODE_LENGTH = 6;
const PROGRESS_KEYS = ['heptaGameProgress','quiz_easy_best','quiz_medium_best','quiz_hard_best','quiz_medium_unlocked','quiz_hard_unlocked','heptaLeaderboard','heptaLearn'];

const sb = (window.supabase && window.supabase.createClient)
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, storageKey: 'hepta-auth' }
    })
    : null;

let authMode = 'login';
let authUserId = null;
let pushTimer = null;

// ---------- 1. واجهة الدخول ----------
function usernameToEmail(username) {
    return username.trim().toLowerCase() + '@' + EMAIL_DOMAIN;
}

function showAuthError(msg) {
    const el = document.getElementById('nameError');
    if (!el) return;
    if (!msg) { el.style.display = 'none'; el.textContent = ''; return; }
    el.style.display = 'block';
    el.style.background = 'rgba(239,68,68,0.15)';
    el.style.border = '1px solid rgba(239,68,68,0.3)';
    el.style.color = '#ef4444';
    el.textContent = msg;
}

function setAuthMode(mode) {
    authMode = mode;
    const reg = mode === 'register';
    document.getElementById('tabLogin').className = 'btn ' + (reg ? 'btn-ghost' : 'btn-primary');
    document.getElementById('tabRegister').className = 'btn ' + (reg ? 'btn-primary' : 'btn-ghost');
    document.getElementById('authCodeConfirm').style.display = reg ? 'block' : 'none';
    document.getElementById('authCode').setAttribute('autocomplete', reg ? 'new-password' : 'current-password');
    document.getElementById('screenEmoji').textContent = reg ? '👋' : '🔑';
    document.getElementById('screenTitle').textContent = reg ? 'حساب جديد' : 'مرحباً بعودتك!';
    document.getElementById('screenSubtitle').textContent = reg
        ? 'اختر اسم مستخدم وكودًا سريًا (6 أحرف على الأقل)'
        : 'أدخل اسم المستخدم والكود السري';
    document.getElementById('startBtn').textContent = reg ? 'إنشاء الحساب 🚀' : 'دخول 🔑';
    showAuthError('');
    checkAuthInput();
}

function updateAuthButton() {
    const username = document.getElementById('authUsername').value.trim();
    const code = document.getElementById('authCode').value;
    const confirm = document.getElementById('authCodeConfirm').value;
    const reg = authMode === 'register';
    const ok = USERNAME_RE.test(username) && code.length >= MIN_CODE_LENGTH && (!reg || code === confirm);
    document.getElementById('startBtn').disabled = !ok;
}

function checkAuthInput() {
    const code = document.getElementById('authCode').value;
    const confirm = document.getElementById('authCodeConfirm').value;
    showAuthError('');
    if (authMode === 'register' && confirm && code !== confirm) showAuthError('⚠️ الكودان غير متطابقين');
    updateAuthButton();
}

function mapAuthError(e) {
    const msg = ((e && e.message) || '').toLowerCase();
    const code = (e && e.code) || '';
    if (code === 'invalid_credentials' || msg.includes('invalid login')) return '❌ اسم المستخدم أو الكود السري غير صحيح';
    if (code === 'user_already_exists' || msg.includes('already registered')) return '⚠️ اسم المستخدم مأخوذ، اختر اسمًا آخر';
    if (msg.includes('database error')) return '⚠️ هذا الاسم غير مسموح، اختر اسمًا آخر';
    if (code === 'over_request_rate_limit' || (e && e.status === 429)) return '⏳ محاولات كثيرة، انتظر دقيقة ثم أعد المحاولة';
    if (code === 'weak_password') return '⚠️ الكود السري ضعيف، اجعله 6 أحرف على الأقل';
    if (msg.includes('fetch') || msg.includes('network')) return '📡 لا يوجد اتصال بالإنترنت، حاول مجددًا';
    return '⚠️ حدث خطأ، حاول مجددًا';
}

async function submitAuth() {
    const btn = document.getElementById('startBtn');
    const username = document.getElementById('authUsername').value.trim();
    const code = document.getElementById('authCode').value;
    const confirm = document.getElementById('authCodeConfirm').value;
    const reg = authMode === 'register';

    if (!sb) { showAuthError('📡 تعذّر الاتصال بالخادم، أعد تحميل الصفحة'); return; }
    if (!USERNAME_RE.test(username)) { showAuthError('اسم المستخدم: 3 إلى 20 حرفًا (حروف لاتينية وأرقام و _ فقط)'); return; }
    if (code.length < MIN_CODE_LENGTH) { showAuthError('الكود السري 6 أحرف على الأقل'); return; }
    if (reg && code !== confirm) { showAuthError('⚠️ الكودان غير متطابقين'); return; }
    if (reg && RESERVED_NAMES.includes(username.toLowerCase())) { showAuthError('⚠️ هذا الاسم غير مسموح، اختر اسمًا آخر'); return; }

    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = '⏳ لحظة...';
    showAuthError('');
    try {
        const res = reg
            ? await sb.auth.signUp({ email: usernameToEmail(username), password: code, options: { data: { username } } })
            : await sb.auth.signInWithPassword({ email: usernameToEmail(username), password: code });
        if (res.error) throw res.error;
        if (!res.data.session) throw new Error('no session');
        await onSignedIn(res.data.user, reg, false);
    } catch (e) {
        showAuthError(mapAuthError(e));
    } finally {
        btn.textContent = label;
        updateAuthButton();
    }
}

// ---------- 2. بعد الدخول ----------
async function onSignedIn(user, isNew, silent) {
    authUserId = user.id;
    let profile = null;
    try {
        const r = await sb.from('profiles').select('username, progress').eq('id', user.id).maybeSingle();
        profile = r.data;
    } catch (e) { console.log('profile error', e); }

    const name = (profile && profile.username) || (user.email || '').split('@')[0] || 'Player';
    applyProgressLocally(profile && profile.progress);
    gameState.playerName = name;

    document.getElementById('userNameText').textContent = name;
    document.getElementById('userNameDisplay').style.display = 'block';
    const dashboardNameEl = document.getElementById('dashboardName');
    if (dashboardNameEl) dashboardNameEl.textContent = name;
    document.getElementById('authCode').value = '';
    document.getElementById('authCodeConfirm').value = '';
    updateGameSlide();
    if (typeof initTeacher === 'function') initTeacher();
    document.getElementById('changeCodeNavItem').style.display = 'flex';

    if (silent) {
        navigateTo('dashboard');
        setTimeout(() => initCardRotation(), 200);
        return;
    }

    const overlay = document.getElementById('feedback');
    overlay.innerHTML = `
        <div class="feedback-card">
            <div class="feedback-icon">${isNew ? '🎊' : '🎉'}</div>
            <div class="feedback-title success">${isNew ? 'مرحباً' : 'مرحباً بعودتك'} ${sanitizeHTML(name)}!</div>
            <div class="feedback-msg">${isNew ? 'نتمنى لك تجربة تعليمية ممتعة 🌟<br>📝 اكتب اسم المستخدم والكود في دفترك حتى لا تنساهما' : 'سعداء بعودتك إلى المنصة 🌟'}</div>
        </div>
    `;
    overlay.classList.add('active');
    setTimeout(() => {
        overlay.classList.remove('active');
        navigateTo('dashboard');
        setTimeout(() => initCardRotation(), 200);
    }, isNew ? 3500 : 2000);
}

function resetAuthScreen() {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('gameHud').classList.remove('active');
    document.getElementById('nameScreen').classList.add('active');
    document.getElementById('authUsername').value = '';
    document.getElementById('authCode').value = '';
    document.getElementById('authCodeConfirm').value = '';
    document.getElementById('userNameDisplay').style.display = 'none';
    gameState.playerName = 'Player';
    if (typeof resetCatalogContext === 'function') resetCatalogContext();
    if (typeof hideTeacher === 'function') hideTeacher();
    document.getElementById('changeCodeNavItem').style.display = 'none';
    closeChangeCode();
    document.getElementById('showCodeToggle').checked = false;
    toggleCodeVisibility(false);
    setAuthMode('login');
    closeSidebar();
    window.scrollTo(0, 0);
}

async function logout() {
    if (!confirm('هل تريد تسجيل الخروج؟')) return;
    clearTimeout(pushTimer);
    try { await pushProgress(); } catch (e) {}
    authUserId = null;
    try { if (sb) await sb.auth.signOut(); } catch (e) {}
    clearLocalProgress();
    resetAuthScreen();
}

async function authInit() {
    setAuthMode('login');
    if (!sb) return;
    sb.auth.onAuthStateChange((event) => {
        if (event === 'SIGNED_OUT' && authUserId) {
            authUserId = null;
            clearLocalProgress();
            resetAuthScreen();
        }
    });
    try {
        const { data } = await sb.auth.getSession();
        if (data && data.session && data.session.user) {
            await onSignedIn(data.session.user, false, true);
        }
    } catch (e) { console.log('session error', e); }
}

// ---------- 3. حفظ التقدم في الحساب ----------
function clearLocalProgress() {
    PROGRESS_KEYS.forEach(k => localStorage.removeItem(k));
}

function applyProgressLocally(p) {
    clearLocalProgress();
    if (!p) return;
    if (p.game && Object.keys(p.game).length) localStorage.setItem('heptaGameProgress', JSON.stringify(p.game));
    if (p.learn && p.learn.lessons) localStorage.setItem('heptaLearn', JSON.stringify(p.learn));
    const q = p.quiz || {};
    ['easy', 'medium', 'hard'].forEach(l => {
        if (q[l + '_best']) localStorage.setItem(`quiz_${l}_best`, String(q[l + '_best']));
    });
    if (q.medium_unlocked) localStorage.setItem('quiz_medium_unlocked', 'true');
    if (q.hard_unlocked) localStorage.setItem('quiz_hard_unlocked', 'true');
}

function collectLocalProgress() {
    let game = null;
    try { game = JSON.parse(localStorage.getItem('heptaGameProgress') || 'null'); } catch (e) {}
    const quiz = {};
    ['easy', 'medium', 'hard'].forEach(l => {
        const best = parseInt(localStorage.getItem(`quiz_${l}_best`) || '0', 10);
        if (best) quiz[l + '_best'] = best;
    });
    if (localStorage.getItem('quiz_medium_unlocked') === 'true') quiz.medium_unlocked = true;
    if (localStorage.getItem('quiz_hard_unlocked') === 'true') quiz.hard_unlocked = true;
    const learn = (typeof loadLearn === 'function') ? loadLearn() : {};
    return { game: game || {}, quiz, learn };
}

function mergeProgress(a, b) {
    const ga = a.game || {}, gb = b.game || {};
    const stars = Object.assign({}, ga.levelStars || {});
    Object.entries(gb.levelStars || {}).forEach(([k, v]) => { stars[k] = Math.max(stars[k] || 0, v || 0); });
    const best = Object.assign({}, ga.bestScores || {});
    Object.entries(gb.bestScores || {}).forEach(([k, v]) => {
        best[k] = (typeof v === 'number' && typeof best[k] === 'number') ? Math.max(best[k], v) : (best[k] !== undefined ? best[k] : v);
    });
    const game = {
        unlockedLevels: Math.max(ga.unlockedLevels || 1, gb.unlockedLevels || 1),
        levelStars: stars,
        bestScores: best
    };
    const qa = a.quiz || {}, qb = b.quiz || {};
    const quiz = {};
    ['easy_best', 'medium_best', 'hard_best'].forEach(k => {
        const v = Math.max(qa[k] || 0, qb[k] || 0);
        if (v) quiz[k] = v;
    });
    ['medium_unlocked', 'hard_unlocked'].forEach(k => { if (qa[k] || qb[k]) quiz[k] = true; });
    return { game, quiz, learn: mergeLearn(a.learn, b.learn) };
}

function mergeLearn(a, b) {
    a = a || {}; b = b || {};
    const lessons = {};
    new Set([...Object.keys(a.lessons || {}), ...Object.keys(b.lessons || {})]).forEach(id => {
        const x = (a.lessons || {})[id] || {}, y = (b.lessons || {})[id] || {};
        const done = [...new Set([...(x.done || []), ...(y.done || [])])].sort((m, n) => m - n);
        lessons[id] = { done, checks: Object.assign({}, y.checks || {}, x.checks || {}) };
    });
    const sa = a.streak || { last: '', n: 0 }, sb2 = b.streak || { last: '', n: 0 };
    const streak = (sa.last > sb2.last) ? sa : (sb2.last > sa.last ? sb2 : ((sa.n || 0) >= (sb2.n || 0) ? sa : sb2));
    return { lessons, xp: Math.max(a.xp || 0, b.xp || 0), streak, last: a.last || b.last || null };
}

async function pushProgress() {
    if (!sb || !authUserId) return;
    try {
        const local = collectLocalProgress();
        const r = await sb.from('profiles').select('progress').eq('id', authUserId).maybeSingle();
        const merged = mergeProgress(local, (r.data && r.data.progress) || {});
        const res = await sb.from('profiles').update({ progress: merged }).eq('id', authUserId);
        if (res.error) console.log('sync error', res.error.message);
    } catch (e) { console.log('sync error', e); }
}

function schedulePush() {
    if (!authUserId) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(pushProgress, 1000);
}

// ---------- 4. النقاط والمتصدرون والنشاط ----------
async function submitScore(level, points, timeSeconds) {
    if (!sb || !authUserId) return;
    try {
        const res = await sb.from('scores').insert({ level, points, time_seconds: timeSeconds });
        if (res.error) console.log('score error', res.error.message);
    } catch (e) { console.log('score error', e); }
}

async function fetchLeaderboard() {
    if (!sb || !authUserId) return null;
    try {
        const res = await sb.rpc('get_leaderboard', { p_limit: 10 });
        if (res.error) return null;
        return (res.data || []).map(r => ({ name: r.username, level: r.level, points: r.points, time: r.time_seconds }));
    } catch (e) { return null; }
}

async function logActivity(section, detail, result) {
    if (!sb || !authUserId) return;
    try {
        const res = await sb.from('activity').insert({
            section: String(section || '').slice(0, 60),
            detail: String(detail || '').slice(0, 120),
            result: String(result || '').slice(0, 120)
        });
        if (res.error) console.log('activity error', res.error.message);
    } catch (e) { console.log('activity error', e); }
}

// ---------- 5. إظهار الكود وتغييره ----------
function toggleCodeVisibility(show) {
    ['authCode', 'authCodeConfirm'].forEach(id => { document.getElementById(id).type = show ? 'text' : 'password'; });
}

function openChangeCode() {
    if (!authUserId) return;
    closeSidebar();
    document.getElementById('newCode1').value = '';
    document.getElementById('newCode2').value = '';
    document.getElementById('changeCodeMsg').textContent = '';
    document.getElementById('changeCodeBtn').disabled = false;
    document.getElementById('changeCodeModal').style.display = 'flex';
}

function closeChangeCode() {
    const m = document.getElementById('changeCodeModal');
    if (m) m.style.display = 'none';
}

function setChangeCodeMsg(text, ok) {
    const el = document.getElementById('changeCodeMsg');
    el.style.color = ok ? '#10b981' : '#ef4444';
    el.textContent = text;
}

async function submitChangeCode() {
    const c1 = document.getElementById('newCode1').value;
    const c2 = document.getElementById('newCode2').value;
    if (!sb || !authUserId) return;
    if (c1.length < MIN_CODE_LENGTH) { setChangeCodeMsg('الكود الجديد 6 أحرف على الأقل', false); return; }
    if (c1 !== c2) { setChangeCodeMsg('⚠️ الكودان غير متطابقين', false); return; }
    const btn = document.getElementById('changeCodeBtn');
    btn.disabled = true;
    setChangeCodeMsg('⏳ لحظة...', true);
    try {
        const r = await sb.auth.updateUser({ password: c1 });
        if (r.error) {
            const code = r.error.code || '';
            setChangeCodeMsg(code === 'same_password' ? '⚠️ هذا هو كودك الحالي، اختر كودًا مختلفًا' : '⚠️ تعذّر تغيير الكود، حاول مجددًا', false);
            btn.disabled = false;
            return;
        }
        setChangeCodeMsg('✅ تم تغيير الكود. استعمله عند دخولك القادم', true);
        setTimeout(closeChangeCode, 2200);
    } catch (e) {
        setChangeCodeMsg('📡 لا يوجد اتصال بالإنترنت', false);
        btn.disabled = false;
    }
}
