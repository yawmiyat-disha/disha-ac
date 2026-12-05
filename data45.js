/* صوت أقسام: الريأكتور، الـ IGBT، وصفحة أقطار المواسير */
(function(){
var DB=window.DB;if(!DB)return;
DB.audio=DB.audio||{};
function find(id){
  var all=(DB.parts||[]).concat(DB.basics||[]);
  for(var i=0;i<all.length;i++){if(all[i].id===id)return all[i]}
  return null;
}
var SETS=[
  ["reactor","part:reactor:","part-reactor-",8],
  ["igbt","part:igbt:","part-igbt-",10],
  ["pipes","basic:pipes:","basic-pipes-",9]
];
SETS.forEach(function(s){
  var p=find(s[0]);
  if(!p)return;
  (p.secs||[]).forEach(function(sec,i){
    if(i>=s[3])return;
    var nn=("0"+(i+1)).slice(-2);
    var k=s[1]+nn;
    DB.audio[k]="./"+s[2]+nn+".mp3?v=1";
    sec.audio=k;
  });
});
})();
