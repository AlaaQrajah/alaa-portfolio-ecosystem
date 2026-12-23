import test from 'node:test';
import assert from 'node:assert/strict';
import { Email } from '../entities/Email.js';
import { PhoneNumber } from '../entities/PhoneNumber.js';
import { AuthCredentials } from '../entities/AuthCredentials.js';
import { validateSkillEntity, computeTopSkills, countSkillsByCategory } from '../entities/SkillEntity.js';
import { filterProjectsByCriteria, validateProjectEntity } from '../entities/ProjectEntity.js';
import { validateMessageEntity } from '../entities/MessageEntity.js';

test('Email value object normalizes and rejects invalid formats', () => {
  const email = new Email('  AlaaQaraja2004@GMAIL.com ');
  assert.equal(email.toString(), 'alaaqaraja2004@gmail.com');

  assert.throws(() => new Email(''), /valid email/);
  assert.throws(() => new Email('invalid-email'), /valid email/);
});

test('PhoneNumber converts phone number into clean WhatsApp URL', () => {
  const phone = new PhoneNumber('+31 616-671-557');
  assert.equal(phone.toWhatsAppUrl(), 'https://wa.me/31616671557');
  assert.throws(() => new PhoneNumber('123'), /at least 5 digits/);
});

test('AuthCredentials enforces valid email and minimum password length', () => {
  const creds = new AuthCredentials({ email: 'alaa@test.com', password: 'secret123' });
  assert.equal(creds.email, 'alaa@test.com');
  assert.throws(() => new AuthCredentials({ email: 'alaa@test.com', password: '123' }), /at least 6/);
});

test('SkillEntity validates proficiency bounds and aggregates stats', () => {
  assert.throws(() => validateSkillEntity({ name: 'React', proficiency: 120 }), /between 0 and 100/);
  const valid = validateSkillEntity({ name: 'React.js', category: 'frontend', proficiency: 95 });
  assert.equal(valid.proficiency, 95);

  const sample = [
    { name: 'A', category: 'frontend', proficiency: 70 },
    { name: 'B', category: 'backend', proficiency: 90 },
    { name: 'C', category: 'frontend', proficiency: 85 },
  ];
  assert.deepEqual(
    computeTopSkills(sample, 2).map((s) => s.name),
    ['B', 'C']
  );
  assert.deepEqual(countSkillsByCategory(sample), { frontend: 2, backend: 1, tools: 0 });
});

test('ProjectEntity validates tech stack and filters by category/search', () => {
  assert.throws(
    () =>
      validateProjectEntity({
        title: { en: 'App', ar: 'تطبيق' },
        description: { en: 'Desc', ar: 'وصف' },
        techStack: [],
      }),
    /At least one technology/
  );

  const projects = [
    {
      title: { en: 'Gaming Hub', ar: 'منصة ألعاب' },
      description: { en: 'React game explorer', ar: 'مستكشف ألعاب' },
      category: 'frontend',
      techStack: ['React.js', 'Tailwind'],
    },
    {
      title: { en: 'Online Store', ar: 'متجر إلكتروني' },
      description: { en: 'E-Commerce app', ar: 'تطبيق متجر' },
      category: 'fullstack',
      techStack: ['Next.js', 'MongoDB'],
    },
  ];

  assert.equal(filterProjectsByCriteria(projects, { category: 'fullstack' }).length, 1);
  assert.equal(filterProjectsByCriteria(projects, { search: 'mongodb' }).length, 1);
  assert.equal(filterProjectsByCriteria(projects, { search: 'ألعاب', lang: 'ar' }).length, 1);
});

test('MessageEntity enforces contact message invariants', () => {
  assert.throws(
    () => validateMessageEntity({ name: 'A', email: 'a@b.com', subject: 'Hi', message: 'Hello world' }),
    /at least 2 characters/
  );
  const valid = validateMessageEntity({
    name: 'Sarah',
    email: 'SARAH@company.com',
    subject: 'Internship',
    message: 'Let us collaborate on React.',
  });
  assert.equal(valid.email, 'sarah@company.com');
});

test('ProjectEntity and ProfileEntity preserve optional imageUrl and avatarUrl', async () => {
  const { validateProfileEntity } = await import('../entities/ProfileEntity.js');
  const project = validateProjectEntity({
    title: { en: 'Visual App', ar: 'تطبيق مرئي' },
    description: { en: 'Has cover', ar: 'يحتوي صورة' },
    techStack: ['React'],
    imageUrl: ' https://cdn.example.com/cover.png ',
  });
  assert.equal(project.imageUrl, 'https://cdn.example.com/cover.png');

  const profile = validateProfileEntity({
    name: { en: 'Alaa', ar: 'علاء' },
    title: { en: 'Frontend', ar: 'واجهات' },
    location: { en: 'Aleppo', ar: 'حلب' },
    availability: { en: 'Open', ar: 'متاح' },
    summary: { en: 'Engineer', ar: 'مهندس' },
    email: 'alaaqaraja2004@gmail.com',
    phone: '+31616671557',
    avatarUrl: ' https://cdn.example.com/avatar.png ',
    education: { en: 'CS Student', ar: 'طالب معلوماتية' },
    languages: [{ nameEn: 'French', nameAr: 'الفرنسية', levelEn: 'B1', levelAr: 'متوسط' }],
    heroJson: { focus: 'Clean React', stack: ['React', 'Vite'], openToWork: true },
  });
  assert.equal(profile.avatarUrl, 'https://cdn.example.com/avatar.png');
  assert.equal(profile.education.en, 'CS Student');
  assert.equal(profile.languages.length, 1);
  assert.equal(profile.heroJson.focus, 'Clean React');
});

test('Dashboard Visual Themes catalog defines 10 themes + Dual Dark/Light CSS tokens', async () => {
  const {
    VISUAL_THEMES,
    DEFAULT_THEME_ID,
    normalizeThemeId,
    buildThemeCssVariables,
  } = await import('../entities/ThemeEntity.js');

  assert.equal(VISUAL_THEMES.length, 10);
  for (const theme of VISUAL_THEMES) {
    assert.equal(theme.shades.length, 6);
    assert.ok(theme.fonts.enHeading && theme.fonts.arHeading);
    assert.ok(theme.geometry.cardRadius && theme.geometry.buttonRadius);
  }

  assert.equal(normalizeThemeId('dark'), DEFAULT_THEME_ID);
  assert.equal(normalizeThemeId('light'), DEFAULT_THEME_ID);
  assert.equal(normalizeThemeId('royal-sapphire'), 'royal-sapphire');

  const classicDark = buildThemeCssVariables(DEFAULT_THEME_ID, 'en', 'dark');
  assert.equal(classicDark['--bg-primary'], '#070B14');
  const classicLight = buildThemeCssVariables(DEFAULT_THEME_ID, 'en', 'light');
  assert.equal(classicLight['--bg-primary'], '#F8FAFC');

  const copperDark = buildThemeCssVariables('burnt-copper', 'en', 'dark');
  assert.equal(copperDark['--color-scheme'], 'dark');
  assert.equal(copperDark['--bg-primary'], '#3B1F0E');

  const copperLight = buildThemeCssVariables('burnt-copper', 'en', 'light');
  assert.equal(copperLight['--color-scheme'], 'light');
  assert.equal(copperLight['--text-primary'], '#3B1F0E');
  assert.equal(copperLight['--accent-primary'], '#D2693C');
});
