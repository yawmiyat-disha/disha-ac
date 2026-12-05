/* صوت أقسام صفحة الزيت */
(function(){
var DB=window.DB;if(!DB)return;
DB.audio=DB.audio||{};
var p=(DB.basics||[]).filter(function(x){return x.id==="oil"})[0];
if(!p)return;
(p.secs||[]).forEach(function(s,i){
  if(i>=11)return;
  var nn=("0"+(i+1)).slice(-2);
  var k="basic:oil:"+nn;
  DB.audio[k]="./basic-oil-"+nn+".mp3?v=1";
  s.audio=k;
});
})();
