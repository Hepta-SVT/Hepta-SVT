// ========================================
// TEACHER.JS - لوحة الأستاذ
// ========================================
// الوصول محمي في قاعدة البيانات (دوال خاصة بالأستاذ فقط)، وهذه الواجهة للعرض.
let isTeacherUser = false;
let teacherStudents = [];

function tEsc(v) { return sanitizeHTML(v === null || v === undefined ? '' : String(v)); }

function tDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    return d.toLocaleDateString('ar-MA') + ' ' + d.toLocaleTimeString('ar-MA', { hour: '2-digit', minute: '2-digit' });
}

function tRelative(iso) {
    if (!iso) return 'لم يبدأ بعد';
    const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
    if (days <= 0) return 'اليوم';
    if (days === 1) return 'أمس';
    return 'منذ ' + days + ' أيام';
}

async function initTeacher() {
    hideTeacher();
    if (!sb || !authUserId) return;
    try {
        const r = await sb.rpc('is_teacher');
        if (!r.error && r.data === true) {
            isTeacherUser = true;
            const item = document.getElementById('teacherNavItem');
            if (item) item.style.display = 'flex';
        }
    } catch (e) {}
}

function hideTeacher() {
    isTeacherUser = false;
    teacherStudents = [];
    const item = document.getElementById('teacherNavItem');
    if (item) item.style.display = 'none';
}

async function loadTeacherDashboard() {
    if (!isTeacherUser) { navigateTo('dashboard'); return; }
    const list = document.getElementById('teacherList');
    document.getElementById('teacherDetail').style.display = 'none';
    document.getElementById('teacherMain').style.display = 'block';
    list.innerHTML = '<div style="text-align:center;padding:40px;color:var(--gray);">⏳ جارٍ التحميل...</div>';
    const r = await sb.rpc('teacher_overview');
    if (r.error) {
        list.innerHTML = '<div style="text-align:center;padding:40px;color:var(--gray);">⚠️ تعذّر تحميل البيانات، أعد المحاولة</div>';
        return;
    }
    teacherStudents = r.data || [];
    renderTeacherStats();
    renderTeacherList();
}

function renderTeacherStats() {
    const now = Date.now();
    const active = (days) => teacherStudents.filter(s => s.last_active && (now - new Date(s.last_active).getTime()) < days * 86400000).length;
    const totalActs = teacherStudents.reduce((a, s) => a + Number(s.activity_count || 0), 0);
    const box = (label, value) => `<div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:14px;text-align:center;">
        <div style="font-size:26px;font-weight:800;color:var(--primary);">${value}</div>
        <div style="font-size:12px;color:var(--gray);margin-top:4px;">${label}</div></div>`;
    document.getElementById('teacherStats').innerHTML =
        box('التلاميذ المسجلون', teacherStudents.length) +
        box('نشطون اليوم', active(1)) +
        box('نشطون هذا الأسبوع', active(7)) +
        box('مجموع الأنشطة', totalActs);
}

function renderTeacherList() {
    const q = (document.getElementById('teacherSearch').value || '').trim().toLowerCase();
    const list = document.getElementById('teacherList');
    const rows = teacherStudents.filter(s => !q || String(s.username).toLowerCase().includes(q));
    if (!rows.length) {
        list.innerHTML = '<div style="text-align:center;padding:40px;color:var(--gray);">' +
            (teacherStudents.length ? 'لا توجد نتائج' : 'لا يوجد تلاميذ مسجلون بعد') + '</div>';
        return;
    }
    list.innerHTML = rows.map(s => `
        <div onclick="openTeacherStudent('${tEsc(s.user_id)}')" style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:14px;padding:16px;margin-bottom:10px;cursor:pointer;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                <div style="font-size:18px;font-weight:700;">👤 ${tEsc(s.username)}</div>
                <div style="font-size:13px;color:var(--gray);">آخر نشاط: ${tRelative(s.last_active)}</div>
            </div>
            <div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:10px;font-size:13px;color:rgba(255,255,255,0.75);">
                <span>🎮 المستوى ${tEsc(s.game_level)}</span>
                <span>⭐ ${tEsc(s.stars)}</span>
                <span>✍️ سهل ${tEsc(s.quiz_easy)} | متوسط ${tEsc(s.quiz_medium)} | صعب ${tEsc(s.quiz_hard)}</span>
                <span>📋 ${tEsc(s.activity_count)} نشاط</span>
            </div>
        </div>`).join('');
}

function closeTeacherDetail() {
    document.getElementById('teacherDetail').style.display = 'none';
    document.getElementById('teacherMain').style.display = 'block';
}

async function openTeacherStudent(id) {
    const s = teacherStudents.find(x => x.user_id === id);
    if (!s) return;
    const box = document.getElementById('teacherDetail');
    document.getElementById('teacherMain').style.display = 'none';
    box.style.display = 'block';
    box.innerHTML = '<div style="text-align:center;padding:40px;color:var(--gray);">⏳ جارٍ التحميل...</div>';
    window.scrollTo(0, 0);

    const [acts, scores] = await Promise.all([
        sb.rpc('teacher_student_activity', { target: id, lim: 50 }),
        sb.rpc('teacher_student_scores', { target: id })
    ]);
    const actRows = (acts.data || []).map(a => `<tr>
        <td style="padding:8px;">${tDate(a.created_at)}</td><td style="padding:8px;">${tEsc(a.section)}</td>
        <td style="padding:8px;">${tEsc(a.detail)}</td><td style="padding:8px;">${tEsc(a.result)}</td></tr>`).join('');
    const scoreRows = (scores.data || []).map(r => `<tr>
        <td style="padding:8px;">${tDate(r.created_at)}</td><td style="padding:8px;">المستوى ${tEsc(r.level)}</td>
        <td style="padding:8px;">${tEsc(r.points)} نقطة</td>
        <td style="padding:8px;">${Math.floor(r.time_seconds / 60)}:${String(r.time_seconds % 60).padStart(2, '0')}</td></tr>`).join('');
    const table = (head, rows, empty) => rows
        ? `<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:13px;text-align:right;">
            <thead><tr style="color:var(--gray);">${head.map(h => `<th style="padding:8px;">${h}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`
        : `<div style="color:var(--gray);padding:14px;text-align:center;">${empty}</div>`;

    box.innerHTML = `
        <button class="back-btn" onclick="closeTeacherDetail()">→ الرجوع إلى القائمة</button>
        <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:20px;margin-bottom:16px;">
            <div style="font-size:24px;font-weight:800;margin-bottom:6px;">👤 ${tEsc(s.username)}</div>
            <div style="font-size:13px;color:var(--gray);margin-bottom:14px;">سجّل في: ${tDate(s.created_at)} • آخر نشاط: ${tRelative(s.last_active)}</div>
            <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:14px;margin-bottom:16px;">
                <span>🎮 المستوى ${tEsc(s.game_level)}</span><span>⭐ ${tEsc(s.stars)}</span>
                <span>✍️ سهل ${tEsc(s.quiz_easy)} | متوسط ${tEsc(s.quiz_medium)} | صعب ${tEsc(s.quiz_hard)}</span>
            </div>
            <button class="btn btn-ghost" id="resetCodeBtn" onclick="resetStudentCode('${tEsc(s.user_id)}')" style="padding:10px 20px;">🔑 إعادة تعيين الكود السري</button>
            <div id="teacherResetResult"></div>
        </div>
        <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:20px;margin-bottom:16px;">
            <h3 style="margin-bottom:10px;">📋 آخر الأنشطة</h3>${table(['التاريخ', 'القسم', 'التفاصيل', 'النتيجة'], actRows, 'لا توجد أنشطة بعد')}
        </div>
        <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:20px;">
            <h3 style="margin-bottom:10px;">🎮 نتائج اللعبة</h3>${table(['التاريخ', 'المستوى', 'النقاط', 'الوقت'], scoreRows, 'لم يلعب بعد')}
        </div>`;
}

function generateCode() {
    const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    const a = new Uint32Array(8);
    crypto.getRandomValues(a);
    return Array.from(a, n => chars[n % chars.length]).join('');
}

async function resetStudentCode(id) {
    const s = teacherStudents.find(x => x.user_id === id);
    if (!s) return;
    if (!confirm('إعادة تعيين كود التلميذ ' + s.username + '؟ سيُسجَّل خروجه من كل أجهزته.')) return;
    const out = document.getElementById('teacherResetResult');
    const code = generateCode();
    const r = await sb.rpc('teacher_reset_code', { target: id, new_code: code });
    if (r.error) {
        out.innerHTML = '<div style="margin-top:14px;color:#ef4444;">⚠️ تعذّرت العملية، أعد المحاولة</div>';
        return;
    }
    out.innerHTML = `<div style="margin-top:14px;padding:16px;border-radius:12px;background:rgba(16,185,129,0.1);border:2px solid rgba(16,185,129,0.3);text-align:center;">
        <div style="font-size:13px;color:rgba(255,255,255,0.7);margin-bottom:8px;">الكود الجديد (أعطه للتلميذ، ولن يظهر مرة أخرى):</div>
        <div id="newCodeValue" dir="ltr" style="font-size:30px;font-weight:800;letter-spacing:3px;color:#10b981;">${tEsc(code)}</div>
        <div style="font-size:12px;color:rgba(255,255,255,0.6);margin-top:10px;">انصح التلميذ بتغييره إلى كود يتذكره من القائمة: «تغيير الكود السري».</div></div>`;
}
