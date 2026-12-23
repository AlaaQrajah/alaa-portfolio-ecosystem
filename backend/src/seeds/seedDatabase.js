import bcrypt from 'bcryptjs';
import { pathToFileURL } from 'node:url';
import mongoose from 'mongoose';
import { dbConnect } from '../config/dbConnect.js';
import { getEnv, loadLocalEnv } from '../config/env.js';
import User from '../models/User.js';
import Profile from '../models/Profile.js';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Experience from '../models/Experience.js';
import Message from '../models/Message.js';

export const seedData = {
  profile: {
    singletonKey: 'primary_profile',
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
    { name: 'React.js', category: 'frontend', proficiency: 95, icon: 'Atom', order: 1 },
    { name: 'JavaScript ES6+', category: 'frontend', proficiency: 90, icon: 'FileCode2', order: 2 },
    { name: 'HTML5 & CSS3', category: 'frontend', proficiency: 95, icon: 'Layout', order: 3 },
    { name: 'Tailwind CSS', category: 'frontend', proficiency: 92, icon: 'Palette', order: 4 },
    { name: 'Bootstrap CSS', category: 'frontend', proficiency: 85, icon: 'Grid', order: 5 },
    { name: 'Responsive Design', category: 'frontend', proficiency: 95, icon: 'Smartphone', order: 6 },
    { name: 'Framer Motion', category: 'frontend', proficiency: 82, icon: 'Sparkles', order: 7 },
    { name: 'Next.js API', category: 'backend', proficiency: 82, icon: 'Server', order: 8 },
    { name: 'Node.js Fundamentals', category: 'backend', proficiency: 80, icon: 'Cpu', order: 9 },
    { name: 'MongoDB', category: 'backend', proficiency: 82, icon: 'Database', order: 10 },
    { name: 'SQL', category: 'backend', proficiency: 85, icon: 'Table2', order: 11 },
    { name: 'Git & GitHub', category: 'tools', proficiency: 90, icon: 'GitBranch', order: 12 },
    { name: 'Java', category: 'tools', proficiency: 85, icon: 'Coffee', order: 13 },
    { name: 'Python', category: 'tools', proficiency: 80, icon: 'Terminal', order: 14 },
    { name: 'C#', category: 'tools', proficiency: 75, icon: 'Code2', order: 15 },
    { name: 'C++', category: 'tools', proficiency: 75, icon: 'Binary', order: 16 },
  ],
  experiences: [
    {
      type: 'work',
      title: {
        en: 'Front-End Developer (Trainee / Junior)',
        ar: 'مطور واجهات أمامية (متدرب / مبتدئ)',
      },
      organization: {
        en: 'Software & UI Development Program',
        ar: 'برنامج تطوير البرمجيات وواجهات المستخدم',
      },
      location: {
        en: 'Syria, Idlib',
        ar: 'سوريا، إدلب',
      },
      period: {
        en: 'June – July 2024',
        ar: 'يونيو – يوليو 2024',
      },
      description: {
        en: 'Built dynamic UI applications bound to real datasets and completed intensive software & UI development training covering Java, C#, C++, JavaScript, Python, SQL, HTML, and CSS.',
        ar: 'بناء تطبيقات واجهات مستخدم ديناميكية مرتبطة ببيانات حقيقية، وإتمام تدريب مكثف في تطوير البرمجيات والواجهات باستخدام Java و C# و C++ و JavaScript و Python و SQL و HTML و CSS.',
      },
      technologies: ['JavaScript', 'HTML', 'CSS', 'SQL', 'Java', 'C#', 'C++', 'Python'],
      current: false,
      order: 1,
    },
    {
      type: 'education',
      title: {
        en: 'B.Sc. in Informatics Engineering (3rd Year)',
        ar: 'بكالوريوس في الهندسة المعلوماتية (السنة الثالثة)',
      },
      organization: {
        en: 'Free University of Aleppo — Faculty of Information Engineering',
        ar: 'جامعة حلب الحرة — كلية الهندسة المعلوماتية',
      },
      location: {
        en: 'Syria',
        ar: 'سوريا',
      },
      period: {
        en: 'Sep 2022 – Present',
        ar: 'سبتمبر 2022 – حتى الآن',
      },
      description: {
        en: 'Pursuing a degree in Information Engineering with strong academic foundations in algorithms, databases, object-oriented programming, and modern web software engineering.',
        ar: 'دراسة الهندسة المعلوماتية مع تركيز أكاديمي على الخوارزميات، قواعد البيانات، البرمجة كائنية التوجه، وهندسة برمجيات الويب الحديثة.',
      },
      technologies: ['Algorithms', 'Databases', 'Software Engineering', 'C++', 'Java'],
      current: true,
      order: 2,
    },
    {
      type: 'certification',
      title: {
        en: 'Full-Stack Web Development Certification',
        ar: 'شهادة تطوير الويب المتكامل (Full-Stack)',
      },
      organization: {
        en: 'Medad (مداد) / MAPS',
        ar: 'مبادرة مداد / MAPS',
      },
      location: {
        en: 'Syria, Idlib',
        ar: 'سوريا، إدلب',
      },
      period: {
        en: 'Sep 2024',
        ar: 'سبتمبر 2024',
      },
      description: {
        en: 'Completed comprehensive Full-Stack web engineering training covering modern frontend components, RESTful backend APIs, database modeling, and version control.',
        ar: 'إتمام تدريب متكامل في تطوير الويب شمل بناء الواجهات الحديثة، واجهات برمجة التطبيقات REST، تصميم قواعد البيانات، وإدارة النسخ.',
      },
      technologies: ['React.js', 'Node.js', 'Databases', 'Git & GitHub'],
      current: false,
      order: 3,
    },
    {
      type: 'certification',
      title: {
        en: 'Front-End Developer Certification',
        ar: 'شهادة مطور واجهات أمامية (Front-End)',
      },
      organization: {
        en: 'MAPS Organization',
        ar: 'منظمة مابس (MAPS)',
      },
      location: {
        en: 'Syria, Idlib',
        ar: 'سوريا، إدلب',
      },
      period: {
        en: 'Sep 2024',
        ar: 'سبتمبر 2024',
      },
      description: {
        en: 'Specialized certification in responsive layout design, semantic HTML5, modern CSS3/Tailwind frameworks, interactive JavaScript, and React.js UI engineering.',
        ar: 'شهادة متخصصة في تصميم التخطيطات المتجاوبة، HTML5، أطر CSS3 و Tailwind الحديثة، JavaScript التفاعلية، وبناء الواجهات بـ React.js.',
      },
      technologies: ['React.js', 'Tailwind CSS', 'Bootstrap CSS', 'JavaScript', 'Responsive Design'],
      current: false,
      order: 4,
    },
  ],
  messages: [
    {
      name: 'Tech Talent Recruiter',
      email: 'talent@techstudio.io',
      subject: 'Summer Internship & Front-End Opportunity',
      message:
        'Hi Alaa, we reviewed your portfolio and React projects. Would love to schedule a brief intro call regarding a remote Front-End internship role.',
      isRead: false,
    },
    {
      name: 'Omar Al-Hassan',
      email: 'omar.hassan@example.com',
      subject: 'E-Commerce UI Collaboration',
      message:
        'مرحباً علاء، أعجبنا جداً بتصميم المتجر الإلكتروني وسلاسة الواجهة. نود مناقشة مشروع واجهة أمامية جديد.',
      isRead: true,
    },
  ],
};

/**
 * Populates or resets MongoDB with Alaa Qrajah's CV data and admin account.
 */
export async function runSeed({ reset = true } = {}) {
  await dbConnect();
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = getEnv();

  if (reset) {
    await Promise.all([
      Profile.deleteMany({}),
      Project.deleteMany({}),
      Skill.deleteMany({}),
      Experience.deleteMany({}),
      Message.deleteMany({}),
    ]);
  }

  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  await User.findOneAndUpdate(
    { email: ADMIN_EMAIL.toLowerCase() },
    {
      name: 'Alaa Qrajah',
      email: ADMIN_EMAIL.toLowerCase(),
      passwordHash,
      role: 'admin',
    },
    { upsert: true, new: true }
  );

  const profile = await Profile.findOneAndUpdate(
    { singletonKey: 'primary_profile' },
    seedData.profile,
    { upsert: true, new: true }
  );

  const projectsCount = await Project.countDocuments();
  let projects = [];
  if (projectsCount === 0 || reset) {
    projects = await Project.insertMany(seedData.projects);
  }

  const skillsCount = await Skill.countDocuments();
  let skills = [];
  if (skillsCount === 0 || reset) {
    skills = await Skill.insertMany(seedData.skills);
  }

  const expCount = await Experience.countDocuments();
  let experiences = [];
  if (expCount === 0 || reset) {
    experiences = await Experience.insertMany(seedData.experiences);
  }

  const msgCount = await Message.countDocuments();
  let messages = [];
  if (msgCount === 0 || reset) {
    messages = await Message.insertMany(seedData.messages);
  }

  return {
    adminEmail: ADMIN_EMAIL,
    profileId: profile._id,
    seededCounts: {
      projects: projects.length,
      skills: skills.length,
      experiences: experiences.length,
      messages: messages.length,
    },
  };
}

const isDirectCliRun =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectCliRun) {
  loadLocalEnv();
  runSeed({ reset: true })
    .then(async (summary) => {
      console.log('✅ MongoDB seeded successfully for Alaa Qrajah Portfolio:');
      console.log(JSON.stringify(summary, null, 2));
      await mongoose.disconnect();
      process.exit(0);
    })
    .catch(async (error) => {
      console.error('❌ Database seeding failed:', error.message);
      await mongoose.disconnect().catch(() => {});
      process.exit(1);
    });
}
