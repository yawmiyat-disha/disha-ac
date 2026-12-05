var DB = window.DB = window.DB || {};
DB.models = [
 {id:"daikin", n:"دايكن", body:[
  "دايكن بتقسم الاسم لمجموعتين: الوحدة الداخلية بتبدأ بـ FT (حائطي) وFX (كاسيت/دكت/أرضي)، والوحدة الخارجية بتبدأ بـ RX للسبليت وRXY لأنظمة VRV.",
  "الرقم في اسم السبليت هو السعة بالكيلووات × 10. مثال موثّق من كتالوج دايكن: FTXS35K سعته الاسمية 3.50 كيلووات، وFTXS50K سعته 5.00 كيلووات. يعني FTXS25 = 2.5 كيلو، وFTXS71 = 7.1 كيلو.",
  "الحروف اللي بعد الرقم (K، G، L...) بتعبر عن جيل الموديل، وده اللي بيفرق في قطع الغيار. لازم تكتبه كامل لما تطلب قطعة."
 ], ex:"FTXS35K + RXS35K = سبليت 3.5 كيلو (حوالي 12 ألف وحدة)"},
 {id:"samsung", n:"سامسونج", body:[
  "موديلات سامسونج بتبدأ بـ AM أو AN، وبعدها 3 أرقام هي السعة بالكيلووات × 10، وبعدها حروف السلسلة ونوع الوحدة.",
  "أمثلة موثقة من صفحات سامسونج: AM060NNNDEH = 6.0 كيلو، AM093MNQDEH = 9.3 كيلو، AN035JSKLKN = 3.5 كيلو، AN100JSKLKN = 10 كيلو، وAM220FXVAGH من سلسلة DVM S بسعة 22 كيلو.",
  "حروف السلسلة مهمة: FXVAGH للوحدات الخارجية DVM S، وNNN/NMQ للكاسيت، وJSK للسبليت. نفس السعة بتتكرر في أكتر من سلسلة، فالفرق في الحروف."
 ], ex:"AM072FXVAGH = خارجية DVM S سعة 7.2 كيلو"},
 {id:"general", n:"قاعدة عامة لأي ماركة", body:[
  "أي اسم موديل بيتقسم لكذا جزء: عائلة المنتج (حرفين أو تلاتة)، السعة (رقم)، نوع الوحدة (داخلي/خارجي)، الجيل، والتغذية (220 أو 380).",
  "السعة بتتكتب بواحدة من تلات: كيلووات ×10 (35 = 3.5 كيلو)، أو BTU بالألف (12 = 12 ألف وحدة)، أو حصان (HP) في الأنظمة الكبيرة.",
  "أضمن حاجة: الاسم بلاطة على الوحدة نفسها. الكتالوج بيدي الجدول الكامل، والاسم بلاطة بيدي الموديل بالظبط اللي راكب قدامك."
 ], ex:""}
];
DB.catalogs = [
 {b:"دايكن", n:"كتالوج سبليت وسكاي إير", u:"https://www.daikin.eu/content/dam/document-library/catalogues/Split_Sky%20Air%20Product%20PortfolioECPEN14-121_Catalogues_English.pdf", t:"PDF", note:"سعات واستهلاك وأبعاد لكل موديلات السبليت."},
 {b:"دايكن", n:"صفحة المنتجات الرسمية", u:"https://www.daikin.com/products/ac/", t:"صفحة", note:"مدخل لكل العائلات والكتالوجات."},
 {b:"سامسونج", n:"صفحة DVM S الرسمية", u:"https://www.samsung.com/levant/business/system-air-conditioners/vrf-dvm/ac-dvm-amxxxfxvagh-am220fxvagh-tk/", t:"صفحة", note:"موديلات وسعات نظام DVM S."},
 {b:"إل جي", n:"دليل صيانة Multi V 5", u:"https://media.us.lg.com/m/2c812e38277ba4c2/original/SM_MULTI-V-5-Outdoor-Unit-Service-Manual_06_21_24-pdf.pdf", t:"PDF", note:"مرجع فني كامل: أكواد وتشخيص وقيم حساسات."},
 {b:"توشيبا", n:"كتالوج SMMS-7 VRF", u:"https://www.toshiba-aircon.com.sg/catalogues/Toshiba%20SMMS-7%20VRF%20Catalogue.pdf", t:"PDF", note:"موديلات VRF والسعات."},
 {b:"توشيبا", n:"مكتبة الكتالوجات والمانيوال", u:"https://www.toshiba-aircon.co.uk/en/manuals-and-downloads/emea-catalogues.html", t:"صفحة", note:"كل كتالوجات توشيبا للتحميل."},
 {b:"ميتسوبيشي", n:"صفحة City Multi VRF", u:"https://www.mitsubishielectric.com/en/contact/variable-refrigerant-flow/", t:"صفحة", note:"مدخل أنظمة City Multi."},
 {b:"جري", n:"دليل خدمة GMV5", u:"https://www.greecommercial.com/assets/our-products/gmv5-heat-pump-208-230v/documents/gmv5-heat-pump-208-230v-service-manual.pdf", t:"PDF", note:"أكواد الأعطال وطرق التشخيص."},
 {b:"ميديا", n:"صفحة VRF الرسمية", u:"https://hvac.midea.com/products/vrf_r454b_outdoor/799907904254021.shtml", t:"صفحة", note:"موديلات VRF الجديدة."}
];
