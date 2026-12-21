// Injected into the ORIGINAL admin page (not the subscriber page):
//  - shows a "Accounts" button (only when the admin session is valid)
//  - when the panel's "create user" call returns auto-generated account credentials, shows them once.
export const ACCT_JS = `
(function(){
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function showCred(c){
    var m=el('div');m.id='mysCredModal';m.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;font-family:Vazirmatn,Tahoma,sans-serif;direction:rtl';
    var b=el('div');b.style.cssText='background:#140909;border:1px solid #d4af37;border-radius:16px;max-width:440px;width:100%;padding:20px;color:#f5ecd6';
    b.appendChild(el('h3',null,'🐺 حساب کاربری ساخته شد')).style.cssText='margin:0 0 8px;color:#f0d060';
    var d=el('div');d.style.cssText='background:#000;border:1px dashed #d4af37;border-radius:10px;padding:10px;direction:ltr;text-align:left;word-break:break-all;font-size:14px';
    d.appendChild(el('div',null,'نام کاربری: '+c.username));d.appendChild(el('div',null,'رمز عبور: '+c.password));d.appendChild(el('div',null,'لینک ورود: '+c.loginUrl));b.appendChild(d);
    var w=el('p',null,'⚠ این رمز فقط همین یک‌بار نمایش داده می‌شود. همین حالا کپی کنید.');w.style.cssText='color:#f0b429;font-size:13px';b.appendChild(w);
    var cp=el('button',null,'کپی اطلاعات ورود');var cl=el('button',null,'بستن');
    [cp,cl].forEach(function(x){x.style.cssText='margin-inline-end:8px;padding:9px 14px;border-radius:10px;border:0;cursor:pointer;font:inherit;font-weight:700;background:#d4af37;color:#1a1204'});
    cl.style.background='#333';cl.style.color='#fff';
    cp.onclick=function(){var t='نام کاربری: '+c.username+'\\nرمز عبور: '+c.password+'\\nلینک ورود: '+c.loginUrl;
      (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){cp.textContent='کپی شد ✓'},function(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');cp.textContent='کپی شد ✓'}catch(e){}document.body.removeChild(a)})};
    cl.onclick=function(){document.body.removeChild(m)};
    b.appendChild(cp);b.appendChild(cl);m.appendChild(b);document.body.appendChild(m);
  }
  var of=window.fetch;
  if(of){window.fetch=function(i,o){var p=of.apply(this,arguments);
    try{var u=typeof i==='string'?i:(i&&i.url)||'';var mth=((o&&o.method)||(i&&i.method)||'GET').toUpperCase();
      if(mth==='POST'&&/\\/api\\/users$/.test(u.split('?')[0])){p.then(function(r){return r.clone().json()}).then(function(j){if(j&&j.account&&j.account.password)showCred(j.account)}).catch(function(){})}
    }catch(e){}return p}}
  function addBtn(){
    if(document.getElementById('mysAcctBtn'))return;
    var a=document.createElement('a');a.id='mysAcctBtn';a.href='/_my/accounts';a.textContent='👥 حساب‌های کاربران';
    a.style.cssText='position:fixed;bottom:16px;left:16px;z-index:2147483000;padding:10px 16px;border-radius:12px;background:linear-gradient(180deg,#f0d060,#d4af37 55%,#8a6a12);color:#1a1204;font:700 13px Vazirmatn,Tahoma,sans-serif;text-decoration:none;box-shadow:0 8px 24px rgba(0,0,0,.5)';
    document.body.appendChild(a)}
  function check(){fetch('/api/session',{credentials:'same-origin'}).then(function(r){return r.json()}).then(function(j){var b=document.getElementById('mysAcctBtn');if(j&&j.authed){addBtn()}else if(b){b.remove()}}).catch(function(){})}
  check();setInterval(check,15000);
})();
`;
