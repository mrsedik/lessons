/* لوحة تحكم المدرس */

var A = { code: null, data: null, tab: 'overview', exam: null, questions: [], year: '', studentsFor: '' };
var AKEY = 'ms_admin_v1';

/* ---------- login ---------- */
function doAdminLogin(e) {
  e.preventDefault();
  var code = cleanCode(el('ad-code').value);
  var box = el('login-error');
  box.classList.remove('show');
  if (!code) { box.textContent = 'اكتب كود الإدارة الأول.'; box.classList.add('show'); return; }
  var btn = el('ad-submit');
  btn.disabled = true; btn.textContent = 'بيتأكد من الكود...';
  var slow = setTimeout(function () { slowNotice(true); }, 5000);
  api('adminLogin', { adminCode: code }).then(function (r) {
    clearTimeout(slow); slowNotice(false);
    btn.disabled = false; btn.textContent = 'دخول';
    if (!r || !r.ok) {
      box.textContent = (r && r.error) || 'كود الإدارة غير صحيح.';
      box.classList.add('show');
      return;
    }
    A.code = code;
    try { sessionStorage.setItem(AKEY, code); } catch (err) {}
    openAdmin();
  }).catch(function (err) {
    clearTimeout(slow); slowNotice(false);
    btn.disabled = false; btn.textContent = 'دخول';
    box.textContent = (err && err.message) ? err.message : 'مشكلة في الاتصال. جرب تاني.';
    box.classList.add('show');
  });
}

function adminLogout() {
  try { sessionStorage.removeItem(AKEY); } catch (e) {}
  A = { code: null, data: null, tab: 'overview', exam: null, questions: [], year: '' };
  el('screen-admin').classList.add('hidden');
  el('screen-login').classList.remove('hidden');
  el('ad-code').value = '';
}

function openAdmin() {
  el('screen-login').classList.add('hidden');
  el('screen-admin').classList.remove('hidden');
  loadData();
}

function loadData() {
  el('view').innerHTML = '<div class="loader"><div class="spinner"></div></div>';
  api('adminData', { adminCode: A.code }).then(function (r) {
    if (!r || !r.ok) { toast((r && r.error) || 'مش قادر أجيب البيانات'); return; }
    A.data = r;
    setTab(A.tab);
  }).catch(function (e) {
    el('view').innerHTML = '<div class="empty">' + esc(e.message) + '</div>';
  });
}

function adminCall(action, data) {
  var payload = Object.assign({ adminCode: A.code }, data || {});
  return api(action, payload);
}

/* ---------- year filter ---------- */
function years() { return (A.data && A.data.years) || ['Year 1', 'Year 2', 'Year 3', 'Year 4']; }

function yearBar() {
  var html = '<div class="year-bar">';
  html += '<button class="year-chip' + (A.year === '' ? ' active' : '') + '" onclick="setYear(\'\')">كل الصفوف</button>';
  html += '<button class="year-chip' + (A.year === '__none' ? ' active' : '') + '" onclick="setYear(\'__none\')">بدون صف</button>';
  years().forEach(function (y) {
    html += '<button class="year-chip' + (A.year === y ? ' active' : '') + '" onclick="setYear(\'' + y + '\')">' + y + '</button>';
  });
  html += '</div>';
  return html;
}

function setYear(y) { A.year = y; setTab(A.tab); }

function yearLabel() {
  if (!A.year) return '';
  return A.year === '__none' ? 'بدون صف' : A.year;
}

function byYear(list) {
  if (!A.year) return list || [];
  if (A.year === '__none') return (list || []).filter(function (x) { return !x.year; });
  return (list || []).filter(function (x) { return x.year === A.year; });
}

function yearOptions(selected) {
  var sel = (selected === undefined || selected === null) ? (A.year && A.year !== '__none' ? A.year : 'Year 4') : selected;
  var html = '<option value=""' + (sel === '' ? ' selected' : '') + '>بدون صف (محددش)</option>';
  return html + years().map(function (y) {
    return '<option value="' + y + '"' + (y === sel ? ' selected' : '') + '>' + y + '</option>';
  }).join('');
}

/* ---------- tabs ---------- */
function setTab(tab) {
  A.tab = tab;
  document.querySelectorAll('.tabs button[data-t]').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-t') === tab);
  });
  if (tab === 'overview') renderOverview();
  else if (tab === 'students') renderStudents();
  else if (tab === 'lessons') renderLessonsAdmin();
  else if (tab === 'exams') renderExamsAdmin();
  else if (tab === 'results') renderResultsAdmin();
  else if (tab === 'board') renderBoard();
  else if (tab === 'games') renderGamesAdmin();
  else if (tab === 'reports') renderReports();
  window.scrollTo(0, 0);
}

function copyText(txt) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(function () { toast('اتنسخ'); },
      function () { toast(txt); });
  } else {
    toast(txt);
  }
}

/* ---------- overview ---------- */
function renderOverview() {
  var d = A.data || { students: [], exams: [], lessons: [], submissionsCount: 0 };
  var openLessons = (d.lessons || []).filter(function (l) { return l.visible; }).length;
  var html = '<div class="stats">' +
    '<div class="stat"><b>' + d.students.length + '</b><span>طالب</span></div>' +
    '<div class="stat"><b>' + d.exams.length + '</b><span>امتحان</span></div>' +
    '<div class="stat"><b>' + openLessons + ' / ' + (d.lessons || []).length + '</b><span>دروس مفتوحة</span></div>' +
    '</div>';

  html += '<div class="card">' +
    '<p class="card-title">كود الإدارة</p>' +
    '<p class="card-sub">ده الكود اللي بتدخل بيه اللوحة. تقدر تغيّره في أي وقت.</p>' +
    '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span class="code-pill">' + esc(d.adminCode || '') + '</span>' +
      '<button class="copy-btn" onclick="copyText(\'' + esc(d.adminCode || '') + '\')">نسخ</button>' +
    '</div>' +
    '<form onsubmit="changeAdminCode(event)" style="margin-top:16px;display:flex;gap:8px;align-items:flex-end">' +
      '<div class="field" style="flex:1;margin:0"><label>كود إدارة جديد</label>' +
      '<input id="new-admin" type="text" placeholder="MS-XXXXXX" autocomplete="off"></div>' +
      '<button class="btn btn-ghost btn-sm" style="height:48px" type="submit">تغيير</button>' +
    '</form>' +
  '</div>';

  html += '<div class="card">' +
    '<p class="card-title">إجمالي التسليمات</p>' +
    '<p class="card-sub">عدد الامتحانات اللي الطلاب سلّموها لحد الآن.</p>' +
    '<div class="stat" style="max-width:150px"><b>' + (d.submissionsCount || 0) + '</b><span>تسليم</span></div>' +
  '</div>';

  html += '<details class="help"><summary>إزاي تضيف طالب؟</summary><ol>' +
    '<li>افتح تاب <b>الطلاب</b>.</li>' +
    '<li>اكتب اسم الطالب واضغط <b>إضافة طالب</b>.</li>' +
    '<li>هيظهر لك كود الطالب وكود ولي الأمر — ابعت الكود للطالب وهو يدخل بيه.</li>' +
    '<li>لو الكود اتسرّب، اضغط <b>أكواد جديدة</b> والقديم يبقى ملغي على طول.</li></ol></details>';

  html += '<details class="help"><summary>إزاي تضيف امتحان وأسئلته؟</summary><ol>' +
    '<li>افتح تاب <b>الامتحانات</b> واكتب اسم الامتحان ثم <b>إنشاء امتحان</b>.</li>' +
    '<li>اضغط على الامتحان في القائمة عشان تفتح محرر الأسئلة.</li>' +
    '<li>اختار نوع السؤال: <b>اختيار من متعدد</b> أو <b>إجابة قصيرة</b>، واكتب السؤال والإجابة الصحيحة، واضغط إضافة.</li>' +
    '<li>الامتحان بيظهر للطلاب على طول أول ما يكون فيه سؤال واحد على الأقل.</li></ol></details>';

  html += '<details class="help"><summary>إزاي تضيف درس بفيديو؟</summary><ol>' +
    '<li>ارفع الفيديو على يوتيوب واختار الخصوصية <b>Unlisted</b> (غير مدرج).</li>' +
    '<li>افتح تاب <b>الدروس</b>، اكتب عنوان الدرس والوصف، والصق لينك الفيديو.</li>' +
    '<li>اضغط <b>إضافة درس</b> — هيظهر للطلاب على طول، والفيديو بيتشغّل جوه المنصة من غير زرار تحميل.</li></ol></details>';

  el('view').innerHTML = html;
}

function changeAdminCode(e) {
  e.preventDefault();
  var v = el('new-admin').value.trim().toUpperCase();
  if (v.length < 6) { toast('٦ حروف/أرقام على الأقل'); return; }
  adminCall('setAdminCode', { newCode: v }).then(function (r) {
    if (!r || !r.ok) { toast((r && r.error) || 'مش قادر أغيّر الكود'); return; }
    A.code = r.adminCode;
    try { sessionStorage.setItem(AKEY, A.code); } catch (err) {}
    toast('اتغيّر كود الإدارة');
    loadData();
  });
}

/* ---------- students ---------- */
function renderStudents() {
  var allStudents = (A.data && A.data.students) || [];
  var students = byYear(allStudents);
  var html = yearBar();
  html += '<div class="card">' +
    '<p class="card-title">إضافة طالب</p>' +
    '<p class="card-sub">اكتب الاسم واختار الصف، والكودين هيتولّدوا أوتوماتيك.</p>' +
    '<form onsubmit="addStudent(event)">' +
      '<div class="field"><label>اسم الطالب</label>' +
      '<input id="new-st-name" type="text" placeholder="مثال: أحمد محمد" required></div>' +
      '<div class="field"><label>اليوم والوقت (اختياري)</label>' +
      '<input id="new-st-slot" placeholder="Sunday 15:30"></div>' +
      '<div class="field"><label>الصف</label>' +
      '<select id="new-st-year">' + yearOptions() + '</select></div>' +
      '<button class="btn btn-primary" type="submit">إضافة طالب</button>' +
    '</form></div>';

  html += '<div class="section-head"><h3>الطلاب (' + students.length + ')' +
    (yearLabel() ? ' — ' + yearLabel() : '') + '</h3></div>';
  if (!students.length) {
    html += '<div class="empty">لسه مفيش طلاب. ضيف أول طالب من الفورم فوق.</div>';
  }
  students.forEach(function (s) {
    html += '<div class="card" style="padding:14px">' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">' +
        '<div style="min-width:0">' +
          '<h3 style="margin:0;font-size:15.5px">' + esc(s.name) +
          '<span class="year-badge">' + esc(s.year || '') + '</span>' +
          (s.active ? '' : ' <span class="badge red">موقوف</span>') + '</h3>' +
          '<p style="margin:2px 0 8px;font-size:12px;color:#64748b">' +
            (s.attempts ? s.attempts + ' محاولة · أفضل نتيجة ' + s.best + '%' : 'لسه ماحلّش') + '</p>' +
        '</div>' +
        '<button class="btn btn-danger btn-sm" onclick="removeStudent(\'' + esc(s.id) + '\',\'' + esc(s.name) + '\')">حذف</button>' +
      '</div>' +
      '<div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;margin-top:6px">' +
        '<div><div style="color:#64748b;font-size:11.5px">كود الطالب</div>' +
          '<span class="code-pill">' + esc(s.code) + '</span>' +
          '<button class="copy-btn" onclick="copyText(\'' + esc(s.code) + '\')">نسخ</button></div>' +
        '<div><div style="color:#64748b;font-size:11.5px">كود ولي الأمر</div>' +
          '<span class="code-pill">' + esc(s.parentCode) + '</span>' +
          '<button class="copy-btn" onclick="copyText(\'' + esc(s.parentCode) + '\')">نسخ</button></div>' +
      '</div>' +
      (s.slot ? '<p class="card-sub" style="margin:8px 0 0;font-weight:700;color:#0f766e">' + esc(s.slot) + '</p>' : '') +
      '<div class="field" style="margin:10px 0 0"><label style="font-size:11.5px">الصف</label>' +
        '<select onchange="changeStudentYear(\'' + esc(s.id) + '\', this.value)">' + yearOptions(s.year) + '</select></div>' +
      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">' +
        '<button class="btn btn-ghost btn-sm" onclick="newCodes(\'' + esc(s.id) + '\')">أكواد جديدة</button>' +
        '<button class="btn btn-ghost btn-sm" onclick="toggleStudent(\'' + esc(s.id) + '\',' + (!s.active) + ')">' +
          (s.active ? 'إيقاف' : 'تشغيل') + '</button>' +
      '</div>' +
    '</div>';
  });
  el('view').innerHTML = html;
}

function addStudent(e) {
  e.preventDefault();
  var name = el('new-st-name').value.trim();
  var year = el('new-st-year') ? el('new-st-year').value : '';
  if (name.length < 2) { toast('اكتب اسم الطالب'); return; }
  var slotEl = document.getElementById('new-st-slot');
  var slot = slotEl ? slotEl.value : '';
  adminCall('addStudent', { name: name, year: year, slot: slot }).then(function (r) {
    if (!r || !r.ok) { toast((r && r.error) || 'مش قادر أضيف'); return; }
    toast('اتضاف: ' + r.student.name + ' (' + r.student.year + ') — كود ' + r.student.code);
    loadData();
  });
}

function removeStudent(id, name) {
  if (!confirm('متأكد إنك عايز تحذف ' + name + ' وكل نتايجه؟')) return;
  adminCall('deleteStudent', { studentId: id }).then(function (r) {
    if (!r || !r.ok) { toast('مش قادر أحذف'); return; }
    toast('اتحذف');
    loadData();
  });
}

function changeStudentYear(id, year) {
  adminCall('updateStudent', { studentId: id, year: year }).then(function (r) {
    if (!r || !r.ok) { toast('مش قادر أغيّر الصف'); return; }
    toast('الصف اتغيّر لـ ' + year);
    loadData();
  });
}

function toggleStudent(id, active) {
  adminCall('updateStudent', { studentId: id, active: active }).then(function (r) {
    if (!r || !r.ok) { toast('مش قادر أعدّل'); return; }
    loadData();
  });
}

function newCodes(id) {
  if (!confirm('الأكواد القديمة هتبقى ملغية على طول. تكمل؟')) return;
  adminCall('newCodes', { studentId: id }).then(function (r) {
    if (!r || !r.ok) { toast('مش قادر أجدّد'); return; }
    alert('الأكواد الجديدة:\nكود الطالب: ' + r.code + '\nكود ولي الأمر: ' + r.parentCode);
    loadData();
  });
}

/* ---------- lessons ---------- */
function renderLessonsAdmin() {
  var lessons = byYear((A.data && A.data.lessons) || []);
  var html = yearBar();
  html += lessonStudentsPanel();
  html += '<div class="card">' +
    '<p class="card-title">إضافة درس</p>' +
    '<p class="card-sub">الفيديو من يوتيوب (يفضّل Unlisted) — بيتشغّل جوه المنصة.</p>' +
    '<form onsubmit="addLesson(event)">' +
      '<div class="field"><label>عنوان الدرس</label><input id="ls-title" type="text" placeholder="مثال: الدرس الثاني — الضرب" required></div>' +
      '<div class="field"><label>وصف قصير (اختياري)</label><textarea id="ls-desc" placeholder="عن الدرس إيه؟"></textarea></div>' +
      '<div class="field"><label>لينك فيديو يوتيوب</label>' +
        '<input id="ls-yt" type="text" placeholder="https://youtu.be/XXXXXXXXXXX" dir="ltr">' +
        '<div class="hint">لو سبتها فاضية، الدرس ينزل من غير فيديو وتضيفه بعدين.</div></div>' +
      '<div class="field"><label>الصف</label>' +
      '<select id="ls-year">' + yearOptions() + '</select></div>' +
      '<button class="btn btn-primary" type="submit">إضافة درس</button>' +
    '</form></div>';

  html += '<div class="section-head"><h3>الدروس (' + lessons.length + ')' +
    (yearLabel() ? ' — ' + yearLabel() : '') + '</h3></div>';
  if (!lessons.length) html += '<div class="empty">لسه مفيش دروس.</div>';
  if (lessons.length) {
    var openCount = lessons.filter(function (l) { return l.visible; }).length;
    html += '<div class="vis-summary">' +
      '<div class="vis-counts">' +
        '<span class="badge green">مفتوح ' + openCount + '</span>' +
        '<span class="badge gray">مقفول ' + (lessons.length - openCount) + '</span>' +
      '</div>' +
      '<p>الطالب بيشوف الدروس المفتوحة بس، وبنفس الترتيب ده. افتح درس واحد مع كل حصة.</p>' +
    '</div>';
  }
  lessons.forEach(function (l, i) {
    var open = !!l.visible;
    html += '<div class="card lesson-row' + (open ? ' is-open' : '') + '" style="padding:14px">' +
      '<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start">' +
        '<div style="min-width:0"><h3 style="margin:0;font-size:15px">' + (i + 1) + '. ' + esc(l.title) +
          '<span class="year-badge">' + esc(l.year || '') + '</span>' +
          (open ? '<span class="badge green">مفتوح</span>' : '<span class="badge gray">مقفول</span>') +
          '</h3>' +
        '<p style="margin:4px 0 0;font-size:12.5px;color:#64748b">' +
          (l.youtubeId ? 'فيديو مربوط ✓' : 'من غير فيديو') +
          (l.hasPages ? ' · المذكرة مربوطة ✓' : '') +
          (l.examId ? ' · امتحان مربوط ✓' : ' · من غير امتحان') +
          (l.students && l.students.length
            ? ' · <b style="color:#0f766e">لطلبة محددين (' + l.students.length + ')</b>'
            : ' · لكل طلبة السنة') +
          (l.desc ? ' · ' + esc(l.desc) : '') + '</p></div>' +
        '<div class="lesson-actions">' +
          '<button class="btn btn-sm ' + (open ? 'btn-close-lesson' : 'btn-primary') + '" onclick="toggleLesson(\'' + esc(l.id) + '\',' + (open ? 'false' : 'true') + ')">' +
            (open ? 'اقفل' : 'افتح') + '</button>' +
          '<button class="btn btn-sm" onclick="openLessonStudents(\'' + esc(l.id) + '\')">الطلبة</button>' +
          '<span class="preview-group">' +
            '<a class="btn btn-sm btn-preview" target="_blank" rel="noopener" href="' + previewUrl(l.id, 'lesson') + '">افتح الدرس</a>' +
            (l.examId ? '<a class="btn btn-sm btn-preview" target="_blank" rel="noopener" href="' + previewUrl(l.id, 'test') + '">الامتحان</a>' : '') +
            '<a class="btn btn-sm btn-preview" target="_blank" rel="noopener" href="' + previewUrl(l.id, 'game') + '">اللعبة</a>' +
          '</span>' +
          '<button class="btn btn-danger btn-sm" onclick="removeLesson(\'' + esc(l.id) + '\')">حذف</button>' +
        '</div>' +
      '</div></div>';
  });
  el('view').innerHTML = html;
}

/* معاينة الدرس زي الطالب: بتفتح المنصة في تاب جديد بحساب المعاينة */
function previewUrl(id, view) {
  return 'index.html?preview=' + encodeURIComponent(id) + '&view=' + encodeURIComponent(view || 'lesson');
}
function previewLesson(id, view) {
  window.open(previewUrl(id, view), '_blank', 'noopener');
}

function toggleLesson(id, makeVisible) {  var open = !!makeVisible;
  adminCall('updateLesson', { lessonId: id, visible: open }).then(function (r) {
    if (!r || !r.ok) { toast((r && r.error) || 'مش قادر أغيّر حالة الدرس'); return; }
    (A.data.lessons || []).forEach(function (l) { if (l.id === id) l.visible = open; });
    toast(open ? 'الدرس اتفتح للطلاب' : 'الدرس اتقفل');
    setTab('lessons');
  }).catch(function (e) { toast((e && e.message) || 'مشكلة في الاتصال'); });
}

/* تحديد الدرس لطلبة معينين: من غير تحديد = كل طلبة السنة */
function lessonStudentsPanel() {
  var id = A.studentsFor;
  if (!id) return '';
  var lessons = (A.data && A.data.lessons) || [];
  var l = null;
  for (var i = 0; i < lessons.length; i++) if (lessons[i].id === id) l = lessons[i];
  if (!l) return '';
  var chosen = l.students || [];
  var all = (A.data && A.data.students) || [];
  var list = all.filter(function (s) { return (s.year || '') === (l.year || ''); });
  list.sort(function (a, b) { return String(a.name).localeCompare(String(b.name), 'ar'); });
  var html = '<div class="card" style="border:2px solid #0f766e">' +
    '<p class="card-title">طلبة درس: ' + esc(l.title) + '</p>' +
    '<p class="card-sub">الدرس ده هيظهر للطلبة اللي عليها علامة بس. لو مفيش ولا علامة، كل طلبة ' +
      esc(l.year || 'السنة') + ' هيشوفوه. الطالب اللي مش محدد مش هيشوف الدرس ولا الامتحان ولا اللعبة بتاعته.</p>';
  if (!list.length) html += '<div class="empty">مفيش طلبة متسجلين في ' + esc(l.year || 'السنة دي') + '.</div>';
  list.forEach(function (s) {
    html += '<label style="display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid #eef2f7;cursor:pointer">' +
      '<input class="stu-pick" type="checkbox" value="' + esc(s.id) + '"' +
        (chosen.indexOf(s.id) !== -1 ? ' checked' : '') + '>' +
      '<span style="font-size:14px">' + esc(s.name) +
        '<span class="badge gray" style="margin-inline-start:8px">' + esc(s.code) + '</span>' +
        (s.active ? '' : '<span class="badge gray" style="margin-inline-start:6px">موقوف</span>') +
      '</span></label>';
  });
  html += '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">' +
    '<button class="btn btn-primary btn-sm" onclick="saveLessonStudents(\'' + esc(id) + '\')">حفظ التحديد</button>' +
    '<button class="btn btn-sm" onclick="markAllStudents(true)">حدد الكل</button>' +
    '<button class="btn btn-sm" onclick="markAllStudents(false)">امسح التحديد</button>' +
    '<button class="btn btn-sm btn-danger" onclick="closeLessonStudents()">إلغاء</button>' +
    '</div></div>';
  return html;
}

function openLessonStudents(id) {
  A.studentsFor = id;
  renderLessonsAdmin();
  window.scrollTo(0, 0);
}

function closeLessonStudents() {
  A.studentsFor = '';
  renderLessonsAdmin();
}

function markAllStudents(on) {
  var boxes = document.querySelectorAll('.stu-pick');
  for (var i = 0; i < boxes.length; i++) boxes[i].checked = !!on;
}

function saveLessonStudents(id) {
  var ids = [];
  var boxes = document.querySelectorAll('.stu-pick:checked');
  for (var i = 0; i < boxes.length; i++) ids.push(boxes[i].value);
  adminCall('updateLesson', { lessonId: id, students: ids }).then(function (r) {
    if (!r || !r.ok) { toast((r && r.error) || 'مش قادر أحفظ التحديد'); return; }
    toast(ids.length ? 'الدرس بقى للطلبة المحددين بس (' + ids.length + ')' : 'الدرس بقى لكل طلبة السنة');
    A.studentsFor = '';
    loadData();
  }).catch(function (e) { toast((e && e.message) || 'مشكلة في الاتصال'); });
}

function addLesson(e) {
  e.preventDefault();
  var title = el('ls-title').value.trim();
  var desc = el('ls-desc').value.trim();
  var yt = el('ls-yt').value.trim();
  var year = el('ls-year') ? el('ls-year').value : '';
  if (!title) return;
  adminCall('addLesson', { title: title, desc: desc, youtubeId: yt, year: year }).then(function (r) {
    if (!r || !r.ok) { toast((r && r.error) || 'مش قادر أضيف الدرس'); return; }
    toast('اتضاف الدرس');
    loadData();
  });
}

function removeLesson(id) {
  if (!confirm('حذف الدرس؟')) return;
  adminCall('deleteLesson', { lessonId: id }).then(function (r) {
    if (!r || !r.ok) { toast('مش قادر أحذف'); return; }
    toast('اتحذف');
    loadData();
  });
}

/* ---------- exams ---------- */
function renderExamsAdmin() {
  if (A.exam) { renderExamEditor(); return; }
  var exams = byYear((A.data && A.data.exams) || []);
  var html = yearBar();
  html += '<div class="card">' +
    '<p class="card-title">إنشاء امتحان</p>' +
    '<p class="card-sub">بعد الإنشاء اضغط عليه عشان تضيف الأسئلة.</p>' +
    '<form onsubmit="addExam(event)">' +
      '<div class="field"><label>اسم الامتحان</label><input id="ex-title" type="text" placeholder="مثال: امتحان الوحدة الأولى" required></div>' +
      '<div class="field"><label>وصف (اختياري)</label><input id="ex-desc" type="text" placeholder="مثال: جمع وطرح — ١٠ أسئلة"></div>' +
      '<div class="field"><label>الصف</label>' +
      '<select id="ex-year">' + yearOptions() + '</select></div>' +
      '<button class="btn btn-primary" type="submit">إنشاء امتحان</button>' +
    '</form></div>';

  html += '<div class="section-head"><h3>الامتحانات (' + exams.length + ')' +
    (yearLabel() ? ' — ' + yearLabel() : '') + '</h3></div>';
  if (!exams.length) html += '<div class="empty">لسه مفيش امتحانات.</div>';
  exams.forEach(function (x) {
    html += '<div class="list-item" onclick="openExam(\'' + esc(x.id) + '\')">' +
      '<div class="ico amber">✎</div>' +
      '<div style="min-width:0"><h3>' + esc(x.title) +
        '<span class="year-badge">' + esc(x.year || '') + '</span></h3>' +
      '<p>' + x.questionsCount + ' سؤال · ' + x.maxScore + ' درجة · ' +
        (x.published ? '<span class="badge green">ظاهر للطلاب</span>' : '<span class="badge red">مخفي</span>') +
      '</p></div><div class="go">‹</div></div>';
  });
  el('view').innerHTML = html;
}

function addExam(e) {
  e.preventDefault();
  var title = el('ex-title').value.trim();
  var desc = el('ex-desc').value.trim();
  var year = el('ex-year') ? el('ex-year').value : '';
  if (!title) return;
  adminCall('addExam', { title: title, desc: desc, year: year }).then(function (r) {
    if (!r || !r.ok) { toast((r && r.error) || 'مش قادر أنشئ'); return; }
    toast('اتعمل الامتحان — ضيف أسئلته');
    A.exam = r.exam;
    loadQuestions(r.exam.id);
  });
}

function openExam(id) {
  A.exam = null;
  (A.data.exams || []).forEach(function (x) { if (x.id === id) A.exam = x; });
  loadQuestions(id);
}

function loadQuestions(examId) {
  el('view').innerHTML = '<div class="loader"><div class="spinner"></div></div>';
  adminCall('examQuestions', { examId: examId }).then(function (r) {
    if (!r || !r.ok) { toast((r && r.error) || 'مش قادر أجيب الأسئلة'); return; }
    A.questions = r.questions || [];
    renderExamEditor();
  });
}

function renderExamEditor() {
  var x = A.exam || { id: '', title: 'امتحان', published: true };
  var qs = A.questions || [];
  var html = '<button class="btn btn-ghost btn-sm" style="margin-bottom:14px" onclick="backToExams()">‹ كل الامتحانات</button>' +
    '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px">' +
      '<div><h3 style="margin:0;font-size:16px">' + esc(x.title) +
        '<span class="year-badge">' + esc(x.year || '') + '</span></h3>' +
      '<p style="margin:4px 0 0;font-size:12.5px;color:#64748b">' + qs.length + ' سؤال</p></div>' +
      '<button class="btn btn-danger btn-sm" onclick="removeExam(\'' + esc(x.id) + '\')">حذف الامتحان</button>' +
    '</div>' +
    '<label class="toggle" style="margin-top:12px"><input type="checkbox"' + (x.published ? ' checked' : '') +
      ' onchange="togglePublish(\'' + esc(x.id) + '\',this.checked)"> ظاهر للطلاب</label>' +
    '</div>';

  html += '<div class="section-head"><h3>إضافة سؤال</h3></div>' +
    '<div class="card">' +
      '<form onsubmit="addQuestion(event)">' +
        '<div class="field"><label>نوع السؤال</label>' +
          '<select id="q-type" onchange="switchQType()">' +
            '<option value="mcq">اختيار من متعدد</option>' +
            '<option value="short">إجابة قصيرة</option>' +
          '</select></div>' +
        '<div class="field"><label>نص السؤال</label>' +
          '<textarea id="q-text" placeholder="مثال: ٢٥ + ١٧ = ؟" required></textarea></div>' +
        '<div id="q-mcq">' +
          '<div class="field"><label>الاختيارات (٢ على الأقل)</label>' +
            '<input id="q-c0" type="text" placeholder="الاختيار ١" style="margin-bottom:8px">' +
            '<input id="q-c1" type="text" placeholder="الاختيار ٢" style="margin-bottom:8px">' +
            '<input id="q-c2" type="text" placeholder="الاختيار ٣ (اختياري)" style="margin-bottom:8px">' +
            '<input id="q-c3" type="text" placeholder="الاختيار ٤ (اختياري)">' +
          '</div>' +
          '<div class="field"><label>الإجابة الصحيحة</label>' +
            '<select id="q-correct"><option value="0">الاختيار ١</option><option value="1">الاختيار ٢</option>' +
            '<option value="2">الاختيار ٣</option><option value="3">الاختيار ٤</option></select></div>' +
        '</div>' +
        '<div id="q-short" class="hidden">' +
          '<div class="field"><label>الإجابة الصحيحة</label>' +
            '<input id="q-sans" type="text" placeholder="مثال: 56"></div>' +
          '<div class="field"><label>إجابات بديلة (اختياري)</label>' +
            '<input id="q-alt" type="text" placeholder="افصل بينهم بـ | مثال: ٥٦|56.0">' +
            '<div class="hint">بتتقبل زي ما هي، من غير حساسية للمسافات أو الأرقام العربية.</div></div>' +
        '</div>' +
        '<div class="field"><label>درجة السؤال</label>' +
          '<input id="q-points" type="number" min="1" value="1" inputmode="numeric"></div>' +
        '<button class="btn btn-primary" type="submit">إضافة السؤال</button>' +
      '</form>' +
    '</div>';

  html += '<div class="section-head"><h3>الأسئلة (' + qs.length + ')</h3></div>';
  if (!qs.length) html += '<div class="empty">لسه مفيش أسئلة. الامتحان مش هيظهر للطلاب غير لما تضيف سؤال.</div>';
  qs.forEach(function (q, i) {
    var ans = q.type === 'mcq'
      ? (q.choices[Number(q.correct)] !== undefined ? q.choices[Number(q.correct)] : '—')
      : q.correct + (q.alternatives ? ' (بدائل: ' + q.alternatives + ')' : '');
    html += '<div class="q-item">' +
      '<div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start">' +
        '<p class="q">' + (i + 1) + '. ' + esc(q.text) + '</p>' +
        '<button class="btn btn-danger btn-sm" onclick="removeQuestion(\'' + esc(q.id) + '\')">حذف</button>' +
      '</div>' +
      '<p class="meta">' + (q.type === 'mcq' ? 'اختيار من متعدد' : 'إجابة قصيرة') + ' · ' + q.points + ' درجة' +
        (q.type === 'mcq' && q.choices.length ? ' · ' + esc(q.choices.join(' / ')) : '') + '</p>' +
      '<p class="ans">✓ الإجابة الصحيحة: ' + esc(ans) + '</p>' +
    '</div>';
  });
  el('view').innerHTML = html;
  switchQType();
  window.scrollTo(0, 0);
}

function switchQType() {
  var t = el('q-type');
  if (!t) return;
  var mcq = t.value === 'mcq';
  el('q-mcq').classList.toggle('hidden', !mcq);
  el('q-short').classList.toggle('hidden', mcq);
}

function backToExams() {
  A.exam = null;
  A.questions = [];
  loadData();
}

function addQuestion(e) {
  e.preventDefault();
  var type = el('q-type').value;
  var text = el('q-text').value.trim();
  if (!text) { toast('اكتب نص السؤال'); return; }
  var payload = { examId: A.exam.id, type: type, text: text, points: Number(el('q-points').value) || 1 };
  if (type === 'mcq') {
    payload.choices = [el('q-c0').value, el('q-c1').value, el('q-c2').value, el('q-c3').value]
      .map(function (v) { return v.trim(); }).filter(function (v) { return v !== ''; });
    payload.correct = Number(el('q-correct').value);
  } else {
    payload.correct = el('q-sans').value.trim();
    payload.alternatives = el('q-alt').value.trim();
    if (!payload.correct) { toast('اكتب الإجابة الصحيحة'); return; }
  }
  adminCall('addQuestion', payload).then(function (r) {
    if (!r || !r.ok) { toast((r && r.error) || 'مش قادر أضيف السؤال'); return; }
    toast('اتضاف السؤال');
    loadQuestions(A.exam.id);
  });
}

function removeQuestion(id) {
  if (!confirm('حذف السؤال؟')) return;
  adminCall('deleteQuestion', { questionId: id }).then(function () {
    loadQuestions(A.exam.id);
  });
}

function togglePublish(id, pub) {
  adminCall('updateExam', { examId: id, published: pub }).then(function (r) {
    if (!r || !r.ok) { toast('مش قادر أعدّل'); return; }
    if (A.exam) A.exam.published = pub;
    toast(pub ? 'بقى ظاهر للطلاب' : 'بقى مخفي');
  });
}

function removeExam(id) {
  if (!confirm('حذف الامتحان وكل أسئلته ونتايجه؟')) return;
  adminCall('deleteExam', { examId: id }).then(function () {
    A.exam = null;
    toast('اتحذف');
    loadData();
  });
}

/* ---------- results ---------- */
function renderResultsAdmin() {
  var exams = (A.data && A.data.exams) || [];
  var opts = '<option value="">كل الامتحانات</option>';
  exams.forEach(function (x) { opts += '<option value="' + esc(x.id) + '">' + esc(x.title) + '</option>'; });

  el('view').innerHTML =
    '<div class="card"><div class="field" style="margin:0">' +
      '<label>فلتر بالامتحان</label>' +
      '<select id="res-filter" onchange="loadResults()">' + opts + '</select>' +
    '</div></div>' +
    '<div id="res-body"><div class="loader"><div class="spinner"></div></div></div>';
  loadResults();
}

function loadResults() {
  var examId = el('res-filter') ? el('res-filter').value : '';
  adminCall('allResults', { examId: examId }).then(function (r) {
    if (!r || !r.ok) { el('res-body').innerHTML = '<div class="empty">' + esc((r && r.error) || 'مش قادر أجيب النتائج') + '</div>'; return; }
    var rows = r.results || [];
    var html = '<div class="section-head"><h3>النتائج (' + rows.length + ')</h3></div>';
    if (!rows.length) {
      html += '<div class="empty">مفيش تسليمات لحد الآن.</div>';
    } else {
      rows.forEach(function (s) {
        html += '<div class="card" style="padding:14px;margin-bottom:10px">' +
          '<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start">' +
            '<div style="min-width:0"><h3 style="margin:0;font-size:15px">' + esc(s.studentName) + '</h3>' +
            '<p style="margin:3px 0 0;font-size:12.5px;color:#64748b">' + esc(s.examTitle) + ' · ' + fmtDateTime(s.date) + '</p></div>' +
            '<span class="badge ' + (s.percent >= 50 ? 'green' : 'red') + '">' + s.score + '/' + s.max + ' · ' + s.percent + '%</span>' +
          '</div>' +
          '<button class="btn btn-danger btn-sm" style="margin-top:10px" onclick="removeSubmission(\'' + esc(s.id) + '\')">حذف التسليم</button>' +
        '</div>';
      });
    }
    el('res-body').innerHTML = html;
  });
}

function removeSubmission(id) {
  if (!confirm('حذف التسليم ده؟')) return;
  adminCall('deleteSubmission', { submissionId: id }).then(function () {
    loadResults();
    loadData();
  });
}

/* ---------- boot ---------- */
(function () {
  var saved = null;
  try { saved = sessionStorage.getItem(AKEY); } catch (e) {}
  if (saved) {
    A.code = saved;
    api('adminLogin', { adminCode: saved }).then(function (r) {
      if (r && r.ok) openAdmin();
      else { try { sessionStorage.removeItem(AKEY); } catch (e) {} }
    }).catch(function () {});
  }
})();

/* ===================== ترتيب الصفوف ===================== */

function boardYear() {
  return (A.year && A.year !== '__none') ? A.year : 'Year 4';
}

function fmtMs(ms) {
  ms = Number(ms) || 0;
  if (!ms) return '—';
  var s = Math.round(ms / 1000);
  var m = Math.floor(s / 60);
  return m + ':' + ('0' + (s % 60)).slice(-2);
}

function fmtWhen(iso) {
  if (!iso) return '';
  var d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  var p = function (n) { return ('0' + n).slice(-2); };
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}

function renderBoard() {
  var yr = boardYear();
  el('view').innerHTML = yearBar() + '<div class="loader"><div class="spinner"></div></div>';
  adminCall('yearBoard', { year: yr }).then(function (r) {
    if (!r || !r.ok) {
      el('view').innerHTML = yearBar() + '<div class="empty">' + esc((r && r.error) || 'مش قادر أجيب الترتيب') + '</div>';
      return;
    }
    var rows = r.rows || [];
    var html = yearBar();
    html += '<div class="card">' +
      '<p class="card-title">ترتيب ' + esc(r.year) + '</p>' +
      '<p class="card-sub">' + rows.length + ' طالب · الترتيب على مجموع الامتحانات واللعبة (من ٢٠٠). لو الدرجات متساوية، الأسرع وقتًا يتقدّم.</p>';
    if (!rows.length) {
      html += '<div class="empty">مفيش طلاب في الصف ده.</div></div>';
      el('view').innerHTML = html;
      return;
    }
    html += '<div class="board">';
    rows.forEach(function (x) {
      var initial = esc((x.name || '?').trim().charAt(0));
      var photo = x.photo
        ? '<img class="board-photo" src="' + x.photo + '" alt="">'
        : '<div class="board-photo board-initial">' + initial + '</div>';
      var atts = x.attempts || [];
      var attHtml = atts.length
        ? '<details class="board-att"><summary>' + atts.length + ' محاولة لعبة</summary><ul>' +
          atts.map(function (a) {
            return '<li>' + esc(a.game) + ' — <b>' + a.score + '/' + a.max + '</b> (' + a.percent + '%) · ' +
              fmtMs(a.ms) + ' · ' + esc(fmtWhen(a.at)) +
              ' <button class="copy-btn" onclick="deleteAttempt(\'' + esc(a.id) + '\')">مسح</button></li>';
          }).join('') + '</ul></details>'
        : '<div class="board-sub">مفيش محاولات لعبة</div>';
      html += '<div class="board-row' + (x.rank <= 3 ? ' top' : '') + '">' +
        '<div class="board-rank">' + x.rank + '</div>' +
        photo +
        '<div class="board-main">' +
          '<div class="board-name">' + esc(x.name) + '</div>' +
          '<div class="board-sub">امتحانات ' + x.examPct + '% (' + x.exams + ') · لعبة ' + x.gamePct + '% (' + x.games + ') · ' + fmtMs(x.ms) + '</div>' +
          attHtml +
        '</div>' +
        '<div class="board-total">' + (x.combined === null ? '—' : x.combined) + '</div>' +
        '<div class="board-actions">' +
          '<button class="btn btn-ghost btn-sm" onclick="pickStudentPhoto(\'' + esc(x.studentId) + '\')">' +
            (x.photo ? 'تغيير الصورة' : 'إضافة صورة') + '</button>' +
        '</div>' +
      '</div>';
    });
    html += '</div></div>';
    el('view').innerHTML = html;
  }).catch(function (e) {
    el('view').innerHTML = yearBar() + '<div class="empty">' + esc(e.message) + '</div>';
  });
}

function renderGamesAdmin() {
  el('view').innerHTML = '<div class="loader"><div class="spinner"></div></div>';
  adminCall('gamesOverview', {}).then(function (r) {
    if (!r || !r.ok) {
      el('view').innerHTML = '<div class="empty">' + esc((r && r.error) || 'مش قادر أجيب الألعاب') + '</div>';
      return;
    }
    var games = r.games || [];
    var html = '<div class="card">' +
      '<p class="card-title">الألعاب</p>' +
      '<p class="card-sub">كل لعبة وعدد محاولاتها ومتوسط الدرجات. الدرجة بتتحسب على السيرفر من إجابات الطالب، مش من المتصفح.</p>';
    if (!games.length) {
      html += '<div class="empty">مفيش ألعاب.</div></div>';
      el('view').innerHTML = html;
      return;
    }
    games.forEach(function (g) {
      var rows = g.rows || [];
      html += '<div class="board-row" style="grid-template-columns:1fr auto">' +
        '<div class="board-main">' +
          '<div class="board-name">' + esc(g.title) + '</div>' +
          '<div class="board-sub">' + esc(g.year || '') + ' · ' + esc(g.lessonTitle || 'درس محذوف') + ' · ' +
            (g.visible ? 'الدرس ظاهر للطلاب' : 'الدرس مخفي') + '</div>' +
          '<div class="board-sub">' + g.attempts + ' محاولة · ' + g.students + ' طالب · متوسط ' +
            g.avg + '% · أفضل ' + g.best + '%</div>' +
          (rows.length
            ? '<details class="board-att"><summary>كل المحاولات (' + rows.length + ')</summary><ul>' +
              rows.map(function (a) {
                return '<li>' + esc(a.student) + ' (' + esc(a.year) + ') — <b>' + a.score + '/' + a.max + '</b> (' +
                  a.percent + '%) · ' + fmtMs(a.ms) + ' · ' + esc(fmtWhen(a.at)) +
                  ' <button class="copy-btn" onclick="deleteGameAttemptRow(\'' + esc(a.id) + '\')">مسح</button></li>';
              }).join('') + '</ul></details>'
            : '<div class="board-sub">مفيش محاولات لسه</div>') +
        '</div>' +
        '<div class="board-total">' + g.attempts + '</div>' +
      '</div>';
    });
    html += '</div>';
    el('view').innerHTML = html;
  }).catch(function (e) {
    el('view').innerHTML = '<div class="empty">' + esc(e.message) + '</div>';
  });
}

function deleteGameAttemptRow(id) {
  if (!confirm('أمسح المحاولة دي؟')) return;
  adminCall('deleteGameAttempt', { attemptId: id }).then(function (r) {
    if (!r || !r.ok) { toast((r && r.error) || 'مش قادر أمسح'); return; }
    toast('اتمسحت');
    renderGamesAdmin();
  }).catch(function (e) { toast(e.message); });
}

function deleteAttempt(id) {
  if (!confirm('أمسح المحاولة دي؟')) return;
  adminCall('deleteGameAttempt', { attemptId: id }).then(function (r) {
    if (!r || !r.ok) { toast((r && r.error) || 'مش قادر أمسح'); return; }
    toast('اتمسحت');
    renderBoard();
  }).catch(function (e) { toast(e.message); });
}

function pickStudentPhoto(studentId) {
  var inp = document.createElement('input');
  inp.type = 'file';
  inp.accept = 'image/*';
  inp.onchange = function () {
    var f = inp.files && inp.files[0];
    if (!f) return;
    toast('بجهّز الصورة…');
    resizePhoto(f, function (dataUrl) {
      adminCall('setStudentPhoto', { studentId: studentId, photo: dataUrl }).then(function (r) {
        if (!r || !r.ok) { toast((r && r.error) || 'مش قادر أحفظ الصورة'); return; }
        toast('الصورة اتحفظت');
        loadData();
      }).catch(function (e) { toast(e.message); });
    });
  };
  inp.click();
}

function resizePhoto(file, cb) {
  var reader = new FileReader();
  reader.onload = function () {
    var img = new Image();
    img.onload = function () {
      var size = 240;
      var c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      var ctx = c.getContext('2d');
      var s = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
      cb(c.toDataURL('image/jpeg', 0.8));
    };
    img.onerror = function () { toast('الصورة مش مقروءة'); };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

/* ---------- التقارير ---------- */
function rpDate(iso) {
  if (!iso) return '—';
  var d = new Date(iso);
  if (isNaN(d.getTime())) return '—';
  var days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var h = d.getHours(), m = d.getMinutes();
  var ap = h < 12 ? 'ص' : 'م';
  var hh = h % 12; if (hh === 0) hh = 12;
  return days[d.getDay()] + ' ' + hh + ':' + (m < 10 ? '0' + m : m) + ' ' + ap;
}
function rpDur(sec) {
  sec = Number(sec) || 0;
  if (sec < 60) return sec + ' ث';
  var m = Math.round(sec / 60);
  if (m < 60) return m + ' د';
  return Math.floor(m / 60) + ' س ' + (m % 60) + ' د';
}
function renderReports() {
  if (A.reportFor) { renderStudentReport(A.reportFor); return; }
  el('view').innerHTML = '<div class="loader"><div class="spinner"></div></div>';
  adminCall('reportsData', {}).then(function (r) {
    if (!r || !r.ok) { toast((r && r.error) || 'مش قادر أجيب التقارير'); return; }
    A.reports = r.students || [];
    var list = A.reports.filter(function (s) { return !A.year || s.year === A.year; });
    list.sort(function (a, b) {
      var x = a.lastActivity || '', y = b.lastActivity || '';
      if (x === y) return String(a.name).localeCompare(String(b.name), 'ar');
      return x < y ? 1 : -1;
    });
    var html = yearBar();
    html += '<div class="card"><p class="card-title">تقارير الطلبة</p>' +
      '<p class="card-sub">اضغط على أي طالب تشوف كل محاولاته وجلساته. آخر دخول ومدة الاستخدام بتتسجل من دلوقتي.</p></div>';
    if (!list.length) html += '<div class="empty">مفيش طلبة في الصف ده.</div>';
    list.forEach(function (s) {
      var bits = [];
      bits.push('<span class="badge ' + (s.lastActivity ? 'green' : 'gray') + '">آخر نشاط: ' + rpDate(s.lastActivity) + '</span>');
      bits.push('<span class="badge gray">مدة: ' + rpDur(s.totalSeconds) + '</span>');
      bits.push('<span class="badge gray">فيديو: ' + (s.videoCount || 0) + '</span>');
      bits.push('<span class="badge gray">امتحانات: ' + (s.examCount || 0) + (s.examAvg === null ? '' : ' · ' + s.examAvg + '%') + '</span>');
      bits.push('<span class="badge gray">ألعاب: ' + (s.gameCount || 0) + (s.gameAvg === null ? '' : ' · ' + s.gameAvg + '%') + '</span>');
      html += '<div class="card" style="cursor:pointer" onclick="A.reportFor=\'' + esc(s.id) + '\';renderReports()">' +
        '<p class="card-title">' + esc(s.name) + (s.active ? '' : ' <span class="badge gray">موقوف</span>') + '</p>' +
        '<p class="card-sub">' + esc(s.year || 'بدون صف') + ' · ' + esc(s.code) + ' · آخر دخول: ' + rpDate(s.lastLoginAt) + '</p>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">' + bits.join('') + '</div>' +
        '</div>';
    });
    el('view').innerHTML = html;
  }).catch(function (e) { toast((e && e.message) || 'مشكلة في الاتصال'); });
}
function renderStudentReport(id) {
  var s = null;
  (A.reports || []).forEach(function (x) { if (x.id === id) s = x; });
  if (!s) { A.reportFor = ''; renderReports(); return; }
  var html = '<button class="btn btn-ghost btn-sm" style="margin-bottom:12px" onclick="A.reportFor=\'\';renderReports()">‹ كل الطلبة</button>';
  html += '<div class="card"><p class="card-title">' + esc(s.name) + '</p>' +
    '<p class="card-sub">' + esc(s.year || '') + ' · ' + esc(s.code) + '</p>' +
    '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">' +
      '<span class="badge green">آخر دخول: ' + rpDate(s.lastLoginAt) + '</span>' +
      '<span class="badge gray">إجمالي المدة: ' + rpDur(s.totalSeconds) + '</span>' +
      '<span class="badge gray">فيديو: ' + (s.videoCount || 0) + '</span>' +
      '<span class="badge gray">امتحانات: ' + (s.examCount || 0) + '</span>' +
      '<span class="badge gray">ألعاب: ' + (s.gameCount || 0) + '</span>' +
    '</div></div>';
  html += '<div class="card"><p class="card-title">الامتحانات (' + (s.exams || []).length + ')</p>';
  if (!(s.exams || []).length) html += '<div class="empty">مفيش محاولات.</div>';
  (s.exams || []).forEach(function (x) {
    html += '<div style="display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid #eef2f7">' +
      '<span style="font-size:14px">' + esc(x.title) + '<br><span style="color:#64748b;font-size:12px">' + rpDate(x.at) + '</span></span>' +
      '<span style="font-weight:700;color:' + (x.percent >= 50 ? '#0f766e' : '#b91c1c') + '">' + x.score + '/' + x.max + '</span></div>';
  });
  html += '</div>';
  html += '<div class="card"><p class="card-title">الألعاب (' + (s.games || []).length + ')</p>';
  if (!(s.games || []).length) html += '<div class="empty">مفيش محاولات.</div>';
  (s.games || []).forEach(function (x) {
    html += '<div style="display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid #eef2f7">' +
      '<span style="font-size:14px">' + esc(x.title) + '<br><span style="color:#64748b;font-size:12px">' + rpDate(x.at) + '</span></span>' +
      '<span style="font-weight:700;color:' + (x.percent >= 50 ? '#0f766e' : '#b91c1c') + '">' + x.score + '/' + x.max + '</span></div>';
  });
  html += '</div>';
  html += '<div class="card"><p class="card-title">الفيديوهات (' + (s.videos || []).length + ')</p>';
  if (!(s.videos || []).length) html += '<div class="empty">مفيش مشاهدات مسجلة.</div>';
  (s.videos || []).forEach(function (x) {
    html += '<div style="display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid #eef2f7">' +
      '<span style="font-size:14px">' + esc(x.title || 'درس') + '</span>' +
      '<span style="color:#64748b;font-size:12px">' + rpDate(x.at) + '</span></div>';
  });
  html += '</div>';
  html += '<div class="card"><p class="card-title">الجلسات (' + (s.sessions || []).length + ')</p>';
  if (!(s.sessions || []).length) html += '<div class="empty">مفيش جلسات مسجلة.</div>';
  (s.sessions || []).slice(0, 40).forEach(function (x) {
    html += '<div style="display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid #eef2f7">' +
      '<span style="font-size:14px">' + rpDate(x.at) + '</span>' +
      '<span style="color:#334155;font-size:13px">' + rpDur(x.seconds) + '</span></div>';
  });
  html += '</div>';
  el('view').innerHTML = html;
}
