// ═══════════════════════════════════════════════════════
//  lang.js — KO/EN (complete) + FR (partial, English fallback) for KSPAI
//
//  Two parallel systems work together:
//  1. data-lang="ko" / data-lang="en"  spans — toggled via CSS
//     (used in Jekyll includes for Liquid-rendered content)
//  2. data-i18n="key" — JS text replacement
//     (used for UI chrome: nav, buttons, labels, etc.)
// ═══════════════════════════════════════════════════════

const translations = {

  // ── NAV ──
  "nav.about":       { ko: "소개",    en: "About", fr: "À propos" },
  "nav.research":    { ko: "연구분야", en: "Research", fr: "Recherche" },
  "nav.academic":    { ko: "학술활동", en: "Academic", fr: "Activités" },
  "nav.news":        { ko: "소식",    en: "News", fr: "Actualités" },
  "nav.resources":   { ko: "자료",    en: "Resources", fr: "Ressources" },
  "nav.participate": { ko: "참여",    en: "Participate", fr: "Participer" },
  "nav.join":        { ko: "회원가입", en: "Join", fr: "Adhérer" },
  "nav.contact":     { ko: "문의",    en: "Contact", fr: "Contact" },

  // ── HERO ──
  "hero.badge":     { ko: "창립 2025", en: "Founding 2025", fr: "Fondée en 2025" },
  "hero.title.1":   { ko: "물리 세계를 이해하는", en: "A New Horizon of", fr: "Un nouvel horizon :" },
  "hero.title.2":   { ko: "지능의 새로운 지평", en: "Intelligence for the Physical World", fr: "l'intelligence du monde physique" },
  "hero.subtitle":  { ko: "Korean Society for Physical AI & Research Institute",
                      en: "Korean Society for Physical AI & Research Institute", fr: "Société coréenne d'IA physique & Institut de recherche" },
  "hero.desc":      { ko: "한국피지컬인공지능학회는 물리적 세계와 인공지능의 융합을 선도하는 학술 공동체입니다. 로보틱스, 체화지능, 자율시스템, 디지털 트윈 등 피지컬 AI의 핵심 분야를 연구하고 차세대 융합 인재를 양성합니다.",
                      en: "The Korean Society for Physical AI is an academic community leading the convergence of the physical world and artificial intelligence. We advance core areas of Physical AI including robotics, embodied intelligence, autonomous systems, and digital twins, while cultivating the next generation of interdisciplinary talent.", fr: "La Société coréenne d'IA physique est une communauté scientifique qui mène la convergence entre le monde physique et l'intelligence artificielle. Elle fait progresser les domaines clés de l'IA physique — robotique, intelligence incarnée, systèmes autonomes, jumeaux numériques — tout en formant la prochaine génération de talents interdisciplinaires." },
  "hero.btn.join":  { ko: "회원가입 →",   en: "Join Us →", fr: "Nous rejoindre →" },
  "hero.btn.about": { ko: "학회소개 보기", en: "Learn More", fr: "En savoir plus" },

  // ── STATS ──
  "stat.research":  { ko: "핵심 연구 분야", en: "Core Research Areas", fr: "Domaines de recherche" },
  "stat.orgs":      { ko: "산하 기관",     en: "Affiliated Organizations", fr: "Organisations affiliées" },
  "stat.founded":   { ko: "창립 연도",     en: "Year Founded", fr: "Année de fondation" },
  "stat.potential": { ko: "가능성",        en: "Possibilities", fr: "Possibilités" },

  // ── ABOUT ──
  "about.label":    { ko: "About Us", en: "About Us", fr: "Qui sommes-nous" },
  "about.title":    { ko: "두 기관, 하나의 비전", en: "Two Organizations, One Vision", fr: "Deux organisations, une vision" },
  "about.subtitle": { ko: "피지컬 AI의 학술 연구와 교육을 통합적으로 추진하는 자매 기관입니다.",
                      en: "Sister organizations driving academic research and education in Physical AI.", fr: "Deux organisations sœurs qui portent ensemble la recherche et l'enseignement en IA physique." },

  "society.name":    { ko: "한국피지컬인공지능학회", en: "Korean Society for Physical AI", fr: "Société coréenne d'IA physique" },
  "society.name.en": { ko: "Korean Society for Physical AI (KSPAI)", en: "한국피지컬인공지능학회 (KSPAI)" },
  "society.desc":    { ko: "피지컬 AI 분야의 학술 연구, 국내외 학술대회 개최, 논문 심사 및 출판, 산학연 협력을 통한 기술 발전을 선도하는 학술 단체입니다.",
                       en: "An academic society leading technological advancement in Physical AI through scholarly research, domestic and international conferences, paper review and publication, and industry–academia–research collaboration.", fr: "Une société savante qui fait avancer la technologie de l'IA physique par la recherche, les congrès nationaux et internationaux, l'évaluation et la publication d'articles, et la coopération entre industrie, université et recherche." },
  "society.f1": { ko: "학술 논문지 발간 및 논문 투고 시스템",      en: "Academic journal publication and paper submission system", fr: "Publication d'une revue scientifique et système de soumission d'articles" },
  "society.f2": { ko: "연차 학술대회 및 워크숍 개최",              en: "Annual conferences and workshops", fr: "Congrès et ateliers annuels" },
  "society.f3": { ko: "국제 학술 교류 및 협력",                   en: "International academic exchange and cooperation", fr: "Échanges et coopération scientifiques internationaux" },
  "society.f4": { ko: "산학연 공동 연구 프로젝트",                 en: "Joint industry–academia–research projects", fr: "Projets communs industrie–université–recherche" },
  "society.f5": { ko: "학술지 및 뉴스레터 발행",                  en: "Society journal and newsletter publication", fr: "Publication de la revue et de la lettre d'information de la Société" },

  "institute.name":    { ko: "한국피지컬인공지능교육연구소", en: "Korean Institute of Physical AI Education & Research", fr: "Institut coréen d'enseignement et de recherche en IA physique" },
  "institute.name.en": { ko: "Korean Institute of Physical AI Education & Research", en: "한국피지컬인공지능교육연구소" },
  "institute.desc":    { ko: "피지컬 AI 분야의 교육 과정 개발, 인력 양성, 실습 프로그램 운영 및 교육 연구를 전문적으로 수행하는 연구소입니다.",
                         en: "A research institute specializing in curriculum development, workforce training, hands-on program delivery, and educational research in the field of Physical AI.", fr: "Un institut spécialisé dans la conception de programmes, la formation, les ateliers pratiques et la recherche en éducation dans le domaine de l'IA physique." },
  "institute.f1": { ko: "피지컬 AI 교육 커리큘럼 개발",    en: "Physical AI curriculum development", fr: "Conception de programmes d'enseignement en IA physique" },
  "institute.f2": { ko: "교원 연수 및 전문 인력 양성",     en: "Teacher training and professional development", fr: "Formation initiale et continue des enseignants" },
  "institute.f3": { ko: "교육용 실습 콘텐츠 제작",        en: "Educational hands-on content creation", fr: "Création de contenus pédagogiques pratiques" },
  "institute.f4": { ko: "교육 효과성 연구 및 평가",       en: "Educational effectiveness research and assessment", fr: "Recherche et évaluation de l'efficacité pédagogique" },
  "institute.f5": { ko: "산업체 맞춤형 교육 프로그램",    en: "Industry-tailored training programs", fr: "Formations sur mesure pour l'industrie" },

  // ── RESEARCH ──
  "research.label":    { ko: "Research Areas", en: "Research Areas", fr: "Domaines de recherche" },
  "research.title":    { ko: "연구 분야",       en: "Research Areas", fr: "Domaines de recherche" },
  "research.subtitle": { ko: "피지컬 AI의 핵심 기술과 응용 분야를 탐구합니다.",
                         en: "Exploring the core technologies and applications of Physical AI.", fr: "Explorer les technologies clés et les applications de l'IA physique." },

  // ── NEWS ──
  "news.label":    { ko: "News & Announcements", en: "News & Announcements", fr: "Actualités et annonces" },
  "news.title":    { ko: "소식",                 en: "News", fr: "Actualités" },
  "news.subtitle": { ko: "학회와 연구소의 최신 소식을 전합니다.",
                     en: "The latest news from the Society and Research Institute.", fr: "Les dernières nouvelles de la Société et de l'Institut." },
  "news.viewall":  { ko: "모든 소식 보기", en: "View All News", fr: "Toutes les actualités" },

  // ── GALLERY ──
  "gallery.label": { ko: "Gallery",     en: "Gallery", fr: "Galerie" },
  "gallery.title": { ko: "갤러리", en: "Gallery", fr: "Galerie" },

  // ── CTA ──
  "cta.label":       { ko: "Membership", en: "Membership", fr: "Adhésion" },
  "cta.title":       { ko: "함께 만들어가는<br>피지컬 AI의 미래",
                       en: "Shaping the Future of<br>Physical AI — Together", fr: "Construire ensemble<br>l'avenir de l'IA physique" },
  "cta.desc":        { ko: "연구자, 교육자, 대학원생, 산업체 관계자 등 피지컬 AI에 관심 있는 모든 분의 참여를 환영합니다.",
                       en: "We welcome researchers, educators, graduate students, and industry professionals — everyone with an interest in Physical AI.", fr: "Chercheurs, enseignants, doctorants, professionnels de l'industrie : toutes les personnes qui s'intéressent à l'IA physique sont les bienvenues." },
  "cta.btn.join":    { ko: "회원가입 문의 →", en: "Membership Inquiry →", fr: "Demande d'adhésion →" },
  "cta.btn.contact": { ko: "연락처 보기",    en: "Contact Us", fr: "Nous contacter" },

  // ── CONTACT ──
  "contact.label":     { ko: "Contact",  en: "Contact", fr: "Contact" },
  "contact.title":     { ko: "연락처",   en: "Contact Us", fr: "Nous contacter" },
  "contact.subtitle":  { ko: "학회 및 연구소에 대한 문의사항이 있으시면 연락해 주세요.",
                         en: "For inquiries about the Society or Research Institute, please reach out.", fr: "Pour toute question sur la Société ou l'Institut, n'hésitez pas à nous écrire." },
  "contact.society":   { ko: "한국피지컬인공지능학회",         en: "Korean Society for Physical AI", fr: "Société coréenne d'IA physique" },
  "contact.institute": { ko: "한국피지컬인공지능교육연구소",   en: "Korean Institute of Physical AI Education & Research", fr: "Institut coréen d'enseignement et de recherche en IA physique" },
  "contact.address":   { ko: "소재지 확정 후 공지 예정", en: "Address to be announced", fr: "Adresse communiquée ultérieurement" },
  "contact.phone":     { ko: "연락처 확정 후 공지 예정", en: "Phone number to be announced", fr: "Numéro de téléphone communiqué ultérieurement" },

  // ── FOOTER ──
  "footer.about":           { ko: "물리적 세계와 인공지능의 융합을 선도하는 학술 공동체. 체화지능, 로보틱스, 자율시스템, 디지털 트윈 등 피지컬 AI의 핵심 분야를 연구합니다.",
                              en: "An academic community leading the convergence of the physical world and AI. We research core areas of Physical AI including embodied intelligence, robotics, autonomous systems, and digital twins.", fr: "Une communauté scientifique qui mène la convergence entre le monde physique et l'IA. Nous étudions les domaines clés de l'IA physique : intelligence incarnée, robotique, systèmes autonomes et jumeaux numériques." },
  "footer.col.society":     { ko: "학회",    en: "Society", fr: "Société" },
  "footer.col.academic":    { ko: "학술활동", en: "Academic", fr: "Activités" },
  "footer.col.join":        { ko: "참여",    en: "Participate", fr: "Participer" },
  "footer.society.about":   { ko: "학회소개", en: "About", fr: "À propos" },
  "footer.society.research":{ ko: "연구분야", en: "Research", fr: "Recherche" },
  "footer.society.officers":{ ko: "임원진",  en: "Officers", fr: "Bureau" },
  "footer.society.bylaws":  { ko: "정관",    en: "Bylaws", fr: "Statuts" },
  "footer.academic.conf":   { ko: "학술대회", en: "Conferences", fr: "Congrès" },
  "footer.academic.submit": { ko: "논문투고", en: "Submit a Paper", fr: "Soumettre un article" },
  "footer.academic.journal":{ ko: "학술지",  en: "Journal", fr: "Revue" },
  "footer.academic.papers": { ko: "논문 게시판", en: "Published Papers", fr: "Articles publiés" },
  "footer.academic.seminar":{ ko: "세미나",  en: "Seminars", fr: "Séminaires" },
  "footer.join.membership": { ko: "회원가입", en: "Membership", fr: "Adhésion" },
  "footer.join.notice":     { ko: "공지사항", en: "Notices", fr: "Avis" },
  "footer.join.contact":    { ko: "문의하기", en: "Contact", fr: "Contact" },
  "footer.join.privacy":    { ko: "개인정보처리방침", en: "Privacy Policy", fr: "Politique de confidentialité" },
};

// ═══════════════════════════════════════
//  Language engine
// ═══════════════════════════════════════

const LANGS = ['ko', 'en', 'fr'];
let currentLang = localStorage.getItem('kspai-lang') || 'ko';
if (!LANGS.includes(currentLang)) currentLang = 'ko';

function setLang(lang) {
  if (!LANGS.includes(lang)) lang = 'ko';
  currentLang = lang;
  localStorage.setItem('kspai-lang', lang);

  // ① CSS-based toggle (data-lang spans, used in Jekyll includes)
  document.documentElement.setAttribute('lang', lang);

  // ② JS text injection (data-i18n elements, used for UI chrome)
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const entry = translations[key];
    if (!entry) return;
    // fr is partial: fall back to English for keys without a French string
    const text = entry[lang] ?? entry.en;
    if (el.hasAttribute('data-i18n-html')) {
      el.innerHTML = text;
    } else {
      el.textContent = text;
    }
  });

  // ③ Language picker shows the current language
  document.querySelectorAll('select.lang-toggle').forEach(sel => { sel.value = lang; });
}

// Kept for old markup/bookmarklets: cycles ko → en → fr
function toggleLang() {
  setLang(LANGS[(LANGS.indexOf(currentLang) + 1) % LANGS.length]);
}

// Apply saved language on page load
document.addEventListener('DOMContentLoaded', () => setLang(currentLang));
