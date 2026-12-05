/* تعليق صوتي لكل قسم في صفحة الكومبريسور — بصوت دونيا، مقطع لكل قسم */
(function(){
var DB=window.DB;if(!DB)return;
var p=(DB.parts||[]).filter(function(x){return x.id==="compressor"})[0];
if(!p)return;
DB.audio=DB.audio||{};
function key(n){return "part:compressor:"+n}
var i;
for(i=1;i<=14;i++){
  var nn=("0"+i).slice(-2);
  DB.audio[key(nn)]="./part-compressor-"+nn+".mp3";
}
DB.audio["part:compressor:names"]="./part-compressor-02.mp3";

/* رقم التسجيل ← أول كلمات عنوان القسم على الصفحة */
var byNum=[
 ["01","شوفه متحرك"],
 ["03","الكومبريسور بيعمل إيه"],
 ["04","من جواه"],
 ["05","إزاي بيلف وبيشفط"],
 ["06","إزاي تعرف إنه قافش"],
 ["07","الفرق بين قافش ومحروق وتالف"],
 ["08","ترتيب الفحص"],
 ["09","قياس الملفات"],
 ["10","قيم مقاومة الملفات"],
 ["11","العزل للأرضي"],
 ["12","حالتين من الميدان"],
 ["13","غير مؤكد في المانوال"],
 ["14","مصادر الصفحة"]
];

(p.secs||[]).forEach(function(s){
  if(!s.h)return;
  if(s.h.indexOf("نص التعليق الصوتي")===0){s.audio=null;return}
  byNum.forEach(function(pair){
    if(s.h.indexOf(pair[1])===0){
      s.audio=key(pair[0]);
      if(pair[0]==="01")s.h="شوفه متحرك، دقيقة و40 ثانية بالتعليق";
    }
  });
});
p.namesAudio="part:compressor:names";
})();
