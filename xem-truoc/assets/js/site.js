(function(){
'use strict';
var C=window.VD_CONFIG||{},S=C.SOCIAL||{};
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
/* ---- Menu ---- */
var b=$('.menu-btn'),n=$('#menu');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false')});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus()}})}
var h=$('header.top');if(h){var f=function(){h.classList.toggle('cuon',window.scrollY>8)};window.addEventListener('scroll',f,{passive:true});f()}
/* ---- Lọc món ---- */
var chips=$$('.chip');
if(chips.length){chips.forEach(function(c){c.addEventListener('click',function(){
 chips.forEach(function(x){x.setAttribute('aria-pressed','false')});c.setAttribute('aria-pressed','true');
 var fl=c.getAttribute('data-f'),shown=0;
 $$('#luoi-mon .recipe').forEach(function(r){var ok=fl==='tat-ca'||(' '+r.getAttribute('data-tags')+' ').indexOf(' '+fl+' ')>-1;r.style.display=ok?'':'none';if(ok)shown++});
 var k=document.getElementById('khong-co');if(k)k.style.display=shown?'none':'';});});
 if(location.hash){try{var t=$(location.hash);if(t&&t.querySelector('details'))t.querySelector('details').open=true}catch(e){}}}
/* ---- Ẩn khối Tết sau hạn ---- */
$$('[data-hide-after]').forEach(function(e){var d=new Date(e.getAttribute('data-hide-after')+'T23:59:59+07:00');if(Date.now()>d.getTime()){var s=e.closest('section');(s||e).style.display='none'}});
/* ---- Đo lường: chỉ tải sau khi khách đồng ý ---- */
var KEY='vd_dong_y_do_luong',ga=false;
function loadGA(){if(ga||!C.GA_MEASUREMENT_ID)return;ga=true;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
 gtag('js',new Date());gtag('config',C.GA_MEASUREMENT_ID);var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(C.GA_MEASUREMENT_ID);document.head.appendChild(s)}
function track(name,p){if(ga&&window.gtag){window.gtag('event',name,p||{})}}
window.vdTrack=track;
var box=$('#consent'),choice=null;try{choice=localStorage.getItem(KEY)}catch(e){}
function showBox(){if(box){box.hidden=false;var a=$('[data-consent=yes]',box);if(a)a.focus({preventScroll:true})}}
if(C.GA_MEASUREMENT_ID){if(choice==='yes')loadGA();else if(choice!=='no')showBox()}
else if(/[?&]xem-hop-dong-y\b/.test(location.search))showBox();
$$('[data-consent]').forEach(function(x){x.addEventListener('click',function(){var v=x.getAttribute('data-consent');try{localStorage.setItem(KEY,v)}catch(e){}if(box)box.hidden=true;if(v==='yes')loadGA()})});
$$('[data-consent-open]').forEach(function(x){x.hidden=!C.GA_MEASUREMENT_ID;x.addEventListener('click',showBox)});
/* ---- Sự kiện bấm ---- */
function where(el){var s=el.closest('[data-vi-tri]');if(s)return s.getAttribute('data-vi-tri');s=el.closest('section[id],header,footer,.bbar');return s?(s.id||s.tagName.toLowerCase()==='header'&&'dau-trang'||s.tagName.toLowerCase()==='footer'&&'chan-trang'||'thanh-duoi'):'khac'}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var href=a.getAttribute('href')||'';var p={vi_tri:where(a),trang:location.pathname};
 if(a.hasAttribute('data-social')){p.mang=a.getAttribute('data-social');track('click_social',p)}
 else if(a.hasAttribute('data-directions'))track('click_directions',p);
 else if(href.indexOf('tel:')===0)track('click_call',p);
 else if(href.indexOf('zalo.me')>-1)track('click_zalo',p);});
/* ---- Điền số điện thoại, Zalo, email từ cấu hình ---- */
if(C.ZALO_URL)$$('a[data-zalo]').forEach(function(a){a.href=C.ZALO_URL});
$$('[data-email]').forEach(function(el){if(C.EMAIL){var a=el.querySelector('a');if(a){a.href='mailto:'+C.EMAIL;a.textContent=C.EMAIL}el.hidden=false}else el.hidden=true});
/* ---- Biểu tượng mạng xã hội: chỉ hiện khi có đường dẫn ---- */
var ICON={facebook:'<path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z"/>',
 instagram:'<path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.9-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 4.6c2.4 0 2.7 0 3.6.1 2.4.1 3.6 1.3 3.7 3.7.1.9.1 1.2.1 3.6s0 2.7-.1 3.6c-.1 2.4-1.3 3.6-3.7 3.7-.9.1-1.2.1-3.6.1s-2.7 0-3.6-.1c-2.4-.1-3.6-1.3-3.7-3.7-.1-.9-.1-1.2-.1-3.6s0-2.7.1-3.6C4.8 6 6 4.8 8.4 4.7c.9-.1 1.2-.1 3.6-.1zM12 3c-2.4 0-2.8 0-3.7.1C5 3.2 3.2 5 3.1 8.3 3 9.2 3 9.6 3 12s0 2.8.1 3.7c.1 3.3 1.9 5.1 5.2 5.2.9.1 1.3.1 3.7.1s2.8 0 3.7-.1c3.3-.1 5.1-1.9 5.2-5.2.1-.9.1-1.3.1-3.7s0-2.8-.1-3.7C20.8 5 19 3.2 15.7 3.1 14.8 3 14.4 3 12 3z"/>',
 zalo_oa:'<path d="M12 3C6.5 3 2 6.7 2 11.3c0 2.6 1.4 4.9 3.7 6.4L5 21l3.6-1.9c1.1.3 2.2.5 3.4.5 5.5 0 10-3.7 10-8.3S17.5 3 12 3zM7 9h3.6l-2.4 3.6h2.4V14H6.8v-.9L9.2 9.5H7V9zm5 1.4h1.2V14H12v-3.6zm.6-1.6a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4zM14.3 9h1.2v5h-1.2V9zm3 1.3a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8zm0 1a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8z"/>',
 tiktok:'<path d="M16.6 3h-3v12.1a2.7 2.7 0 1 1-2.7-2.7c.3 0 .5 0 .8.1V9.4a5.8 5.8 0 1 0 4.9 5.7V9.2a7.4 7.4 0 0 0 4.3 1.4v-3a4.4 4.4 0 0 1-4.3-4.6z"/>',
 youtube:'<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z"/>',
 x:'<path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/>',
 google_maps:'<path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>'};
var NAME={facebook:'Facebook',instagram:'Instagram',zalo_oa:'Zalo OA',tiktok:'TikTok',youtube:'YouTube',x:'X',google_maps:'Google Maps'};
var keys=['facebook','zalo_oa','youtube','tiktok','instagram','x','google_maps'];
$$('[data-social-list]').forEach(function(ul){var cnt=0;keys.forEach(function(k){var u=S[k];if(!u)return;cnt++;var li=document.createElement('li');
 li.innerHTML='<a href="'+u.replace(/"/g,'&quot;')+'" target="_blank" rel="noopener" data-social="'+k+'" aria-label="Vũ Điền Farm trên '+NAME[k]+' (mở thẻ mới)"><svg viewBox="0 0 24 24" aria-hidden="true">'+ICON[k]+'</svg></a>';ul.appendChild(li)});
 var w=ul.closest('[data-social-wrap]');if(w)w.hidden=!cnt;});
/* ---- Bản đồ ---- */
var q=encodeURIComponent(C.MAP_QUERY||C.ADDRESS||'');
var dir=C.GOOGLE_BUSINESS_URL||(q?'https://www.google.com/maps/dir/?api=1&destination='+q:'');
$$('a[data-directions]').forEach(function(a){if(dir)a.href=dir;else a.hidden=true});
$$('[data-map]').forEach(function(m){if(!q){m.hidden=true;return}var ifr=document.createElement('iframe');ifr.src='https://www.google.com/maps?q='+q+'&output=embed';ifr.loading='lazy';ifr.referrerPolicy='no-referrer-when-downgrade';ifr.title='Bản đồ đến xưởng Vũ Điền Farm, '+(C.ADDRESS||'');var slot=m.querySelector('[data-map-slot]')||m;slot.appendChild(ifr);m.hidden=false});
/* ---- Phiếu liên hệ / báo giá ---- */
function show(f,cls){['.kq','.kq-loi','.kq-chua'].forEach(function(c){var e=f.querySelector(c);if(e)e.style.display=(c==='.'+cls)?'block':'none'});var e=f.querySelector('.'+cls);if(e){e.setAttribute('tabindex','-1');e.focus({preventScroll:true});e.scrollIntoView({block:'nearest',behavior:'smooth'})}}
$$('form[data-form]').forEach(function(f){
 var G=C.GOOGLE_FORM||{},dungGoogle=!!(G.action&&G.entries);
 var note=f.querySelector('.form-note-chua');if(note)note.hidden=dungGoogle||!!C.FORM_ENDPOINT;
 f.addEventListener('submit',function(e){e.preventDefault();var ok=true,first=null;
  $$('[required]',f).forEach(function(i){var bad=(i.type==='checkbox')?!i.checked:!i.value.trim();if(!bad&&i.type==='tel'&&i.value.replace(/\D/g,'').length<9)bad=true;i.setAttribute('aria-invalid',bad?'true':'false');if(bad){ok=false;first=first||i}});
  if(!ok){first.focus();return}
  var hp=f.querySelector('.hp input');if(hp&&hp.value){return}
  if(!dungGoogle&&!C.FORM_ENDPOINT){show(f,'kq-chua');return}
  var data={};$$('input,select,textarea',f).forEach(function(i){if(!i.name||i.closest('.hp'))return;if(i.type==='checkbox')data[i.name]=i.checked?'Có':'Không';else data[i.name]=i.value.trim()});
  data.loai_phieu=f.getAttribute('data-form')==='quote'?'Phiếu báo giá':'Phiếu liên hệ';
  // Trang gửi: đường dẫn trang kèm tham số nguồn (utm_...) để biết khách đến từ kênh nào.
  data.trang=location.pathname+location.search;
  var btn=f.querySelector('button[type=submit]'),txt=btn.textContent;btn.disabled=true;btn.textContent='Đang gửi…';
  var gui;
  if(dungGoogle){var body=new URLSearchParams();Object.keys(G.entries).forEach(function(k){if(data[k]!==undefined&&data[k]!=='')body.append(G.entries[k],data[k])});
   // no-cors: Google Form không trả lời CORS, nên không đọc được kết quả; chỉ biết gửi đi được hay lỗi mạng.
   gui=fetch(G.action,{method:'POST',mode:'no-cors',body:body});}
  else gui=fetch(C.FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)}).then(function(r){if(!r.ok)throw new Error(r.status)});
  gui.then(function(){show(f,'kq');track(f.getAttribute('data-form')==='quote'?'submit_quote':'submit_contact',{trang:location.pathname});f.reset()})
   .catch(function(){show(f,'kq-loi')})
   .then(function(){btn.disabled=false;btn.textContent=txt});
 });
 $$('[required]',f).forEach(function(i){i.addEventListener('input',function(){if(i.getAttribute('aria-invalid')==='true')i.setAttribute('aria-invalid','false')})});
});
})();
