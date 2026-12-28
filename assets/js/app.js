/* النواة: التخزين، الواجهة المشتركة، أدوات مساعدة */
(function(){
var D=window.HM_DATA;
var HM=window.HM={D:D};
HM.$=function(s,r){return (r||document).querySelector(s)};
HM.$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
HM.el=function(tag,attrs,kids){var e=document.createElement(tag);attrs=attrs||{};for(var k in attrs){var v=attrs[k];if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k==='text')e.textContent=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else if(v!==false&&v!=null)e.setAttribute(k,v)}
 (kids||[]).forEach(function(c){if(c==null)return;e.appendChild(typeof c==='string'?document.createTextNode(c):c)});return e};
HM.shuffle=function(a,rnd){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor((rnd?rnd():Math.random())*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a};
HM.seeded=function(seed){var s=0;for(var i=0;i<seed.length;i++)s=(s*31+seed.charCodeAt(i))>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}};
HM.q=function(k){var m=new RegExp('[?&]'+k+'=([^&#]*)').exec(location.search);return m?decodeURIComponent(m[1]):null};
HM.esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
HM.norm=function(s){return String(s||'').replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim()};
/* ---- التخزين ---- */
var KEY='hm10_v1',mem=null;
function load(){try{var r=localStorage.getItem(KEY);if(r)return JSON.parse(r)}catch(e){}return mem||{cur:null,pr:{}}}
function save(s){mem=s;try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
HM.S=load();
if(!HM.S.cur||!HM.S.pr[HM.S.cur]){HM.S.pr['زائر']={l:{},g:{},w:{},b:{},t:Date.now()};HM.S.cur='زائر';save(HM.S)}
HM.me=function(){return HM.S.pr[HM.S.cur]};
HM.persist=function(){save(HM.S)};
HM.addProfile=function(n){n=(n||'').trim();if(!n)return;if(!HM.S.pr[n])HM.S.pr[n]={l:{},g:{},w:{},b:{},t:Date.now()};HM.S.cur=n;HM.persist()};
HM.switchTo=function(n){if(HM.S.pr[n]){HM.S.cur=n;HM.persist()}};
HM.delProfile=function(n){delete HM.S.pr[n];var ks=Object.keys(HM.S.pr);if(!ks.length){HM.S.pr['زائر']={l:{},g:{},w:{},b:{},t:Date.now()};ks=['زائر']}if(HM.S.cur===n)HM.S.cur=ks[0];HM.persist()};
HM.lessonsAll=function(){var a=[];D.units.forEach(function(u){u.lessons.forEach(function(l){a.push({u:u,l:l})})});return a};
HM.lessonById=function(id){var r=null;HM.lessonsAll().forEach(function(x){if(x.l.id===id)r=x});return r};
HM.stats=function(p){p=p||HM.me();var L=HM.lessonsAll().length,G=D.gamesMeta.length,W=D.ws.length;
 var l=Object.keys(p.l).length,g=Object.keys(p.g).length,w=Object.keys(p.w).length;
 return{L:L,G:G,W:W,l:l,g:g,w:w,pct:Math.round(100*(l+g+w)/(L+G+W))}};
HM.unitProg=function(u,p){p=p||HM.me();var n=0;u.lessons.forEach(function(l){if(p.l[l.id])n++});return{n:n,t:u.lessons.length,pct:Math.round(100*n/u.lessons.length)}};
HM.markLesson=function(id){HM.me().l[id]=Date.now();HM.persist()};
HM.markGame=function(id,score,total){var g=HM.me().g;var o=g[id]||{n:0,best:0};o.n++;o.best=Math.max(o.best,score);o.total=total;o.t=Date.now();g[id]=o;HM.persist()};
HM.markWs=function(id){HM.me().w[id]=Date.now();HM.persist()};
HM.toast=function(m){var t=HM.$('#toast');if(!t){t=HM.el('div',{id:'toast',class:'toast'});document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(HM._tt);HM._tt=setTimeout(function(){t.classList.remove('on')},2400)};
/* ---- القالب المشترك ---- */
var ICONS={
 home:'<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
 lessons:'<svg viewBox="0 0 24 24"><path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v13"/></svg>',
 games:'<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 11v4M6 13h4"/><circle cx="15.5" cy="12" r=".6"/><circle cx="17.5" cy="14" r=".6"/></svg>',
 ws:'<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/></svg>',
 prog:'<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>'
};
var NAV=[['home','البيت','index.html'],['book','الكتاب','book.html'],['lessons','الدروس','lessons.html'],['games','الألعاب','games.html'],['ws','أوراق العمل','worksheets.html'],['prog','تقدّمي','progress.html']];
var TABS=[['home','البيت','index.html'],['lessons','الدروس','lessons.html'],['games','الألعاب','games.html'],['ws','أوراق العمل','worksheets.html'],['prog','تقدّمي','progress.html']];
HM.sec=document.body.getAttribute('data-sec')||'';
HM.shell=function(){
 var main=HM.$('#app');var me=HM.me();
 var nav=HM.el('header',{class:'nav'},[HM.el('div',{class:'wrap in'},[
  HM.el('a',{class:'brand',href:'index.html'},[HM.el('img',{src:'assets/img/logo.png',alt:'شعار المدرسة'}),HM.el('div',{},[HM.el('b',{text:'إدارة المنزل'}),HM.el('small',{text:'اختياري حر · HOS101 · مرحلة تأسيسية مشتركة'})])]),
  HM.el('nav',{class:'links','aria-label':'التنقل'},NAV.map(function(n){return HM.el('a',{href:n[2],class:HM.sec===n[0]?'on':''},[n[1]])})),
  HM.el('span',{class:'sp'}),
  HM.el('span',{class:'off'},[HM.el('i'),'يعمل بدون إنترنت']),
  HM.el('button',{class:'me',id:'meb','aria-label':'الملف الشخصي'},[HM.el('span',{id:'mename',text:HM.S.cur}),HM.el('b',{id:'meini',text:HM.S.cur.charAt(0)})])
 ])]);
 var tape=HM.el('div',{class:'tape'});
 var foot=HM.el('footer',{class:'foot'},[HM.el('div',{class:'tape'}),HM.el('div',{class:'wrap in'},[
  HM.el('img',{src:'assets/img/logo.png',alt:''}),
  HM.el('div',{class:'m'},[HM.el('b',{text:'ثانوية سلوى - نظام المسارات'}),HM.el('br'),'قسم الاقتصاد المنزلي · منطقة حولي التعليمية · وزارة التربية - دولة الكويت',HM.el('br'),'المصدر: كتاب «إدارة المنزل» (HOS101) للمرحلة التأسيسية المشتركة · ',HM.el('a',{href:'about.html',style:'text-decoration:underline',text:'عن الموقع'})]),
  HM.el('div',{class:'cr'},[HM.el('span',{text:'المديرة: أ. شريفة عبدالعزيز سعود الصقر'}),HM.el('span',{text:'المديرات المساعدات: أ. إيمان عبدالوهاب جاسم عبدالله / أ. معالي عواد حربي الحيص'}),HM.el('span',{text:'تصميم وإعداد: أ. بروج شعيب'})])
 ])]);
 var tabs=HM.el('nav',{class:'tabs','aria-label':'التنقل السريع'},TABS.map(function(n){return HM.el('a',{href:n[2],class:HM.sec===n[0]?'on':'',html:ICONS[n[0]]+'<span>'+n[1]+'</span>'})}));
 document.body.insertBefore(nav,main);document.body.insertBefore(tape,main);
 document.body.appendChild(foot);document.body.appendChild(tabs);
 HM.$('#meb').addEventListener('click',HM.profileDlg);
};
HM.profileDlg=function(){
 var d=HM.$('#dlg');if(d)d.remove();
 d=HM.el('div',{class:'dlg on',id:'dlg',role:'dialog','aria-modal':'true'});
 function draw(){
  d.innerHTML='';var ks=Object.keys(HM.S.pr);
  var card=HM.el('div',{class:'card'},[HM.el('h3',{text:'من يتعلّم الآن؟'}),HM.el('p',{text:'يُحفظ تقدّمك على هذا الجهاز باسمك. اكتب اسمك أو اختر اسمًا محفوظًا.'}),
   HM.el('div',{class:'plist'},ks.map(function(k){var s=HM.stats(HM.S.pr[k]);return HM.el('button',{class:k===HM.S.cur?'on':'',onclick:function(){HM.switchTo(k);location.reload()}},[HM.el('b',{text:k.charAt(0)}),k,HM.el('span',{text:s.pct+'%'})])})),
   HM.el('input',{class:'wr',id:'newn',placeholder:'اكتب اسمًا جديدًا',maxlength:'30'}),
   HM.el('div',{class:'actbar'},[HM.el('button',{class:'btn',onclick:function(){var v=HM.$('#newn').value;if(v.trim()){HM.addProfile(v);location.reload()}}},['إضافة']),HM.el('button',{class:'btn alt',onclick:function(){d.remove()}},['إغلاق'])])]);
  d.appendChild(card)};
 draw();d.addEventListener('click',function(e){if(e.target===d)d.remove()});document.body.appendChild(d);
};
HM.crumb=function(items){return HM.el('div',{class:'crumb'},[HM.el('div',{class:'wrap'},items.map(function(it,i){var k=[];if(i)k.push(HM.el('i',{text:'›'}));k.push(it[1]?HM.el('a',{href:it[1],text:it[0]}):HM.el('span',{text:it[0]}));return HM.el('span',{},k)}))])};
HM.head=function(title){document.title=title+' · إدارة المنزل'};
document.addEventListener('DOMContentLoaded',function(){HM.shell();if(HM.page)HM.page()});
})();
