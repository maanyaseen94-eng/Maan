/* البيانات الافتراضية — تُستخدم إذا ما كو بيانات بقاعدة البيانات، وتُرفع منها أول مرة عبر لوحة التحكم */
/* =================================================================
   ١) البيانات — عدّل هنا فقط. كل نص له نسخة عربية (ar) وإنكليزية (en)
   الأرقام بالتريليون دينار عراقي
   ================================================================= */
var SITE = {
  logo: "logo.png",               // ضع رابط صورة الشعار هنا، مثلاً "logo.png"
  social: {facebook:"#", x:"#", telegram:"#", youtube:"#"},
  contact: [
    {k:{ar:"العنوان",en:"Address"}, v:{ar:"بغداد — مجلس النواب العراقي",en:"Baghdad — Council of Representatives"}},
    {k:{ar:"الهاتف",en:"Phone"}, v:{ar:"07XX XXX XXXX",en:"07XX XXX XXXX"}},
    {k:{ar:"البريد",en:"Email"}, v:{ar:"info@example.iq",en:"info@example.iq"}},
    {k:{ar:"الدوام",en:"Hours"}, v:{ar:"الأحد – الخميس، 8 ص – 2 م",en:"Sun – Thu, 8 AM – 2 PM"}}
  ]
};

var BUDGETS = [
  { year:"2023", status:"law",
    revenue:[ {k:{ar:"الإيرادات النفطية",en:"Oil revenues"},v:117.00}, {k:{ar:"الإيرادات غير النفطية",en:"Non-oil revenues"},v:17.55} ],
    expense:[ {k:{ar:"رواتب الموظفين",en:"Employee salaries"},v:59.00}, {k:{ar:"نفقات تشغيلية أخرى",en:"Other operating"},v:74.22}, {k:{ar:"الاستثمارية وباقي الأبواب",en:"Investment & other"},v:65.69} ],
    deficit:64.36,
    note:{ar:"أُقرّت ضمن قانون الموازنة الثلاثية رقم 13 لسنة 2023 (تصويت 12 حزيران 2023).",en:"Approved under the three-year Budget Law No. 13 of 2023 (voted 12 June 2023)."},
    src:{ar:"المصدر: قانون الموازنة رقم 13 لسنة 2023 — إجمالي النفقات 198.91، الإيرادات 134.55، النفقات التشغيلية 133.22 تريليون دينار.",en:"Source: Budget Law No. 13/2023 — expenditure 198.91, revenue 134.55, operating 133.22 trillion IQD."} },
  { year:"2024", status:"law",
    revenue:[ {k:{ar:"إجمالي الإيرادات (نفطية وغير نفطية)",en:"Total revenues (oil & non-oil)"},v:144.34} ],
    expense:[ {k:{ar:"رواتب الموظفين",en:"Employee salaries"},v:62.00}, {k:{ar:"النفقات الاستثمارية (تقريبي)",en:"Investment (approx.)"},v:55.00}, {k:{ar:"باقي النفقات",en:"Other expenditure"},v:93.94} ],
    deficit:63.60,
    note:{ar:"جداول 2024 صوّت عليها مجلس النواب في 3 حزيران 2024.",en:"2024 tables voted by Parliament on 3 June 2024."},
    src:{ar:"المصدر: أرقام رئيس الوزراء عند إقرار الجداول — النفقات 210.94، الإيرادات 144.34، العجز 63.60 تريليون دينار. تفصيل النفقات تقريبي ويُستكمل من الجداول الرسمية.",en:"Source: PM figures at approval — expenditure 210.94, revenue 144.34, deficit 63.60 trillion IQD. Breakdown approximate."} },
  { year:"2025", status:"noTables",
    revenue:[], expense:[], deficit:null,
    note:{ar:"لم تُرسل جداول 2025 إلى مجلس النواب، وجرى الصرف وفق إطار القانون رقم 13 لسنة 2023. راجع قسم «التنفيذ الفعلي».",en:"2025 tables were never submitted; spending followed the Law No. 13/2023 framework. See “Actual execution”."},
    src:{ar:"",en:""} },
  { year:"2026", status:"none",
    revenue:[], expense:[], deficit:null,
    note:{ar:"لم تُقرّ موازنة 2026 بسبب تأخر تشكيل الحكومة، واتجه العمل نحو موازنة 2027.",en:"No 2026 budget was approved due to delayed government formation; work moved to the 2027 budget."},
    src:{ar:"",en:""} },
  { year:"2027", status:"est",
    revenue:[ {k:{ar:"الإيرادات المقدّرة",en:"Estimated revenues"},v:167.00} ],
    expense:[ {k:{ar:"إجمالي النفقات المقدّرة",en:"Estimated expenditure"},v:217.00} ],
    deficit:50.00,
    note:{ar:"تقديرات أولية أعلنتها اللجنة المالية في تشرين الأول 2026 — ليست أرقاماً نهائية.",en:"Preliminary estimates announced by the Finance Committee in October 2026 — not final."},
    src:{ar:"المصدر: اللجنة المالية النيابية — النفقات نحو 217 والعجز نحو 50 تريليون دينار؛ الإيرادات محسوبة بالفرق.",en:"Source: Parliamentary Finance Committee — ~217 expenditure, ~50 deficit; revenue derived."} }
];

var EXECUTION = {
  // 2025 لغاية أيلول — تريليون دينار
  exp:108.9, rev:91.2,
  oil5:41.9, nonoil5:4.2
};

var ASSUME = [
  {k:{ar:"سعر برميل النفط المعتمد",en:"Oil price assumed"},v:"$70"},
  {k:{ar:"معدل التصدير اليومي",en:"Daily exports"},v:{ar:"3.5 مليون برميل",en:"3.5 mbpd"}},
  {k:{ar:"منها من إقليم كردستان",en:"Of which Kurdistan Region"},v:{ar:"400 ألف برميل",en:"400k bpd"}},
  {k:{ar:"سعر الصرف المعتمد",en:"Exchange rate"},v:{ar:"1300 دينار/دولار",en:"1,300 IQD/USD"}},
  {k:{ar:"حصة إقليم كردستان",en:"Kurdistan share"},v:"12.67%"}
];

var TICKER = [
  {ar:"اللجنة المالية: موازنة 2027 تُقدَّر بنحو 217 تريليون دينار وعجز بنحو 50 تريليون",en:"Finance Committee: 2027 budget estimated at ~217 trillion IQD with ~50 trillion deficit"},
  {ar:"أضف هنا أهم الأخبار العاجلة للجنة",en:"Add the committee's breaking news here"}
];

var TASKS = [
  {ar:"دراسة مشروع قانون الموازنة الاتحادية وتقديم التوصيات بشأنه.",en:"Review the federal budget bill and issue recommendations."},
  {ar:"مراجعة الحسابات الختامية وتقارير ديوان الرقابة المالية.",en:"Review final accounts and Federal Board of Supreme Audit reports."},
  {ar:"متابعة تنفيذ الموازنة والإنفاق والإيرادات.",en:"Monitor budget execution, spending and revenues."},
  {ar:"مراقبة السياسة النقدية والمصارف والدين العام.",en:"Oversee monetary policy, banks and public debt."},
  {ar:"اقتراح ومراجعة القوانين المالية والضريبية والكمركية.",en:"Propose and review fiscal, tax and customs laws."}
];

var STEPS = [
  {i:"📋",t:{ar:"الإعداد",en:"Preparation"},p:{ar:"وزارتا المالية والتخطيط تعدّان المشروع",en:"Finance & Planning ministries draft it"}},
  {i:"🏛️",t:{ar:"مجلس الوزراء",en:"Cabinet"},p:{ar:"المصادقة وإحالته إلى البرلمان",en:"Approves and sends to Parliament"}},
  {i:"🔍",t:{ar:"اللجنة المالية",en:"Finance Committee"},p:{ar:"الدراسة والاستضافات والتقرير",en:"Study, hearings and report"}},
  {i:"🗳️",t:{ar:"التصويت",en:"Vote"},p:{ar:"قراءتان ثم التصويت في المجلس",en:"Two readings then plenary vote"}},
  {i:"✍️",t:{ar:"المصادقة والنشر",en:"Ratify & publish"},p:{ar:"رئاسة الجمهورية والوقائع العراقية",en:"Presidency & Official Gazette"}},
  {i:"📈",t:{ar:"التنفيذ والرقابة",en:"Execution & oversight"},p:{ar:"المتابعة ثم الحسابات الختامية",en:"Monitoring then final accounts"}}
];

var TIMELINE = [
  {d:"2023-03-13",t:{ar:"مجلس الوزراء يقر مشروع الموازنة الثلاثية",en:"Cabinet approves the three-year budget bill"},p:{ar:"للسنوات 2023–2024–2025.",en:"Covering 2023–2024–2025."}},
  {d:"2023-06-12",t:{ar:"مجلس النواب يصوّت على قانون الموازنة",en:"Parliament passes the Budget Law"},p:{ar:"بإجمالي 198.9 تريليون دينار — الأكبر في تاريخ العراق.",en:"198.9 trillion IQD — the largest in Iraq's history."}},
  {d:"2024-06-03",t:{ar:"التصويت على جداول موازنة 2024",en:"2024 budget tables approved"},p:{ar:"نفقات بنحو 211 تريليون دينار.",en:"Expenditure of ~211 trillion IQD."}},
  {d:"2025-02-01",t:{ar:"التعديل الأول لقانون الموازنة",en:"First amendment to the Budget Law"},p:{ar:"إقرار التعديل الأول للقانون رقم 13 لسنة 2023.",en:"First amendment to Law No. 13/2023 passed."}},
  {d:"2025-12-01",t:{ar:"انتهاء 2025 دون جداول",en:"2025 ends without tables"},p:{ar:"الصرف وفق إطار الموازنة الثلاثية.",en:"Spending under the three-year framework."}},
  {d:"2026-10-07",t:{ar:"تقديرات أولية لموازنة 2027",en:"Preliminary 2027 estimates"},p:{ar:"نحو 217 تريليون دينار وعجز نحو 50 تريليون.",en:"~217 trillion IQD, ~50 trillion deficit."}}
];

var FINAL_ACCOUNTS = [
  {y:"2021",s:{ar:"تُضاف حالته",en:"Status TBD"}},
  {y:"2022",s:{ar:"تُضاف حالته",en:"Status TBD"}},
  {y:"2023",s:{ar:"تُضاف حالته",en:"Status TBD"}},
  {y:"2024",s:{ar:"تُضاف حالته",en:"Status TBD"}}
];

var LAWS = [
  {t:{ar:"قانون الموازنة العامة الاتحادية للسنوات المالية 2023–2024–2025",en:"Federal General Budget Law for FY 2023–2024–2025"},n:"13",y:"2023",c:"budget",st:"in"},
  {t:{ar:"التعديل الأول لقانون الموازنة العامة الاتحادية",en:"First Amendment to the Federal Budget Law"},n:"—",y:"2025",c:"budget",st:"in"},
  {t:{ar:"قانون الإدارة المالية الاتحادية",en:"Federal Financial Management Law"},n:"6",y:"2019",c:"fin",st:"in"},
  {t:{ar:"قانون ديوان الرقابة المالية الاتحادي",en:"Federal Board of Supreme Audit Law"},n:"31",y:"2011",c:"audit",st:"in"},
  {t:{ar:"قانون البنك المركزي العراقي",en:"Central Bank of Iraq Law"},n:"56",y:"2004",c:"bank",st:"in"},
  {t:{ar:"قانون ضريبة الدخل",en:"Income Tax Law"},n:"113",y:"1982",c:"tax",st:"in"},
  {t:{ar:"قانون الكمارك",en:"Customs Law"},n:"23",y:"1984",c:"customs",st:"in"},
  {t:{ar:"قانون الدعم الطارئ للأمن الغذائي والتنمية",en:"Emergency Support for Food Security and Development Law"},n:"2",y:"2022",c:"budget",st:"in"},
  {t:{ar:"مقترح قانون الاقتراض والمنح والإعانات",en:"Draft Borrowing, Grants and Subsidies Law"},n:"—",y:"2026",c:"budget",st:"draft"}
];
var LAW_CATS = {budget:{ar:"الموازنة",en:"Budget"},fin:{ar:"الإدارة المالية",en:"Financial management"},audit:{ar:"الرقابة",en:"Audit"},bank:{ar:"المصارف والنقد",en:"Banking & monetary"},tax:{ar:"الضرائب",en:"Tax"},customs:{ar:"الكمارك",en:"Customs"}};

var ACTIVITIES = [
  {d:"2026-12-15",i:"🏛️",img:"",t:{ar:"عنوان النشاط يُكتب هنا",en:"Activity title here"},p:{ar:"وصف مختصر للنشاط أو الاجتماع أو الاستضافة.",en:"Short description of the activity, meeting or hearing."}},
  {d:"2026-12-08",i:"📊",img:"",t:{ar:"عنوان النشاط يُكتب هنا",en:"Activity title here"},p:{ar:"وصف مختصر للنشاط.",en:"Short description."}},
  {d:"2026-11-30",i:"📝",img:"",t:{ar:"عنوان النشاط يُكتب هنا",en:"Activity title here"},p:{ar:"وصف مختصر للنشاط.",en:"Short description."}}
];
var STATEMENTS = [
  {d:"2026-12-17",t:{ar:"نص التصريح يُكتب هنا.",en:"Statement text here."}},
  {d:"2026-12-10",t:{ar:"نص التصريح يُكتب هنا.",en:"Statement text here."}},
  {d:"2026-12-02",t:{ar:"نص التصريح يُكتب هنا.",en:"Statement text here."}}
];
var MEMBERS = [
  {n:{ar:"الاسم",en:"Name"}, rank:"chair", img:"", order:1},
  {n:{ar:"الاسم",en:"Name"}, rank:"first", img:"", order:2},
  {n:{ar:"الاسم",en:"Name"}, rank:"second", img:"", order:3},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:4},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:5},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:6},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:7},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:8},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:9},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:10},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:11},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:12},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:13},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:14},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:15},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:16},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:17},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:18},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:19},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:20},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:21},
  {n:{ar:"الاسم",en:"Name"}, rank:"member", img:"", order:22}
];
var DOCS = [
  {c:"budget",t:{ar:"قانون الموازنة رقم 13 لسنة 2023 — النص الكامل",en:"Budget Law No. 13/2023 — full text"},u:"#"},
  {c:"budget",t:{ar:"جداول موازنة 2024",en:"2024 budget tables"},u:"#"},
  {c:"final",t:{ar:"الحسابات الختامية",en:"Final accounts"},u:"#"},
  {c:"reports",t:{ar:"تقرير اللجنة بشأن مشروع الموازنة",en:"Committee report on the budget bill"},u:"#"},
  {c:"reports",t:{ar:"التقرير نصف السنوي لتنفيذ الموازنة",en:"Mid-year budget execution report"},u:"#"},
  {c:"bulletins",t:{ar:"النشرة الشهرية للإيرادات والنفقات",en:"Monthly revenue & expenditure bulletin"},u:"#"}
];
var DOC_CATS = {all:{ar:"الكل",en:"All"},budget:{ar:"الموازنة",en:"Budget"},final:{ar:"الحسابات الختامية",en:"Final accounts"},reports:{ar:"تقارير اللجنة",en:"Committee reports"},bulletins:{ar:"النشرات",en:"Bulletins"}};
var FAQ = [
  {q:{ar:"ما هي الموازنة العامة الاتحادية؟",en:"What is the federal general budget?"},a:{ar:"الخطة المالية للدولة التي تحدد الإيرادات المتوقعة والنفقات المخططة، ويقرّها مجلس النواب بقانون.",en:"The state's financial plan setting expected revenues and planned spending, enacted by Parliament as a law."}},
  {q:{ar:"لماذا كانت الموازنة ثلاثية (2023–2025)؟",en:"Why was the budget three-year (2023–2025)?"},a:{ar:"لضمان الاستقرار المالي وتمويل المشاريع لعدة سنوات، على أن تُرسل الحكومة جداول معدّلة لكل سنة.",en:"To support fiscal stability and multi-year projects, with the government sending revised tables each year."}},
  {q:{ar:"ما الفرق بين النفقات التشغيلية والاستثمارية؟",en:"Operating vs. investment spending?"},a:{ar:"التشغيلية تشمل الرواتب والخدمات، والاستثمارية تخص المشاريع والبنى التحتية.",en:"Operating covers salaries and services; investment covers projects and infrastructure."}},
  {q:{ar:"ما هي الحسابات الختامية؟",en:"What are final accounts?"},a:{ar:"بيان بما صُرف وحُصّل فعلياً خلال السنة، يدققه ديوان الرقابة المالية ويُعرض على المجلس.",en:"A statement of actual spending and collection, audited by the Board of Supreme Audit and presented to Parliament."}},
  {q:{ar:"كيف أقدّم مقترحاً أو شكوى؟",en:"How do I submit a proposal or complaint?"},a:{ar:"عبر نموذج «تواصل معنا» أو البريد الرسمي للجنة.",en:"Via the Contact form or the committee's official email."}}
];

