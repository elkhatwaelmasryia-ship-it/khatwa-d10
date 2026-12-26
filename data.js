/* ============================================================
   الخطوة أكاديمي — بيانات تجريبية (Demo data)
   لا يوجد باك اند ولا دفع حقيقي — كل الأرقام والأسماء للعرض.
   ============================================================ */
window.DATA = (function () {

  const academy = {
    name: "الخطوة أكاديمي",
    latin: "AL-KHOTWA ACADEMY",
    tagline: "كل خطوة بتبني مستقبلك",
    line: "منصة تعليمية",
    phone: "0100 123 4567",
    support: "0100 765 4321",
    email: "support@alkhotwa-academy.com",
    address: "الجيزة — الدقي، شارع التحرير",
    hours: "السبت للخميس · ٩ ص — ٧ م"
  };

  /* ---------------- instructors ---------------- */
  const teachers = [
    { id: "t1", name: "أ. كريم عبد الله", en: "Kareem Abdallah", mono: "ك ع",
      title: "مدرس فيزياء — الثانوية العامة", en_title: "Physics instructor", subject: "الفيزياء",
      bio: "١٤ سنة في تدريس الفيزياء لتالتة ثانوي، وصاحب أعلى نسبة تحسّن في نتائج الطلاب آخر ٣ سنين. بيفكّ المسألة من الرسم قبل القانون.",
      rating: 4.9, students: 2360, courses: 2, verified: true, years: 14, cat: "secondary" },
    { id: "t2", name: "د. منى السيد", en: "Dr. Mona El-Sayed", mono: "م س",
      title: "استشاري تمريض إكلينيكي", en_title: "Clinical nursing consultant", subject: "التشريح والتمريض",
      bio: "دكتوراه التمريض الباطني، ١٢ سنة تدريس جامعي وإشراف على تدريب المستشفيات. بتبسّط التشريح بسيناريوهات من أرض المستشفى.",
      rating: 4.9, students: 1840, courses: 2, verified: true, years: 12, cat: "health" },
    { id: "t3", name: "د. هبة مصطفى", en: "Dr. Heba Mostafa", mono: "ه م",
      title: "مدرسة كيمياء عضوية", en_title: "Organic chemistry", subject: "الكيمياء",
      bio: "ماجستير كيمياء عضوية، متخصصة في تبسيط التفاعلات بالرسوم الذهنية والمراجعات المكثفة قبل الامتحان.",
      rating: 4.7, students: 940, courses: 1, verified: true, years: 8, cat: "secondary" },
    { id: "t4", name: "م. أحمد فتحي", en: "Ahmed Fathy", mono: "أ ف",
      title: "مهندس برمجيات أول", en_title: "Senior software engineer", subject: "البرمجة",
      bio: "بكالوريوس حاسبات ومعلومات، ٩ سنين تطوير ويب. بيدرّس البرمجة من الصفر بمشاريع عملية تخلصها بشغل حقيقي.",
      rating: 4.8, students: 1120, courses: 2, verified: true, years: 9, cat: "code" },
    { id: "t5", name: "أ. سارة منصور", en: "Sara Mansour", mono: "س م",
      title: "مدربة لغة إنجليزية — محادثة", en_title: "English conversation", subject: "اللغات",
      bio: "شهادة CELTA وخبرة ٧ سنين في تدريب المحادثة. الحصة كلها كلام إنجليزي من أول دقيقة.",
      rating: 4.8, students: 630, courses: 1, verified: true, years: 7, cat: "lang" },
    { id: "t6", name: "أ. محمود الشريف", en: "Mahmoud El-Sherif", mono: "م ش",
      title: "مدرس رياضيات — تفاضل وتكامل", en_title: "Mathematics", subject: "الرياضيات",
      bio: "١١ سنة في تدريس الرياضيات للثانوية، وبيركّز على الفهم قبل الحفظ — كل قاعدة بتتطلع من مسألة.",
      rating: 4.6, students: 810, courses: 1, verified: false, years: 11, cat: "secondary" }
  ];

  /* ---------------- courses ---------------- */
  const courses = [
    {
      id: "c1", title: "الفيزياء — الكهربية الحديثة", en: "Physics — Modern Electricity",
      sub: "تالتة ثانوي · الفصل الثالث", teacher: "t1", cat: "secondary", catLabel: "ثانوي", cover: "physics",
      price: 320, oldPrice: 420, lessons: 18, hours: 11, level: "متقدم", rating: 4.9, ratings: 412,
      free: false, bestseller: true,
      desc: "من شحنة النقطة لحد دوائر التيار المتردد — كل قانون بيتطلع من تجربة، وكل باب وراه مسائل محلولة بنفس طريقة الامتحان.",
      chapters: [
        { t: "الشحنة والمجال الكهربي", lessons: [
          { id: "l1", t: "قانون كولوم والتوزيعات", d: "14:20" },
          { id: "l2", t: "المجال الكهربي وخطوطه", d: "18:05" },
          { id: "l3", t: "الجهد وفرق الجهد", d: "16:40" }
        ]},
        { t: "المكثفات والتيار المستمر", lessons: [
          { id: "l4", t: "سعة المكثف وتوصيله", d: "19:30" },
          { id: "l5", t: "قانون أوم والمقاومة النوعية", d: "15:10" },
          { id: "l6", t: "دوائر كيرشوف", d: "21:15" }
        ]},
        { t: "التيار المتردد", lessons: [
          { id: "l7", t: "الممانعة والحث", d: "17:50" },
          { id: "l8", t: "دائرة RLC في الرنين", d: "22:40" }
        ]}
      ]
    },
    {
      id: "c2", title: "تشريح ووظائف أعضاء", en: "Anatomy & Physiology",
      sub: "تمريض · الترم الأول", teacher: "t2", cat: "health", catLabel: "صحة", cover: "nursing",
      price: 260, oldPrice: 340, lessons: 24, hours: 13, level: "مبتدئ", rating: 4.9, ratings: 318,
      free: false, bestseller: true,
      desc: "مسار كامل من الخلية للجهاز: كل عضو بشرح وظيفته وعلاقته باللي جنبه، وبعد كل باب سيناريو حالة حقيقية.",
      chapters: [
        { t: "مدخل وأساسيات", lessons: [
          { id: "l1", t: "مستويات تنظيم الجسم", d: "12:10" },
          { id: "l2", t: "الغشاء الخلوي والانتشار", d: "15:35" }
        ]},
        { t: "الجهاز الدوري", lessons: [
          { id: "l3", t: "القلب: الغرف والصمامات", d: "20:05" },
          { id: "l4", t: "الدورة الصغرى والكبرى", d: "17:20" },
          { id: "l5", t: "الضغط والنبض عمليًا", d: "14:45" }
        ]},
        { t: "الجهاز التنفسي", lessons: [
          { id: "l6", t: "الحويصلات وتبادل الغازات", d: "16:30" },
          { id: "l7", t: "التنفس الصناعي الأولي", d: "13:05" }
        ]}
      ]
    },
    {
      id: "c3", title: "كيمياء عضوية — المراجعة الكبرى", en: "Organic Chemistry — Final Review",
      sub: "تالتة ثانوي · مراجعة نهائية", teacher: "t3", cat: "secondary", catLabel: "ثانوي", cover: "chemistry",
      price: 300, oldPrice: 380, lessons: 16, hours: 9, level: "متقدم", rating: 4.7, ratings: 286,
      free: false, bestseller: false,
      desc: "كل تفاعلات المنهج في خرايط ذهنية واحدة، مع بنك أسئلة على كل مجموعة وظيفية وطريقة الحفظ اللي بتثبت.",
      chapters: [
        { t: "الهيدروكربونات", lessons: [
          { id: "l1", t: "الألكانات والألكينات", d: "18:15" },
          { id: "l2", t: "البنزين وعطرية الحلقة", d: "16:40" }
        ]},
        { t: "الكحولات والأحماض", lessons: [
          { id: "l3", t: "الأكسدة والاختزال", d: "19:50" },
          { id: "l4", t: "الأسترة والتحلل المائي", d: "15:25" }
        ]}
      ]
    },
    {
      id: "c4", title: "البرمجة من الصفر — JavaScript", en: "Programming from Zero — JavaScript",
      sub: "مسار كامل · مشاريع عملية", teacher: "t4", cat: "code", catLabel: "برمجة", cover: "code",
      price: 450, oldPrice: 600, lessons: 32, hours: 21, level: "مبتدئ", rating: 4.8, ratings: 502,
      free: false, bestseller: true,
      desc: "من أول console.log لحد تطبيق شغّال على النت — شرح بالمشروع، وكل باب وراه تكليف بتراجعه معاك.",
      chapters: [
        { t: "الأساسيات", lessons: [
          { id: "l1", t: "المتغيرات والأنواع", d: "13:30" },
          { id: "l2", t: "الشروط والحلقات", d: "17:45" },
          { id: "l3", t: "الدوال والنطاق", d: "19:10" }
        ]},
        { t: "المتصفح والـ DOM", lessons: [
          { id: "l4", t: "اختيار العناصر وتعديلها", d: "21:20" },
          { id: "l5", t: "الأحداث والفورم", d: "18:00" }
        ]},
        { t: "مشروع نهائي", lessons: [
          { id: "l6", t: "بناء تطبيق مهام كامل", d: "34:15" }
        ]}
      ]
    },
    {
      id: "c5", title: "الميكانيكا وحركة الأجسام", en: "Mechanics & Motion",
      sub: "تالتة ثانوي · الفصل الأول", teacher: "t1", cat: "secondary", catLabel: "ثانوي", cover: "physics",
      price: 280, oldPrice: 0, lessons: 14, hours: 8, level: "متوسط", rating: 4.8, ratings: 208,
      free: false, bestseller: false,
      desc: "الحركة في خط مستقيم، القذف، وقوانين نيوتن — بمسائل بتتدرج من السهل للامتحان من غير قفزات.",
      chapters: [
        { t: "الحركة في خط مستقيم", lessons: [
          { id: "l1", t: "الإزاحة والسرعة والعجلة", d: "16:20" },
          { id: "l2", t: "معادلات الحركة الثلاث", d: "14:55" }
        ]},
        { t: "قوانين نيوتن", lessons: [
          { id: "l3", t: "القانون الثاني والاحتكاك", d: "18:40" },
          { id: "l4", t: "الحركة الدائرية", d: "17:05" }
        ]}
      ]
    },
    {
      id: "c6", title: "تشريح الجهاز العصبي", en: "Nervous System Anatomy",
      sub: "تمريض · الترم الثاني", teacher: "t2", cat: "health", catLabel: "صحة", cover: "biology",
      price: 240, oldPrice: 0, lessons: 12, hours: 7, level: "متوسط", rating: 4.8, ratings: 144,
      free: false, bestseller: false,
      desc: "من الخلية العصبية للمخ والحبل الشوكي، مع ربط كل جزء بالفحص العصبي اللي بتعمله في المستشفى.",
      chapters: [
        { t: "الخلية العصبية", lessons: [
          { id: "l1", t: "النيورون والسيالة العصبية", d: "15:15" },
          { id: "l2", t: "المشابك والنواقل", d: "13:40" }
        ]},
        { t: "المخ والأعصاب", lessons: [
          { id: "l3", t: "أقسام المخ ووظائفها", d: "19:30" },
          { id: "l4", t: "الأعصاب القحفية", d: "17:10" }
        ]}
      ]
    },
    {
      id: "c7", title: "محادثة إنجليزية B2", en: "English Conversation B2",
      sub: "مستوى متوسط متقدم · ١٢ جلسة", teacher: "t5", cat: "lang", catLabel: "لغات", cover: "lang",
      price: 380, oldPrice: 460, lessons: 12, hours: 10, level: "متوسط", rating: 4.8, ratings: 196,
      free: false, bestseller: false,
      desc: "جلسات محادثة بمواقف حقيقية — مقابلة شغل، مناقشة، وتقديم نفسك — مع تصحيح فوري للنطق والقواعد.",
      chapters: [
        { t: "Everyday fluency", lessons: [
          { id: "l1", t: "Introducing yourself", d: "12:30" },
          { id: "l2", t: "Small talk that works", d: "14:10" }
        ]},
        { t: "Work & interviews", lessons: [
          { id: "l3", t: "Answering interview questions", d: "16:45" },
          { id: "l4", t: "Presenting an idea", d: "15:20" }
        ]}
      ]
    },
    {
      id: "c8", title: "التفاضل والتكامل — أساس متين", en: "Calculus — Solid Basics",
      sub: "تالتة ثانوي · رياضيات", teacher: "t6", cat: "secondary", catLabel: "ثانوي", cover: "math",
      price: 300, oldPrice: 0, lessons: 20, hours: 12, level: "متقدم", rating: 4.6, ratings: 168,
      free: false, bestseller: false,
      desc: "النهايات، الاشتقاق، والتكامل — كل قاعدة بتتطلع من مسألة، وبعدها تدريب متدرج على أسئلة الامتحان.",
      chapters: [
        { t: "النهايات والاتصال", lessons: [
          { id: "l1", t: "حساب النهايات", d: "17:30" },
          { id: "l2", t: "الاتصال وأنواع الانفصال", d: "13:55" }
        ]},
        { t: "الاشتقاق", lessons: [
          { id: "l3", t: "قواعد الاشتقاق", d: "20:10" },
          { id: "l4", t: "تطبيقات على القيم العظمى", d: "18:25" }
        ]}
      ]
    },
    {
      id: "c9", title: "أساسيات الشبكات", en: "Networking Fundamentals",
      sub: "برمجة وشبكات · مستوى أول", teacher: "t4", cat: "code", catLabel: "برمجة", cover: "network",
      price: 420, oldPrice: 0, lessons: 22, hours: 14, level: "مبتدئ", rating: 4.7, ratings: 132,
      free: false, bestseller: false,
      desc: "إزاي الداتا بتوصل من سيرفر لجهازك: العناوين، الطبقات، والراوتر — بأمثلة عملية على شبكة صغيرة.",
      chapters: [
        { t: "المفاهيم", lessons: [
          { id: "l1", t: "الطبقات وموديل OSI", d: "18:40" },
          { id: "l2", t: "IPv4 والـ Subnet", d: "22:15" }
        ]},
        { t: "التطبيق", lessons: [
          { id: "l3", t: "DNS و DHCP", d: "16:30" },
          { id: "l4", t: "بناء شبكة صغيرة", d: "25:05" }
        ]}
      ]
    },
    {
      id: "c10", title: "مدخل إلى علم التشريح", en: "Intro to Anatomy",
      sub: "درس مفتوح مجاني", teacher: "t2", cat: "health", catLabel: "صحة", cover: "study",
      price: 0, oldPrice: 0, lessons: 3, hours: 2, level: "مبتدئ", rating: 4.7, ratings: 624,
      free: true, bestseller: false,
      desc: "أول ٣ دروس من مسار التشريح مفتوحة مجانًا — مصطحات الحركة والاتجاهات ونظرة سريعة على أجهزة الجسم.",
      chapters: [
        { t: "البداية", lessons: [
          { id: "l1", t: "مصطلحات الحركة والاتجاه", d: "11:40" },
          { id: "l2", t: "أجهزة الجسم في دقيقة", d: "09:20" },
          { id: "l3", t: "إزاي تذاكر تشريح", d: "12:15" }
        ]}
      ]
    }
  ];

  /* ---------------- packages ---------------- */
  const packages = [
    { id: "p1", title: "باقة الثانوية العامة", en: "Secondary bundle", sub: "فيزياء + كيمياء + رياضيات",
      price: 790, oldPrice: 1000, courses: 3, months: 6, hot: true, tag: "الأكثر طلبًا",
      items: ["فيزياء — الكهربية الحديثة", "كيمياء عضوية — المراجعة الكبرى", "التفاضل والتكامل", "بنك أسئلة على كل مادة"] },
    { id: "p2", title: "باقة التمريض", en: "Nursing bundle", sub: "تشريح ووظائف أعضاء + الجهاز العصبي",
      price: 690, oldPrice: 800, courses: 2, months: 6, hot: false, tag: "صحة",
      items: ["تشريح ووظائف أعضاء (كامل)", "تشريح الجهاز العصبي", "سيناريوهات حالات للمراجعة", "شهادة إتمام"] },
    { id: "p3", title: "باقة البرمجة", en: "Programming bundle", sub: "JavaScript + أساسيات الشبكات",
      price: 890, oldPrice: 1100, courses: 2, months: 8, hot: false, tag: "برمجة",
      items: ["البرمجة من الصفر", "أساسيات الشبكات", "مراجعة كود المشاريع", "مشروع تخرج صغير"] },
    { id: "p4", title: "باقة اللغات", en: "Languages bundle", sub: "محادثة إنجليزية B2 + جلسات تدريب",
      price: 590, oldPrice: 700, courses: 1, months: 4, hot: false, tag: "لغات",
      items: ["محادثة إنجليزية B2", "٤ جلسات تدريب فردي", "تقييم مستوى مكتوب", "تسجيلات الجلسات"] }
  ];

  /* ---------------- store ---------------- */
  const products = [
    { id: "s1", title: "كتاب الفيزياء — نسخة ورقية", en: "Physics book", price: 180, kind: "book", note: "٢٨٠ صفحة · ملون" },
    { id: "s2", title: "مذكرة كيمياء عضوية", en: "Organic chem notes", price: 120, kind: "notes", note: "ملخص + بنك أسئلة" },
    { id: "s3", title: "ملخص تشريح مصوّر", en: "Illustrated anatomy", price: 95, kind: "notes", note: "رسومات توضيحية" },
    { id: "s4", title: "بنك أسئلة فيزياء PDF", en: "Physics question bank", price: 150, kind: "file", note: "١٢٠٠ سؤال محلول" },
    { id: "s5", title: "تيشيرت الأكاديمية", en: "Academy t-shirt", price: 250, kind: "merch", note: "قطن · مقاسات S–XXL" },
    { id: "s6", title: "حاسبة علمية", en: "Scientific calculator", price: 320, kind: "tool", note: "معتمدة للامتحان" }
  ];

  /* ---------------- notifications ---------------- */
  const notifs = [
    { id: "n1", icon: "play", title: "الدرس التالي جاهز", body: "«دوائر كيرشوف» في كورس الفيزياء — الكهربية الحديثة اتضاف النهاردة.", at: "من ساعتين", unread: true, href: "#/lesson/c1/l6" },
    { id: "n2", icon: "tag", title: "خصم ٢٠٪ على باقة الثانوية", body: "العرض ساري لحد آخر الشهر على باقة الثانوية العامة.", at: "امبارح", unread: true, href: "#/packages" },
    { id: "n3", icon: "quiz", title: "نتيجة الكويز", body: "جبت ٤ من ٥ في كويز «الشحنة والمجال الكهربي». راجع السؤال الغلط.", at: "امبارح", unread: true, href: "#/quiz/c1" },
    { id: "n4", icon: "wallet", title: "تم شحن المحفظة", body: "اتضاف ١٠٠ ج.م لمحفظتك من كود دعوة صاحبك.", at: "٣ أيام", unread: false, href: "#/wallet" },
    { id: "n5", icon: "users", title: "محاضر جديد", body: "أ. سارة منصور ضافت مسار محادثة إنجليزية B2 على المنصة.", at: "٥ أيام", unread: false, href: "#/teachers" }
  ];

  /* ---------------- wallet ---------------- */
  const tx = [
    { id: "w1", t: "شحن من كود دعوة", d: "24 ديسمبر", amount: 100, dir: "in" },
    { id: "w2", t: "شراء مذكرة كيمياء عضوية", d: "21 ديسمبر", amount: 120, dir: "out" },
    { id: "w3", t: "شحن بالمحفظة الإلكترونية", d: "18 ديسمبر", amount: 300, dir: "in" },
    { id: "w4", t: "شراء ملخص تشريح مصوّر", d: "12 ديسمبر", amount: 95, dir: "out" },
    { id: "w5", t: "استرداد جلسة ملغاة", d: "8 ديسمبر", amount: 45, dir: "in" }
  ];

  /* ---------------- quiz bank ---------------- */
  const quizzes = {
    c1: {
      title: "كويز — الشحنة والمجال الكهربي",
      course: "الفيزياء — الكهربية الحديثة",
      questions: [
        { q: "شحنتان متساويتان تفصلهما مسافة r، لو المسافة بقت 2r، قوة التجاذب بينهما تبقى:",
          o: ["نفس القيمة", "نص القيمة", "ربع القيمة", "ضعف القيمة"], a: 2,
          e: "قوة كولوم بتتناسب عكسيًا مع مربع المسافة، فمضاعفة المسافة بتقسّم القوة على ٤." },
        { q: "وحدة قياس شدة المجال الكهربي عند نقطة:",
          o: ["نيوتن/كولوم", "جول/كولوم", "كولوم/ثانية", "أمبير/متر"], a: 0,
          e: "المجال = القوة على الشحنة، فتكون الوحدة نيوتن/كولوم (أو فولت/متر)." },
        { q: "خطوط المجال الكهربي بتخرج دايمًا من:",
          o: ["الشحنة السالبة", "الشحنة الموجبة", "الكتلة الأكبر", "الفراغ"], a: 1,
          e: "اصطلاحًا الخطوط بتخرج من الموجبة وتدخل على السالبة." },
        { q: "الجهد عند نقطة على مسافة d من شحنة نقطية Q يتناسب مع:",
          o: ["Q × d", "Q / d", "Q / d²", "d / Q"], a: 1,
          e: "الجهد = kQ/d، تناسب طردي مع الشحنة وعكسي مع المسافة (مش مربعها)." },
        { q: "مكثفان 2 و 6 ميكروفاراد على التوالي، السعة المكافئة تقريبًا:",
          o: ["8 ميكروفاراد", "4 ميكروفاراد", "1.5 ميكروفاراد", "3 ميكروفاراد"], a: 2,
          e: "على التوالي: 1/C = 1/2 + 1/6 = 4/6، إذن C = 1.5 ميكروفاراد." }
      ]
    }
  };

  /* ---------------- admin ---------------- */
  const admin = {
    kpis: [
      { k: "إجمالي الطلاب", v: "1,284", d: "+6.4%", up: true },
      { k: "إيراد الشهر", v: "186,400", unit: "ج.م", d: "+11.2%", up: true },
      { k: "نسبة إتمام الدروس", v: "68", unit: "%", d: "+2.1%", up: true },
      { k: "طلاب سايبين", v: "93", unit: "طالب", d: "-3.8%", up: false }
    ],
    chart: [
      { l: "سبت", v: 38 }, { l: "حد", v: 52 }, { l: "اتنين", v: 44 },
      { l: "تلات", v: 61 }, { l: "أربع", v: 57 }, { l: "خميس", v: 72 }, { l: "جمعة", v: 48 }
    ],
    students: [
      { n: "أحمد محمود", c: "تالتة ثانوي · فيزياء", p: 82, s: "نشط" },
      { n: "ملك سعيد", c: "تمريض · تشريح", p: 64, s: "نشط" },
      { n: "يوسف إبراهيم", c: "برمجة · JavaScript", p: 41, s: "متأخر" },
      { n: "نور الدين حسن", c: "تالتة ثانوي · كيمياء", p: 93, s: "نشط" },
      { n: "حبيبة عادل", c: "لغات · محادثة B2", p: 27, s: "متأخر" },
      { n: "عمر خالد", c: "تمريض · الجهاز العصبي", p: 58, s: "نشط" }
    ],
    courses: [
      { n: "الفيزياء — الكهربية الحديثة", e: 412, r: 4.9 },
      { n: "البرمجة من الصفر", e: 502, r: 4.8 },
      { n: "تشريح ووظائف أعضاء", e: 318, r: 4.9 },
      { n: "كيمياء عضوية — المراجعة الكبرى", e: 286, r: 4.7 }
    ]
  };

  /* ---------------- faq ---------------- */
  const faq = [
    { q: "إزاي أشترك في كورس؟", a: "من صفحة الكورس اضغط «اشترك الآن» واختار طريقة الدفع. الاشتراك بيفتح كل الشابترات المقفولة فورًا." },
    { q: "الكورس بيفضل معايا قد إيه؟", a: "الوصول للكورس بيفضل سنة كاملة من تاريخ الاشتراك، وكل تحديثات المحتوى بتنزل لك تلقائي." },
    { q: "ينفع أحوّل من باقة لكورس منفرد؟", a: "أيوه، الفرق بيرجع رصيد في المحفظة خلال ٤٨ ساعة من طلب التحويل." },
    { q: "الشهادة معتمدة؟", a: "شهادة إتمام المنصة بتصدر بعد آخر كويز، وبتشمل كود تحقق تقدر تشاركه مع أي جهة." }
  ];

  /* ---------------- accents ---------------- */
  const accents = [
    { id: "cyan", label: "سماوي", hex: "#22E7FF" },
    { id: "violet", label: "بنفسجي", hex: "#A855F7" },
    { id: "lime", label: "ليموني", hex: "#4CFF9E" },
    { id: "magenta", label: "ماجنتا", hex: "#FF3D8B" },
    { id: "amber", label: "عسلي", hex: "#FFC53D" },
    { id: "blue", label: "أزرق", hex: "#5B8CFF" },
    { id: "red", label: "أحمر", hex: "#FF5A5A" }
  ];

  const cats = [
    { id: "all", label: "الكل", en: "All", icon: "grid" },
    { id: "secondary", label: "ثانوي", en: "Secondary", icon: "book" },
    { id: "health", label: "صحة", en: "Health", icon: "nursing" },
    { id: "code", label: "برمجة", en: "Code", icon: "code" },
    { id: "lang", label: "لغات", en: "Languages", icon: "lang" }
  ];

  /* ---------------- i18n (chrome) ---------------- */
  const i18n = {
    ar: {
      home: "الرئيسية", courses: "الكورسات", packages: "الباقات", store: "المتجر", account: "حسابي",
      teachers: "المحاضرين", saved: "المحفوظات", notifications: "الإشعارات", wallet: "المحفظة",
      settings: "الإعدادات", support: "الدعم", admin: "لوحة الأدمن", myCourses: "كورساتي",
      quiz: "الكويز", login: "تسجيل الدخول", back: "رجوع", splash: "البداية",
      continueWatching: "أكمل المشاهدة", viewAll: "كل الكورسات", search: "ابحث عن كورس أو محاضر…",
      subscribe: "اشترك الآن", subscribed: "أنت مشترك", free: "اشترك مجانًا", startNow: "ابدأ الآن",
      buy: "اشتري", details: "تفاصيل", soon: "قريبًا", price: "ج.م",
      chapters: "الشابترات", locked: "مقفول", open: "مفتوح", lesson: "الدرس",
      next: "التالي", prev: "السابق", attachments: "مرفقات", notes: "ملاحظات", rating: "تقييم",
      markAllRead: "تعلّم الكل كمقروء", addToCart: "أضف للسلة", cart: "السلة", checkout: "إتمام الشراء",
      total: "الإجمالي", empty: "مفيش حاجة هنا لسه", save: "حفظ", cancel: "إلغاء", send: "إرسال",
      hours: "ساعة", lessons: "درس", students: "طالب", verified: "موثّق", sort: "ترتيب",
      popular: "الأكثر شعبية", newest: "الأحدث", cheapest: "الأرخص", logout: "تسجيل الخروج",
      profile: "الملف الشخصي", darkMode: "الوضع الليلي", accent: "لون الأكسنت", language: "اللغة",
      retry: "أعد المحاولة", review: "مراجعة", result: "النتيجة", question: "سؤال",
      correct: "إجابة صحيحة", wrong: "إجابة غلط", thanks: "شكرًا لتقييمك"
    },
    en: {
      home: "Home", courses: "Courses", packages: "Bundles", store: "Store", account: "Account",
      teachers: "Instructors", saved: "Saved", notifications: "Alerts", wallet: "Wallet",
      settings: "Settings", support: "Support", admin: "Admin", myCourses: "My courses",
      quiz: "Quiz", login: "Sign in", back: "Back", splash: "Start",
      continueWatching: "Continue watching", viewAll: "All courses", search: "Search a course or instructor…",
      subscribe: "Subscribe", subscribed: "Subscribed", free: "Join free", startNow: "Start",
      buy: "Buy", details: "Details", soon: "Coming soon", price: "EGP",
      chapters: "Chapters", locked: "Locked", open: "Open", lesson: "Lesson",
      next: "Next", prev: "Previous", attachments: "Attachments", notes: "Notes", rating: "Rating",
      markAllRead: "Mark all read", addToCart: "Add to cart", cart: "Cart", checkout: "Checkout",
      total: "Total", empty: "Nothing here yet", save: "Save", cancel: "Cancel", send: "Send",
      hours: "hrs", lessons: "lessons", students: "students", verified: "Verified", sort: "Sort",
      popular: "Most popular", newest: "Newest", cheapest: "Cheapest", logout: "Sign out",
      profile: "Profile", darkMode: "Dark mode", accent: "Accent", language: "Language",
      retry: "Try again", review: "Review", result: "Result", question: "Question",
      correct: "Correct", wrong: "Wrong", thanks: "Thanks for rating"
    }
  };

  return { academy, teachers, courses, packages, products, notifs, tx, quizzes, admin, faq, accents, cats, i18n };
})();
