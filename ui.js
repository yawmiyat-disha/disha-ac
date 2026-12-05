/* شاشات التطبيق */
function home(){
 const codes=DB.brands.reduce((s,b)=>s+b.codes.length,0);
 return head("ديشا تكييف","مرجعك في التكييف والـ VRV — شغل، أعطال، أكواد")+
 '<div class="searchwrap"><div class="searchbox" onclick="go(\'#/search\')">'+ico('search',20)+'<input placeholder="دوّر على كود، عطل، قطعة، ماركة..." readonly></div></div>'+
 '<div class="tiles">'+
 '<button class="tile" onclick="go(\'#/codes\')">'+ico('hash',24)+'<span class="tt">أكواد الأعطال</span><span class="ct">'+codes+' كود · '+DB.brands.length+' ماركات</span></button>'+
 '<button class="tile" onclick="go(\'#/symptoms\')">'+ico('wrench',24)+'<span class="tt">الأعطال الشائعة</span><span class="ct">'+DB.symptoms.length+' عطل بخطوات</span></button>'+
 '<button class="tile" onclick="go(\'#/types\')">'+ico('snow',24)+'<span class="tt">أنواع التكييف</span><span class="ct">'+DB.types.length+' نوع بالشرح</span></button>'+
 '<button class="tile" onclick="go(\'#/comps\')">'+ico('gear',24)+'<span class="tt">المكونات</span><span class="ct">'+DB.comps.length+' قطعة ووظيفتها</span></button>'+
 '<button class="tile" onclick="go(\'#/mdata\')">'+ico('lib',24)+'<span class="tt">بيانات الموديلات</span><span class="ct">سعة، مواسير، كهرباء، أطوال</span></button>'+
 '<button class="tile" onclick="go(\'#/basics\')">'+ico('book',24)+'<span class="tt">أساسيات التبريد</span><span class="ct">'+DB.basics.length+' درس قصير</span></button>'+
'<button class="tile" onclick="go(\'#/glossary\')">'+ico('tag',24)+'<span class="tt">قاموس الأسماء</span><span class="ct">عربي وإنجليزي وأسماء السوق</span></button>'+
 '<button class="tile" onclick="go(\'#/tools\')">'+ico('wrench',24)+'<span class="tt">العدد والأدوات</span><span class="ct">'+DB.tools.length+' أداة وطريقة استخدامها</span></button>'+
 '<button class="tile" onclick="go(\'#/models\')">'+ico('tag',24)+'<span class="tt">أرقام الموديلات</span><span class="ct">اقرا اسم الموديل</span></button>'+
 '<button class="tile" onclick="go(\'#/boards\')">'+ico('gear',24)+'<span class="tt">البوردة</span><span class="ct">'+(((window.DB.boards||[]).length))+' لوحة بمنافذها وأكوادها</span></button>'+
 '<button class="tile" onclick="go(\'#/boxes\')">'+ico('gear',24)+'<span class="tt">صناديق الكهربا</span><span class="ct">'+(((window.DB.boxes||{}).items||[]).length)+' صورة من الميدان</span></button>'+
 '<button class="tile wide" onclick="go(\'#/catalogs\')">'+ico('lib',24)+'<span class="tt">الكتالوجات المترجمة</span><span class="ct">'+((window.DB.catIndex||[]).length)+' كتالوج مترجم · يفتح بدون نت</span></button>'+
 '</div><div class="hint">الأكواد كلها من أدلة خدمة الشركات نفسها. لو الكود مش موجود، ابعت صورة الشاشة وأنا أضيفه.</div>';
}
function typesPage(){return listPage("أنواع التكييف",DB.types.length+" نوع",DB.types.map(function(t){return card("#/type/"+t.id,t.icon+" "+t.n,t.en+" · "+t.parts.length+" مكوّن")}),"#/")}
function typeDetail(id){
 const t=DB.types.find(function(x){return x.id===id}); if(!t)return notFound();
 return head(t.n,t.en)+'<div class="detail">'+backBtn("#/types")+
 '<h2>'+t.icon+' '+esc(t.n)+'</h2>'+t.body.map(function(p){return '<p>'+esc(p)+'</p>'}).join("")+
 '<div class="box"><h3>المكونات الأساسية</h3><ul>'+t.parts.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul></div>'+
 '<div class="box"><h3>أشهر الأعطال</h3><ul>'+t.faults.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul></div>'+
 '<div class="box"><h3>الصيانة الدورية</h3><ul>'+t.maint.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul></div>'+
 '</div><button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}
function listenBtn(k,label){
 if(!(window.DB&&DB.audio&&DB.audio[k]))return '';
 return '<div class="btnrow"><button class="btn" onclick="playEntry(\''+k+'\')">'+(label||'▶ اسمع الشرح')+'</button></div>';
}
function compsPage(){
 const ps=(window.DB&&DB.parts)||[];
 const pid={}; ps.forEach(function(p){pid[p.id]=1});
 const rest=DB.comps.filter(function(c){return !pid[c.id]});
 const pcard=ps.map(function(p){
  const pic=(p.imgs&&p.imgs.length)?'<img src="'+p.imgs[0].f+'" alt="" style="width:64px;height:64px;object-fit:cover;border-radius:10px;flex:0 0 auto">':'<div style="width:64px;height:64px;border-radius:10px;background:#16263c;flex:0 0 auto;display:flex;align-items:center;justify-content:center;font-size:11px;opacity:.7;text-align:center;line-height:1.2">مفيش<br>صورة</div>';
  return '<a class="card" href="#/part/'+p.id+'">'+pic+
   '<div style="flex:1"><div class="t">'+esc(p.name)+'</div><div class="s">'+esc(p.name_en)+' — '+esc(p.lead)+'</div></div><div style="color:var(--dim)">›</div></a>';
 });
 return listPage("المكونات",(ps.length?ps.length+" قطعة بالصور من الميدان · ":"")+rest.length+" قطعة — وظيفتها وإزاي تختبرها",pcard.concat(rest.map(function(c){return card("#/comp/"+c.id,c.n,c.en)})),"#/");
}
function partFigure(m){
 var dots=(m.hot||[]).map(function(h,i){
  return '<span style="position:absolute;left:'+h.x+'%;top:'+h.y+'%;transform:translate(-50%,-50%);width:26px;height:26px;border-radius:50%;background:#ff7a1a;color:#111;font-weight:700;font-size:13px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px rgba(0,0,0,.45)">'+(i+1)+'</span>';
 }).join('');
 var legend=(m.hot||[]).map(function(h,i){
  return '<li><b>'+(i+1)+'.</b> '+esc(h.t)+'</li>';
 }).join('');
 return '<div class="box"><div style="position:relative;display:inline-block;width:100%">'+
  '<img src="'+m.f+'" alt="'+esc(m.alt||'')+'" style="width:100%;border-radius:10px;display:block">'+dots+'</div>'+
  (m.cap?'<p style="font-size:13.5px;margin:8px 0 0">'+esc(m.cap)+'</p>':'')+
  (legend?'<ol style="font-size:13px;margin:8px 0 0;padding-right:18px;line-height:1.8">'+legend+'</ol>':'')+
  (m.cred?'<p style="font-size:11.5px;opacity:.6;margin:6px 0 0">'+esc(m.cred)+'</p>':'')+'</div>';
}
function secBox(s){
 return '<div class="box"><h3>'+esc(s.h)+'</h3>'+((s.audio&&window.DB&&DB.audio&&DB.audio[s.audio])?audioBtn(s.audio,'اسمع القسم ده'):'')+((s.srcTag&&s.srcTag.t)?'<div style="margin:8px 0 10px;padding:7px 10px;border-radius:8px;font-size:12.5px;line-height:1.5;'+(s.srcTag.k==='M'?'background:rgba(60,190,120,.14);border:1px solid rgba(60,190,120,.45);color:#9fe8c0':s.srcTag.k==='F'?'background:rgba(240,150,40,.14);border:1px solid rgba(240,150,40,.45);color:#ffc98a':'background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.28);color:#d6d6d6')+'">'+s.srcTag.t+'</div>':'')+
  ((s.p||[]).map(function(x){return '<p>'+x+'</p>'}).join(''))+
  (s.ol?'<ol>'+s.ol.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol>':'')+
  (s.list?'<ul>'+s.list.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>':'')+
  (s.img?partFigure(s.img):'')+
  (s.table?partTable(s.table):'')+((s.p2||[]).map(function(x){return '<p>'+x+'</p>'}).join(''))+'</div>';
}
function partDetail(id){
 const p=((window.DB&&DB.parts)||[]).filter(function(x){return x.id===id})[0];
 if(!p)return notFound();
 const imgs=(p.imgs||[]).map(function(im){
  return '<div class="box"><img src="'+im.f+'" alt="'+esc(p.name)+'" style="width:100%;border-radius:10px;display:block">'+
   '<p style="font-size:13.5px;margin:8px 0 0">'+esc(im.cap)+'</p>'+
   (im.look?'<p style="font-size:13px;opacity:.85;margin:4px 0 0"><b>بص على إيه:</b> '+esc(im.look)+'</p>':'')+
   '<p style="font-size:11.5px;opacity:.6;margin:6px 0 0">'+esc(im.cred)+'</p></div>';
 }).join('');
 const secs=(p.secs||[]).map(secBox).join('');
 return head(p.name,p.name_en)+'<div class="detail">'+backBtn("#/comps")+
  '<h2>'+esc(p.name)+'</h2><div class="lead">'+esc(p.name_en)+' — '+esc(p.brand)+'</div>'+
  listenBtn('part:'+p.id)+'<p>'+esc(p.lead)+'</p>'+(p.legend||'')+
  ((p.names&&p.names.length)?'<div class="box"><h3>أسماء تانية</h3>'+((p.namesAudio&&window.DB&&DB.audio&&DB.audio[p.namesAudio])?audioBtn(p.namesAudio,'اسمع القسم ده'):'')+'<div style="display:flex;flex-wrap:wrap;gap:6px">'+p.names.map(function(n){return '<span class="chip">'+esc(n)+'</span>'}).join('')+'</div></div>':'')+
  imgs+secs+
  '<div class="src">'+(p.src||[]).map(esc).join('<br>')+'</div>'+
  '</div><button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}
function compDetail(id){
 const c=DB.comps.find(function(x){return x.id===id}); if(!c)return notFound();
 const part=((window.DB&&DB.parts)||[]).filter(function(x){return x.id===c.id})[0];
 return head(c.n,c.en)+'<div class="detail">'+backBtn("#/comps")+
 '<h2>'+esc(c.n)+'</h2><div class="lead">'+esc(c.en)+'</div>'+
 (part?'<div class="btnrow"><button class="btn" onclick="go(\'#/part/'+part.id+'\')">▶ الصفحة الكاملة بالصور والاختبار</button></div>':'')+
 '<div class="box"><h3>وظيفته</h3><p>'+esc(c.fn)+'</p></div>'+
 '<div class="box"><h3>إزاي تختبره</h3><p>'+esc(c.test)+'</p></div>'+
 '<div class="box"><h3>علامات التلف</h3><p>'+esc(c.bad)+'</p></div>'+
 '</div><button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}
function basicsPage(){return listPage("أساسيات التبريد",DB.basics.length+" درس قصير",DB.basics.map(function(b){return card("#/basic/"+b.id,b.n,"")}),"#/")}
function basicDetail(id){
 const b=DB.basics.find(function(x){return x.id===id}); if(!b)return notFound();
 const secs=(b.secs||[]).map(secBox).join('');
 return head(b.n,"")+'<div class="detail">'+backBtn("#/basics")+'<h2>'+esc(b.n)+'</h2>'+
 (b.lead?'<p>'+esc(b.lead)+'</p>':'')+
 ((b.body||[]).map(function(p){return '<p>'+esc(p)+'</p>'}).join(""))+secs+
 ((b.src&&b.src.length)?'<div class="src">'+b.src.map(esc).join('<br>')+'</div>':'')+
 '</div><button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}
function symptomsPage(){return listPage("الأعطال الشائعة",DB.symptoms.length+" عطل — السبب والخطوات",DB.symptoms.map(function(s){return card("#/symptom/"+s.id,s.n,s.causes.length+" سبب محتمل")}),"#/")}
function symptomDetail(id){
 const s=DB.symptoms.find(function(x){return x.id===id}); if(!s)return notFound();
 return head(s.n,"خطوات الفحص بالترتيب")+'<div class="detail">'+backBtn("#/symptoms")+'<h2>'+esc(s.n)+'</h2>'+
 '<div class="box"><h3>الأسباب المحتملة</h3><ul>'+s.causes.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul></div>'+
 '<div class="box"><h3>خطوات الفحص</h3><ol>'+s.steps.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ol></div>'+
 '</div><button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}
function codeRow(b,c){
 const f=DB.fams[c[2]]||DB.fams.misc;
 return '<a class="code-row" href="#/code/'+b.id+'/'+encodeURIComponent(c[0])+'"><span class="code">'+esc(c[0])+'</span>'+
 '<div class="m">'+esc(c[1])+'<div class="famtag">'+esc(b.n)+' · '+esc(f.n)+'</div></div></a>';
}
function codesPage(){
 const chips=DB.brands.map(function(b){return '<button class="chip '+(state.brand===b.id?'on':'')+'" onclick="setBrand(\''+(state.brand===b.id?'':b.id)+'\')">'+b.n+' <span style="opacity:.7">'+b.codes.length+'</span></button>'}).join("");
 const b=state.brand?brandById(state.brand):null;
 const q=state.q.trim().toLowerCase();
 let rows=[];
 if(b){
  rows=b.codes.filter(function(c){return !q||c[0].toLowerCase().indexOf(q)>=0||c[1].indexOf(q)>=0}).map(function(c){return codeRow(b,c)});
 }else if(q){
  DB.brands.forEach(function(bb){bb.codes.forEach(function(c){
   if(c[0].toLowerCase().indexOf(q)>=0||c[1].indexOf(q)>=0||bb.n.indexOf(q)>=0||(DB.fams[c[2]]&&DB.fams[c[2]].n.indexOf(q)>=0)) rows.push(codeRow(bb,c));
  })});
 }else{
  DB.brands.forEach(function(bb){rows.push('<div class="hint" style="padding:10px 6px 0;font-weight:700;color:var(--or2)">'+esc(bb.n)+'</div>');bb.codes.slice(0,6).forEach(function(c){rows.push(codeRow(bb,c))});});
 }
 return head("أكواد الأعطال",DB.brands.reduce(function(s,x){return s+x.codes.length},0)+" كود من "+DB.brands.length+" ماركات")+
 '<div class="searchwrap"><div class="searchbox">'+ico('hash',20)+'<input id="cq" value="'+esc(state.q)+'" placeholder="اكتب الكود أو كلمة: ضغط، حساس، تواصل..." oninput="onCodeQ(this.value)"></div></div>'+
 '<div class="chips">'+chips+'</div>'+
 '<div class="list">'+(rows.join("")||'<div class="empty">مفيش نتيجة. جرّب رقم الكود لوحده.</div>')+'</div>'+
 (b?'<div class="hint">'+esc(b.note)+'</div>':'<div class="hint">اختار ماركة فوق عشان تشوف كل أكوادها.</div>');
}
function codeDetail(bid,code){
 const b=brandById(bid); if(!b)return notFound();
 const c=b.codes.find(function(x){return x[0]===code}); if(!c)return notFound();
 const f=DB.fams[c[2]]||DB.fams.misc;
 return head(b.n+" — "+c[0],"")+'<div class="detail">'+backBtn("#/codes")+
 '<h2><span class="code" style="font-size:20px">'+esc(c[0])+'</span></h2>'+
 '<div class="lead">'+esc(b.n)+' · '+esc(b.tag||"")+'</div>'+
 '<p style="font-size:18px;font-weight:700">'+esc(c[1])+'</p>'+
 '<div class="box"><h3>يعني إيه؟</h3><p>'+esc(f.why)+'</p></div>'+
 '<div class="box"><h3>خطوات الفحص بالترتيب</h3><ol>'+f.steps.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ol></div>'+
 (f.notes?'<div class="box"><h3>ملاحظة مهمة</h3><p>'+esc(f.notes)+'</p></div>':'')+
 '<div class="btnrow"><button class="btn" onclick="go(\'#/fam/'+c[2]+'\')">أكواد نفس العائلة</button></div>'+
 '<div class="src">المصدر: '+esc(b.src)+'</div>'+
 '</div><button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}
function famDetail(k){
 const f=DB.fams[k]; if(!f)return notFound();
 const all=[];
 DB.brands.forEach(function(b){b.codes.forEach(function(c){if(c[2]===k)all.push({b:b,c:c})})});
 return head(f.n,"عائلة عطل")+'<div class="detail">'+backBtn("#/codes")+
 '<h2>'+esc(f.n)+'</h2><p>'+esc(f.why)+'</p>'+
 '<div class="box"><h3>خطوات الفحص</h3><ol>'+f.steps.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ol></div>'+
 (f.notes?'<div class="box"><h3>ملاحظة</h3><p>'+esc(f.notes)+'</p></div>':'')+
 '<div class="box"><h3>أكواد نفس العائلة ('+all.length+')</h3>'+(all.map(function(o){
   return '<a class="card" href="#/code/'+o.b.id+'/'+encodeURIComponent(o.c[0])+'"><span class="code">'+esc(o.c[0])+'</span><div style="flex:1;font-size:14px">'+esc(o.b.n)+' — '+esc(o.c[1])+'</div></a>';
  }).join("")||'<p>مفيش أكواد في العائلة دي لحد الآن.</p>')+'</div></div>'+
 '<button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}
function toolsPage(){return listPage("العدد والأدوات",DB.tools.length+" أداة — وظيفتها وإزاي تستخدمها صح",DB.tools.map(function(t){return card("#/tool/"+t.id,t.n,t.en)}),"#/")}
function toolDetail(id){
 const t=DB.tools.find(function(x){return x.id===id}); if(!t)return notFound();
 return head(t.n,t.en)+'<div class="detail">'+backBtn("#/tools")+
 '<h2>'+esc(t.n)+'</h2><div class="lead">'+esc(t.en)+'</div>'+
 '<div class="box"><h3>إيه هي</h3><p>'+esc(t.what)+'</p></div>'+
 '<div class="box"><h3>إمتى تستخدمها</h3><p>'+esc(t.when)+'</p></div>'+
 '<div class="box"><h3>إزاي تستخدمها صح</h3><p>'+esc(t.how)+'</p></div>'+
 '</div><button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}
function namesPage(){
 const groups=[{t:"أنواع التكييف",k:"type",b:"#/type/"},{t:"المكونات",k:"comp",b:"#/comp/"},{t:"العدد والأدوات",k:"tool",b:"#/tool/"},{t:"أساسيات التبريد",k:"basic",b:"#/basic/"},{t:"الأعطال الشائعة",k:"symptom",b:"#/symptom/"},{t:"عائلات الأكواد",k:"fam",b:"#/fam/"}];
 let rows="";
 groups.forEach(function(g){
  const ks=Object.keys(DB.names||{}).filter(function(k){return k.split(":")[0]===g.k});
  if(!ks.length)return;
  rows+='<h3 style="margin:18px 0 8px;color:var(--acc,#e0a04a)">'+g.t+' ('+ks.length+')</h3>';
  ks.forEach(function(k){
   const nm=DB.names[k],id=k.split(":")[1];
   const q=(nm.en+" "+(nm.m||[]).join(" ")+" "+(nm.s||[]).join(" ")+" "+id).toLowerCase();
   rows+='<a class="grow" href="'+g.b+id+'" data-s="'+esc(q)+'" style="display:block;text-decoration:none;color:inherit;border:1px solid rgba(255,255,255,.09);border-radius:12px;padding:10px 12px;margin:6px 0">'+
    '<div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline"><b>'+esc((nm.m&&nm.m[0])||id)+'</b><span style="direction:ltr;opacity:.85;font-size:13px">'+esc(nm.en)+'</span></div>'+
    ((nm.m&&nm.m.length>1)?'<div style="font-size:13px;opacity:.75;margin-top:4px">أسماء السوق: '+esc(nm.m.slice(1).join(" · "))+'</div>':'')+
    ((nm.s&&nm.s.length)?'<div style="font-size:13px;opacity:.75;margin-top:2px">بالعامية: '+esc(nm.s.join(" · "))+'</div>':'')+
    '</a>';
  });
 });
 return head("قاموس الأسماء","كل اسم بالعربي وجنبه الإنجليزي — وأسماء السوق والعامية")+'<div class="detail">'+backBtn("#/")+
 '<div class="box"><h3>إزاي تستخدمه</h3><p>اكتب أي اسم — عربي، إنجليزي، أو الاسم اللي بتقوله في السوق — والقاموس يفلتر لوحده. دوس على أي سطر تروح لصفحة الشرح الكاملة.</p></div>'+
 '<div class="searchwrap" style="margin:10px 0"><div class="searchbox">'+ico('search',18)+'<input id="gq" placeholder="دوّر على اسم القطعة أو الأداة..." oninput="filterNames()"></div></div>'+
 '<div id="glist">'+rows+'</div></div><button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}
window.filterNames=function(){const el=document.getElementById("gq");const q=((el&&el.value)||"").trim().toLowerCase();const rs=document.querySelectorAll("#glist .grow");for(let i=0;i<rs.length;i++){const s=rs[i].getAttribute("data-s")||"";rs[i].style.display=(!q||s.indexOf(q)>=0)?"block":"none"}};

function settingsPage(){
 const has=!!ttsKey();
 return head("الإعدادات والصوت","مفتاح Gemini وصوت ديشا")+'<div class="detail">'+backBtn("#/")+
 '<div class="box"><h3>صوت ديشا</h3><p>لو حطيت مفتاح Gemini بتاعك هنا مرة واحدة، التطبيق يولّد شرح صوتي بصوت ديشا لأي إدخال لسه متسجلش، ويحفظه على جهازك عشان يشتغل بعد كده من غير نت. المفتاح بيتحفظ في متصفحك انت بس، ومش بيتبعت لأي حد غير جوجل، ومش موجود في الصفحة ولا في المستودع.</p></div>'+
 '<div class="box"><h3>المفتاح</h3><p style="opacity:.8">'+(has?"محفوظ على الجهاز ✓":"مفيش مفتاح محفوظ — الشرح الصوتي بيشتغل من الملفات المسجلة أو صوت الجهاز.")+'</p>'+
 '<input id="gkey" type="password" inputmode="text" placeholder="الصق المفتاح هنا" style="width:100%;padding:12px;border-radius:12px;border:1px solid #2b3d52;background:#0f2233;color:#fff;margin:8px 0">'+
 '<div style="display:flex;gap:8px"><button class="chip" onclick="saveKey()">حفظ</button><button class="chip" onclick="clearKey()">مسح</button></div>'+
 '<p id="kmsg" style="margin-top:8px;color:#f0a"></p></div>'+
 '<div class="box"><h3>إزاي تجيب مفتاح</h3><p>من Google AI Studio، قسم API keys، اعمل مفتاح جديد وانسخه. الأفضل تحط عليه قيد الموقع (HTTP referrer) على yawmiyat-disha.github.io عشان لو حد شافه ميقدرش يستخدمه من مكان تاني.</p></div>'+
 '</div><button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}
function saveKey(){const el=$("#gkey"),m=$("#kmsg");const v=(el&&el.value||"").trim();if(!v){m.textContent="اكتب المفتاح الأول";return}ttsSetKey(v);if(el)el.value="";m.textContent="اتحفظ على الجهاز ✓";route()}
function clearKey(){ttsSetKey("");const m=$("#kmsg");if(m)m.textContent="اتمسح";route()}
function modelsPage(){return listPage("أرقام الموديلات",DB.models.length+" دليل",DB.models.map(function(m){return card("#/model/"+m.id,m.n,m.ex||"")}),"#/")}
function modelDetail(id){
 const m=DB.models.find(function(x){return x.id===id}); if(!m)return notFound();
 return head("موديلات "+m.n,"")+'<div class="detail">'+backBtn("#/models")+'<h2>موديلات '+esc(m.n)+'</h2>'+
 m.body.map(function(p){return '<p>'+esc(p)+'</p>'}).join("")+
 (m.ex?'<div class="box"><h3>مثال</h3><p>'+esc(m.ex)+'</p></div>':'')+
 '</div><button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}
function searchPage(){
 return head("بحث","كل حاجة في مكان واحد")+
 '<div class="searchwrap"><div class="searchbox">'+ico('search',20)+'<input id="sq" value="'+esc(state.q)+'" placeholder="كود، عطل، قطعة، ماركة..." oninput="onSearch(this.value)"></div></div>'+
 '<div class="list" id="sres">'+(state.q?searchResults(state.q):'<div class="empty">اكتب كلمة وابدأ: «ضغط»، «حساس»، «U4»، «تصريف»...</div>')+'</div>';
}
function searchResults(q){
 const r=search(q);
 if(!r.length)return '<div class="empty">مفيش نتيجة. جرّب كلمة أقصر.</div>';
 return r.map(function(it){
  let href="#/";
  if(it.k==="type")href="#/type/"+it.id;
  if(it.k==="comp")href="#/comp/"+it.id;
  if(it.k==="basic")href="#/basic/"+it.id;
  if(it.k==="symptom")href="#/symptom/"+it.id;
  if(it.k==="fam")href="#/fam/"+it.id;
  if(it.k==="model")href="#/model/"+it.id;
  if(it.k==="code"){const p=it.id.split("|");href="#/code/"+p[0]+"/"+encodeURIComponent(p[1])}
  return card(href,it.t,it.s);
 }).join("");
}
let __t=null,__c=null;
function onSearch(v){state.q=v;clearTimeout(__t);__t=setTimeout(function(){const el=$("#sres");if(el)el.innerHTML=searchResults(v)},120)}
function onCodeQ(v){state.q=v;clearTimeout(__c);__c=setTimeout(function(){route()},180)}
function setBrand(id){state.brand=id;state.q="";route()}
function route(){
 try{stopAudio()}catch(e){}
 const h=location.hash||"#/";
 const p=h.replace(/^#\/?/,"").split("/").filter(Boolean);
 window.scrollTo(0,0);
 let html="",nav="#/";
 if(!p.length){html=home();nav="#/"}
 else if(p[0]==="types"){html=typesPage();nav="#/types"}
 else if(p[0]==="type"){html=typeDetail(p[1])}
 else if(p[0]==="comps"){html=compsPage()}
 else if(p[0]==="comp"){html=compDetail(p[1])}
 else if(p[0]==="part"){html=partDetail(p[1])}
 else if(p[0]==="basics"){html=basicsPage()}
 else if(p[0]==="basic"){html=basicDetail(p[1])}
 else if(p[0]==="symptoms"){html=symptomsPage();nav="#/symptoms"}
 else if(p[0]==="symptom"){html=symptomDetail(p[1])}
 else if(p[0]==="codes"){html=codesPage();nav="#/codes"}
 else if(p[0]==="code"){html=codeDetail(p[1],decodeURIComponent(p[2]||""))}
 else if(p[0]==="fam"){html=famDetail(p[1])}
 else if(p[0]==="tools"){html=toolsPage();nav="#/tools"}
 else if(p[0]==="tool"){html=toolDetail(p[1])}
 else if(p[0]==="mdata"){html=mdataPage();nav="#/"} else if(p[0]==="cat"){html=catDetail(p[1]);nav="#/catalogs"} else if(p[0]==="glossary"){html=namesPage();nav="#/"} else if(p[0]==="settings"){html=settingsPage();nav="#/"}
 else if(p[0]==="models"){html=modelsPage()}
 else if(p[0]==="model"){html=modelDetail(p[1])}
 else if(p[0]==="catalogs"){html=catalogsPage()}
 else if(p[0]==="boards"){html=boardsPage();nav="#/"} else if(p[0]==="board"){html=boardDetail(p[1])}
 else if(p[0]==="boxes"){html=boxesPage();nav="#/"}
 else if(p[0]==="search"){html=searchPage();nav="#/search"}
 else html=notFound();
 app.innerHTML=html;
 $("#nav").innerHTML=navBar(nav);
 try{const k=(typeof currentKey==="function")?currentKey():null;const d=k&&window.DB&&DB.deep&&DB.deep[k];
  const nm=(window.DB&&DB.names&&DB.names[k])||null;
  if(nm){const nb=document.createElement("div");
   nb.innerHTML='<div class="box"><h3>الأسماء</h3><p><b>'+esc(nm.en)+'</b></p><p>أسماء السوق: '+nm.m.map(function(x){return '<span class="chip" style="display:inline-block;margin:2px">'+esc(x)+'</span>'}).join('')+'</p><p>بالعامية: '+nm.s.map(function(x){return '<span class="chip" style="display:inline-block;margin:2px">'+esc(x)+'</span>'}).join('')+'</p></div>';
   app.appendChild(nb);}
  if(d){const bx=document.createElement("div");
   bx.innerHTML=(d.spot?'<div class="box"><h3>إزاي تشوفها على الوحدة</h3><p>'+esc(d.spot)+'</p></div>':'')+(d.ex?'<div class="box"><h3>مثال من الشغل</h3><p>'+esc(d.ex)+'</p></div>':'');
   app.appendChild(bx);}}catch(e){}
 if($("#fab"))updateFab();
 if(p[0]==="search"){const el=$("#sq");if(el){el.focus();if(state.q)el.setSelectionRange(el.value.length,el.value.length)}}
}
window.addEventListener("hashchange",route);
window.addEventListener("DOMContentLoaded",function(){
 route();
 if("serviceWorker" in navigator){navigator.serviceWorker.register("./sw.js").catch(function(){})}
});
if(document.readyState!=="loading"){route()}

function guideBox(g,cid,gi){
 if(!g.guide)return '';
 const gd=g.guide;
 const gkey='cat:'+cid+':'+gi;
 const hasA=!!(window.DB&&DB.audio&&DB.audio[gkey]);
 return '<div class="box" style="border:1px solid rgba(224,160,74,.45)"><h3 style="color:#e0a04a">شرح الجدول</h3>'+
 (hasA?'<button class="btn" style="margin:0 0 12px;display:inline-flex;align-items:center;gap:6px" onclick="playEntry(\''+gkey+'\')">▶ اسمع شرح الجدول</button>':'')+
 '<p>'+esc(gd.intro)+'</p>'+
 gd.cols.map(function(c){return '<div style="margin:0 0 10px"><div style="font-weight:700;font-size:14px">'+esc(c[0])+'</div><div style="font-size:14px;opacity:.85;line-height:1.6">'+esc(c[1])+'</div></div>'}).join('')+
 '<div style="margin-top:12px;padding-top:10px;border-top:1px solid rgba(255,255,255,.1)"><b>في الشغل:</b> '+esc(gd.use)+'</div>'+
 '<div style="margin-top:10px"><b>مثال:</b> '+esc(gd.ex)+'</div></div>';
}
function catTable(g,cid,gi){ return guideBox(g,cid,gi)+catTableInner(g); }
function catTableInner(g){
 const phone=(window.innerWidth||1200)<560;
 let h='<div class="box"><h3>'+esc(g.t)+(g.en?' <span style="direction:ltr;font-size:12px;opacity:.6">'+esc(g.en)+'</span>':'')+'</h3>';
 function cells(i){return g.rows.map(function(r){return {ar:r.ar,en:r.en||'',unit:r.unit||'',v:((r.v[i]||'')+'').trim()}}).filter(function(x){return x.v})}
 function pick(items,re){return items.filter(function(x){return re.test(x.en)})[0]||null}
 function row(x){return '<div class="mrow"><div class="mk">'+esc(x.ar)+(x.unit?' <span class="mu">'+esc(x.unit)+'</span>':'')+'</div><div class="mv">'+esc(x.v)+'</div></div>'}
 if(phone){
  if(g.cols.length===1){
   h+=cells(0).map(row).join('');
   return h+'</div>';
  }
  if(g.cols.length>1) h+='<div class="mlegend">L = خط السائل · G = خط السحب · kW = سعة التبريد · A = الأمبير</div>';
  h+=g.cols.map(function(c,i){
    const items=cells(i);
    const liq=pick(items,/liquid/i), gas=pick(items,/^gas/i), amp=pick(items,/current/i), fuse=pick(items,/fuse/i), hp=pick(items,/horse power/i);
    const kw=pick(items,/cooling capacity.*\(kw\)/i)||pick(items,/cooling capacity/i);
    const chips=[];
    if(hp) chips.push('HP '+hp.v);
    if(kw) chips.push(kw.v+' kW');
    if(liq) chips.push('L '+liq.v);
    if(gas) chips.push('G '+gas.v);
    if(amp) chips.push(amp.v+' A');
    const head=chips.length?'<div class="ms" dir="ltr">'+chips.map(function(x){return '<span class="chip">'+esc(x)+'</span>'}).join('')+'</div>':'';
    const first=[liq,gas,kw,amp,fuse].filter(Boolean);
    const rest=items.filter(function(x){return first.indexOf(x)<0});
    return '<div class="mcard"><div class="mt">'+esc(c)+'</div>'+head+
      first.map(row).join('')+(rest.length?'<div class="mrest">'+rest.map(row).join('')+'</div>':'')+'</div>';
  }).join('');
  return h+'</div>';
 }
 if(g.cols.length>2) h+='<div class="scrollhint">اسحب الجدول لليسار ← عشان تشوف باقي الموديلات</div>';
 h+='<div class="tscroll"><table class="ctab"><thead><tr><th class="lbl">البيان</th>'+
 g.cols.map(function(c){return '<th>'+esc(c)+'</th>'}).join('')+
 '</tr></thead><tbody>'+
 g.rows.map(function(r){
  return '<tr><td class="lbl"><b>'+esc(r.ar)+'</b><div class="en">'+esc(r.en)+(r.unit?' ('+esc(r.unit)+')':'')+'</div></td>'+
  r.v.map(function(x){return '<td>'+esc(x||"-")+'</td>'}).join('')+'</tr>';
 }).join('')+'</tbody></table></div></div>';
 return h;
}
function catDetail(id){
 if(!window.CAT||!CAT[id]){
  if(window.__catLoad!==id){
   window.__catLoad=id;
   const sc=document.createElement('script');sc.src='./cat/'+id+'.js?v='+((((window.DB.catIndex||[]).filter(function(x){return x.id===id})[0]||{}).v)||'1');
   sc.onload=function(){window.__catLoad=null;route()};
   sc.onerror=function(){window.__catLoad=null};
   document.head.appendChild(sc);
  }
  return head('الكتالوج','جاري التحميل')+'<div class="detail">'+backBtn('#/catalogs')+'<div class="box"><p>لحظة… بجيب الكتالوج المترجم.</p></div></div>';
 }
 const c=CAT[id];
 return head(c.n+' — كتالوج مترجم',c.title_en)+'<div class="detail">'+backBtn('#/catalogs')+
 '<h2>'+esc(c.n)+'</h2><div class="lead">'+esc(c.title_ar)+'</div><div class="lead" style="direction:ltr;text-align:left;opacity:.65">'+esc(c.title_en)+'</div>'+
 '<div class="box"><h3>المصدر</h3><p style="direction:ltr;text-align:left;font-size:13px">'+esc(c.src)+'</p><p style="font-size:13px;opacity:.8">'+esc(c.note_ar)+'</p></div>'+
 c.groups.map(function(g,i){return catTable(g,c.id,i)}).join('')+
 (c.notes&&c.notes.length?'<div class="box"><h3>ملاحظات</h3><ul>'+c.notes.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>':'')+
 '</div><button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}

/* ===== قسم البوردة ===== */
function audioBtn(key,label){
 if(!(window.DB&&DB.audio&&DB.audio[key]))return '';
 return '<button class="btn" style="margin:8px 0 10px;display:inline-flex;align-items:center;gap:6px" onclick="playEntry(\''+key+'\')">▶ '+label+'</button>';
}
function partTable(t){
 return '<div class="tscroll"><table style="border-collapse:collapse;width:100%;font-size:13px">'+
  '<thead><tr>'+t.h.map(function(x){return '<th style="border-bottom:1px solid rgba(255,255,255,.18);padding:7px 6px;text-align:right;font-size:12.5px;opacity:.9">'+esc(x)+'</th>'}).join('')+'</tr></thead><tbody>'+
  t.r.map(function(r){return '<tr>'+r.map(function(c,i){return '<td style="border-bottom:1px solid rgba(255,255,255,.07);padding:7px 6px;text-align:right;vertical-align:top'+(i===0?';font-weight:700;direction:ltr':'')+'">'+c+'</td>'}).join('')+'</tr>'}).join('')+
  '</tbody></table></div>';
}
function boxesPage(){
 const B=(window.DB&&DB.boxes)||null;
 if(!B||!B.items)return notFound();
 return head('صناديق الكهربا','من الميدان — طابق اللي قدامك')+'<div class="detail">'+backBtn('#/')+
  '<h2>صناديق الكهربا من الميدان</h2>'+audioBtn('box:intro','اسمع مقدمة الصفحة')+'<p>'+esc(B.intro)+'</p>'+
  '<div class="box"><h3>أول 5 دقايق عند أي صندوق</h3><ol>'+B.steps.map(function(s){return '<li>'+esc(s)+'</li>'}).join('')+'</ol></div>'+
  B.items.map(function(it){
   var bkey='box:'+String(it.id||'').replace('box-','');
   return '<div class="box"><h3>'+esc(it.t)+'</h3>'+audioBtn(bkey,'اسمع الصورة دي')+'<img loading="lazy" src="'+it.f+'" alt="'+esc(it.t)+'" style="width:100%;border-radius:10px;display:block">'+
    '<p style="font-size:13.5px;margin:8px 0 0">'+esc(it.cap)+'</p>'+
    '<p style="font-size:13px;opacity:.85;margin:4px 0 0"><b>بص على إيه:</b> '+esc(it.look)+'</p>'+
    '<p style="font-size:11.5px;opacity:.6;margin:6px 0 0">'+esc(B.credit)+'</p></div>';
  }).join('')+
  '</div><button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}
function boardsPage(){
 const bs=(window.DB&&DB.boards)||[];
 return listPage("البوردة",bs.length+" لوحة — كل منفذ ووظيفته والكود اللي بيطلع منه",
  bs.map(function(b){return card("#/board/"+b.id,b.name,b.brand_en+" · "+b.conn.length+" منفذ")}),"#/");
}
function boardConnBox(c){
 return '<div class="box" style="margin:8px 0;padding:10px 12px">'+
  '<div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline">'+
   '<b dir="ltr" style="font-size:15px">'+esc(c.cn)+'</b>'+
   (c.code?'<span class="chip">'+esc(c.code)+'</span>':'<span style="font-size:11.5px;opacity:.55">الكود غير مؤكد في المانوال</span>')+
  '</div>'+
  '<div style="font-size:13px;opacity:.9;margin-top:2px">'+esc(c.name)+'</div>'+
  '<div style="font-size:13px;margin-top:6px">'+esc(c.what)+'</div>'+
  (c.off?'<div style="font-size:13px;margin-top:4px"><span style="opacity:.65">لو مش متوصل: </span>'+esc(c.off)+'</div>':'')+
  ((c.pins&&c.pins.length)?'<details style="margin-top:6px"><summary style="font-size:12.5px;opacity:.75">أطراف المنفذ من المانوال</summary><div dir="ltr" style="font-size:12px;text-align:left;margin-top:4px;line-height:1.6">'+esc(c.pins.join(' · '))+'</div></details>':'')+
  (c.src==='function'?'<div style="font-size:11.5px;opacity:.55;margin-top:6px">الشرح هنا قراءة من اسم المنفذ المطبوع على اللوحة، مش نص من المانوال.</div>':'')+
 '</div>';
}
function boardDetail(id){
 const b=((window.DB&&DB.boards)||[]).filter(function(x){return x.id===id})[0];
 if(!b)return notFound();
 const conns=b.conn.map(boardConnBox).join('');
 const faults=b.faults.map(function(f){
  return '<div class="box" style="margin:8px 0;padding:10px 12px"><b dir="ltr" style="font-size:14px">'+esc(f[0])+'</b>'+
   '<div style="font-size:13px;margin-top:4px">'+esc(f[1])+'</div>'+
   '<div style="margin-top:6px;font-size:13px">'+(f[2].indexOf('غير')===0?'<span style="opacity:.6">'+esc(f[2])+'</span>':'<span class="chip">'+esc(f[2])+'</span>')+'</div></div>';
 }).join('');
 return head(b.name,b.name_en)+'<div class="detail">'+backBtn("#/boards")+
  '<h2>'+esc(b.name)+'</h2><div class="lead">'+esc(b.brand)+' — '+esc(b.name_en)+'</div>'+
  listenBtn('board:'+b.id,'▶ اسمع شرح اللوحة')+
  '<div class="box"><h3>اللوحة دي إيه وفين مكانها</h3><p>'+esc(b.what)+'</p></div>'+
  '<div class="box"><h3>مكوناتها الرئيسية</h3><div style="display:flex;flex-wrap:wrap;gap:6px">'+b.blocks.map(function(x){return '<span class="chip">'+esc(x)+'</span>'}).join('')+'</div>'+
   (b.id.indexOf('samsung')===0?'<p style="font-size:12.5px;opacity:.7;margin-top:8px">ده ترتيب الكتل على اللوحة: التغذية والفلتر، ثم الإنفرتر، ثم الاتصال، ثم مداخل الحساسات، ثم مخارج الريلاي، وفي النص المعالج.</p>':'')+'</div>'+
  (b.img?'<div class="box"><h3>صورة اللوحة</h3><img src="'+b.img+'" alt="'+esc(b.name)+'" style="width:100%;border-radius:10px;display:block">'+
   '<p style="font-size:12.5px;opacity:.85;margin-top:8px">في الصورة اللوحة نفسها من المانوال: الصورة الحقيقية فوق والرسم المرقّم تحت. الأرقام على الرسم هي نفس أرقام المنافذ في الجدول اللي تحت، فتقدر تلاقي المنفذ على اللوحة.</p>'+
   '<p style="font-size:12px;opacity:.6;direction:ltr;text-align:left;margin-top:4px">'+esc(b.src)+'</p></div>':
   '<div class="box"><h3>صورة اللوحة</h3><p style="font-size:12.5px;opacity:.8">مفيش صورة للوحة دي من المانوال — ومسيبناش مكانها بصورة من بره.</p><p style="font-size:12px;opacity:.6;direction:ltr;text-align:left;margin-top:4px">'+esc(b.src)+'</p></div>')+
  '<div class="box"><h3>المنافذ واحد واحد</h3><p style="font-size:12.5px;opacity:.75">الاسم المطبوع على اللوحة أول كل منفذ، وتحته وظيفته، وبعدها اللي يحصل لو فاصل، والكود لو المانوال ذكره.</p>'+conns+'</div>'+
  '<div class="box"><h3>جدول الأعطال</h3><p style="font-size:12.5px;opacity:.75">منفذ أو مكوّن ← الأعراض ← الكود. الكود مكتوب بس لو المانوال قاله.</p>'+faults+'</div>'+
  ((b.extra||[]).map(function(s){
   return '<div class="box"><h3>'+esc(s.h)+'</h3>'+
    ((s.p||[]).map(function(x){return '<p>'+x+'</p>'}).join(''))+
    (s.list?'<ul>'+s.list.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>':'')+'</div>';
  }).join(''))+
  '<div class="box"><h3>المشتبه بهم في الشغل</h3><ul>'+
   '<li><b>مكثفات منتفخة:</b> بص على قمة العلبة. المنتفخ أو اللي عليه أثر سايل يتغير، وبعد الفك قيس السعة بالملتيميتر على وضع الميكروفراد، والقراية لازم تكون قريبة من المكتوب على العلبة.</li>'+
   '<li><b>ريلاي محروق:</b> ريحة حرام ولسان أسود على الأطراف. قيس الكويل بالأوم، والكونتاكتات على وضع البزر وهي مفصولة الكهربا.</li>'+
   '<li><b>IPM مقفول (short):</b> قيس بين كل طرف من U وV وW وبين الموجب والسالب في لينك الـDC على وضع الدايود. القراية القريبة من صفر على أكتر من طرف معناها موديول مقفول.</li>'+
   '<li><b>لحام مشقوق على أرجل المنفذ:</b> بص بالعين أو بالعدسة على أرجل المنافذ اللي بتتحرك. اللحام المشقوق بيعمل عطل بييجي ويختفي مع الاهتزاز.</li>'+
   '<li><b>أطراف محروقة أو واسعة:</b> المنفذ نفسه لو لسانه واسع بيعمل اتصال مرة وآخر لأ. اسحب السلك براحة، لو طلع بسهولة يبقى الطرف واسع.</li></ul>'+
   '<p style="font-size:12px;opacity:.6">الاختبارات دي من الشغل الميداني، مش نص من المانوال.</p></div>'+
  '</div><button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}

function catalogsPage(){
 const idx=(window.DB.catIndex||[]);
 const tr=idx.map(function(c){
  return '<a class="card" href="#/cat/'+esc(c.id)+'"><div style="flex:1"><div class="t">'+esc(c.n)+' <span class="pill">مترجم</span></div><div class="s">'+esc(c.en)+' · '+esc(c.d)+'</div></div><div style="color:var(--dim)">‹</div></a>';
 });
 const done={}; idx.forEach(function(c){done[c.id]=1});
 const pend=[['toshiba','توشيبا','Toshiba'],['mitsubishi','ميتسوبيشي','Mitsubishi Electric'],['midea','ميديا','Midea'],['panasonic','باناسونيك','Panasonic'],['fujitsu','فوجيتسو','Fujitsu'],['hisense','هايسنس','Hisense'],['haier','هاير','Haier'],['york','يورك / ترين','York / Trane']]
  .filter(function(b){return !done[b[0]]})
  .map(function(b){return '<div class="card" style="cursor:default;opacity:.6"><div style="flex:1"><div class="t">'+esc(b[1])+' <span class="pill">قيد الإضافة</span></div><div class="s">'+esc(b[2])+' · لسه مش جوه التطبيق</div></div></div>'});
 const src=(DB.sources||[]).map(function(s){return '<div class="card" style="cursor:default"><div style="flex:1"><div class="t">'+esc(s.n)+'</div><div class="s">'+esc(s.d)+'</div></div></div>'});
 return head('الكتالوجات المترجمة','كل الكتالوجات جوه التطبيق — عربي وجنبه الإنجليزي، وتفتح بدون نت')+'<div class="detail" style="padding-bottom:0">'+backBtn('#/')+'</div>'+
 (tr.length?'<div class="hint">مترجمة — كل رقم جنبه الإنجليزي</div><div class="list">'+tr.join('')+'</div>':'<div class="empty">لسه مفيش كتالوج جوه التطبيق.</div>')+
 (pend.length?'<div class="hint">باقي الماركات (بتتضاف تباعًا)</div><div class="list">'+pend.join('')+'</div>':'')+
 (src.length?'<div class="hint">مصادر الأكواد — أسماء الملفات الأصلية</div><div class="list">'+src.join('')+'</div>':'');
}

function mdataRows(c){
 const ms=c.models||[];if(!ms.length)return '';
 const hdr=ms.map(function(m){return '<th style="direction:ltr;padding:8px;white-space:nowrap;color:#e0a04a">'+esc(m.id)+'</th>'}).join('');
 const line=function(ar,en,unit,fn){
  return '<tr><td style="position:sticky;inset-inline-start:0;background:#101d31;padding:8px;white-space:nowrap;z-index:1"><b>'+esc(ar)+'</b><div style="direction:ltr;font-size:11px;opacity:.55">'+esc(en)+(unit?' ('+esc(unit)+')':'')+'</div></td>'+
   ms.map(function(m){return '<td style="padding:8px;direction:ltr;white-space:nowrap;border-bottom:1px solid rgba(255,255,255,.06)">'+esc(fn(m)||"-")+'</td>'}).join('')+'</tr>';
 };
 return '<div class="box"><h3>'+esc(c.n)+' <span style="direction:ltr;font-size:12px;opacity:.6">'+esc(c.en)+'</span></h3>'+
 '<div style="overflow-x:auto"><table style="border-collapse:collapse;font-size:13px"><thead><tr>'+
 '<th style="position:sticky;inset-inline-start:0;background:#101d31;text-align:right;padding:8px;white-space:nowrap;z-index:2">الموديل الداخلي</th>'+hdr+'</tr></thead><tbody>'+
 line('الوحدة الخارجية','Outdoor unit','',function(m){return m.out})+
 line('سعة التبريد','Cooling capacity','kW',function(m){return m.kw})+
 line('فئة السعة','Capacity class','BTU/h',function(m){return m.btu})+
 line('خط السائل','Liquid line','inch (mm)',function(m){return m.liq})+
 line('خط السحب','Suction (gas) line','inch (mm)',function(m){return m.gas})+
 line('التغذية','Power supply','',function(m){return m.ph})+
 line('تيار التشغيل','Running current','A',function(m){return m.amp})+
 line('أقصى فيوز','Max fuse','A',function(m){return m.fuse})+
 line('أقصى طول ماسورة','Max pipe length','m',function(m){return m.maxlen})+
 line('أقصى فرق ارتفاع','Max height difference','m',function(m){return m.rise})+
 line('شحنة إضافية لكل متر','Additional charge','g/m',function(m){return m.chg})+
 '</tbody></table></div>'+
 (c.models_note_ar?'<p style="font-size:12px;opacity:.7">'+esc(c.models_note_ar)+'</p>':'')+
 '<p style="font-size:12px;opacity:.7;direction:ltr;text-align:left">'+esc(c.src)+'</p></div>';
}

function mdataPage(){
 const idx=window.DB.catIndex||[];
 const missing=idx.filter(function(c){return !window.CAT||!CAT[c.id]});
 if(missing.length){
  if(window.__mdLoad!==1){
   window.__mdLoad=1;
   let n=0;
   missing.forEach(function(c){
    const sc=document.createElement('script');sc.src='./cat/'+c.id+'.js?v='+(c.v||'1');
    sc.onload=sc.onerror=function(){n++;if(n===missing.length){window.__mdLoad=0;route()}};
    document.head.appendChild(sc);
   });
  }
  return head('بيانات الموديلات','سعة، مواسير، كهرباء، أطوال')+'<div class="detail">'+backBtn('#/')+'<div class="box"><p>لحظة… بجيب الجداول.</p></div></div>';
 }
 return head('بيانات الموديلات','كل موديل: السعة، خط السائل والسحب، الكهرباء، أقصى طول وفرق ارتفاع')+'<div class="detail">'+backBtn('#/')+
 '<div class="box"><h3>إزاي تستخدمها</h3><p>كل عمود موديل، وكل صف بيان. اسحب الجدول أفقي لو الموديلات كتير. الأرقام من جداول الشركة نفسها، والمصدر مكتوب تحت كل جدول.</p></div>'+
 idx.map(function(c){return window.CAT&&CAT[c.id]?mdataRows(CAT[c.id]):''}).join('')+
 '</div><button class="speak-fab" id="fab" onclick="toggleSpeak()"></button>';
}
