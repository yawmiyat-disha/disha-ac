/* 1) صوت صفحة الكومبريسور: الأقسام الأربعة اللي اتسجلت من جديد (من غير أسماء قنوات)
   2) صوت صفحة الكونتاكتور: تسعة أقسام، مقطع لكل قسم */
(function(){
var DB=window.DB;if(!DB)return;
DB.audio=DB.audio||{};

var MAP=[
  ["قياس الملفات","09"],
  ["حالتين","12"],
  ["مقسوم تلاتة","13"],
  ["اللي مش في المانيوال","13"],
  ["المانيوالات اللي الصفحة","14"],
  ["مصادر الصفحة","14"]
];
var p=(DB.parts||[]).filter(function(x){return x.id==="compressor"})[0];
if(p){
  (p.secs||[]).forEach(function(s){
    if(!s.h)return;
    for(var i=0;i<MAP.length;i++){
      if(s.h.indexOf(MAP[i][0])>=0){
        var k="part:compressor:"+MAP[i][1];
        DB.audio[k]="./part-compressor-"+MAP[i][1]+".mp3?v=3";
        s.audio=k;
        break;
      }
    }
  });
}

var c=(DB.parts||[]).filter(function(x){return x.id==="contactor"})[0];
if(c){
  (c.secs||[]).forEach(function(s,i){
    var nn=("0"+(i+1)).slice(-2);
    var k="part:contactor:"+nn;
    DB.audio[k]="./part-contactor-"+nn+".mp3?v=1";
    s.audio=k;
  });
}
})();
