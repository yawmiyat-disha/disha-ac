/* صوت أقسام صفحة قدرة البلاور */
(function(){
var DB=window.DB;if(!DB)return;
DB.audio=DB.audio||{};
var p=(DB.basics||[]).filter(function(x){return x.id==="blower"})[0];
if(!p)return;
(p.secs||[]).forEach(function(s,i){
  if(i>=9)return;
  var nn=("0"+(i+1)).slice(-2);
  var k="basic:blower:"+nn;
  DB.audio[k]="./basic-blower-"+nn+".mp3?v=1";
  s.audio=k;
});
})();
