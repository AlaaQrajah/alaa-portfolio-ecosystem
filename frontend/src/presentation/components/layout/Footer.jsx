import { ArrowUp, Github, Mail, Phone } from 'lucide-react';

export function Footer({
  name,
  title,
  rightsText,
  builtWithText,
  backToTopLabel,
  githubUrl,
  email,
  whatsAppUrl,
}) {
  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-obsidian/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-start">
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            {name} — {title}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} {name}. {rightsText} {builtWithText}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:border-cyan-500 hover:text-cyan-500 transition-colors"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${email}`}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:border-cyan-500 hover:text-cyan-500 transition-colors"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:border-cyan-500 hover:text-cyan-500 transition-colors"
          >
            <Phone className="h-4 w-4" />
          </a>
          <a
            href="#hero"
            aria-label={backToTopLabel}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-slate-800 px-3.5 text-xs font-semibold text-white hover:bg-cyan-600 transition-colors"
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
