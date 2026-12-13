(function(){
var b=document.querySelector('.menu-btn'),n=document.getElementById('menu');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false')})}
var chips=document.querySelectorAll('.chip');
if(chips.length){chips.forEach(function(c){c.addEventListener('click',function(){
 chips.forEach(function(x){x.setAttribute('aria-pressed','false')});c.setAttribute('aria-pressed','true');
 var f=c.getAttribute('data-f'),shown=0;
 document.querySelectorAll('#luoi-mon .recipe').forEach(function(r){
  var ok=f==='tat-ca'||(' '+r.getAttribute('data-tags')+' ').indexOf(' '+f+' ')>-1;
  r.style.display=ok?'':'none';if(ok)shown++;});
 var k=document.getElementById('khong-co');if(k)k.style.display=shown?'none':'';
 });});
 if(location.hash){var t=document.querySelector(location.hash);if(t&&t.querySelector('details'))t.querySelector('details').open=true;}
}
document.querySelectorAll('form[data-demo]').forEach(function(f){f.addEventListener('submit',function(e){
 e.preventDefault();var ok=true;
 f.querySelectorAll('[required]').forEach(function(i){if((i.type==='checkbox'&&!i.checked)||(i.type!=='checkbox'&&!i.value.trim())){ok=false;i.style.borderColor='#b3261e'}else{i.style.borderColor=''}});
 var kq=f.querySelector('.kq');if(ok){kq.style.display='block';kq.scrollIntoView({block:'nearest'})}
});});
})();

(function(){var t=document.querySelectorAll('[data-hide-after]');t.forEach(function(e){var d=new Date(e.getAttribute('data-hide-after')+'T23:59:59+07:00');if(Date.now()>d.getTime()){var s=e.closest('section');(s||e).style.display='none'}})})();
