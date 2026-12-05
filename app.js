/* ديشا تكييف — مرجع التكييف والـ VRV. شغل محلي، مجاني، بيشتغل من غير نت بعد أول فتحة */
const APP_V=1, $=s=>document.querySelector(s), app=$("#app");
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const state={q:"",brand:null};

/* ===== البحث ===== */
let INDEX=null;
function buildIndex(){
 if(INDEX)return INDEX;
 const I=[];
 DB.types.forEach(t=>I.push({k:"type",id:t.id,t:t.n,s:"نوع تكييف",x:[t.n,t.en,t.body.join(" "),t.parts.join(" "),t.faults.join(" ")].join(" ")}));
 DB.comps.forEach(c=>I.push({k:"comp",id:c.id,t:c.n,s:"مكوّن",x:[c.n,c.en,c.fn,c.test,c.bad].join(" ")}));
 DB.basics.forEach(b=>I.push({k:"basic",id:b.id,t:b.n,s:"أساسيات",x:[b.n,b.body.join(" ")].join(" ")}));
 DB.symptoms.forEach(y=>I.push({k:"symptom",id:y.id,t:y.n,s:"عطل شائع",x:[y.n,y.causes.join(" "),y.steps.join(" ")].join(" ")}));
 Object.keys(DB.fams).forEach(k=>{const f=DB.fams[k];I.push({k:"fam",id:k,t:"عائلة: "+f.n,s:"خطوات إصلاح",x:[f.n,f.why,f.steps.join(" ")].join(" ")})});
 DB.brands.forEach(b=>b.codes.forEach(c=>I.push({k:"code",id:b.id+"|"+c[0],t:c[0]+" — "+c[1],s:"كود "+b.n,x:[c[0],c[1],b.n,DB.fams[c[2]]?DB.fams[c[2]].n:""].join(" ")})));
 DB.models.forEach(m=>I.push({k:"model",id:m.id,t:"موديلات "+m.n,s:"أكواد الموديلات",x:[m.n,m.body.join(" ")].join(" ")}));
 INDEX=I; return I;
}
function search(q){
 q=q.trim().toLowerCase(); if(!q)return [];
 const words=q.split(/\s+/).filter(Boolean);
 return buildIndex().filter(it=>{
   const hay=(it.x+" "+it.t).toLowerCase();
   return words.every(w=>hay.includes(w));
 }).slice(0,60);
}

/* ===== الصوت ===== */
let VOICE=null, SPEAKING=false;
function pickVoice(){
 try{const vs=speechSynthesis.getVoices()||[];
  VOICE=vs.find(v=>/ar[-_]?EG/i.test(v.lang))||vs.find(v=>/^ar/i.test(v.lang))||null;
 }catch(e){}
}
if("speechSynthesis" in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
function stopSpeak(){try{speechSynthesis.cancel()}catch(e){}SPEAKING=false;updateFab()}
function speak(txt){
 if(!("speechSynthesis" in window)){alert("جهازك مش بيدعم القراءة الصوتية");return}
 stopSpeak();
 const u=new SpeechSynthesisUtterance(String(txt).replace(/\s+/g," ").trim());
 u.lang="ar-EG"; if(VOICE)u.voice=VOICE; u.rate=.95; u.pitch=1;
 u.onend=()=>{SPEAKING=false;updateFab()};
 u.onerror=()=>{SPEAKING=false;updateFab()};
 SPEAKING=true; updateFab();
 try{speechSynthesis.speak(u)}catch(e){}
}
function updateFab(){
 const f=$("#fab"); if(!f)return;
 f.className="speak-fab"+(SPEAKING?" stop":"");
 f.innerHTML=ico(SPEAKING?"stop":"sound",26);
 f.setAttribute("aria-label",SPEAKING?"وقف القراءة":"اسمع الشرح");
}

/* ===== تشغيل صوت ديشا المسجّل (مع الرجوع لصوت الجهاز لو الملف مش موجود) ===== */
let AU=null, AUKEY=null;
function stopAudio(){if(AU){try{AU.pause()}catch(e){}AU=null}AUKEY=null;if(SPEAKING){SPEAKING=false;updateFab()}}
function currentKey(){
 const p=(location.hash||"").replace(/^#\/?/,"").split("/").filter(Boolean);
 if(p[0]==="type"&&p[1])return "type:"+p[1];
 if(p[0]==="comp"&&p[1])return "comp:"+p[1];
 if(p[0]==="basic"&&p[1])return "basic:"+p[1];
 if(p[0]==="symptom"&&p[1])return "symptom:"+p[1];
 if(p[0]==="fam"&&p[1])return "fam:"+p[1];
 if(p[0]==="code"&&p[1])return "code:"+p[1]+"|"+decodeURIComponent(p[2]||"");
 if(p[0]==="tool"&&p[1])return "tool:"+p[1];
 if(p[0]==="board"&&p[1])return "board:"+p[1];
 if(p[0]==="part"&&p[1])return "part:"+p[1];
 return null;
}
function playEntry(k){
 const src=(window.DB&&DB.audio&&DB.audio[k])||null;
 if(!src)return false;
 try{speechSynthesis.cancel()}catch(e){}
 stopAudio();
 AU=new Audio(src); AUKEY=k; SPEAKING=true; updateFab();
 AU.onended=function(){SPEAKING=false;AU=null;updateFab()};
 AU.onerror=function(){SPEAKING=false;AU=null;updateFab();speak($("#app").innerText||"")};
 const pr=AU.play(); if(pr&&pr.catch)pr.catch(function(){SPEAKING=false;updateFab();speak($("#app").innerText||"")});
 return true;
}

function toggleSpeak(){
 if(SPEAKING){stopSpeak();stopAudio();return}
 const k=currentKey();
 if(k&&window.DB&&DB.audio&&DB.audio[k]){playEntry(k);return}
 tryEntry(k).then(function(ok){if(!ok)speak($("#app").innerText||"")});
}


/* أيقونات SVG بدل الإيموجي عشان تظهر على أي موبايل */
const IC={
 home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
 wrench:'<path d="M14 7a4 4 0 0 0 5 5l-9 9-3-3 9-9a4 4 0 0 0-2-2z"/><path d="M5 19l-2 2"/>',
 hash:'<path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18"/>',
 snow:'<path d="M12 2v20M4 7l16 10M20 7L4 17"/><path d="M9 4l3 3 3-3M9 20l3-3 3 3"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
 book:'<path d="M4 5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1-2-2z"/><path d="M4 17h15"/>',
 tag:'<path d="M3 12l9-9h9v9l-9 9z"/><circle cx="16" cy="8" r="1.5"/>',
 lib:'<path d="M4 4h5v16H4zM11 4h5v16h-5zM18 6l3 14"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 sound:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 8a5 5 0 0 1 0 8"/>',
 stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>'
};
function ico(n,size){size=size||24;return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block">'+(IC[n]||'')+'</svg>'}

/* ===== أدوات ===== */
function brandById(id){return DB.brands.find(b=>b.id===id)}
function backBtn(to){return '<button class="back" onclick="go(\''+to+'\')">‹ رجوع</button>'}
function go(hash){location.hash=hash}
function head(title,sub){
 return '<header class="top"><div class="logo">د</div><div><h1>'+esc(title)+'</h1>'+
 (sub?'<div style="font-size:12px;color:var(--dim)">'+esc(sub)+'</div>':'')+
 '</div><div class="sp"></div><span class="ver">v'+APP_V+'</span></header>';
}
function navBar(active){
 const items=[["#/","🏠","الرئيسية"],["#/symptoms","🛠️","أعطال"],["#/codes","🔢","الأكواد"],["#/types","❄️","الأنواع"],["#/search","🔍","بحث"]];
 return items.map(function(it){return '<a href="'+it[0]+'" class="'+(active===it[0]?'on':'')+'"><span class="i">'+it[1]+'</span>'+it[2]+'</a>'}).join("");
}
function card(href,t,s){
 return '<a class="card" href="'+href+'"><div style="flex:1"><div class="t">'+esc(t)+'</div>'+
 (s?'<div class="s">'+esc(s)+'</div>':'')+'</div><div style="color:var(--dim)">›</div></a>';
}
function listPage(title,sub,items,back){
 return head(title,sub)+(back?'<div class="detail" style="padding-bottom:0">'+backBtn(back)+'</div>':'')+
 '<div class="list">'+items.join("")+'</div>';
}
function notFound(){return head("مش موجود","")+'<div class="detail">'+backBtn("#/")+'<p>الصفحة دي مش موجودة.</p></div>'}

/* ===== صوت ديشا أونلاين: Gemini TTS بمفتاح المستخدم المحفوظ في المتصفح فقط ===== */
const TTS_MODEL="gemini-3.8-flash-tts";
const TTS_STYLE="صوت أنثوي مصري دافئ وهادئ، شرح مبسّط، إيقاع مريح وبطيء شوية، من غير مبالغة";
function ttsKey(){try{return localStorage.getItem("disha_gemini_key")||""}catch(e){return ""}}
function ttsSetKey(v){try{if(v)localStorage.setItem("disha_gemini_key",v);else localStorage.removeItem("disha_gemini_key");return true}catch(e){return false}}
function entryText(k){
 if(!k||!window.DB)return "";
 const D=DB, deep=D.deep||{};
 const d=deep[k]||{};
 const cl=t=>String(t||"").replace(/\s+/g," ").trim();
 const tail=(d.spot?" وإزاي تشوفها على الوحدة: "+d.spot:"")+(d.ex?" ومثال من الشغل: "+d.ex:"");
 if(k.indexOf("type:")===0){const t=(D.types||[]).find(x=>"type:"+x.id===k);return t?cl("النوع ده اسمه "+t.n+". "+t.body.join(" ")+tail):""}
 if(k.indexOf("comp:")===0){const c=(D.comps||[]).find(x=>"comp:"+x.id===k);return c?cl("القطعة دي اسمها "+c.n+". وظيفتها: "+c.fn+" وإزاي تختبرها: "+c.test+" وعلامات التلف: "+c.bad+tail):""}
 if(k.indexOf("basic:")===0){const b=(D.basics||[]).find(x=>"basic:"+x.id===k);return b?cl(b.n+". "+b.body.join(" ")+tail):""}
 if(k.indexOf("symptom:")===0){const s=(D.symptoms||[]).find(x=>"symptom:"+x.id===k);return s?cl("العطل ده "+s.n+". أشهر أسبابه: "+s.causes.join("، ")+". والخطوات: "+s.steps.join("، ")+tail):""}
 if(k.indexOf("fam:")===0){const f=(D.fams||{})[k.slice(4)];return f?cl("عطل "+f.n+". "+f.why+" الخطوات: "+f.steps.join("، ")+(f.notes?" ملاحظة: "+f.notes:"")+tail):""}
 if(k.indexOf("tool:")===0){const t=(D.tools||[]).find(x=>"tool:"+x.id===k);return t?cl("الأداة دي اسمها "+t.n+". "+t.what+" بتستخدمها "+t.when+" وإزاي تستخدمها صح: "+t.how):""}
 if(k.indexOf("code:")===0){const p=k.slice(5).split("|"),b=(D.brands||[]).find(x=>x.id===p[0]);if(!b)return "";
  const c=(b.codes||[]).find(x=>x[0]===p[1]);if(!c)return "";
  const f=(D.fams||{})[c[2]]||{};
  return cl("كود "+c[0]+" من "+b.n+". معناه: "+c[1]+"."+(f.n?" عيلة العطل: "+f.n+". الخطوات: "+(f.steps||[]).join("، "):"")+".");}
 return "";
}
async function ttsCacheGet(k){try{const c=await caches.open("disha-tts");const r=await c.match("/tts/"+encodeURIComponent(k));return r?await r.blob():null}catch(e){return null}}
async function ttsCachePut(k,b){try{const c=await caches.open("disha-tts");await c.put("/tts/"+encodeURIComponent(k),new Response(b,{headers:{"Content-Type":b.type||"audio/wav"}}))}catch(e){}}
async function ttsGenerate(text){
 const key=ttsKey(); if(!key)throw new Error("no-key");
 const body={model:TTS_MODEL,
  input:[{type:"user_input",content:[{type:"text",text:String(text).slice(0,4000),annotations:[{type:"speech_metadata",style:TTS_STYLE}]}]}],
  response_format:{type:"audio"},
  generation_config:{speech_config:[{voice:"Aoede"}]}};
 const r=await fetch("https://generativelanguage.googleapis.com/v1beta/interactions",{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":key},body:JSON.stringify(body)});
 if(!r.ok){let msg="HTTP "+r.status;try{const j=await r.json();msg=(j.error&&j.error.message)||msg}catch(e){}throw new Error(msg)}
 const j=await r.json();
 let data=null;
 const walk=o=>{if(!o||typeof o!=="object")return;if(typeof o.data==="string"&&o.data.length>1000&&!data)data=o.data;if(Array.isArray(o))o.forEach(walk);else Object.keys(o).forEach(k=>walk(o[k]))};
 walk(j.steps||j); if(!data)throw new Error("no-audio");
 const bin=atob(data),arr=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);
 return new Blob([arr],{type:"audio/wav"});
}
function playBlob(b){stopAudio();const u=URL.createObjectURL(b);AU=new Audio(u);SPEAKING=true;updateFab();
 AU.onended=function(){SPEAKING=false;AU=null;updateFab();try{URL.revokeObjectURL(u)}catch(e){}};
 AU.onerror=function(){SPEAKING=false;AU=null;updateFab();speak($("#app").innerText||"")};
 const p=AU.play();if(p&&p.catch)p.catch(function(){SPEAKING=false;updateFab();speak($("#app").innerText||"")});}
async function tryEntry(k){
 if(!k)return false;
 const cb=await ttsCacheGet(k); if(cb){playBlob(cb);return true}
 if(window.DB&&DB.audio&&DB.audio[k]){playBlob(null);return false}
 if(!ttsKey())return false;
 const txt=entryText(k); if(!txt)return false;
 try{ SPEAKING=true; updateFab(); const b=await ttsGenerate(txt); await ttsCachePut(k,b); playBlob(b); return true }
 catch(e){ SPEAKING=false; updateFab(); window.__ttsErr=String(e&&e.message||e); return false }
}
