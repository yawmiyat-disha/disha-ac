/* صوت الأقسام: مقطع لكل قسم، بنفس ترتيب الأقسام على الصفحة */
(function(){
var DB=window.DB;if(!DB||!DB.parts)return;
DB.audio=DB.audio||{};
var SETS=[
  ["cap","part-cap",11],
  ["relay","part-relay",10],
  ["overload","part-overload",9],
  ["thermistor","part-thermistor",10],
  ["fanmotor","part-fanmotor",10],
  ["transformer","part-transformer",8]
];
SETS.forEach(function(set){
  var p=DB.parts.filter(function(x){return x.id===set[0]})[0];
  if(!p)return;
  (p.secs||[]).forEach(function(s,i){
    if(i>=set[2])return;
    var nn=("0"+(i+1)).slice(-2);
    var k="part:"+set[0]+":"+nn;
    DB.audio[k]="./"+set[1]+"-"+nn+".mp3?v=1";
    s.audio=k;
  });
});
/* الكونتاكتور: القسم العاشر */
var c=DB.parts.filter(function(x){return x.id==="contactor"})[0];
if(c&&(c.secs||[])[9]){
  DB.audio["part:contactor:10"]="./part-contactor-10.mp3?v=1";
  c.secs[9].audio="part:contactor:10";
}
})();
