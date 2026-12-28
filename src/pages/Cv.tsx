import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Download, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { cvData, type CvContact } from '../data/cvData';
import { useLanguage } from '../i18n/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { cvMeta } from '../lib/routeMetaPages';
import '../styles/Cv.css';

const Telegram = ({ className = 'h-4 w-4' }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 10l-4 4l6 6l4 -16l-18 7l4 2l2 6l3 -4" />
  </svg>
);

const CONTACT_ICONS = {
  phone: Phone,
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  telegram: Telegram,
  location: MapPin,
} as const;

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 flex items-center gap-2 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-brand-accent">
      <span className="text-brand-primary" aria-hidden="true">
        ›
      </span>
      <span>{children}</span>
    </h2>
  );
}

export default function Cv() {
  const { language } = useLanguage();
  const { pathname } = useLocation();
  const path = pathname === '/profile' || pathname.startsWith('/profile/') ? '/profile' : '/cv';

  useDocumentMeta(cvMeta(path, language));
  useScrollToTop();

  useEffect(() => {
    document.body.classList.add('cv-page');
    return () => document.body.classList.remove('cv-page');
  }, []);

  const labels = cvData.labels;
  const primaryContacts = cvData.contacts.filter(({ id }) => id === 'phone' || id === 'email');
  const socialContacts = cvData.contacts.filter(
    ({ id }) => id === 'github' || id === 'linkedin' || id === 'telegram'
  );
  const locationContacts = cvData.contacts.filter(({ id }) => id === 'location');

  const renderContact = (contact: CvContact) => {
    const Icon = CONTACT_ICONS[contact.id];
    const external = contact.href?.startsWith('http') ?? false;
    return (
      <li key={`${contact.id}-${contact.value}`} className="flex min-w-0 items-center gap-1.5">
        <Icon className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
        {contact.href ? (
          <a
            href={contact.href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            className="break-all hover:text-brand-primary transition-colors"
          >
            {contact.value}
          </a>
        ) : (
          <span>{contact.value}</span>
        )}
      </li>
    );
  };

  return (
    <article className="cv-document container mx-auto max-w-5xl px-4 py-10 md:py-14">
      <header className="cv-header cv-card bg-brand-surface border border-brand-border rounded-lg p-6 md:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start gap-6">
          <img
            src={`${import.meta.env.BASE_URL}${cvData.photo}`}
            alt={cvData.name}
            width={900}
            height={1124}
            className="cv-photo w-28 sm:w-36 md:w-40 aspect-[900/1124] shrink-0 rounded-lg border border-brand-border object-cover bg-brand-bg"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <h1 className="text-2xl sm:text-3xl font-bold text-brand-primary">{cvData.name}</h1>
              <button
                type="button"
                onClick={() => window.print()}
                data-cv-no-print
                aria-label={labels.downloadPdf[language]}
                title={labels.downloadPdf[language]}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-brand-border bg-brand-bg text-brand-primary hover:border-brand-primary/40 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1 font-mono text-sm sm:text-base text-brand-accent">
              {cvData.headline[language]}
            </p>
            <div className="mt-4 flex flex-col gap-2 text-sm text-brand-text">
              <ul className="flex w-full flex-wrap items-center gap-x-5 gap-y-2">
                {primaryContacts.map(renderContact)}
              </ul>
              <ul className="flex w-full flex-wrap items-center gap-x-5 gap-y-2">
                {socialContacts.map(renderContact)}
              </ul>
              <ul className="flex w-full flex-wrap items-center gap-x-5 gap-y-2">
                {locationContacts.map(renderContact)}
              </ul>
            </div>
          </div>
        </div>
      </header>

      <section className="cv-summary cv-card mt-6 bg-brand-surface border border-brand-border rounded-lg p-6 md:p-8">
        <SectionTitle>{labels.profile[language]}</SectionTitle>
        <p className="text-sm md:text-base leading-relaxed text-brand-text/80 text-justify">
          {cvData.profile[language]}
        </p>
      </section>

      <section className="cv-card mt-6 bg-brand-surface border border-brand-border rounded-lg p-6 md:p-8">
        <SectionTitle>{labels.experience[language]}</SectionTitle>
        <div className="space-y-6">
          {cvData.experience.map((job, jobIndex) => (
            <div
              key={`${job.company.en}-${jobIndex}`}
              className="cv-entry border-t border-brand-border pt-5 first:border-t-0 first:pt-0"
            >
              <h3 className="text-base font-bold text-brand-primary">{job.company[language]}</h3>
              <div className="mt-2 space-y-4">
                {job.roles.map((role, roleIndex) => (
                  <div key={`${role.title.en}-${role.period.en}-${roleIndex}`} className="cv-role">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <p className="text-sm font-semibold text-brand-text">{role.title[language]}</p>
                      <p className="font-mono text-xs text-brand-accent sm:whitespace-nowrap">
                        {role.period[language]} · {role.location[language]}
                      </p>
                    </div>
                    {role.bullets && (
                      <ul className="mt-2 space-y-1.5">
                        {role.bullets[language].map((bullet) => (
                          <li key={bullet} className="flex gap-2 text-sm text-brand-text/80">
                            <span className="text-brand-primary font-bold" aria-hidden="true">
                              ›
                            </span>
                            <span className="text-justify">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="cv-grid mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="cv-block cv-card bg-brand-surface border border-brand-border rounded-lg p-6 md:p-8">
          <SectionTitle>{labels.education[language]}</SectionTitle>
          <div className="space-y-3">
            {cvData.education.map((entry) => (
              <div key={entry.degree.en}>
                <p className="text-sm font-semibold text-brand-text">{entry.degree[language]}</p>
                <p className="mt-1 font-mono text-xs text-brand-accent">{entry.period}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="cv-block cv-card bg-brand-surface border border-brand-border rounded-lg p-6 md:p-8">
          <SectionTitle>{labels.languages[language]}</SectionTitle>
          <ul className="space-y-1.5">
            {cvData.languages[language].map((languageItem) => (
              <li key={languageItem} className="flex gap-2 text-sm text-brand-text/80">
                <span className="text-brand-primary font-bold" aria-hidden="true">
                  ›
                </span>
                <span>{languageItem}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="cv-block cv-card bg-brand-surface border border-brand-border rounded-lg p-6 md:p-8">
          <SectionTitle>{labels.certifications[language]}</SectionTitle>
          <ul className="space-y-1.5">
            {cvData.certifications[language].map((certification) => (
              <li key={certification} className="flex gap-2 text-sm text-brand-text/80">
                <span className="text-brand-primary font-bold" aria-hidden="true">
                  ›
                </span>
                <span>{certification}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="cv-card mt-6 bg-brand-surface border border-brand-border rounded-lg p-6 md:p-8">
        <SectionTitle>{labels.skills[language]}</SectionTitle>
        <ul className="space-y-1.5">
          {cvData.skills[language].map((skill) => (
            <li key={skill} className="flex gap-2 text-sm text-brand-text/80">
              <span className="text-brand-primary font-bold" aria-hidden="true">
                ›
              </span>
              <span>{skill}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="cv-card mt-6 bg-brand-surface border border-brand-border rounded-lg p-6 md:p-8">
        <SectionTitle>{labels.techStack[language]}</SectionTitle>
        <div className="space-y-4">
          {cvData.techStack.map((group) => (
            <div key={group.label.en}>
              <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wide text-brand-accent">
                {group.label[language]}
              </h3>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center rounded-md border border-brand-border bg-brand-bg px-2.5 py-1 font-mono text-xs text-brand-text/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
