var DB = window.DB = window.DB || {};
DB.basics = (DB.basics||[]).concat([
 {id:"plate", n:"اقرا الاسم بلاطة صح",
  body:["الاسم بلاطة على الوحدة الخارجية فيها أهم معلومات: الموديل، السيريال، نوع الفريون، كمية الشحن من المصنع (بالجرام أو الكيلو)، الفولت والتيار، وأحيانًا ضغوط التشغيل.",
   "قبل أي شغل: صوّر البلاطة. هتحتاجها في طلب قطعة غيار، وفي تحديد كمية الفريون الصح، وفي إثبات حالة الوحدة للعميل.",
   "لو البلاطة مش مقروءة: دور على الموديل على البوردة أو على الكمبروسر، والكتالوج هيديك السعة من رقم الموديل."]},
 {id:"tools", n:"أدوات لازم تكون معاك",
  body:["مانيفولد (جيج) بمجموعة خراطيم، وطلمبة فاكيوم، وميزان شحن لو بتشحن بالوزن.",
   "كلامب ميتر للتيار، ومقياس فولت، وميجا للعزل، ومقياس كاباستنس للكباستورات.",
   "ترمومتر بكابل أو كلامب حرارة للمواسير، وكاشف تسريب، ورغوة كشف تسريب.",
   "مفاتيح وأطقم فك، ونيتروجين ومنظم ضغط للحام والتجربة، وطقم لحام."]}
]);
DB.sources = [
 {n:"دايكن — أكواد الأعطال الرسمية (SM-TS3)", u:"https://www.daikin.com/products/ac/services/error_codes", d:"جدول الأكواد لسبليت وسكاي إير وVRV والشيلر."},
 {n:"سامسونج — دليل خدمة DVM S", u:"https://mir-klimata.info/wp-content/uploads/2022/11/DVM-S_FXV_SVC.pdf", d:"أكواد E-1xx لحد E-500 وتشخيصها."},
 {n:"إل جي — دليل خدمة Multi V 5", u:"https://media.us.lg.com/m/2c812e38277ba4c2/original/SM_MULTI-V-5-Outdoor-Unit-Service-Manual_06_21_24-pdf.pdf", d:"جداول الأكواد من صفحة 126 لـ 216."},
 {n:"توشيبا — مرجع أكواد SMMS-i", u:"https://www.toshiba-aircon.com.sg/catalogues/SMMSi%20Error%20Code%20Quick%20Reference.pdf", d:"أكواد E/F/H/L/P."},
 {n:"ميتسوبيشي — أكواد City Multi", u:"https://www.mitsubishielectric.com.sg/getmedia/f972a7c3-b07e-4c11-89a5-f8b3ad1c7659/CityMultiErrorCode_V4.pdf", d:"أكواد 4 خانات مع خطوات الفحص."},
 {n:"جري — دليل خدمة GMV5", u:"https://www.greecommercial.com/assets/our-products/gmv5-heat-pump-208-230v/documents/gmv5-heat-pump-208-230v-service-manual.pdf", d:"جدول أكواد GMV5 (فصل 4)."},
 {n:"ميديا — أكواد VRF", u:"https://www.midea.com.ua/sites/default/files/downloadables-documents/pdf/error-codes-vrf-atom-series-2021.pdf", d:"أكواد الوحدات الداخلية."}
];
