// Portfolio Starter JS (dark mode + simple language toggle + mailto form + mobile menu)

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const THEME_KEY = "portfolio_theme";
const LANG_KEY = "portfolio_lang";

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  const icon = theme === "light" ? "🌙" : "☀️";
  const t1 = $("#themeToggle");
  const t2 = $("#themeToggleMobile");
  if (t1) t1.textContent = icon;
  if (t2) t2.textContent = icon + (theme === "light" ? "" : "");
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  setTheme(current === "dark" ? "light" : "dark");
}

const I18N = {
  en: {
    portfolio:"Porfolio",
    Download_cv:"C.V.",
    hero_pill: "Student Specializing in Travel and reservations systems",
    hero_hi: "Hi, I'm",
    hero_name:"Mostafa Mahmoud",

    hero_subtitle:
      "Tourism Technology senior student | Cairo Airport Trainee (PR) | Certified in Amadeus, NDC, Airline Ticketing | Skilled in Marketing and Event Organization | 3rd Place - Ideal Student Competition (Tech Universities) .",
    hero_btn_projects: "View Projects",
    hero_btn_contact: "Contact Me",
    hero_location: "Helwan, Cairo , Egypt",
    hero_degree: "East Port Said University of Technology",
    profile_role: "Ticketing and Reservations Agent",
    stat_projects: "Projects",
    stat_certificates: "Certificates",
    stat_internships: "Internships",

    about_title: "About Me",
    about_text:
      "Tourism Technology senior student graduating with an Excellent GPA. Practical training in airport operations (Cairo Airport - PR) and airline reservations (Amadeus system & Wonder Tourism). Certified in Project Management (PMI), HR basics, and CS50 An active member of multiple volunteer organizations DIU, South Shabab Masr with strong organizational skills from participating in events like the Financial Inclusion Summit and the Future Leaders Camp. Seeking an entry level role in travel and aviation.",
    about_highlights: "Highlights",
    hl1: "Participated in practical training in ship operation and maintenance",
    hl2: "Familiar with marine engines and onboard systems",
    hl3: "Committed to safety procedures and teamwork in marine environments",
    about_education: "Education",
    edu1: "East Port Said University of Technology",
    edu1b: "Travel and tourism services Technology",
    edu2: "Expected Graduation: 2026",

    skills_title: "Skills",
    skills_tech: "Technical",
    skills_tools: "Tools",
    skills_soft: "Soft Skills",
    soft1: "Communication",
    soft2: "Problem-solving",
    soft3: "Time management",

    projects_title: "Internships",
    p1_desc: "Professional Training in Communication, Visitor Assistance and International Guest Relations",
    p2_desc: "Professional Internship in Communication, Customer Service, Marketing and Interview Skills Development",
    p3_desc: "Professional Development Program Focused on Communication, Leadership, Teamwork and Preparing Youth for the Labor Market Excellence",
    p4_desc: "Internship Experience in Galileo System, Flight Reservations and Travel Operations Management",
    p5_desc: "Internship Experience in NDC, Flight Reservations and Travel Operations Management",
    p6_desc: "Participation in a National Cybersecurity and Digital Literacy Program under the Patronage of Ashraf Sobhy and Amr Talaat, in Cooperation with National Telecommunications Regulatory Authority and Vodafone Egypt, Supporting Egypt’s Vision 2030",
    p7_desc: "Awarded Third Place at the First Technological Universities Youth Week Camp, Competing in Language, General Knowledge, Activities & Personal Presentation Assessments",
    p8_desc: "Awarded first rank among all university students for outstanding academic excellence, leadership, and extracurricular involvement.",
    p9_desc: "A community-driven initiative focused on empowering and supporting the Sinai community through impactful social and developmental activities.",
    contact_title: "Contact",
    contact_quick: "Quick Links",
    form_name: "Your name",
    form_email: "Your email",
    form_message: "Message",
    form_send: "Send",

    back_to_top: "Back to top ↑",
  },

  ar: {
    portfolio:"ملف الأعمال الشخصي",
    Download_cv:"السيرة الذاتية",

    hero_pill: "طالب متخصص في أنظمة الحجز و الطيران",
    hero_hi: "مرحبًا، أنا",
    hero_name:"مصطفي محمود",
    hero_subtitle:
      " طالب سنة رابعة تكنولوجيا السياحة | متدرب بمطار القاهرة (علاقات عامة) | حاصل على شهادات في أماديوس، NDC، وحجز تذاكر الطيران | ماهر في التسويق وتنظيم الفعاليات | حاصل على المركز الثالث في مسابقة الطالب المثالي على مستوى الجامعات التكنولوجية.",
    hero_btn_projects: "عرض المشاريع",
    hero_btn_contact: "تواصل معي",
    hero_location: "مصر,القاهرة,حلوان",
    hero_degree: "جامعة شرق بورسعيد التكنولوجية",
    profile_role: "موظف حجز تزاكر طيران ",
    stat_projects: "المشاريع",
    stat_certificates: "الشهادات",
    stat_internships: "التدريبات",
    

    about_title: "نبذة عني",
    about_text:
      "  طالب بالفرقة الرابعة جامعة شرق بورسعيد التكنولوجية - برنامج تكنولوجيا خدمات السياحة والسفر -اتدربت عمليًا في عمليات المطارات بمطار القاهرة في قسم العلاقات العامة، واتدربت على حجز تذاكر الطيران باستخدام نظام أماديوس في شركة وندر للسياحة ",
    about_highlights: "أبرز النقاط",
    hl1: "المشاركة في تدريب عملي في قطاع السياحة والفنادق",
    hl2: "الإلمام بانظمه حجوزات السياحة",
    hl3: "الالتزام بإجراءات السلامة والعمل الجماعي في الاماكن السياحية",
    about_education: "التعليم",
    edu1: "جامعة شرق بورسعيد التكنولوجية",
    edu1b: "برنامج تكنولوجيا خدمات السياحة والسفر",
    edu2: "متوقع التخرج:2026",

    skills_title: "المهارات",
    skills_tech: "المهارات التقنية",
    skills_tools: "الأدوات",
    skills_soft: "المهارات الشخصية",
    soft1: "التواصل",
    soft2: "حل المشكلات",
    soft3: "إدارة الوقت",

    projects_title: "التدريبات",
    p1_desc: "تدريب مهني في مهارات التواصل، ومساعدة الزوار، وإدارة علاقات الضيوف الدوليين",
    p2_desc: "تدريب مهني في مهارات التواصل، وخدمة العملاء، والتسويق، وتطوير مهارات المقابلات الشخصية",
    p3_desc: "برنامج تطوير مهني يركز على مهارات التواصل، والقيادة، والعمل الجماعي، وإعداد الشباب للتميز في سوق العمل.",
    p4_desc: "خبرة تدريبية في نظام جاليليو، وحجز تذاكر الطيران، وإدارة عمليات السفر.",
    p5_desc: "خبرة تدريبية في نظام NDC، وحجز تذاكر الطيران، وإدارة عمليات السفر",
    p6_desc: "المشاركة في برنامج وطني للأمن السيبراني ومحو الأمية الرقمية تحت رعاية أشرف صبحي وعمرو طلعت، وبالتعاون مع الجهاز القومي لتنظيم الاتصالات وفودافون مصر، دعمًا لـ رؤية مصر 2030.",
    p7_desc: " حاصل على المركز الثالث في معسكر أسبوع شباب الجامعات التكنولوجية الأول، بعد اجتياز عدة تقييمات شملت اختبارات اللغة، والمعلومات العامة، والأنشطة، ومهارات العرض والتقديم الشخصي.",
    p8_desc: "الحصول على المركز الأول على مستوى طلاب الجامعة تقديرًا للتفوق الأكاديمي المتميز، والقيادة، والمشاركة الفعالة في الأنشطة الطلابية. ",
    p9_desc: "مبادرة مجتمعية تركز على تمكين أبناء سيناء ودعمهم عبر تنفيذ أنشطة اجتماعية وتنموية ذات أثر إيجابي ومستدام. ",
    contact_title: "التواصل",
    contact_quick: "روابط سريعة",
    form_name: "الاسم",
    form_email: "البريد الإلكتروني",
    form_message: "الرسالة",
    form_send: "إرسال",

    back_to_top: "العودة إلى الأعلى ↑",



  },
};

function setLanguage(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang === "ar" ? "ar" : "en";
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  $$("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  const btn = $("#langToggle");
  const btnM = $("#langToggleMobile");
  const label = lang === "ar" ? "EN" : "AR";
  if (btn) btn.textContent = label;
  if (btnM) btnM.textContent = label;

  localStorage.setItem(LANG_KEY, lang);
}

function toggleLanguage() {
  const current = localStorage.getItem(LANG_KEY) || "en";
  setLanguage(current === "en" ? "ar" : "en");
}

function setupMobileMenu() {
  const burger = $("#burger");
  const menu = $("#mobileMenu");
  if (!burger || !menu) return;

  function closeMenu() {
    menu.hidden = true;
    burger.setAttribute("aria-expanded", "false");
  }

  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!open));
    menu.hidden = open;
  });

  $$(".mobileLink").forEach((a) => a.addEventListener("click", closeMenu));
}

function setupContactForm() {
  const form = $("#contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

    // Replace with your real email:
    const to = "you@example.com";
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
}

function init() {
  // Footer year
  const y = $("#year");
  if (y) y.textContent = String(new Date().getFullYear());

  // Theme
  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  setTheme(savedTheme);
  $("#themeToggle")?.addEventListener("click", toggleTheme);
  $("#themeToggleMobile")?.addEventListener("click", toggleTheme);

  // Language
  const savedLang = localStorage.getItem(LANG_KEY) || "en";
  setLanguage(savedLang);
  $("#langToggle")?.addEventListener("click", toggleLanguage);
  $("#langToggleMobile")?.addEventListener("click", toggleLanguage);

  setupMobileMenu();
  setupContactForm();
}

document.addEventListener("DOMContentLoaded", init);
