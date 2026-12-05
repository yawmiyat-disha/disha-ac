/* تسجيل القسم 13 الجديد (100.2 ثانية) على قسم المصادر المقسوم تلاتة */
(function(){
var DB=window.DB;if(!DB)return;
DB.audio=DB.audio||{};
DB.audio["part:compressor:13"]="./part-compressor-13.mp3?v=2";
var p=(DB.parts||[]).filter(function(x){return x.id==="compressor"})[0];
if(!p)return;
(p.secs||[]).forEach(function(s){
  if(s.h&&s.h.indexOf("مقسوم تلاتة")>=0)s.audio="part:compressor:13";
});
})();
