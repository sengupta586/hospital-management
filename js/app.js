/* CarePoint HMS – front-end only demo. Replace the login check with a real API call. */
const USERS = { admin: { pass: 'admin123', name: 'Admin' }, doctor: { pass: 'doctor123', name: 'Dr. Mukherjee' } };

/* ---------- Login page ---------- */
const form = document.getElementById('loginForm');
if (form) {
  const err = document.getElementById('error');
  const pw = document.getElementById('password');

  document.getElementById('togglePw').addEventListener('click', e => {
    const show = pw.type === 'password';
    pw.type = show ? 'text' : 'password';
    e.currentTarget.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const u = document.getElementById('username').value.trim().toLowerCase();
    const role = document.getElementById('role').value;
    if (!u || !pw.value) { err.textContent = 'Enter your username and password.'; err.classList.add('show'); return; }
    const match = USERS[u];
    if (!match || match.pass !== pw.value) { err.textContent = 'Username or password is incorrect. Check them and try again.'; err.classList.add('show'); return; }
    const store = document.getElementById('remember').checked ? localStorage : sessionStorage;
    store.setItem('hms_user', JSON.stringify({ name: match.name, role }));
    location.href = 'dashboard.html';
  });
}

/* ---------- Dashboard page ---------- */
if (document.body.dataset.page === 'dashboard') {
  const saved = sessionStorage.getItem('hms_user') || localStorage.getItem('hms_user');
  if (!saved) location.replace('index.html');
  else {
    const user = JSON.parse(saved);
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userRole').textContent = user.role;
    document.getElementById('avatar').textContent = user.name.replace('Dr. ', '')[0];
    const h = new Date().getHours();
    document.getElementById('greeting').textContent =
      (h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening') + ', ' + user.name;
  }

  document.getElementById('logout').addEventListener('click', () => {
    sessionStorage.removeItem('hms_user'); localStorage.removeItem('hms_user');
    location.href = 'index.html';
  });

  /* Cascading (accordion) sidebar menu */
  const parents = document.querySelectorAll('.menu button.parent');
  parents.forEach(btn => btn.addEventListener('click', () => {
    const li = btn.parentElement, sub = li.querySelector('.submenu');
    const opening = !li.classList.contains('open');
    parents.forEach(b => {
      b.parentElement.classList.remove('open');
      b.setAttribute('aria-expanded', 'false');
      b.parentElement.querySelector('.submenu').style.maxHeight = null;
    });
    if (opening) {
      li.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      sub.style.maxHeight = sub.scrollHeight + 'px';
    }
  }));

  /* Highlight clicked sub-item */
  document.querySelectorAll('.submenu a').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelectorAll('.menu a.active').forEach(x => x.classList.remove('active'));
    a.classList.add('active');
  }));

  /* Mobile sidebar */
  const sb = document.getElementById('sidebar');
  document.getElementById('burger').addEventListener('click', e => { e.stopPropagation(); sb.classList.toggle('show'); });
  document.querySelector('.main').addEventListener('click', () => sb.classList.remove('show'));
}
