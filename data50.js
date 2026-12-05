/* صوت أقسام صفحة الفريون */
(function(){
var DB=window.DB;if(!DB)return;
DB.audio=DB.audio||{};
var p=(DB.basics||[]).filter(function(x){return x.id==="freon"})[0];
if(!p)return;
(p.secs||[]).forEach(function(s,i){
  if(i>=10)return;
  var nn=("0"+(i+1)).slice(-2);
  var k="basic:freon:"+nn;
  DB.audio[k]="./basic-freon-"+nn+".mp3?v=1";
  s.audio=k;
});
})();
