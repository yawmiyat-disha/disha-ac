/* تعليق صوتي لصفحة الكونتاكتور — متوقف لحد ما ملفات الصوت تترفع فعلاً
   (زر بيشاور على ملف مش موجود بيرجع يقرا الصفحة بصوت، وده مش مسموح) */
(function(){
var DB=window.DB;if(!DB)return;
var p=(DB.parts||[]).filter(function(x){return x.id==="contactor"})[0];
if(!p)return;
(p.secs||[]).forEach(function(s){ if(s.audio&&s.audio.indexOf("part:contactor:")===0)s.audio=null; });
})();
