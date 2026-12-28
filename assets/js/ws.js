(function(){
var HM=window.HM,D=HM.D,el=HM.el,$=HM.$;
var LET=['أ','ب','ج','د','هـ'];
function wsById(id){return D.ws.filter(function(w){return w.id===id})[0]}
function mkey(t){return el('div',{class:'mkey'},[el('b',{text:'الإجابة النموذجية: '}),t])}
/* mode: screen | blank | key */
function sheet(w,mode){
 var rnd=HM.seeded(w.id),scr=mode==='screen',key=mode==='key';
 var checks=[];
 var root=el('div',{class:'sheet'+(key?' showkey':'')});
 root.appendChild(el('div',{class:'sh'},[el('img',{src:'assets/img/logo.png',alt:''}),el('div',{},[el('h2',{text:'ورقة عمل: '+w.t}),el('small',{text:'ثانوية سلوى - نظام المسارات · قسم الاقتصاد المنزلي · إدارة المنزل (HOS101) · مرحلة تأسيسية مشتركة'})])]));
 root.appendChild(el('div',{class:'fl'},[el('div',{},['الاسم: ',scr?el('input',{placeholder:'اكتب اسمك',value:HM.S.cur==='زائر'?'':HM.S.cur,'aria-label':'الاسم'}):el('span')]),el('div',{},['الصف: ',scr?el('input',{placeholder:'10 /',size:'6','aria-label':'الصف'}):el('span')]),el('div',{},['التاريخ: ',scr?el('input',{placeholder:'  /  /',size:'8','aria-label':'التاريخ'}):el('span')])]));
 w.q.forEach(function(q,qi){
  var box=el('div',{class:'qi'}),h=el('div',{class:'qh'},[el('b',{text:qi+1}),el('span',{text:q.h})]);box.appendChild(h);var body=el('div',{class:'qb'+(q.k==='order'&&q.i.length>=5?' two':'')});box.appendChild(body);
  if(q.k==='tf'){
   q.i.forEach(function(it,i){var row=el('div',{class:'wtf'},[el('span',{text:(i+1)+') '+it[0]})]);var bx=el('div',{class:'bx'});
    if(scr){['✓','✗'].forEach(function(m,j){var b=el('button',{text:m,'aria-label':j?'خطأ':'صح',onclick:function(){HM.$$('button',bx).forEach(function(z){z.classList.remove('sel','ok','no')});b.classList.add('sel');b._v=j?0:1}});bx.appendChild(b)});checks.push(function(){var s=HM.$('button.sel',bx);if(!s)return[0,1];var good=s._v===it[1];s.classList.remove('sel');s.classList.add(good?'ok':'no');return[good?1:0,1]})}
    else bx.appendChild(el('span',{class:'wbox',text:key?(it[1]?'✓':'✗'):'',style:'display:grid;place-items:center'}));
    row.appendChild(bx);body.appendChild(row)});
   box.appendChild(mkey(q.i.map(function(it,i){return (i+1)+' '+(it[1]?'✓':'✗')}).join(' · ')));
  }else if(q.k==='order'){
   var correct=q.i.map(function(t,i){return{t:t,n:i+1}});var sh;do{sh=HM.shuffle(correct,rnd)}while(sh.every(function(x,i){return x.n===i+1}));
   sh.forEach(function(it){var row=el('div',{class:'wtf',style:'grid-template-columns:auto 1fr;justify-content:start'});var inp;
    if(scr){inp=el('input',{class:'wbox',inputmode:'numeric',maxlength:'1','aria-label':'رقم الترتيب'});checks.push(function(){var v=inp.value.trim();inp.classList.remove('ok','no');if(!v)return[0,1];var g=+v===it.n;inp.classList.add(g?'ok':'no');return[g?1:0,1]})}
    else inp=el('span',{class:'wbox',style:'display:grid;place-items:center',text:key?it.n:''});
    row.appendChild(inp);row.appendChild(el('span',{text:it.t}));body.appendChild(row)});
   box.appendChild(mkey(correct.map(function(x){return x.n+'. '+x.t}).join(' ← ')));
  }else if(q.k==='fill'){
   if(q.bank)body.appendChild(el('div',{class:'bank'},HM.shuffle(q.bank,rnd).map(function(b){return el('span',{text:b})})));
   q.i.forEach(function(it,i){var parts=it[0].split('____');var p=el('p',{style:'margin:.35rem 0'});p.appendChild(document.createTextNode((i+1)+') '+parts[0]));var f;
    if(scr){f=el('select',{class:'fillsel','aria-label':'اختر'},[el('option',{value:'',text:'— اختر —'})].concat(HM.shuffle(q.bank||[it[1]],rnd).map(function(b){return el('option',{value:b,text:b})})));checks.push(function(){f.classList.remove('ok','no');if(!f.value)return[0,1];var g=f.value===it[1];f.classList.add(g?'ok':'no');return[g?1:0,1]})}
    else f=el('span',{style:'display:inline-block;min-width:6rem;border-bottom:1.5px solid #000;text-align:center;font-weight:800;color:'+(key?'#7d2a5f':'inherit'),text:key?it[1]:'\u00a0'});
    p.appendChild(f);p.appendChild(document.createTextNode(parts[1]||''));body.appendChild(p)});
   box.appendChild(mkey(q.i.map(function(it,i){return (i+1)+') '+it[1]}).join(' · ')));
  }else if(q.k==='match'){
   var g=el('div',{class:'wmt'}),lc=el('div'),rc=el('div');
   q.l.forEach(function(t,i){var r=el('div',{class:'r',style:'margin:.15rem 0'});var inp;
    if(scr){inp=el('select',{class:'lt','aria-label':'اختر'},[el('option',{value:'',text:'؟'})].concat(q.r.map(function(x,j){return el('option',{value:j,text:LET[j]})})));checks.push(function(){inp.classList.remove('ok','no');if(inp.value==='')return[0,1];var gd=+inp.value===q.a[i];inp.classList.add(gd?'ok':'no');return[gd?1:0,1]})}
    else inp=el('span',{class:'lt',style:'display:inline-grid;place-items:center',text:key?LET[q.a[i]]:''});
    r.appendChild(inp);r.appendChild(el('span',{class:'l',text:(i+1)+') '+t}));lc.appendChild(r)});
   q.r.forEach(function(t,j){rc.appendChild(el('div',{style:'margin:.15rem 0;font-weight:800'},[LET[j]+' - '+t]))});
   g.appendChild(lc);g.appendChild(rc);body.appendChild(g);
   box.appendChild(mkey(q.l.map(function(t,i){return (i+1)+'→'+LET[q.a[i]]}).join(' · ')));
  }else if(q.k==='term'){
   q.i.forEach(function(it,i){var row=el('div',{style:'margin:.35rem 0'});row.appendChild(el('div',{text:(i+1)+') '+it[0]}));var f;
    if(scr){f=el('input',{class:'wr',placeholder:'اكتب المصطلح','aria-label':'المصطلح'});checks.push(function(){var a=HM.norm(f.value),m=HM.norm(it[1]);f.classList.remove('ok','no');if(!a)return[0,1];var gd=a===m||(a.length>=4&&(a.indexOf(m)>=0||m.indexOf(a)>=0));f.style.background=gd?'#cdeedb':'#fbd5da';return[gd?1:0,1]})}
    else f=el('div',{class:'ln',style:'height:1.5rem',text:key?it[1]:'',}),key&&(f.style.fontWeight='800',f.style.color='#7d2a5f');
    row.appendChild(f);body.appendChild(row)});
   box.appendChild(mkey(q.i.map(function(it,i){return (i+1)+') '+it[1]}).join(' · ')));
  }else if(q.k==='short'){
   if(scr)body.appendChild(el('textarea',{class:'wr','aria-label':'إجابتك',placeholder:'اكتب إجابتك هنا'}));
   else for(var k=0;k<q.lines;k++)body.appendChild(el('div',{class:'ln'}));
   box.appendChild(mkey(q.m));
  }else if(q.k==='grid'){
   var t=el('table',{class:'gt'});t.appendChild(el('thead',{},[el('tr',{},q.head.map(function(h){return el('th',{text:h})}))]));var tb=el('tbody');
   q.rows.forEach(function(r,ri){tb.appendChild(el('tr',{},r.map(function(c,ci){if(c!==null)return el('td',{text:c});var f;
     if(scr){f=el('input',{'aria-label':'اكتب الناتج'});checks.push(function(){f.classList.remove('ok','no');var a=HM.norm(f.value);if(!a)return[0,1];var gd=a===HM.norm(q.a[ri][ci]);f.classList.add(gd?'ok':'no');return[gd?1:0,1]});return el('td',{},[f])}
     return el('td',{text:key?q.a[ri][ci]:'\u00a0',style:key?'font-weight:800;color:#7d2a5f':''})}))) });
   t.appendChild(tb);body.appendChild(t);
   box.appendChild(mkey(q.rows.map(function(r,ri){return r.map(function(c,ci){return c===null?q.a[ri][ci]:c}).join(' + ')}).join(' ؛ ').replace(/ \+ ([^ ]+)$/gm,' = $1')));
  }else if(q.k==='plan'){
   var pt=el('table',{class:'gt',style:'text-align:start'});pt.appendChild(el('thead',{},[el('tr',{},[el('th',{text:'القسم',style:'width:25%'}),el('th',{text:'المهام'})])]));var pb=el('tbody');
   q.rows.forEach(function(r,i){var cell=scr?el('textarea',{class:'wr',placeholder:q.hint[i],style:'min-height:3.2rem;border-radius:.6rem'}):el('div',{style:'height:'+(w.plan?'2.6':'1.5')+'rem'});pb.appendChild(el('tr',{},[el('td',{text:r,style:'font-weight:800;background:#fdf1ef'}),el('td',{style:'text-align:start'},[cell])]))});
   pt.appendChild(pb);body.appendChild(pt);
   box.appendChild(mkey(q.rows.map(function(r,i){return r+': '+q.hint[i]}).join(' ؛ ')));
  }
  root.appendChild(box);
 });
 root.appendChild(el('div',{class:'ft'},[el('span',{text:'تصميم وإعداد: أ. بروج شعيب'}),el('span',{text:'قسم الاقتصاد المنزلي · منطقة حولي التعليمية'})]));
 root.checks=checks;return root;
}
function list(){
 HM.head('أوراق العمل');var main=$('#app');main.appendChild(HM.crumb([['البيت','index.html'],['أوراق العمل']]));
 var w=el('div',{class:'wrap sec'},[el('div',{class:'h2',html:'أوراق <em>العمل</em>'}),el('div',{class:'sub',text:'يمكنك حلّ الورقة على الشاشة أو طباعتها: نسختان في صفحة A4 واحدة وبينهما خط قص.'})]);
 var g=el('div',{class:'wsl'});D.ws.forEach(function(x,i){var done=HM.me().w[x.id];g.appendChild(el('div',{class:'wsc'},[el('div',{class:'no',style:'--c:'+x.c,text:i+1}),el('div',{},[el('h3',{text:x.t}),el('p',{text:'الوحدة '+x.u+' · '+x.d}),done?el('span',{class:'dn',text:'✓ أُنجزت'}):null]),el('a',{class:'btn sm',href:'ws.html?w='+x.id},['افتح'])]))});
 w.appendChild(g);main.appendChild(w);
}
function page(){
 var w=wsById(HM.q('w'))||D.ws[0];HM.head(w.t);var main=$('#app');
 main.appendChild(HM.crumb([['البيت','index.html'],['أوراق العمل','worksheets.html'],[w.t]]));
 var scr=sheet(w,'screen'),wrap=el('div',{class:'wrap sec',id:'screenwrap'});
 var res=el('div',{class:'fb',style:'text-align:center;font-size:1.15rem;margin:.8rem auto;max-width:56rem'});
 var bar=el('div',{class:'wsbar',style:'justify-content:center'},[
  el('button',{class:'btn',onclick:function(){var ok=0,tot=0;scr.checks.forEach(function(c){var r=c();ok+=r[0];tot+=r[1]});res.className='fb '+(ok===tot&&tot?'ok':'info');res.textContent=tot?('صحيح '+ok+' من '+tot+' في الأسئلة القابلة للتصحيح. الأسئلة المفتوحة قارنها بالإجابة النموذجية.'):'لا توجد أسئلة قابلة للتصحيح الآلي.'}},['تحقّق من إجاباتي']),
  el('button',{class:'btn teal',onclick:function(){scr.classList.toggle('showkey')}},['أظهر / أخفِ الإجابات النموذجية']),
  el('button',{class:'btn gold',onclick:function(){HM.markWs(w.id);HM.toast('سُجّلت الورقة كمُنجَزة');}},['سجّل إنجاز الورقة']),
  el('button',{class:'btn alt',onclick:function(){doPrint('print')}},['🖨 اطبع نسختين (A4)']),
  el('button',{class:'btn alt',onclick:function(){doPrint('pk')}},['🖨 مفتاح الإجابة'])]);
 wrap.appendChild(el('div',{class:'h2',style:'text-align:center;margin-bottom:.4rem',html:'ورقة عمل: <em>'+HM.esc(w.t)+'</em>'}));
 wrap.appendChild(bar);wrap.appendChild(res);wrap.appendChild(scr);
 main.appendChild(wrap);
 /* مناطق الطباعة */
 var pr=el('div',{id:'printarea',class:'printonly'});
 var pg=el('div',{class:'ppage'});
 [0,1].forEach(function(i){pg.appendChild(el('div',{class:'pcopy'},[sheet(w,'blank')]));if(i===0)pg.appendChild(el('div',{class:'cut'},[el('span',{text:'✂ - - - - - - - - - - - - - - - - قصّ هنا - - - - - - - - - - - - - - - - ✂'})]))});
 pr.appendChild(pg);document.body.appendChild(pr);
 var pk=el('div',{id:'printkey',class:'printonly'},[el('div',{class:'ppage'},[el('div',{class:'pkey'},[el('div',{style:'text-align:center;font-weight:800;margin-bottom:.3rem',text:'مفتاح الإجابة (للمعلم) — لا يُوزَّع على الطلاب'}),sheet(w,'key')])])]);
 document.body.appendChild(pk);
 function doPrint(m){HM.markWs(w.id);document.body.classList.add('p-'+m);setTimeout(function(){window.print();setTimeout(function(){document.body.classList.remove('p-'+m)},500)},80)}
 window.addEventListener('afterprint',function(){document.body.classList.remove('p-print','p-pk')});
}
HM.pgs=HM.pgs||{};HM.pgs.worksheets=list;HM.pgs.ws=page;HM.sheetRender=sheet;
})();
