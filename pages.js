import { LOGO_SVG } from './logo.js';

const FOOTER = '<footer class="foot">ساخته شده توسط MASTER YOUSEF</footer>';

const CSS = `
:root{--bg:#070505;--bg2:#120808;--card:rgba(30,14,14,.62);--line:rgba(212,175,55,.22);--gold:#d4af37;--gold2:#f0d060;--gold3:#8a6a12;--crim:#b11226;--crim2:#6e0f1f;--txt:#f5ecd6;--mut:#b8a47a;--ok:#3ecf8e;--bad:#ff5a6e;--warn:#f0b429}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;min-height:100%}
body{font-family:Vazirmatn,Tahoma,"Segoe UI",sans-serif;color:var(--txt);background:radial-gradient(1200px 600px at 80% -10%,rgba(177,18,38,.28),transparent 60%),radial-gradient(900px 500px at 0% 110%,rgba(212,175,55,.12),transparent 60%),var(--bg);min-height:100vh;display:flex;flex-direction:column;line-height:1.7}
.wrap{width:100%;max-width:980px;margin:0 auto;padding:22px 16px 10px;flex:1}
.brand{display:flex;align-items:center;gap:12px;justify-content:center;margin:10px 0 22px}
.brand .lg{width:64px;height:67px;filter:drop-shadow(0 6px 18px rgba(212,175,55,.35));animation:float 5s ease-in-out infinite}
.brand .lg svg{width:100%;height:100%}
.brand h1{margin:0;font-size:20px;letter-spacing:.14em;font-weight:800;background:linear-gradient(180deg,var(--gold2),var(--gold),var(--gold3));-webkit-background-clip:text;background-clip:text;color:transparent;font-family:"Segoe UI",Tahoma,sans-serif}
.brand small{display:block;color:var(--mut);letter-spacing:.2em;font-size:10px;font-family:"Segoe UI",sans-serif}
@keyframes float{50%{transform:translateY(-5px)}}
@keyframes rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.glass{background:var(--card);border:1px solid var(--line);border-radius:20px;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 18px 50px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,236,170,.08);animation:rise .55s ease both}
.login{max-width:420px;margin:0 auto;padding:26px 22px;perspective:900px}
.login h2{margin:0 0 4px;font-size:18px;color:var(--gold2)}
.login p.sub{margin:0 0 18px;color:var(--mut);font-size:13px}
label{display:block;font-size:12.5px;color:var(--mut);margin:12px 0 6px}
.inp{position:relative}
input[type=text],input[type=password]{width:100%;padding:13px 14px;border-radius:12px;border:1px solid var(--line);background:rgba(0,0,0,.45);color:var(--txt);font:inherit;font-size:15px;outline:none;direction:ltr;text-align:left;transition:border-color .2s,box-shadow .2s}
input:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(212,175,55,.18)}
.eye{position:absolute;inset-inline-end:8px;top:50%;transform:translateY(-50%);background:none;border:0;color:var(--mut);cursor:pointer;padding:8px;font-size:15px}
.btn{appearance:none;border:0;cursor:pointer;font:inherit;font-weight:700;border-radius:12px;padding:12px 18px;color:#1a1204;background:linear-gradient(180deg,var(--gold2),var(--gold) 55%,var(--gold3));box-shadow:0 8px 22px rgba(212,175,55,.25);transition:transform .15s,filter .15s}
.btn:hover{transform:translateY(-1px);filter:brightness(1.07)}.btn:active{transform:none}.btn[disabled]{opacity:.55;cursor:wait}
.btn.block{width:100%;margin-top:18px;padding:14px}
.btn.ghost{background:rgba(255,255,255,.04);color:var(--txt);border:1px solid var(--line);box-shadow:none}
.btn.danger{background:linear-gradient(180deg,#e0314b,var(--crim) 60%,var(--crim2));color:#fff;box-shadow:0 8px 22px rgba(177,18,38,.3)}
.btn.sm{padding:7px 12px;font-size:12.5px;border-radius:9px}
.msg{min-height:22px;margin-top:12px;font-size:13px;color:var(--bad)}.msg.ok{color:var(--ok)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin-top:14px}
.card{padding:16px 18px;transform-style:preserve-3d;transition:transform .25s,box-shadow .25s}
.card:hover{transform:perspective(800px) rotateX(2deg) rotateY(-2deg) translateY(-3px);box-shadow:0 24px 60px rgba(0,0,0,.6),0 0 0 1px rgba(212,175,55,.35)}
.k{font-size:12px;color:var(--mut)}.v{font-size:18px;font-weight:700;margin-top:2px;word-break:break-word}
.ltr{direction:ltr;text-align:left;font-family:ui-monospace,Menlo,Consolas,monospace}
.pill{display:inline-block;padding:3px 12px;border-radius:99px;font-size:12.5px;font-weight:700;border:1px solid}
.pill.active{color:var(--ok);border-color:rgba(62,207,142,.4);background:rgba(62,207,142,.1)}
.pill.expired,.pill.disabled,.pill.quota{color:var(--bad);border-color:rgba(255,90,110,.4);background:rgba(255,90,110,.1)}
.bar{height:10px;border-radius:99px;background:rgba(255,255,255,.07);overflow:hidden;margin-top:10px;border:1px solid var(--line)}
.bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--gold3),var(--gold2));transition:width .8s}
.bar i.hot{background:linear-gradient(90deg,var(--crim2),#e0314b)}
.top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:14px 18px;margin-bottom:6px}
.top b{color:var(--gold2)}
.sub-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;align-items:stretch}
.sub-row input{flex:1;min-width:0;font-size:12px}
.qr{background:#fff;border-radius:14px;padding:8px;width:210px;height:210px;margin:12px auto 0;display:block}
.sec{padding:18px;margin-top:14px}.sec h3{margin:0 0 6px;font-size:15px;color:var(--gold2)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
@media(max-width:640px){table,tbody,tr,td{display:block;width:100%}thead{display:none}tr{border:1px solid var(--line);border-radius:14px;padding:6px 10px;margin-bottom:12px;background:rgba(0,0,0,.25)}td{display:flex;justify-content:space-between;align-items:center;gap:10px;border:0;padding:7px 2px}td::before{content:attr(data-l);color:var(--mut);font-size:12px;flex:none}.two{grid-template-columns:1fr}.brand h1{font-size:17px}.wrap{padding:14px 12px 6px}}
.hide{display:none!important}
.foot{text-align:center;color:var(--mut);font-size:12.5px;padding:18px 10px 22px;letter-spacing:.04em}
table{width:100%;border-collapse:collapse;font-size:13.5px}th,td{padding:10px 8px;text-align:right;border-bottom:1px solid rgba(212,175,55,.12);vertical-align:middle}th{color:var(--mut);font-weight:600;font-size:12px}
.tbl{overflow-x:auto}.acts{display:flex;gap:6px;flex-wrap:wrap}
.modal{position:fixed;inset:0;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:16px;z-index:50}
.modal .glass{max-width:460px;width:100%;padding:22px}
.cred{background:rgba(0,0,0,.5);border:1px dashed var(--gold);border-radius:12px;padding:12px;margin:10px 0;font-size:14px;direction:ltr;text-align:left;word-break:break-all}
.warn{color:var(--warn);font-size:12.5px}
.search{width:100%;max-width:300px}
select.search{padding:10px;border-radius:10px;background:#120808;color:var(--txt);border:1px solid var(--line);color-scheme:dark;font:inherit}
.num{direction:ltr;unicode-bidi:isolate;display:inline-block}
`;

const head = (nonce, title) => `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#070505"><meta name="robots" content="noindex,nofollow"><title>${title}</title><link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"><style nonce="${nonce}">${CSS}</style></head><body>`;
const brand = '<div class="brand"><div class="lg">' + LOGO_SVG + '</div><div><h1>MASTER YOUSEF</h1><small>WOLF PANEL</small></div></div>';

const SHARED_JS = `
var $=function(i){return document.getElementById(i)};
function api(method,path,body,csrf,cb){var o={method:method,credentials:'same-origin',headers:{}};if(body!==null){o.headers['content-type']='application/json';o.body=JSON.stringify(body)}if(csrf)o.headers['x-csrf-token']=csrf;
fetch(path,o).then(function(r){return r.json().catch(function(){return{error:'پاسخ نامعتبر از سرور'}}).then(function(j){cb(j,r.status)})}).catch(function(){cb({error:'ارتباط با سرور برقرار نشد'},0)})}
function fmtBytes(n){if(!n)return '۰';var u=['B','KB','MB','GB','TB'],i=0;while(n>=1024&&i<4){n/=1024;i++}return n.toFixed(i>1?2:0)+' '+u[i]}
function fmtDate(ms){if(!ms)return 'نامحدود';try{return new Date(ms).toLocaleDateString('fa-IR',{year:'numeric',month:'long',day:'numeric'})}catch(e){return new Date(ms).toISOString().slice(0,10)}}
function copyText(t,done){function fb(){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}document.body.removeChild(a);done()}
if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(done,fb)}else fb()}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
`;

export function loginPageHTML(nonce) {
  return head(nonce, 'ورود به حساب | MASTER YOUSEF WOLF PANEL') + `<div class="wrap">${brand}
<section id="vLogin" class="glass login hide"><h2>ورود به حساب کاربری</h2><p class="sub">نام کاربری و رمز عبوری که مدیر به شما داده را وارد کنید.</p>
<form id="fLogin" autocomplete="on"><label for="un">نام کاربری</label><input id="un" type="text" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required>
<label for="pw">رمز عبور</label><div class="inp"><input id="pw" type="password" name="password" autocomplete="current-password" required><button type="button" class="eye" id="eye" aria-label="نمایش رمز">👁</button></div>
<div class="msg" id="lmsg" role="alert"></div><button class="btn block" id="lbtn" type="submit">ورود</button></form></section>
<section id="vDash" class="hide">
<div class="glass top"><div>سلام، <b id="dUser"></b></div><button class="btn ghost sm" id="logout">خروج از حساب</button></div>
<div class="grid" id="info"></div>
<div class="glass sec"><h3>حجم سرویس</h3><div class="two"><div><div class="k">مصرف‌شده از کل</div><div class="v num" id="usedTxt"></div></div><div><div class="k">باقی‌مانده</div><div class="v num" id="remTxt"></div></div></div><div class="bar"><i id="bar" style="width:0"></i></div></div>
<div class="two"><div class="glass sec"><h3>لینک اشتراک (Subscription)</h3><div class="sub-row"><input id="subUrl" type="text" readonly class="ltr"><button class="btn sm" id="copy">کپی لینک</button></div><div class="msg ok" id="cmsg"></div><img id="qr" class="qr hide" alt="QR Code اشتراک" width="210" height="210"></div>
<div class="glass sec"><h3>تغییر رمز عبور</h3><form id="fPw" autocomplete="off"><label for="cp">رمز فعلی</label><input id="cp" type="password" autocomplete="current-password" required><label for="np">رمز جدید (حداقل ۱۰ کاراکتر، شامل حرف و عدد)</label><input id="np" type="password" autocomplete="new-password" required><label for="np2">تکرار رمز جدید</label><input id="np2" type="password" autocomplete="new-password" required><div class="msg" id="pmsg" role="alert"></div><button class="btn block" id="pbtn" type="submit">ذخیره رمز جدید</button></form></div></div>
</section></div>${FOOTER}
<script nonce="${nonce}">${SHARED_JS}
var csrf='';
function show(v){$('vLogin').classList.toggle('hide',v!=='login');$('vDash').classList.toggle('hide',v!=='dash')}
$('eye').onclick=function(){var p=$('pw');p.type=p.type==='password'?'text':'password'};
function row(k,v,cls){var c=el('div','glass card');c.appendChild(el('div','k',k));var d=el('div','v'+(cls?' '+cls:''),v);c.appendChild(d);return c}
function loadProfile(){api('GET','/_my/api/account/profile',null,'',function(j,s){
 if(s===401){show('login');return}if(!j.username){show('login');return}
 show('dash');$('dUser').textContent=j.username;var g=$('info');g.textContent='';
 g.appendChild(row('نام کاربری',j.username,'ltr'));g.appendChild(row('شناسه حساب',j.accountId,'ltr'));
 g.appendChild(row('تاریخ ایجاد حساب',fmtDate(j.createdAt)));
 var v=j.vpn;
 if(!v){var c=row('وضعیت اشتراک','سرویس VPN مرتبط با این حساب یافت نشد؛ با مدیر تماس بگیرید');g.appendChild(c);return}
 var st=el('div','glass card');st.appendChild(el('div','k','وضعیت اشتراک'));var pl=el('span','pill '+v.status.code,v.status.label);var w=el('div','v');w.appendChild(pl);st.appendChild(w);g.appendChild(st);
 g.appendChild(row('تاریخ انقضا',v.expiry?fmtDate(v.expiry):'نامحدود'));
 var qc=row('حجم کل',v.quota?fmtBytes(v.quota):'نامحدود');if(v.quota)qc.lastChild.className+=' num';g.appendChild(qc);
 $('usedTxt').textContent=fmtBytes(v.used);$('remTxt').textContent=v.remaining===null?'نامحدود':fmtBytes(v.remaining);
 var pct=v.quota?Math.min(100,v.used*100/v.quota):0;var b=$('bar');b.style.width=pct+'%';b.className=pct>=85?'hot':'';
 $('subUrl').value=v.subUrl;var q=$('qr');q.src='/_my/api/account/qr?t='+Date.now();q.classList.remove('hide');
})}
function boot(){api('GET','/_my/api/account/session',null,'',function(j){if(j.authed){csrf=j.csrf;loadProfile()}else show('login')})}
$('fLogin').onsubmit=function(e){e.preventDefault();var b=$('lbtn');b.disabled=true;$('lmsg').textContent='';
 api('POST','/_my/api/account/login',{username:$('un').value,password:$('pw').value},'',function(j,s){b.disabled=false;
  if(s===200&&j.ok){csrf=j.csrf;$('pw').value='';loadProfile()}else $('lmsg').textContent=j.error||'ورود ناموفق بود'})};
$('logout').onclick=function(){api('POST','/_my/api/account/logout',{},csrf,function(){csrf='';show('login')})};
$('copy').onclick=function(){copyText($('subUrl').value,function(){$('cmsg').textContent='لینک کپی شد ✓';setTimeout(function(){$('cmsg').textContent=''},2000)})};
$('fPw').onsubmit=function(e){e.preventDefault();var m=$('pmsg');m.className='msg';m.textContent='';
 if($('np').value!==$('np2').value){m.textContent='تکرار رمز جدید مطابقت ندارد';return}
 var b=$('pbtn');b.disabled=true;
 api('POST','/_my/api/account/change-password',{currentPassword:$('cp').value,newPassword:$('np').value},csrf,function(j,s){b.disabled=false;
  if(s===200&&j.ok){csrf=j.csrf;m.className='msg ok';m.textContent='رمز عبور با موفقیت تغییر کرد';$('cp').value=$('np').value=$('np2').value=''}else m.textContent=j.error||'تغییر رمز ناموفق بود'})};
boot();
</script></body></html>`;
}

export function adminPageHTML(nonce) {
  return head(nonce, 'مدیریت حساب‌ها | MASTER YOUSEF WOLF PANEL') + `<div class="wrap">${brand}
<div id="vDeny" class="glass sec hide"><h3>دسترسی محدود</h3><p>این صفحه فقط برای مدیر است. ابتدا وارد <a href="/" style="color:var(--gold2)">پنل مدیریت</a> شوید و سپس به این صفحه برگردید.</p></div>
<div id="vAdm" class="hide">
<div class="glass top"><div><b>مدیریت حساب‌های کاربران</b> <span class="k" id="cnt"></span></div><div class="acts" style="flex:1;justify-content:flex-end"><input id="q" class="search" type="text" placeholder="جستجوی نام کاربری / کاربر VPN" style="direction:rtl;text-align:right"><a class="btn ghost sm" href="/" style="text-decoration:none">بازگشت به پنل</a></div></div>
<div class="glass sec"><h3>ساخت حساب برای کاربر VPN</h3><div class="acts"><select id="sel" class="search"></select><button class="btn sm" id="mk">ساخت حساب و تولید رمز</button></div><div class="msg" id="gmsg"></div><p class="k">برای کاربران جدید که از «ساخت کاربر» پنل ساخته می‌شوند، حساب به‌طور خودکار ساخته می‌شود و اطلاعات ورود در همان لحظه نمایش داده می‌شود.</p></div>
<div class="glass sec tbl"><table><thead><tr><th>نام کاربری</th><th>کاربر VPN</th><th>وضعیت سرویس</th><th>ساخت</th><th>حساب</th><th>عملیات</th></tr></thead><tbody id="rows"></tbody></table></div>
</div></div>${FOOTER}
<script nonce="${nonce}">${SHARED_JS}
var timer;
function modal(build){var m=el('div','modal');var g=el('div','glass');build(g,function(){document.body.removeChild(m)});m.appendChild(g);document.body.appendChild(m);return m}
function credModal(c,title){modal(function(g,close){g.appendChild(el('h3',null,title));
 var d=el('div','cred');d.appendChild(el('div',null,'نام کاربری: '+c.username));d.appendChild(el('div',null,'رمز عبور: '+c.password));d.appendChild(el('div',null,'لینک ورود: '+c.loginUrl));g.appendChild(d);
 g.appendChild(el('p','warn','⚠ این رمز فقط همین یک‌بار نمایش داده می‌شود و در سرور به‌صورت متن ساده ذخیره نمی‌شود. همین حالا آن را برای کاربر کپی کنید.'));
 var a=el('div','acts');var cp=el('button','btn sm','کپی اطلاعات ورود');cp.onclick=function(){copyText('نام کاربری: '+c.username+'\\nرمز عبور: '+c.password+'\\nلینک ورود: '+c.loginUrl,function(){cp.textContent='کپی شد ✓'})};
 var x=el('button','btn ghost sm','بستن');x.onclick=close;a.appendChild(cp);a.appendChild(x);g.appendChild(a)})}
function confirmDelete(a){modal(function(g,close){g.appendChild(el('h3',null,'حذف حساب «'+a.username+'»'));
 g.appendChild(el('p',null,'فقط حساب ورود به پنل کاربری حذف می‌شود. سرویس VPN و اشتراک این کاربر دست‌نخورده می‌ماند.'));
 g.appendChild(el('p','k','برای تأیید، نام کاربری را دقیقاً تایپ کنید:'));var i=el('input');i.type='text';g.appendChild(i);var m=el('div','msg');g.appendChild(m);
 var r=el('div','acts');var ok=el('button','btn danger sm','حذف نهایی');var no=el('button','btn ghost sm','انصراف');no.onclick=close;
 ok.onclick=function(){api('POST','/_my/api/accounts/delete',{id:a.id,confirmUsername:i.value.trim()},'',function(j,s){if(s===200&&j.ok){close();load()}else m.textContent=j.error||'ناموفق'})};
 r.appendChild(ok);r.appendChild(no);g.appendChild(r)})}
function act(path,body,cb){api('POST',path,body,'',function(j,s){if(s===200&&j.ok)cb(j);else alert(j.error||'عملیات ناموفق بود')})}
function load(){var q=encodeURIComponent($('q').value||'');api('GET','/_my/api/accounts?q='+q,null,'',function(j,s){
 if(s===401){$('vAdm').classList.add('hide');$('vDeny').classList.remove('hide');return}
 $('vDeny').classList.add('hide');$('vAdm').classList.remove('hide');$('cnt').textContent='(' +(j.total||0)+ ' حساب)';
 var sel=$('sel');sel.textContent='';(j.unlinked||[]).forEach(function(u){var o=el('option',null,u.name);o.value=u.uuid;sel.appendChild(o)});
 if(!(j.unlinked||[]).length){var o=el('option',null,'همه‌ی کاربران VPN حساب دارند');o.value='';sel.appendChild(o)}
 var tb=$('rows');tb.textContent='';
 (j.accounts||[]).forEach(function(a){var tr=el('tr');
  tr.appendChild(el('td','ltr',a.username));tr.appendChild(el('td',null,a.vpnName+(a.vpnMissing?' (حذف‌شده)':'')));
  var td=el('td');if(a.vpn){td.appendChild(el('span','pill '+a.vpn.status.code,a.vpn.status.label));td.appendChild(el('div','k num',fmtBytes(a.vpn.used)+(a.vpn.quota?' / '+fmtBytes(a.vpn.quota):' / ∞')))}else td.textContent='—';tr.appendChild(td);
  tr.appendChild(el('td',null,fmtDate(a.createdAt)));
  var s2=el('td');s2.appendChild(el('span','pill '+(a.enabled?'active':'disabled'),a.enabled?'فعال':'غیرفعال'));tr.appendChild(s2);
  var ac=el('td');var w=el('div','acts');
  var b1=el('button','btn ghost sm',a.enabled?'غیرفعال‌سازی':'فعال‌سازی');b1.onclick=function(){act('/_my/api/accounts/'+(a.enabled?'disable':'enable'),{id:a.id},load)};
  var b2=el('button','btn ghost sm','بازنشانی رمز');b2.onclick=function(){if(confirm('رمز جدید ساخته شود؟ رمز قبلی از کار می‌افتد و نشست‌های باز بسته می‌شوند.'))act('/_my/api/account/reset-password',{id:a.id},function(r){credModal(r.credentials,'رمز جدید برای '+a.username)})};
  var b3=el('button','btn danger sm','حذف');b3.onclick=function(){confirmDelete(a)};
  w.appendChild(b1);w.appendChild(b2);w.appendChild(b3);ac.appendChild(w);tr.appendChild(ac);['نام کاربری','کاربر VPN','وضعیت سرویس','ساخت','حساب','عملیات'].forEach(function(l,i){tr.children[i].setAttribute('data-l',l)});tb.appendChild(tr)});
 if(!(j.accounts||[]).length){var tr=el('tr');var t=el('td',null,'حسابی یافت نشد');t.colSpan=6;tr.appendChild(t);tb.appendChild(tr)}
})}
$('mk').onclick=function(){var u=$('sel').value;if(!u){$('gmsg').textContent='کاربری برای ساخت حساب انتخاب نشده';return}$('gmsg').textContent='';
 act('/_my/api/accounts/create',{vpnUuid:u},function(r){credModal(r.credentials,'حساب جدید ساخته شد');load()})};
$('q').oninput=function(){clearTimeout(timer);timer=setTimeout(load,300)};
load();
</script></body></html>`;
}
