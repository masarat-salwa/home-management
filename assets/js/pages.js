(function(){
var HM=window.HM,D=HM.D,el=HM.el,$=HM.$;
var UIMG={1:'decide.jpg',2:'kitchen.jpg',3:'room_kitchen.jpg',4:'room_living.jpg',5:'sew.jpg'};
var ENG={tf:'صح أم خطأ',memory:'ذاكرة'};
function chip(t){return el('span',{class:'chip',text:t})}
function ar(u){var p=HM.unitProg(u);var ul=el('ul');u.lessons.forEach(function(l){ul.appendChild(el('li',{},[el('span',{text:l.t}),el('span',{text:HM.me().l[l.id]?'✓':'○'})]))});
 var a=el('a',{class:'ar',href:'unit.html?u='+u.id,style:'--c:'+u.color},[el('div',{class:'w'},[el('img',{src:'assets/img/'+u.img,alt:''})]),el('div',{class:'n',text:u.id}),el('h3',{text:u.t}),ul,el('div',{class:'bar'},[el('i',{style:'width:'+p.pct+'%'})])]);return a}
function gcard(g){return el('a',{class:'gm',href:'game.html?g='+g.id,style:'background:'+g.c},[el('div',{class:'im'},[el('img',{src:'assets/img/'+g.img,alt:''})]),el('div',{},[el('h4',{text:g.t}),el('p',{text:g.d}),el('span',{class:'tg',text:g.tag})])])}
function nextLesson(){var all=HM.lessonsAll();for(var i=0;i<all.length;i++)if(!HM.me().l[all[i].l.id])return all[i];return all[0]}
/* ================= الرئيسية ================= */
function home(){
 HM.head('الرئيسية');var main=$('#app'),st=HM.stats(),nx=nextLesson();
 var hero=el('section',{class:'hero'},[el('div',{class:'wrap'},[el('div',{class:'top'},[
  el('div',{},[el('div',{class:'kick',text:'كتاب تفاعلي للمرحلة التأسيسية المشتركة'}),
   el('h1',{html:'أهلًا بك في <em>بيت</em> الإدارة'}),
   el('p',{class:'d',text:'اكتشف غرف البيت واحدة واحدة: كل غرفة وحدة من كتاب إدارة المنزل، فيها شرح وأمثلة وتطبيقات وألعاب وأوراق عمل.'}),
   el('div',{class:'chips'},[chip(D.units.length+' وحدات'),chip(st.L+' دروس'),chip(st.G+' ألعاب'),chip(st.W+' أوراق عمل')])]),
  el('div',{class:'me2'},[el('div',{class:'ring',style:'--p:'+st.pct},[el('b',{text:st.pct+'%'})]),el('div',{class:'c'},[el('h3',{text:'تقدّمك في المقرر'}),'أنهيت '+st.l+' من '+st.L+' دروس',el('br'),el('a',{class:'btn sm',style:'margin-top:.4rem',href:'lesson.html?l='+nx.l.id},['تابع الدرس التالي']),el('div',{style:'font-size:.85rem;margin-top:.2rem;color:#4a3a40',text:nx.l.t})])])
 ]),
 (function(){var h=el('div',{class:'house'},[el('img',{src:'assets/img/house.jpg',alt:'بيت مقطوع يظهر غرف الوحدات الخمس'})]);
  D.units.forEach(function(u){var a=el('a',{class:'pin',href:'unit.html?u='+u.id,style:'left:'+u.pins[0]+'%;top:'+u.pins[1]+'%','aria-label':u.t},[el('b',{text:u.id}),u.t.length>22?u.t.split(':')[0]:u.t]);h.appendChild(a)});return h})()
 ])]);
 var units=el('section',{class:'sec wrap',id:'units'},[el('div',{class:'h2',html:'غرف <em>الوحدات</em>'}),el('div',{class:'sub',text:'اضغط على نافذة الغرفة لتدخل دروسها.'}),
  el('div',{class:'units'},D.units.slice(0,4).map(ar))]);
 var u5=D.units[4];var wsb=el('a',{class:'ws',href:'unit.html?u=5'},[el('div',{class:'pic'},[el('img',{src:'assets/img/sew.jpg',alt:'ركن الخياطة والمفرش'}),el('span',{text:'5 · ورشة المفرش'})]),
  el('div',{},[el('h3',{text:'إعداد قطعة فنية تصلح لتزيين أركان المنزل (المفرش)'}),el('p',{text:'ست خطوات عملية من الفكرة إلى الكي، مع شرح وأسئلة وألعاب وأوراق عمل.'}),
   el('div',{class:'st'},u5.lessons.map(function(l,i){return el('span',{class:'a'+(HM.me().l[l.id]?' done':'')},[])}).concat([]))])]);
 var stp=HM.$('.st',wsb);stp.innerHTML='';u5.lessons.forEach(function(l,i){stp.appendChild(el('span',{style:'display:flex;align-items:center;gap:.5rem;background:var(--ivory);border:2px solid var(--ink);border-radius:2rem;padding:.05rem 1rem .05rem .5rem;font-weight:700;font-size:.95rem'},[el('b',{style:'width:1.8rem;height:1.8rem;border-radius:50%;color:#fff;display:grid;place-items:center;font-size:.9rem;background:'+(HM.me().l[l.id]?'var(--ok)':'var(--plum)'),text:i+1}),l.t]))});
 units.appendChild(wsb);
 var tools=el('section',{class:'sec wrap'},[el('div',{class:'h2',html:'رفّ <em>أدوات</em> الدرس'}),el('div',{class:'sub',text:'كل ما تحتاجه لتتعلم وتتدرّب.'}),
  el('div',{class:'tools'},[
   [ 'book.html','📖','الكتاب','اقرأ صفحات الكتاب الرسمي صفحة بعد صفحة، وكبّرها على الشاشة.','#f4b8c4'],
   [ 'lessons.html','🧵','الدروس','شرح بسيط ومفردات وأمثلة وتطبيقات محلولة وملخص.','#cfe8e5'],
   [ 'games.html','🎲','الألعاب','ست ألعاب بأسئلة مخلوطة في كل مرة.','#f2c46b'],
   [ 'worksheets.html','🖨️','أوراق العمل','تُحَلّ على الشاشة أو تُطبع نسختين في الورقة.','#e6d6ea']
  ].map(function(t){return el('a',{class:'tool',href:t[0]},[el('div',{class:'ic',style:'background:'+t[4],text:t[1]}),el('h3',{text:t[2]}),el('p',{text:t[3]})])}))]);
 var games=el('section',{class:'sec wrap'},[el('div',{class:'h2',html:'ألعاب <em>البيت</em>'}),el('div',{class:'sub',text:'مطابقة، سحب وإفلات، كلمات متقاطعة، ذاكرة، فرز، وصح أو خطأ.'}),el('div',{class:'gms'},D.gamesMeta.map(gcard))]);
 var pr=el('section',{class:'sec wrap'},[el('div',{class:'print'},[
  el('div',{},[el('div',{class:'h2',html:'أوراق <em>عمل</em> للطباعة'}),el('p',{class:'sub',text:'كل ورقة تُطبع نسختين في صفحة A4 واحدة وبينهما خط قص، وفيها الشعار وخانات الاسم والصف والتاريخ.'}),el('div',{class:'actbar'},[el('a',{class:'btn',href:'worksheets.html'},['كل أوراق العمل']),el('a',{class:'btn alt',href:'progress.html'},['تقدّمي'])])]),
  el('div',{class:'lst'},D.ws.slice(0,4).map(function(w){return el('a',{href:'ws.html?w='+w.id},[el('b',{text:'الوحدة '+w.u}),w.t])}))])]);
 main.appendChild(hero);main.appendChild(units);main.appendChild(tools);main.appendChild(games);main.appendChild(pr);
}
/* ================= الدروس ================= */
function lessons(){
 HM.head('الدروس');var main=$('#app');
 main.appendChild(HM.crumb([['البيت','index.html'],['الدروس']]));
 var w=el('div',{class:'wrap sec'},[el('div',{class:'h2',html:'خريطة <em>الدروس</em>'}),el('div',{class:'sub'},['خمس وحدات وثمانية عشر درسًا: تقسيم الموقع لموضوعات الكتاب. ومن صفحات الكتاب أيضًا: ',el('a',{style:'text-decoration:underline;font-weight:700',href:'book.html?p=11',text:'المقدمة ص 11'}),' · ',el('a',{style:'text-decoration:underline;font-weight:700',href:'book.html?p=13',text:'المعايير ص 13'}),' · ',el('a',{style:'text-decoration:underline;font-weight:700',href:'book.html?p=66',text:'التقويم النهائي ص 66 – 67'}),' · ',el('a',{style:'text-decoration:underline;font-weight:700',href:'book.html?p=68',text:'المراجع ص 68'})])]);
 D.units.forEach(function(u){
  var c=el('div',{class:'card',style:'margin-top:1.6rem'},[el('h3',{style:'font-size:1.9rem;color:'+u.color,text:u.id+' · '+u.t}),el('p',{class:'sub',text:u.intro}),el('div',{class:'stitch',style:'margin:.8rem 0'})]);
  u.lessons.forEach(function(l,i){c.appendChild(el('a',{class:'lst',href:'lesson.html?l='+l.id,style:'display:block;margin:.4rem 0'},[el('span',{style:'display:flex;gap:.8rem;align-items:center;background:var(--ivory);border:2px solid var(--ink);border-radius:1rem;padding:.3rem 1rem;font-weight:700'},[el('b',{style:'width:2rem;height:2rem;border-radius:50%;display:grid;place-items:center;color:#fff;background:'+(HM.me().l[l.id]?'var(--ok)':u.color),text:HM.me().l[l.id]?'✓':(i+1)}),l.t,el('small',{style:'margin-inline-start:auto;font-weight:400',text:'صفحة '+l.pg[0]})])]))});
  w.appendChild(c)});
 main.appendChild(w);
}
/* ================= الوحدة ================= */
function unit(){
 var id=+HM.q('u')||1,u=D.units[id-1];HM.head(u.t);var main=$('#app'),p=HM.unitProg(u);
 main.appendChild(HM.crumb([['البيت','index.html'],['الدروس','lessons.html'],['الوحدة '+id+': '+u.t]]));
 main.appendChild(el('section',{class:'phero',style:'background:'+u.color},[el('div',{class:'wrap in'},[el('div',{class:'pic'},[el('img',{src:'assets/img/'+UIMG[id],alt:''})]),el('div',{class:'tx'},[el('span',{class:'k',text:'غرفة '+id}),el('h1',{text:u.t}),el('p',{text:u.intro}),el('div',{class:'chips'},[chip(u.lessons.length+' دروس'),chip('أنجزت '+p.n+' من '+p.t),chip('صفحات الكتاب '+u.bk[0]+' – '+Math.max.apply(null,u.lessons.map(function(l){return Math.max.apply(null,l.pg)})))])])])]));
 var w=el('div',{class:'wrap'});
 var lay=el('div',{class:'layout'});var side=el('aside',{class:'side'});
 var map=el('div',{class:'map'},[el('h3',{text:'وحدات المقرر'})]);D.units.forEach(function(x){map.appendChild(el('a',{href:'unit.html?u='+x.id,class:x.id===id?'on':''},[el('b',{text:x.id}),x.t]))});side.appendChild(map);
 var main2=el('div',{class:'main'});
 var c=el('div',{class:'blk'},[el('h2',{html:'<span class="no">1</span>دروس الوحدة'})]);
 u.lessons.forEach(function(l,i){var done=HM.me().l[l.id];c.appendChild(el('a',{href:'lesson.html?l='+l.id,class:'card',style:'display:grid;grid-template-columns:3.4rem 1fr auto;gap:1rem;align-items:center;margin:.8rem 0'},[el('b',{style:'width:3rem;height:3rem;border-radius:50%;display:grid;place-items:center;color:#fff;font-family:DG Bebo;font-weight:400;font-size:1.4rem;background:'+(done?'var(--ok)':u.color),text:done?'✓':(i+1)}),el('div',{},[el('h3',{style:'font-size:1.5rem',text:l.t}),el('div',{style:'font-size:.92rem;color:#4a3a40',text:l.obj})]),el('span',{class:'btn sm',text:done?'مراجعة':'ابدأ'})]))});
 main2.appendChild(c);
 var ws=D.ws.filter(function(x){return x.u===id});var gs=D.gamesMeta;
 var rel=el('div',{class:'blk'},[el('h2',{html:'<span class="no">2</span>تدرّب على الوحدة'}),el('div',{class:'related'},ws.map(function(x){return el('a',{class:'btn teal',href:'ws.html?w='+x.id},['ورقة عمل: '+x.t])}).concat(gs.slice(0,6).map(function(g){return el('a',{class:'btn alt',href:'game.html?g='+g.id+'&u='+id},['لعبة: '+g.t])})))]);
 main2.appendChild(rel);
 var bk=el('div',{class:'blk'},[el('h2',{html:'<span class="no">3</span>صفحات الكتاب'}),el('div',{class:'pgs'},u.bk.map(function(n){return el('a',{href:'book.html?p='+n,text:'صفحة '+n})}))]);main2.appendChild(bk);
 lay.appendChild(side);lay.appendChild(main2);w.appendChild(lay);main.appendChild(w);
}
/* ================= الدرس ================= */
function renderBlock(b){
 if(b.t==='p')return el('p',{text:b.x});
 if(b.t==='h')return el('h4',{style:'margin:.8rem 0 .2rem;color:var(--plum);font-size:1.15rem',text:b.x});
 if(b.t==='ul'){var u=el('ul',{class:'b'});b.x.forEach(function(t){u.appendChild(el('li',{text:t}))});return u}
 if(b.t==='note')return el('div',{class:'note',html:'<b>تذكّر: </b>'+HM.esc(b.x)});
 if(b.t==='tb'){var t=el('table',{class:'tb'});t.appendChild(el('thead',{},[el('tr',{},b.head.map(function(h){return el('th',{text:h})}))]));var tb=el('tbody');b.rows.forEach(function(r){tb.appendChild(el('tr',{},r.map(function(c){return el('td',{text:c})})))});t.appendChild(tb);var w=el('div',{style:'overflow-x:auto'});w.appendChild(t);return w}
 if(b.t==='vals'){var d=el('div',{class:'defs'});b.x.forEach(function(v){d.appendChild(el('div',{class:'def'},[el('b',{text:v[0]}),el('span',{text:v[1]})]))});return d}
 if(b.t==='steps'){var o=el('ol',{class:'steps'});b.x.forEach(function(t){o.appendChild(el('li',{text:t}))});return o}
 if(b.t==='stair'){var s=el('div',{class:'stair'});b.x.forEach(function(v,i){s.appendChild(el('div',{},[el('b',{text:i+1}),v[0],el('small',{text:'— '+v[1]})]))});return s}
 return el('span');
}
function lesson(){
 var id=HM.q('l')||'1-1',r=HM.lessonById(id)||HM.lessonById('1-1'),u=r.u,l=r.l;HM.head(l.t);var main=$('#app');
 var all=HM.lessonsAll(),ix=all.indexOf(all.filter(function(x){return x.l.id===l.id})[0]),prev=all[ix-1],next=all[ix+1];
 main.appendChild(HM.crumb([['البيت','index.html'],['الوحدة '+u.id+': '+u.t.split(':')[0],'unit.html?u='+u.id],[l.t]]));
 main.appendChild(el('section',{class:'phero',style:'background:'+u.color},[el('div',{class:'wrap in'},[el('div',{class:'pic'},[el('img',{src:'assets/img/'+UIMG[u.id],alt:''})]),el('div',{class:'tx'},[el('span',{class:'k',text:'غرفة '+u.id+' · '+u.t.split(':')[0]}),el('h1',{text:l.t}),el('p',{text:l.obj}),el('div',{class:'chips'},[chip(l.acts.length+' أنشطة'),chip('صفحة '+l.pg.join(' و')),chip('ورقة عمل مرتبطة'),chip('لعبة مرتبطة')])])])]));
 var secs=[['book','اقرأ في الكتاب'],['exp','الشرح'],['voc','المفردات'],['act','نشاط صفي']];if(l.solved)secs.push(['sol','تطبيق محلول']);secs.push(['sum','ملخص الدرس']);
 var lay=el('div',{class:'layout'}),side=el('aside',{class:'side'}),map=el('div',{class:'map secmap'},[el('h3',{text:'خريطة الدرس'})]);
 secs.forEach(function(s,i){map.appendChild(el('a',{href:'#s-'+s[0],'data-s':s[0]},[el('b',{text:i+1}),s[1]]))});
 var meta=el('div',{class:'map',style:'background:var(--teal)'},[el('h3',{text:'دروس الوحدة'})]);u.lessons.forEach(function(x,i){meta.appendChild(el('a',{href:'lesson.html?l='+x.id,class:x.id===l.id?'on':(HM.me().l[x.id]?'done':'')},[el('b',{text:HM.me().l[x.id]?'✓':(i+1)}),x.t]))});
 side.appendChild(map);side.appendChild(meta);
 var m=el('div',{class:'main'});var n=0;
 function blk(key,title,body){n++;var b=el('section',{class:'blk',id:'s-'+key},[el('h2',{html:'<span class="no">'+n+'</span>'+title})]);body.forEach(function(x){b.appendChild(x)});m.appendChild(b);return b}
 /* الكتاب */
 var img=el('img',{src:'assets/book/p'+l.pg[0]+'.jpg',alt:'صفحة '+l.pg[0]+' من الكتاب',style:'max-height:80vh;width:auto;margin:auto;border:2px solid var(--ink);border-radius:.8rem;background:#fff'});
 var bar=el('div',{class:'pgs'},l.pg.map(function(p){return el('a',{href:'#',text:'صفحة '+p,onclick:function(e){e.preventDefault();img.src='assets/book/p'+p+'.jpg';img.alt='صفحة '+p;var b=HM.me().b;b[p]=1;HM.persist()}})}));
 blk('book','اقرأ في الكتاب',[el('p',{text:'اقرأ الصفحات التالية من الكتاب، ثم تابع الشرح.'}),bar,el('div',{style:'margin-top:.8rem;text-align:center'},[img]),el('div',{class:'actbar'},[el('a',{class:'btn alt sm',href:'book.html?p='+l.pg[0]},['افتح في عارض الكتاب'])])]);
 HM.me().b[l.pg[0]]=1;HM.persist();
 var ex=l.blocks.map(renderBlock);blk('exp','الشرح',ex);
 var vd=el('div',{class:'defs'});l.vocab.forEach(function(v){vd.appendChild(el('div',{class:'def'},[el('b',{text:v[0]}),el('span',{text:v[1]})]))});blk('voc','المفردات',[vd]);
 blk('act','نشاط صفي',l.acts.map(function(a,i){return HM.act(a,l.acts.length>1?(i+1):'')}));
 if(l.solved){var sv=el('div',{class:'solved'},[el('div',{class:'hd',html:'<span>تطبيق محلول</span><span>خطوة بخطوة</span>'}),el('div',{class:'bd'},[el('div',{class:'q',text:l.solved.q}),el('div',{class:'a'},[el('b',{text:'الحل: '}),el('ol',{class:'steps',style:'margin-top:.4rem'},l.solved.steps.map(function(s){return el('li',{text:s})}))])])]);blk('sol','تطبيق محلول',[sv])}
 var sm=el('div',{class:'sum'},[el('h2',{style:'font-size:1.8rem',text:'ملخص الدرس'}),(function(){var u2=el('ul');l.sum.forEach(function(t){u2.appendChild(el('li',{text:t}))});return u2})()]);
 var done=!!HM.me().l[l.id];
 var fin=el('button',{class:'btn gold',id:'fin',onclick:function(){HM.markLesson(l.id);this.textContent='✓ تم إنهاء الدرس';HM.toast('أحسنت! سُجّل إنجازك في '+HM.S.cur);HM.$$('.map a',meta).forEach(function(a){if(a.getAttribute('href').indexOf('='+l.id)>0){a.classList.add('done');HM.$('b',a).textContent='✓'}})}},[done?'✓ تم إنهاء الدرس':'أنهيت الدرس']);
 var wsw=D.ws.filter(function(x){return x.id===l.ws})[0];
 var rel=el('div',{class:'related'},[fin,wsw?el('a',{class:'btn teal',href:'ws.html?w='+wsw.id},['ورقة عمل: '+wsw.t]):null,el('a',{class:'btn alt',href:'game.html?g='+l.game+'&u='+u.id},['العب: '+D.gamesMeta.filter(function(g){return g.id===l.game})[0].t])]);
 var nv=el('div',{class:'lnav'},[prev?el('a',{class:'btn alt',href:'lesson.html?l='+prev.l.id},['→ '+prev.l.t.slice(0,26)]):el('span'),next?el('a',{class:'btn',href:'lesson.html?l='+next.l.id},[next.l.t.slice(0,26)+' ←']):el('span')]);
 n++;var sb=el('section',{class:'blk',id:'s-sum'},[sm,rel,nv]);m.appendChild(sb);
 lay.appendChild(side);lay.appendChild(m);main.appendChild(el('div',{class:'wrap'},[lay]));
}
/* ================= الكتاب ================= */
function book(){
 HM.head('الكتاب');var main=$('#app');var first=0,last=69,cur=+HM.q('p')||0,zoom=1; /* كتاب الطالبة الرسمي كاملًا: 0 = الغلاف … 69 = الغلاف الخلفي (رقم الصورة = رقم الصفحة المطبوعة) */
 main.appendChild(HM.crumb([['البيت','index.html'],['الكتاب']]));
 var img=el('img',{alt:'',style:'transition:none'}),seen=HM.me().b;
 var lbl=el('b',{style:'font-family:DG Bebo;font-weight:400;font-size:1.4rem'});
 var thumbs=el('div',{class:'thumbs'});
 function go(n){cur=Math.max(first,Math.min(last,n));img.src='assets/book/p'+cur+'.jpg';img.alt='صفحة '+cur;img.style.maxHeight=(78*zoom)+'vh';lbl.textContent=cur===first?'الغلاف':cur===last?'الغلاف الخلفي':'صفحة '+cur;seen[cur]=1;HM.persist();
  HM.$$('button',thumbs).forEach(function(b){var p=+b.textContent;b.className=(p===cur?'on':(seen[p]?'seen':''))})}
 for(var p=first;p<=last;p++)(function(p){thumbs.appendChild(el('button',{text:p,onclick:function(){go(p)}}))})(p);
 var tb=el('div',{class:'tb2'},[el('div',{class:'zoomb'},[el('button',{class:'btn alt sm',onclick:function(){zoom=Math.max(.6,zoom-.2);go(cur)}},['–']),el('button',{class:'btn alt sm',onclick:function(){zoom=Math.min(2,zoom+.2);go(cur)}},['+'])]),lbl,el('div',{class:'zoomb'},[el('button',{class:'btn gold sm',onclick:function(){go(cur+1)}},['التالية ←']),el('button',{class:'btn gold sm',onclick:function(){go(cur-1)}},['→ السابقة'])])]);
 var bk=el('div',{class:'bk'},[tb,el('div',{class:'pg',style:'overflow:auto'},[img])]);
 main.appendChild(el('div',{class:'wrap'},[el('div',{class:'bookv'},[bk,el('div',{},[el('div',{class:'card'},[el('h3',{style:'font-size:1.5rem;color:var(--plum)',text:'صفحات الكتاب'}),el('p',{style:'font-size:.88rem',text:'كتاب الطالبة الرسمي «إدارة المنزل» كاملًا من الغلاف إلى الغلاف (70 صفحة).'}),thumbs])])])]));
 document.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(cur+1);if(e.key==='ArrowRight')go(cur-1)});
 go(cur);
}
/* ================= تقدّمي ================= */
function progress(){
 HM.head('تقدّمي');var main=$('#app'),p=HM.me(),st=HM.stats();
 main.appendChild(HM.crumb([['البيت','index.html'],['تقدّمي']]));
 var w=el('div',{class:'wrap sec'});
 w.appendChild(el('div',{class:'h2',html:'تقدّم <em>'+HM.esc(HM.S.cur)+'</em>'}));
 w.appendChild(el('div',{class:'sub',text:'يُحفظ التقدّم على هذا الجهاز (المتصفح) باسم كل طالب.'}));
 w.appendChild(el('div',{class:'sbox'},[[st.pct+'%','الإنجاز الكلي'],[st.l+' من '+st.L,'دروس'],[st.g+' من '+st.G,'ألعاب'],[st.w+' من '+st.W,'أوراق عمل']].map(function(x){return el('div',{},[el('b',{text:x[0]}),el('span',{text:x[1]})])})));
 var c=el('div',{class:'card'},[el('h3',{style:'font-size:1.6rem;color:var(--plum);margin-bottom:.4rem',text:'تقدّمك في الوحدات'})]);
 D.units.forEach(function(u){var pr=HM.unitProg(u);c.appendChild(el('div',{class:'prow'},[el('b',{text:u.id+'. '+u.t.split(':')[0]}),el('div',{class:'bar'},[el('i',{style:'width:'+pr.pct+'%;background:'+u.color})]),el('b',{text:pr.pct+'%'})]))});
 w.appendChild(c);
 var g=el('div',{class:'card',style:'margin-top:1.4rem'},[el('h3',{style:'font-size:1.6rem;color:var(--plum);margin-bottom:.4rem',text:'ألعابي وأوراق عملي'})]);
 var tbl=el('table',{class:'tbl2'});tbl.appendChild(el('thead',{},[el('tr',{},['النشاط','مرات اللعب / الحل','أفضل نتيجة'].map(function(h){return el('th',{text:h})}))]));var tb=el('tbody');
 D.gamesMeta.forEach(function(x){var o=p.g[x.id];tb.appendChild(el('tr',{},[el('td',{text:'لعبة: '+x.t}),el('td',{text:o?o.n:'—'}),el('td',{text:o?o.best+' من '+o.total:'—'})]))});
 D.ws.forEach(function(x){tb.appendChild(el('tr',{},[el('td',{text:'ورقة: '+x.t}),el('td',{text:p.w[x.id]?'✓ أنجزت':'—'}),el('td',{text:'—'})]))});
 tbl.appendChild(tb);g.appendChild(el('div',{style:'overflow-x:auto'},[tbl]));w.appendChild(g);
 w.appendChild(el('div',{class:'actbar',style:'margin-top:1.4rem'},[el('button',{class:'btn',onclick:function(){window.print()}},['طباعة تقريري']),el('button',{class:'btn teal',onclick:csv},['تصدير كل الطلاب (CSV)']),el('button',{class:'btn alt',onclick:HM.profileDlg},['تبديل الطالب']),el('button',{class:'btn alt',onclick:function(){if(confirm('حذف ملف «'+HM.S.cur+'» وكل تقدّمه من هذا الجهاز؟')){HM.delProfile(HM.S.cur);location.reload()}}},['حذف ملفي'])]));
 /* جدول المتابعة لكل الطلاب */
 var all=Object.keys(HM.S.pr);
 if(all.length>1||true){var t2=el('table',{class:'tbl2'});t2.appendChild(el('thead',{},[el('tr',{},['الطالب','الإنجاز','دروس','ألعاب','أوراق عمل'].map(function(h){return el('th',{text:h})}))]));var b2=el('tbody');
  all.forEach(function(k){var s=HM.stats(HM.S.pr[k]);b2.appendChild(el('tr',{},[el('td',{text:k}),el('td',{text:s.pct+'%'}),el('td',{text:s.l+' من '+s.L}),el('td',{text:s.g+' من '+s.G}),el('td',{text:s.w+' من '+s.W})]))});t2.appendChild(b2);
  w.appendChild(el('div',{class:'card',style:'margin-top:1.4rem'},[el('h3',{style:'font-size:1.6rem;color:var(--plum);margin-bottom:.4rem',text:'متابعة جميع الطلاب على هذا الجهاز'}),el('div',{style:'overflow-x:auto'},[t2])]))}
 main.appendChild(w);
 function csv(){var rows=[['الاسم','الإنجاز %','الدروس','الألعاب','أوراق العمل']];Object.keys(HM.S.pr).forEach(function(k){var s=HM.stats(HM.S.pr[k]);rows.push([k,s.pct,s.l+' من '+s.L,s.g+' من '+s.G,s.w+' من '+s.W])});
  var txt='\ufeff'+rows.map(function(r){return r.map(function(c){return '"'+String(c).replace(/"/g,'""')+'"'}).join(',')}).join('\r\n');
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/csv;charset=utf-8'}));a.download='home_management_progress.csv';document.body.appendChild(a);a.click();a.remove()}
}
function about(){
 HM.head('عن الموقع');var main=$('#app');
 main.appendChild(HM.crumb([['البيت','index.html'],['عن الموقع']]));
 main.appendChild(el('div',{class:'wrap sec'},[el('div',{class:'h2',html:'عن <em>الموقع</em>'}),
  el('div',{class:'card',style:'margin-top:1rem;max-width:50rem'},[
   el('p',{html:'<b>ثانوية سلوى - نظام المسارات</b><br>قسم الاقتصاد المنزلي · منطقة حولي التعليمية · وزارة التربية - دولة الكويت'}),
   el('div',{class:'stitch',style:'margin:.8rem 0'}),
   el('p',{text:'المديرة: أ. شريفة عبدالعزيز سعود الصقر'}),el('p',{text:'المديرات المساعدات: أ. إيمان عبدالوهاب جاسم عبدالله / أ. معالي عواد حربي الحيص'}),el('p',{text:'تصميم وإعداد: أ. بروج شعيب'}),
   el('div',{class:'stitch',style:'margin:.8rem 0'}),
   el('p',{text:'المحتوى مبني على كتاب الطالب «إدارة المنزل» (اختياري حر · HOS101) للمرحلة التأسيسية المشتركة، الصفحات 11 – 68، مع أنشطة صفية من «الجزء الأول» في دليل المعلم الرسمي (ص 67 – 88). تقسيم الوحدات والدروس واسم «بيت الإدارة» من إعداد الموقع.'}),
   el('p',{text:'الموقع يعمل دون إنترنت: افتح الملف index.html مباشرة من الفلاشة أو من أي مجلد. تُحفظ نتائج الطلاب في المتصفح على الجهاز نفسه.'}),
   el('p',{text:'لا يتضمن الموقع اختبارات ولا أصواتًا ولا محاكاة.'})])]));
}
HM.pgs=HM.pgs||{};var map=HM.pgs;map.home=home;map.lessons=lessons;map.unit=unit;map.lesson=lesson;map.book=book;map.progress=progress;map.about=about;
HM.page=function(){var k=document.body.getAttribute('data-page');if(HM.pgs[k])HM.pgs[k]()};
})();
