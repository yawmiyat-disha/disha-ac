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

/* 3) صورة توضيحية لصفحة الأوفرلود: القطعة مقفولة على طرف الكومون C */
(function(){
var DB=window.DB;if(!DB||!DB.parts)return;
var p=DB.parts.filter(function(x){return x.id==="overload"})[0];
if(!p||(p.imgs||[]).length)return;
p.imgs=[{
 f:"./overload-term.png",
 cap:"الأوفرلود مقفول على طرف الكومون C: الفاز بيدخل القطعة، ومنها على طرف C، و S و R رايحين على الكباستر.",
 look:"بص على الترتيب: القطعة في طريق الفاز قبل ما توصل للطرف C. يعني لما تفصل، الكهربا بتقطع عن الكومبريسور كله، مش عن سلك واحد.",
 cred:"رسم توضيحي من إعداد التطبيق — أسماء الأطراف C و S و R من مانوال دايكين ESIE18-14 §3.2.1، والتوصيل زي ما هو في الوحدات الأحادية اللي فيها الحماية على الطرف المشترك."
}];
})();

/* 4) رسمة مقطعية مبسطة للكومبريسور: القطع جواه وإزاي بتشتغل */
(function(){
var DB=window.DB;if(!DB||!DB.parts)return;
var p=DB.parts.filter(function(x){return x.id==="compressor"})[0];
if(!p||(p.imgs||[]).length)return;
p.imgs=[{
 f:"./comp-cutaway.png",
 cap:"رسم مبسّط لجوه الكومبريسور: أطراف C و S و R على الغطا، والموتور، وعمود الكرنك، والبستم والأسطوانة، وماسورة السحب وماسورة الطرد، والزيت في القاع.",
 look:"بص على الترتيب من فوق لتحت: الكهربا داخلة من الأطراف على الموتور، الموتور بيلف الكرنك، الكرنك بيدفع البستم، والبستم بيضغط البخار اللي دخل من السحب وطلع من الطرد.",
 cred:"رسم توضيحي من إعداد التطبيق. ترتيب القطع الداخلي بيختلف من موديل لموديل، والرسم للشرح مش مقطعية بمقاسات."
}];
})();
