export const fallbackCvData = {
  profile: {
    _id: 'fallback-profile',
    name: {
      en: 'Alaa Qrajah',
      ar: 'علاء قراجة',
    },
    title: {
      en: 'Front-End Developer & Informatics Engineering Student',
      ar: 'مطور واجهات أمامية وطالب هندسة معلوماتية',
    },
    location: {
      en: 'Syria, Idlib (Open to Remote)',
      ar: 'سوريا، إدلب (متاح للعمل عن بُعد)',
    },
    availability: {
      en: 'Available for Internships & Freelance Projects',
      ar: 'متاح للتدريب والمشاريع الحرة',
    },
    summary: {
      en: 'Informatics Engineering student and Freelance Front-End Developer specializing in building responsive, scalable web applications using React.js, Tailwind CSS, and modern UI architectures with a strong focus on clean code and innovative UI solutions.',
      ar: 'طالب هندسة معلوماتية ومطور واجهات أمامية مستقل، متخصص في بناء تطبيقات ويب متجاوبة وقابلة للتوسع باستخدام React.js و Tailwind CSS مع تركيز عالٍ على نظافة الكود وتقديم حلول واجهات مستخدم مبتكرة.',
    },
    email: 'alaaqaraja2004@gmail.com',
    phone: '+31616671557',
    github: 'https://github.com/AlaaQrajah',
    linkedin: 'https://www.linkedin.com/in/alaa-qrajah',
    cvUrl: '/Alaa_Qrajah_CV.pdf',
    avatarUrl: '',
    crispWebsiteId: '04f9cc01-d113-43e4-b5bc-a1e11a139934',
    education: {
      en: '3rd Year Informatics Engineering Student — Free University of Aleppo',
      ar: 'طالب هندسة معلوماتية (السنة الثالثة) — جامعة حلب الحرة',
    },
    heroJson: {
      focus: 'React.js & Clean Architecture',
      degree: 'Informatics Engineering',
      stack: ['React', 'Tailwind', 'Next.js', 'MongoDB'],
      bilingual: ['AR (RTL)', 'EN (LTR)'],
      craftBadge: 'Clean UI Craft',
      openToWork: true,
    },
    languages: [
      {
        nameEn: 'Arabic',
        nameAr: 'العربية',
        levelEn: 'Native / Mother Tongue',
        levelAr: 'اللغة الأم',
      },
      {
        nameEn: 'English',
        nameAr: 'الإنجليزية',
        levelEn: 'Professional Working (Good)',
        levelAr: 'جيد جداً — تواصل تقني احترافي',
      },
    ],
    stats: {
      yearsExperience: 2,
      projectsCount: 12,
      certificationsCount: 4,
      satisfactionRate: 100,
    },
  },
  projects: [
    {
      _id: 'fallback-proj-1',
      title: {
        en: 'Interactive Gaming Platform (Game App)',
        ar: 'منصة ألعاب تفاعلية (Game App)',
      },
      description: {
        en: 'A high-performance interactive gaming hub featuring real-time game discovery, curated collections, trailer previews, and responsive dark UI.',
        ar: 'منصة ألعاب تفاعلية عالية الأداء تتيح استكشاف الألعاب، تصفح التصنيفات المتنوعة، ومشاهدة العروض بواجهة داكنة متجاوبة.',
      },
      longDescription: {
        en: 'Built with React.js, Tailwind CSS, and modern state management to deliver instant filtering across genres and platforms, smooth Framer Motion transitions, and dataset-driven game cards with detailed specification modals.',
        ar: 'تم تطويرها باستخدام React.js و Tailwind CSS لتقديم تجربة تصفح فورية عبر التصنيفات والمنصات، مع انتقالات سلسة عبر Framer Motion وبطاقات ألعاب مرتبطة ببيانات ديناميكية ونوافذ تفاصيل شاملة.',
      },
      category: 'frontend',
      techStack: ['React.js', 'JavaScript ES6+', 'Tailwind CSS', 'REST APIs', 'Framer Motion'],
      highlights: {
        en: [
          'Dynamic dataset binding with instant search & genre filtering',
          'Responsive glassmorphic game cards and interactive detail modals',
          'Optimized rendering performance and smooth micro-interactions',
        ],
        ar: [
          'ربط ديناميكي للبيانات مع بحث فوري وتصفية حسب التصنيف',
          'بطاقات ألعاب زجاجية متجاوبة ونوافذ عرض تفاعلية للتفاصيل',
          'تحسين أداء التصيير وإضافة تفاعلات بصرية سلسة',
        ],
      },
      liveUrl: 'https://github.com/AlaaQrajah',
      repoUrl: 'https://github.com/AlaaQrajah',
      imageUrl: '',
      featured: true,
      order: 1,
    },
    {
      _id: 'fallback-proj-2',
      title: {
        en: 'Modern E-Commerce Online Store',
        ar: 'متجر إلكتروني متكامل',
      },
      description: {
        en: 'A full-featured modern online store with dynamic product catalog, smart cart management, variant filtering, and seamless checkout flow.',
        ar: 'متجر إلكتروني حديث متكامل يضم كتالوج منتجات ديناميكي، سلة مشتريات ذكية، تصفية حسب الفئات، وتجربة إتمام طلب سلسة.',
      },
      longDescription: {
        en: 'Engineered with clean feature-sliced architecture separating UI primitives, API clients, and persistent cart state. Designed mobile-first with accessibility, fast product search, and intuitive admin-ready data models.',
        ar: 'مصمم وفق معمارية منظمة تفصل مكونات الواجهة عن منطق التطبيق وحالة السلة الدائمة، مع تصميم يبدأ من الجوال وسرعة في البحث وتصفية المنتجات.',
      },
      category: 'fullstack',
      techStack: ['React.js', 'Next.js API', 'Tailwind CSS', 'Zustand', 'MongoDB'],
      highlights: {
        en: [
          'Persistent shopping cart & instant subtotal calculations',
          'Multi-criteria product filtering and responsive gallery grid',
          'Decoupled REST API architecture ready for mobile storefronts',
        ],
        ar: [
          'سلة مشتريات دائمة مع حساب فوري للمجاميع والكميات',
          'تصفية متعددة المعايير للمنتجات وشبكة عرض متجاوبة',
          'معمارية API منفصلة وجاهزة للربط مع تطبيقات الموبايل',
        ],
      },
      liveUrl: 'https://github.com/AlaaQrajah',
      repoUrl: 'https://github.com/AlaaQrajah',
      imageUrl: '',
      featured: true,
      order: 2,
    },
    {
      _id: 'fallback-proj-3',
      title: {
        en: 'Training & Courses Platform',
        ar: 'منصة تدريبية وتعليمية',
      },
      description: {
        en: 'An interactive learning management platform for browsing training tracks, enrolling in courses, and tracking student progress cleanly.',
        ar: 'منصة تعليمية وتدريبية تفاعلية لاستعراض المسارات التدريبية، التسجيل في الدورات، ومتابعة تقدم المتدربين بسهولة.',
      },
      longDescription: {
        en: 'Focused on clean educational UX, structured course curriculum views, mentor profiles, and responsive multi-device layouts using React.js, Bootstrap/Tailwind utilities, and structured JSON/SQL-backed APIs.',
        ar: 'تركز على تجربة مستخدم تعليمية واضحة، وعرض منظم لمحتوى الدورات والمدربين، وتصميم متجاوب عبر جميع الأجهزة باستخدام React.js وواجهات برمجة منظمة.',
      },
      category: 'ui',
      techStack: ['React.js', 'HTML5', 'CSS3', 'Bootstrap CSS', 'Node.js'],
      highlights: {
        en: [
          'Structured curriculum modules & interactive enrollment workflow',
          'Clean bilingual-ready UI typography and accessible navigation',
          'Modular components designed for rapid feature expansion',
        ],
        ar: [
          'وحدات مناهج منظمة وتدفق تسجيل تفاعلي في الدورات',
          'تصميم واجهة نظيف وقابل لدعم اللغتين بوضوح وسهولة تنقل',
          'مكونات برمجية قابلة لإعادة الاستخدام والتوسع السريع',
        ],
      },
      liveUrl: 'https://github.com/AlaaQrajah',
      repoUrl: 'https://github.com/AlaaQrajah',
      imageUrl: '',
      featured: true,
      order: 3,
    },
  ],
  skills: [
    { _id: 'sk-1', name: 'React.js', category: 'frontend', proficiency: 95, icon: 'Atom', order: 1 },
    { _id: 'sk-2', name: 'JavaScript ES6+', category: 'frontend', proficiency: 90, icon: 'FileCode2', order: 2 },
    { _id: 'sk-3', name: 'HTML5 & CSS3', category: 'frontend', proficiency: 95, icon: 'Layout', order: 3 },
    { _id: 'sk-4', name: 'Tailwind CSS', category: 'frontend', proficiency: 92, icon: 'Palette', order: 4 },
    { _id: 'sk-5', name: 'Bootstrap CSS', category: 'frontend', proficiency: 85, icon: 'Grid', order: 5 },
    { _id: 'sk-6', name: 'Responsive Design', category: 'frontend', proficiency: 95, icon: 'Smartphone', order: 6 },
    { _id: 'sk-7', name: 'Framer Motion', category: 'frontend', proficiency: 82, icon: 'Sparkles', order: 7 },
    { _id: 'sk-8', name: 'Next.js API', category: 'backend', proficiency: 82, icon: 'Server', order: 8 },
    { _id: 'sk-9', name: 'Node.js Fundamentals', category: 'backend', proficiency: 80, icon: 'Cpu', order: 9 },
    { _id: 'sk-10', name: 'MongoDB', category: 'backend', proficiency: 82, icon: 'Database', order: 10 },
    { _id: 'sk-11', name: 'SQL', category: 'backend', proficiency: 85, icon: 'Table2', order: 11 },
    { _id: 'sk-12', name: 'Git & GitHub', category: 'tools', proficiency: 90, icon: 'GitBranch', order: 12 },
    { _id: 'sk-13', name: 'Java', category: 'tools', proficiency: 85, icon: 'Coffee', order: 13 },
    { _id: 'sk-14', name: 'Python', category: 'tools', proficiency: 80, icon: 'Terminal', order: 14 },
    { _id: 'sk-15', name: 'C#', category: 'tools', proficiency: 75, icon: 'Code2', order: 15 },
    { _id: 'sk-16', name: 'C++', category: 'tools', proficiency: 75, icon: 'Binary', order: 16 },
  ],
  experience: [
    {
      _id: 'exp-1',
      type: 'work',
      title: {
        en: 'Front-End Developer (Trainee / Junior)',
        ar: 'مطور واجهات أمامية (متدرب / مبتدئ)',
      },
      organization: {
        en: 'Software & UI Development Program',
        ar: 'برنامج تطوير البرمجيات وواجهات المستخدم',
      },
      location: { en: 'Syria, Idlib', ar: 'سوريا، إدلب' },
      period: { en: 'June – July 2024', ar: 'يونيو – يوليو 2024' },
      description: {
        en: 'Built dynamic UI applications bound to real datasets and completed intensive software & UI development training covering Java, C#, C++, JavaScript, Python, SQL, HTML, and CSS.',
        ar: 'بناء تطبيقات واجهات مستخدم ديناميكية مرتبطة ببيانات حقيقية، وإتمام تدريب مكثف في تطوير البرمجيات والواجهات باستخدام Java و C# و C++ و JavaScript و Python و SQL و HTML و CSS.',
      },
      technologies: ['JavaScript', 'HTML', 'CSS', 'SQL', 'Java', 'C#', 'C++', 'Python'],
      current: false,
      order: 1,
    },
    {
      _id: 'exp-2',
      type: 'education',
      title: {
        en: 'B.Sc. in Informatics Engineering (3rd Year)',
        ar: 'بكالوريوس في الهندسة المعلوماتية (السنة الثالثة)',
      },
      organization: {
        en: 'Free University of Aleppo — Faculty of Information Engineering',
        ar: 'جامعة حلب الحرة — كلية الهندسة المعلوماتية',
      },
      location: { en: 'Syria', ar: 'سوريا' },
      period: { en: 'Sep 2022 – Present', ar: 'سبتمبر 2022 – حتى الآن' },
      description: {
        en: 'Pursuing a degree in Information Engineering with strong academic foundations in algorithms, databases, object-oriented programming, and modern web software engineering.',
        ar: 'دراسة الهندسة المعلوماتية مع تركيز أكاديمي على الخوارزميات، قواعد البيانات، البرمجة كائنية التوجه، وهندسة برمجيات الويب الحديثة.',
      },
      technologies: ['Algorithms', 'Databases', 'Software Engineering', 'C++', 'Java'],
      current: true,
      order: 2,
    },
    {
      _id: 'exp-3',
      type: 'certification',
      title: {
        en: 'Full-Stack Web Development Certification',
        ar: 'شهادة تطوير الويب المتكامل (Full-Stack)',
      },
      organization: {
        en: 'Medad (مداد) / MAPS',
        ar: 'مبادرة مداد / MAPS',
      },
      location: { en: 'Syria, Idlib', ar: 'سوريا، إدلب' },
      period: { en: 'Sep 2024', ar: 'سبتمبر 2024' },
      description: {
        en: 'Completed comprehensive Full-Stack web engineering training covering modern frontend components, RESTful backend APIs, database modeling, and version control.',
        ar: 'إتمام تدريب متكامل في تطوير الويب شمل بناء الواجهات الحديثة، واجهات برمجة التطبيقات REST، تصميم قواعد البيانات، وإدارة النسخ.',
      },
      technologies: ['React.js', 'Node.js', 'Databases', 'Git & GitHub'],
      current: false,
      order: 3,
    },
    {
      _id: 'exp-4',
      type: 'certification',
      title: {
        en: 'Front-End Developer Certification',
        ar: 'شهادة مطور واجهات أمامية (Front-End)',
      },
      organization: {
        en: 'MAPS Organization',
        ar: 'منظمة مابس (MAPS)',
      },
      location: { en: 'Syria, Idlib', ar: 'سوريا، إدلب' },
      period: { en: 'Sep 2024', ar: 'سبتمبر 2024' },
      description: {
        en: 'Specialized certification in responsive layout design, semantic HTML5, modern CSS3/Tailwind frameworks, interactive JavaScript, and React.js UI engineering.',
        ar: 'شهادة متخصصة في تصميم التخطيطات المتجاوبة، HTML5، أطر CSS3 و Tailwind الحديثة، JavaScript التفاعلية، وبناء الواجهات بـ React.js.',
      },
      technologies: ['React.js', 'Tailwind CSS', 'Bootstrap CSS', 'JavaScript', 'Responsive Design'],
      current: false,
      order: 4,
    },
  ],
};
