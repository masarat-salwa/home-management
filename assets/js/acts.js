/* مكوّنات الأنشطة: اختيار، ترتيب، توصيل، فرز، صح/خطأ، إجابة مفتوحة */
(function(){
var HM=window.HM,el=HM.el;
/* ---------- ترتيب بالسحب ---------- */
HM.sortable=function(ul){
 var cur=null,startY=0;
 function down(e){
  var li=e.target.closest('li');if(!li||li.parentNode!==ul||e.target.closest('button'))return;
  var onGrip=!!e.target.closest('.gr');
  if(e.pointerType==='touch'&&!onGrip)return;
  e.preventDefault();cur=li;startY=e.clientY;li.classList.add('drag');
  try{li.setPointerCapture(e.pointerId)}catch(x){}
 }
 function move(e){
  if(!cur)return;
  cur.style.transform='translateY('+(e.clientY-startY)+'px)';
  var sibs=Array.prototype.slice.call(ul.children);
  for(var i=0;i<sibs.length;i++){var s=sibs[i];if(s===cur)continue;
   var r=s.getBoundingClientRect(),mid=r.top+r.height/2,idx=sibs.indexOf(cur),si=i;
   var cr=cur.getBoundingClientRect(),cm=cr.top+cr.height/2;
   if((si>idx&&cm>mid)||(si<idx&&cm<mid)){
    cur.style.transform='none';var before=cur.getBoundingClientRect().top;
    if(si>idx)ul.insertBefore(cur,s.nextSibling);else ul.insertBefore(cur,s);
    var after=cur.getBoundingClientRect().top;startY+=(after-before);
    cur.style.transform='translateY('+(e.clientY-startY)+'px)';break}
  }
 }
 function up(){if(!cur)return;cur.classList.remove('drag');cur.style.transform='';cur=null;ul.dispatchEvent(new Event('reorder'))}
 ul.addEventListener('pointerdown',down);ul.addEventListener('pointermove',move);ul.addEventListener('pointerup',up);ul.addEventListener('pointercancel',up);
};
HM.orderWidget=function(items,onCheck){
 var correct=items.slice(),cur;
 do{cur=HM.shuffle(items)}while(items.length>1&&cur.join('|')===correct.join('|'));
 var ul=el('ul',{class:'ord'});
 function mk(t){var li=el('li',{'data-t':t},[el('span',{class:'num'}),el('span',{text:t}),el('span',{class:'ar2'},[
   el('button',{'aria-label':'أعلى',onclick:function(){var p=li.previousElementSibling;if(p)ul.insertBefore(li,p)}},['↑']),
   el('button',{'aria-label':'أسفل',onclick:function(){var n=li.nextElementSibling;if(n)ul.insertBefore(n,li)}},['↓'])]),el('span',{class:'gr',title:'اسحب',html:'<svg viewBox="0 0 12 18" width="22" height="30"><g fill="currentColor"><circle cx="3" cy="3" r="1.6"/><circle cx="9" cy="3" r="1.6"/><circle cx="3" cy="9" r="1.6"/><circle cx="9" cy="9" r="1.6"/><circle cx="3" cy="15" r="1.6"/><circle cx="9" cy="15" r="1.6"/></g></svg>'})]);return li}
 cur.forEach(function(t){ul.appendChild(mk(t))});
 HM.sortable(ul);
 ul.check=function(){var ok=0;HM.$$('li',ul).forEach(function(li,i){var good=li.getAttribute('data-t')===correct[i];li.classList.remove('ok','no');li.classList.add(good?'ok':'no');if(good)ok++;HM.$('.num',li).textContent=i+1});ul.classList.add('chk');return ok};
 ul.reset=function(){ul.classList.remove('chk');ul.innerHTML='';var c;do{c=HM.shuffle(items)}while(items.length>1&&c.join('|')===correct.join('|'));c.forEach(function(t){ul.appendChild(mk(t))})};
 ul.addEventListener('reorder',function(){ul.classList.remove('chk');HM.$$('li',ul).forEach(function(l){l.classList.remove('ok','no')})});
 return ul;
};
/* ---------- توصيل ---------- */
HM.matchWidget=function(pairs,onDone){
 var L=HM.shuffle(pairs.map(function(p,i){return{t:p[0],i:i}})),R=HM.shuffle(pairs.map(function(p,i){return{t:p[1],i:i}}));
 var sel=null,done=0,mist=0;
 var wrap=el('div',{class:'mt'}),cl=el('div',{class:'col'}),cr=el('div',{class:'col'});
 function btn(o,side){var b=el('button',{class:'mi','data-i':o.i,text:o.t,onclick:function(){
   if(b.classList.contains('done'))return;
   if(!sel||sel.side===side){if(sel)sel.b.classList.remove('sel');sel={b:b,i:o.i,side:side};b.classList.add('sel');return}
   var s=sel;sel=null;s.b.classList.remove('sel');
   if(s.i===o.i){b.classList.add('done');s.b.classList.add('done');done++;if(done===pairs.length&&onDone)onDone({n:pairs.length,mistakes:mist})}
   else{mist++;b.classList.add('bad');s.b.classList.add('bad');setTimeout(function(){b.classList.remove('bad');s.b.classList.remove('bad')},350)}
  }});return b}
 L.forEach(function(o){cl.appendChild(btn(o,'l'))});R.forEach(function(o){cr.appendChild(btn(o,'r'))});
 wrap.appendChild(cl);wrap.appendChild(cr);wrap.stat=function(){return{done:done,mist:mist}};return wrap;
};
/* ---------- فرز (نقر أو سحب) ---------- */
HM.sortWidget=function(bins,items,onDone){
 var mist=0,left=items.length;
 var colors=['#7d2a5f','#2f8f8a','#d8607a','#5e1d47'];
 var wrap=el('div'),bk=el('div',{class:'bask',style:'--n:'+Math.min(bins.length,4)}),pool=el('div',{class:'pool'}),sel=null;
 var bEls=bins.map(function(b,i){var it=el('div',{class:'it2'});var d=el('div',{class:'basket','data-b':i},[el('h4',{text:b,style:'background:'+colors[i%4]}),it]);d.it=it;
  d.addEventListener('click',function(){if(sel)drop(sel,i,d)});bk.appendChild(d);return d});
 function drop(tok,bi,d){
  var want=+tok.getAttribute('data-b');
  if(bi===want){tok.remove();d.it.appendChild(el('span',{text:tok.textContent}));left--;sel=null;if(!left&&onDone)onDone({n:items.length,mistakes:mist})}
  else{mist++;tok.classList.add('bad');tok.classList.remove('sel');sel=null;setTimeout(function(){tok.classList.remove('bad')},350)}
 }
 HM.shuffle(items).forEach(function(it){
  var t=el('div',{class:'tok','data-b':it[1],text:it[0]});
  var sx,sy,drag=false,ghost=null;
  t.addEventListener('pointerdown',function(e){sx=e.clientX;sy=e.clientY;drag=false;try{t.setPointerCapture(e.pointerId)}catch(x){}});
  t.addEventListener('pointermove',function(e){
   if(sx==null)return;
   if(!drag&&Math.abs(e.clientX-sx)+Math.abs(e.clientY-sy)>8){drag=true;ghost=t.cloneNode(true);ghost.classList.add('ghost');document.body.appendChild(ghost);t.style.opacity='.35'}
   if(drag){ghost.style.left=(e.clientX-ghost.offsetWidth/2)+'px';ghost.style.top=(e.clientY-ghost.offsetHeight/2)+'px';
    var d=document.elementFromPoint(e.clientX,e.clientY);d=d&&d.closest('.basket');bEls.forEach(function(x){x.classList.toggle('hot',x===d)})}
  });
  function end(e){
   if(sx==null)return;var was=drag;sx=null;
   if(was){var d=document.elementFromPoint(e.clientX,e.clientY);d=d&&d.closest('.basket');if(ghost)ghost.remove();ghost=null;t.style.opacity='';bEls.forEach(function(x){x.classList.remove('hot')});if(d)drop(t,+d.getAttribute('data-b'),d)}
   else{if(sel&&sel!==t)sel.classList.remove('sel');sel=(sel===t)?null:t;t.classList.toggle('sel',sel===t)}
  }
  t.addEventListener('pointerup',end);t.addEventListener('pointercancel',function(e){if(ghost)ghost.remove();ghost=null;t.style.opacity='';sx=null});
  pool.appendChild(t);
 });
 wrap.appendChild(bk);wrap.appendChild(pool);wrap.appendChild(el('div',{class:'sub',style:'text-align:center;margin-top:.4rem',text:'اسحب العنصر إلى السلة، أو اضغطه ثم اضغط السلة.'}));
 wrap.mistakes=function(){return mist};return wrap;
};
/* ---------- نشاط في درس ---------- */
HM.act=function(a,idx){
 var bd=el('div',{class:'bd'}),fb=el('div',{class:'fb'}),card=el('div',{class:'act'},[el('div',{class:'hd',text:'نشاط صفي '+(idx||'')}),bd]);
 bd.appendChild(el('div',{class:'q',text:a.q}));
 if(a.k==='choose'){
  var order=HM.shuffle(a.o.map(function(t,i){return{t:t,i:i}}));var op=el('div',{class:'opts'});var locked=false;
  order.forEach(function(o){var b=el('button',{class:'opt',text:o.t,onclick:function(){if(locked&&b.classList.contains('ok'))return;
    if(o.i===a.a){b.classList.add('ok');locked=true;fb.className='fb ok';fb.textContent='أحسنت! '+(a.why||'')}else{b.classList.add('no');fb.className='fb no';fb.textContent='جرّب مرة أخرى.'}}});op.appendChild(b)});
  bd.appendChild(op);bd.appendChild(fb);
 }else if(a.k==='order'){
  var ul=HM.orderWidget(a.o);bd.appendChild(ul);
  var bar=el('div',{class:'actbar'},[el('button',{class:'btn',onclick:function(){var ok=ul.check();fb.className='fb '+(ok===a.o.length?'ok':'no');fb.textContent=ok===a.o.length?'ترتيب صحيح، أحسنت!':'أصبتَ في '+ok+' من '+a.o.length+'. غيّر الترتيب وجرّب مرة أخرى.'}},['تحقّق']),
   el('button',{class:'btn alt',onclick:function(){ul.reset();fb.className='fb'}},['أعد الخلط'])]);
  bd.appendChild(bar);bd.appendChild(fb);
 }else if(a.k==='match'){
  var m=HM.matchWidget(a.p,function(r){fb.className='fb ok';fb.textContent='أحسنت! أنهيت التوصيل'+(r.mistakes?' مع '+r.mistakes+' محاولة خاطئة':' بلا أخطاء')+'.'});
  bd.appendChild(m);bd.appendChild(fb);bd.appendChild(el('div',{class:'sub',text:'اضغط عنصرًا من العمود الأول ثم ما يناسبه من العمود الثاني.'}));
 }else if(a.k==='sort'){
  bd.appendChild(HM.sortWidget(a.bins,a.o,function(r){fb.className='fb ok';fb.textContent='أحسنت! صنّفت كل العناصر'+(r.mistakes?' مع '+r.mistakes+' خطأ':' بلا أخطاء')+'.'}));bd.appendChild(fb);
 }else if(a.k==='tf'){
  a.o.forEach(function(it){var why=el('div',{class:'why',text:it[2]});var row=el('div',{class:'tfrow'},[el('div',{class:'t',text:it[0]}),el('div',{class:'bt'}),why]);
   var bt=HM.$('.bt',row);
   [['✓',true],['✗',false]].forEach(function(x){var b=el('button',{class:'tfb','aria-label':x[1]?'صح':'خطأ',text:x[0],onclick:function(){HM.$$('.tfb',row).forEach(function(z){z.classList.remove('ok','no')});b.classList.add(x[1]===it[1]?'ok':'no');why.classList.add('on');why.textContent=(x[1]===it[1]?'صحيح. ':'ليست كذلك. ')+it[2]}});bt.appendChild(b)});
   bd.appendChild(row)});
 }else if(a.k==='reveal'){
  var ta=el('textarea',{class:'wr',placeholder:'اكتب إجابتك هنا ثم قارنها بالإجابة النموذجية'});var rv=el('div',{class:'rv',html:'<b>الإجابة النموذجية:</b> '+HM.esc(a.a)});
  bd.appendChild(ta);bd.appendChild(el('div',{class:'actbar'},[el('button',{class:'btn teal',onclick:function(){rv.classList.toggle('on')}},['أظهر / أخفِ الإجابة النموذجية'])]));bd.appendChild(rv);
 }
 return card;
};
})();
