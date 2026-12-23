import { ArrowUp, Mail, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons.jsx';

export function Footer({
  name,
  title,
  rightsText,
  builtWithText,
  backToTopLabel,
  githubUrl,
  linkedinUrl,
  email,
  whatsAppUrl,
}) {
  const socialLinks = [
    ...(githubUrl ? [{ href: githubUrl, label: 'GitHub', Icon: GithubIcon, external: true }] : []),
    ...(linkedinUrl
      ? [{ href: linkedinUrl, label: 'LinkedIn', Icon: LinkedinIcon, external: true }]
      : []),
    { href: `mailto:${email}`, label: 'Email', Icon: Mail, external: false },
    { href: whatsAppUrl, label: 'WhatsApp', Icon: Phone, external: true },
  ];

  return (
    <footer
      className="border-t backdrop-blur-lg theme-transition"
      style={{
        borderColor: 'var(--card-border)',
        backgroundColor: 'color-mix(in srgb, var(--bg-primary) 82%, transparent)',
      }}
    >
      <div className="mx-auto flex max-w-7xl 2xl:max-w-[1400px] flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-start">
          <p className="font-heading text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            {name} — {title}
          </p>
          <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
            © {new Date().getFullYear()} {name}. {rightsText} {builtWithText}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {socialLinks.map(({ href, label, Icon, external }) => (
            <a
              key={label}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer' : undefined}
              aria-label={label}
              style={{
                borderRadius: 'var(--radius-button)',
                borderColor: 'var(--card-border)',
                backgroundColor: 'color-mix(in srgb, var(--bg-surface) 35%, var(--bg-primary))',
                color: 'var(--text-secondary)',
              }}
              className="flex h-10 w-10 items-center justify-center border hover:brightness-125 theme-transition"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
          <a
            href="#hero"
            aria-label={backToTopLabel}
            style={{
              borderRadius: 'var(--radius-button)',
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              color: 'var(--btn-text)',
            }}
            className="inline-flex h-10 items-center gap-1.5 px-3.5 text-xs font-semibold hover:brightness-110 theme-transition"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{backToTopLabel}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
