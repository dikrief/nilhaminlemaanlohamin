// כניסה עם שם משתמש וסיסמה. הקוד למטה הוא טביעה של שם המשתמש והסיסמה, לא הסיסמה עצמה.
window.AUTH_HASH = '07b68f247dafb4f346cdf5df5a866a847d014d6985aac07896aa4dfaf9329564';
window.authKey = async function (user, pass) {
  const data = new TextEncoder().encode('nilhamim|' + user.trim().toLowerCase() + '|' + pass);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
};
window.authLogout = function () {
  localStorage.removeItem('nl-auth'); sessionStorage.removeItem('nl-auth'); location.replace('login.html');
};
(function () {
  const h = window.AUTH_HASH;
  if (!h || h === 'PENDING' || /login\.html$/.test(location.pathname)) return;
  if (localStorage.getItem('nl-auth') === h || sessionStorage.getItem('nl-auth') === h) return;
  document.documentElement.style.display = 'none';
  const here = location.pathname.split('/').pop() + location.search + location.hash;
  location.replace('login.html?next=' + encodeURIComponent(here || 'index.html'));
})();
