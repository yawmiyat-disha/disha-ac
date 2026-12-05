/* تعليق صوتي لصفحة الكونتاكتور — 9 أقسام، مقطع لكل قسم */
(function(){
var DB=window.DB;if(!DB)return;
DB.audio=DB.audio||{};
var p=(DB.parts||[]).filter(function(x){return x.id==="contactor"})[0];
if(!p)return;
(p.secs||[]).forEach(function(s,i){
  var nn=("0"+(i+1)).slice(-2);
  var k="part:contactor:"+nn;
  DB.audio[k]="./part-contactor-"+nn+".mp3";
  s.audio=k;
});
})();
