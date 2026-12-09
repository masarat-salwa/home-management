(function(){
var HM=window.HM,D=HM.D,el=HM.el,$=HM.$;
function pools(u){
 var V=[],S=[],T=[];
 D.units.forEach(function(un){if(u&&un.id!==u)return;un.lessons.forEach(function(l){
  l.vocab.forEach(function(v){V.push(v)});
  l.acts.forEach(function(a){if(a.k==='sort')S.push({t:l.t,bins:a.bins,o:a.o});if(a.k==='tf')a.o.forEach(function(x){T.push([x[0],x[1],x[2]])})})})});
 D.tfExtra.forEach(function(x){if(!u||x[3]===u)T.push([x[0],x[1],x[2]])});
 return{V:V,S:S,T:T};
}
function stars(n){return '★★★'.slice(0,n)+'☆☆☆'.slice(0,3-n)}
function gameMeta(id){return D.gamesMeta.filter(function(g){return g.id===id})[0]}
function hub(){
 HM.head('الألعاب');var main=$('#app');main.appendChild(HM.crumb([['البيت','index.html'],['الألعاب']]));
 var w=el('div',{class:'wrap sec'},[el('div',{class:'h2',html:'ألعاب <em>البيت</em>'}),el('div',{class:'sub',text:'ستّ ألعاب تتغيّر أسئلتها وإجاباتها في كل مرة. اختر وحدة معيّنة أو العب في كل الوحدات.'})]);
 var g=el('div',{class:'gms'});D.gamesMeta.forEach(function(x){var o=HM.me().g[x.id];var c=el('a',{class:'gm',href:'game.html?g='+x.id,style:'background:'+x.c},[el('div',{class:'im'},[el('img',{src:'assets/img/'+x.img,alt:''})]),el('div',{},[el('h4',{text:x.t}),el('p',{text:x.d}),el('span',{class:'tg',text:o?('لعبتَها '+o.n+' · '+stars(Math.min(3,o.best))):x.tag})])]);g.appendChild(c)});
 w.appendChild(g);main.appendChild(w);
}
function game(){
 var id=HM.q('g')||'memory',un=+HM.q('u')||0,meta=gameMeta(id)||D.gamesMeta[0];id=meta.id;HM.head(meta.t);var main=$('#app');
 main.appendChild(HM.crumb([['البيت','index.html'],['الألعاب','games.html'],[meta.t]]));
 var board=el('div',{class:'board'});var wrap=el('div',{class:'wrap gmain'});
 var sel=el('select',{class:'fillsel',style:'font-size:1rem;padding:.2rem .6rem;border:2px solid var(--ink);border-radius:1rem;background:#fff',onchange:function(){un=+this.value;history.replaceState(null,'','game.html?g='+id+'&u='+un);start()}},[el('option',{value:'0',text:'كل الوحدات'})].concat(D.units.map(function(u){return el('option',{value:u.id,text:'الوحدة '+u.id+': '+u.t.split(':')[0]})})));
 sel.value=String(un);
 wrap.appendChild(el('div',{class:'ghead'},[el('h1',{class:'brush',text:meta.t}),el('div',{class:'gstat'},[el('span',{class:'chip',id:'gst',text:''}),sel])]));
 wrap.appendChild(board);
 wrap.appendChild(el('div',{class:'actbar',style:'margin-top:1.2rem'},[el('a',{class:'btn alt',href:'games.html'},['كل الألعاب']),el('button',{class:'btn',onclick:function(){start()}},['لعبة جديدة (أسئلة مخلوطة)'])]));
 main.appendChild(wrap);
 function finish(star,total,extra){
  HM.markGame(id,star,3);board.innerHTML='';
  board.appendChild(el('div',{class:'res'},[el('h2',{class:'brush',text:star>=3?'ممتاز!':star===2?'أحسنت!':'محاولة جميلة!'}),el('div',{class:'stars',text:stars(star)}),el('p',{text:extra||''}),el('div',{class:'actbar',style:'justify-content:center'},[el('button',{class:'btn',onclick:function(){start()}},['العب مرة أخرى']),el('a',{class:'btn alt',href:'games.html'},['ألعاب أخرى']),el('a',{class:'btn teal',href:'progress.html'},['تقدّمي'])])]));
  HM.toast('سُجّلت نتيجتك في '+HM.S.cur);
 }
 function how(t){board.appendChild(el('div',{class:'how',text:t}))}
 function start(){
  board.innerHTML='';var P=pools(un),st=$('#gst');st.textContent='';
  var f={memory:memory,drag:drag,match:match,cross:cross,sort:sort,tf:tf}[id];f(P,st);
 }
 /* ---- الذاكرة ---- */
 function memory(P,st){
  var v=P.V.filter(function(x){return x[1].length<=46});if(v.length<6)v=P.V.filter(function(x){return x[1].length<=70});if(v.length<6)v=D.units.reduce(function(a,u){u.lessons.forEach(function(l){a=a.concat(l.vocab)});return a},[]).filter(function(x){return x[1].length<=46});
  var seen={};v=v.filter(function(x){if(seen[x[0]])return false;seen[x[0]]=1;return true});
  var pick=HM.shuffle(v).slice(0,6),cards=[];pick.forEach(function(p,i){cards.push({i:i,t:p[0],k:0});cards.push({i:i,t:p[1],k:1})});cards=HM.shuffle(cards);
  how('اقلب بطاقتين: مصطلح ومعناه. كل ما أخطأتَ أقل، زادت نجومك.');
  var g=el('div',{class:'mem'}),open=[],moves=0,found=0,lock=false;
  cards.forEach(function(c){var b=el('button',{class:'mc','aria-label':'بطاقة'},[el('div',{class:'f'},[el('div',{class:'bk2'}),el('div',{class:'fr'+(c.k?' t2':''),text:c.t})])]);
   b.addEventListener('click',function(){if(lock||b.classList.contains('on')||b.classList.contains('m'))return;b.classList.add('on');open.push({b:b,c:c});
    if(open.length===2){moves++;st.textContent='المحاولات: '+moves;var a=open[0],z=open[1];
     if(a.c.i===z.c.i&&a.c.k!==z.c.k){a.b.classList.add('m');z.b.classList.add('m');open=[];found++;if(found===pick.length)setTimeout(function(){finish(moves<=8?3:moves<=12?2:1,3,'أنهيت اللعبة في '+moves+' محاولة.')},700)}
     else{lock=true;setTimeout(function(){a.b.classList.remove('on');z.b.classList.remove('on');open=[];lock=false},900)}}});g.appendChild(b)});
  board.appendChild(g);
 }
 /* ---- سحب وإفلات (ترتيب) ---- */
 function drag(P,st){
  var sets=D.dragSets.filter(function(s){return !un||s.u===un});if(!sets.length)sets=D.dragSets;
  var s=sets[Math.floor(Math.random()*sets.length)],tries=0;
  how('رتّب العناصر بسحبها من المقبض ⋮⋮ (أو بالأسهم) ثم اضغط «تحقّق».');
  board.appendChild(el('h3',{style:'font-size:1.6rem;color:var(--plum);margin-bottom:.6rem',text:s.t}));
  var ul=HM.orderWidget(s.o),fb=el('div',{class:'fb'});board.appendChild(ul);
  board.appendChild(el('div',{class:'actbar'},[el('button',{class:'btn',onclick:function(){tries++;var ok=ul.check();st.textContent='المحاولات: '+tries;if(ok===s.o.length)finish(tries===1?3:tries===2?2:1,3,'رتّبتها صحيحة في '+tries+' محاولة.');else{fb.className='fb no';fb.textContent='صحيح '+ok+' من '+s.o.length+'. حاول مرة أخرى.'}}},['تحقّق'])]));board.appendChild(fb);
 }
 /* ---- التوصيل ---- */
 function match(P,st){
  var v=P.V.filter(function(x){return x[1].length<=80}),seen={};v=v.filter(function(x){if(seen[x[0]])return false;seen[x[0]]=1;return true});
  if(v.length<5)v=pools(0).V.filter(function(x){return x[1].length<=80});
  var pick=HM.shuffle(v).slice(0,6);how('اضغط المصطلح ثم معناه المناسب.');
  var m=HM.matchWidget(pick,function(r){finish(r.mistakes===0?3:r.mistakes<=2?2:1,3,'أخطاؤك: '+r.mistakes)});board.appendChild(m);
 }
 /* ---- الفرز ---- */
 function sort(P,st){
  var S=P.S.filter(function(s){return s.o.length>=4});if(!S.length)S=pools(0).S;var s=S[Math.floor(Math.random()*S.length)];
  how('صنّف العناصر في السلال: اسحبها أو اضغط العنصر ثم السلة.');
  board.appendChild(el('h3',{style:'font-size:1.5rem;color:var(--plum);margin-bottom:.6rem',text:s.t})); 
  var w=HM.sortWidget(s.bins,s.o.slice(0,8),function(r){finish(r.mistakes===0?3:r.mistakes<=2?2:1,3,'أخطاؤك: '+r.mistakes)});board.appendChild(w);
 }
 /* ---- صح أم خطأ ---- */
 function tf(P,st){
  var q=HM.shuffle(P.T).slice(0,10),i=0,ok=0;how('اقرأ العبارة واحكم عليها، ثم اقرأ السبب.');
  var pb=el('div',{class:'pbar'}),card=el('div',{class:'tfcard'});board.appendChild(pb);board.appendChild(card);
  q.forEach(function(){pb.appendChild(el('i'))});
  function show(){
   if(i>=q.length){var pct=ok/q.length;return finish(pct>=.9?3:pct>=.6?2:1,3,'أجبت صح عن '+ok+' من '+q.length)}
   HM.$$('i',pb).forEach(function(x,k){x.className=x.className.replace(/ ?c/,'');if(k===i)x.classList.add('c')});
   var it=q[i],ans=false;card.innerHTML='';var fb=el('div',{class:'fb'}),nx=el('button',{class:'btn',style:'display:none;margin:1rem auto 0',onclick:function(){i++;show()}},[i===q.length-1?'النتيجة':'التالية ←']);
   function pick(v,b){if(ans)return;ans=true;var good=v===it[1];if(good)ok++;HM.$$('i',pb)[i].classList.add('d');b.style.background=good?'#cdeedb':'#fbd5da';fb.className='fb '+(good?'ok':'no');fb.textContent=(good?'إجابة صحيحة. ':'ليست كذلك. ')+it[2];nx.style.display='';st.textContent=(i+1)+' من '+q.length}
   var bt=el('button',{class:'t',text:'✓ صح',onclick:function(){pick(true,bt)}}),bf=el('button',{class:'f',text:'✗ خطأ',onclick:function(){pick(false,bf)}});
   card.appendChild(el('div',{class:'stm',text:it[0]}));card.appendChild(el('div',{class:'big'},[bt,bf]));card.appendChild(fb);card.appendChild(nx);st.textContent=(i+1)+' من '+q.length;
  }
  show();
 }
 /* ---- الكلمات المتقاطعة ---- */
 function cross(P,st){
  var gi=un===0?Math.floor(Math.random()*D_CW().length):(un<=3?0:1),G=D_CW()[gi];
  how('اضغط خانة، ثم اكتب الحرف من لوحة الحروف. اللون الأصفر هو الكلمة الحالية.');
  var cells={},words=G.words.map(function(w){var o={w:w.w,c:w.c,r:w.r,col:w.col,d:w.d,len:w.w.length};return o});
  words.sort(function(a,b){return a.r-b.r||a.col-b.col});var num=0,starts={};
  words.forEach(function(w){var k=w.r+','+w.col;if(!starts[k])starts[k]=++num;w.n=starts[k];
   for(var i=0;i<w.len;i++){var r=w.d==='a'?w.r:w.r+i,c=w.d==='a'?w.col+i:w.col,kk=r+','+c;cells[kk]=cells[kk]||{r:r,c:c,ans:HM.norm(w.w.charAt(i)),val:'',ws:[]};cells[kk].ws.push(w)}});
  var grid=el('div',{class:'cgrid',style:'grid-template-columns:repeat('+G.cols+',auto);--cs:min(2.9rem,calc((100vw - 4.8rem - 3px*'+G.cols+')/'+G.cols+'))'});var sw=null,sc=null,hints=0,btn={};
  for(var r=0;r<G.rows;r++)for(var c=0;c<G.cols;c++){var k=r+','+c,cell=cells[k];
   if(!cell){grid.appendChild(el('div',{class:'cl bl'}));continue}
   var b=el('button',{class:'cl','aria-label':'خانة'});if(starts[k])b.appendChild(el('small',{text:starts[k]}));b.appendChild(el('span',{class:'v'}));cell.b=b;btn[k]=b;
   (function(cell){b.addEventListener('click',function(){selCell(cell)})})(cell);grid.appendChild(b)}
  function selCell(cell){
   var w;if(sw&&cell.ws.indexOf(sw)>=0&&sc===cell){w=cell.ws.length>1?cell.ws[(cell.ws.indexOf(sw)+1)%cell.ws.length]:sw}else if(sw&&cell.ws.indexOf(sw)>=0)w=sw;else w=cell.ws[0];
   sw=w;sc=cell;paint()}
  function paint(){
   Object.keys(cells).forEach(function(k){var c=cells[k];c.b.className='cl'});
   if(sw)for(var i=0;i<sw.len;i++){var r=sw.d==='a'?sw.r:sw.r+i,c=sw.d==='a'?sw.col+i:sw.col;cells[r+','+c].b.classList.add('sel')}
   if(sc)sc.b.classList.add('cur');
   Object.keys(cells).forEach(function(k){var c=cells[k];HM.$('.v',c.b).textContent=c.val?c.disp||c.val:''});
   HM.$$('.clues li').forEach(function(li){li.classList.toggle('on',sw&&li._w===sw);li.classList.toggle('fin',wordDone(li._w))});
  }
  function wordDone(w){for(var i=0;i<w.len;i++){var r=w.d==='a'?w.r:w.r+i,c=w.d==='a'?w.col+i:w.col;if(cells[r+','+c].val!==cells[r+','+c].ans)return false}return true}
  function next(){if(!sw||!sc)return;var i=0;for(;i<sw.len;i++){var r=sw.d==='a'?sw.r:sw.r+i,c=sw.d==='a'?sw.col+i:sw.col;if(cells[r+','+c]===sc)break}
   if(i+1<sw.len){var r2=sw.d==='a'?sw.r:sw.r+i+1,c2=sw.d==='a'?sw.col+i+1:sw.col;sc=cells[r2+','+c2]}}
  function prev(){if(!sw||!sc)return;var i=0;for(;i<sw.len;i++){var r=sw.d==='a'?sw.r:sw.r+i,c=sw.d==='a'?sw.col+i:sw.col;if(cells[r+','+c]===sc)break}
   if(i>0){var r2=sw.d==='a'?sw.r:sw.r+i-1,c2=sw.d==='a'?sw.col+i-1:sw.col;sc=cells[r2+','+c2]}}
  function put(ch){if(!sc)return;sc.val=HM.norm(ch);sc.disp=ch;sc.b.classList.remove('ok','no');next();paint();checkAll()}
  function back(){if(!sc)return;if(sc.val){sc.val='';sc.disp='';}else{prev();sc.val='';sc.disp=''}paint()}
  function checkAll(){var all=Object.keys(cells).every(function(k){return cells[k].val===cells[k].ans});if(all)setTimeout(function(){finish(hints===0?3:hints<=3?2:1,3,'استعنت بـ '+hints+' تلميحات.')},500)}
  var clues=el('div',{class:'clues'});
  [['a','أفقي (من اليمين إلى اليسار)'],['d','عمودي (من الأعلى إلى الأسفل)']].forEach(function(x){clues.appendChild(el('h4',{text:x[1]}));var ol=el('ol');words.filter(function(w){return w.d===x[0]}).forEach(function(w){var li=el('li',{onclick:function(){sw=w;sc=cells[w.r+','+w.col];paint()}},[el('b',{text:w.n}),el('span',{text:w.c+' ('+w.len+' حروف)'})]);li._w=w;ol.appendChild(li)});clues.appendChild(ol)});
  var kb=el('div',{class:'kb'});'ابتثجحخدذرزسشصضطظعغفقكلمنهوية'.split('').forEach(function(ch){kb.appendChild(el('button',{text:ch,onclick:function(){put(ch)}}))});
  kb.appendChild(el('button',{class:'wide',onclick:back},['⌫ مسح']));
  var tools=el('div',{class:'actbar'},[el('button',{class:'btn sm',onclick:function(){Object.keys(cells).forEach(function(k){var c=cells[k];if(c.val){c.b.classList.remove('ok','no');c.b.classList.add(c.val===c.ans?'ok':'no')}});}},['تحقّق']),
   el('button',{class:'btn sm teal',onclick:function(){if(!sc)return;hints++;sc.val=sc.ans;sc.disp=sw?sw.w.charAt(sw.d==='a'?sc.c-sw.col:sc.r-sw.r):sc.ans;paint();st.textContent='تلميحات: '+hints;checkAll()}},['كشف حرف']),
   el('button',{class:'btn sm gold',onclick:function(){if(!sw)return;hints+=2;for(var i=0;i<sw.len;i++){var r=sw.d==='a'?sw.r:sw.r+i,c=sw.d==='a'?sw.col+i:sw.col,cc=cells[r+','+c];cc.val=cc.ans;cc.disp=sw.w.charAt(i)}paint();st.textContent='تلميحات: '+hints;checkAll()}},['كشف الكلمة'])]);
  var left=el('div',{},[grid,kb,tools]);
  board.appendChild(el('div',{class:'cwrap'},[left,clues]));
  document.onkeydown=function(e){if(e.ctrlKey||e.metaKey)return;if(e.key==='Backspace'){back();e.preventDefault();return}var ch=e.key;if(ch&&ch.length===1&&/[\u0621-\u064A]/.test(ch)){put(ch)}};
  sw=words[0];sc=cells[words[0].r+','+words[0].col];paint();
 }
 function D_CW(){return window.HM_CW}
 start();
}
HM.pgs=HM.pgs||{};HM.pgs.games=hub;HM.pgs.game=game;
})();
