import { ExternalLink } from 'lucide-react';
import ConsoleHeading from '../ui/ConsoleHeading';
import { useLanguage } from '../../i18n/LanguageContext';

const platformMeta: Record<string, { img: string; link: string }> = {
  Legiit: {
    img: 'img_platform_legiit_1x1.webp',
    link: 'https://legiit.com/lanetting'
  },
  Contra: {
    img: 'img_platform_contra_1x1.webp',
    link: 'https://contra.com/luis_antonio_lanetti_kl77nmhr/services?r=luis_antonio_lanetti_kl77nmhr'
  },
  Upwork: {
    img: 'img_platform_upwork_1x1.webp',
    link: 'https://www.upwork.com/freelancers/~01eee7a32f933b7192'
  },
  Workana: {
    img: 'img_platform_workana_1x1.webp',
    link: 'https://www.workana.com/freelancer/792227c4dfc8973ca689e30178d2899d'
  }
};

export default function Platforms() {
  const { t } = useLanguage();

  return (
    <section id="platforms" className="py-12 md:py-16 bg-brand-surface border-y border-brand-border">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-5 flex flex-col items-center">
          <ConsoleHeading command={t.platforms.command} text={t.platforms.title} className="text-xl sm:text-2xl md:text-4xl font-bold text-brand-primary mb-4" />
          <p className="text-brand-accent max-w-2xl mx-auto">
            {t.platforms.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-3">
          {t.platforms.items.map((platform) => {
            const meta = platformMeta[platform.name];
            if (!meta) return null;

            return (
              <a
                key={platform.name}
                href={meta.link}
                data-va-event="platform_click"
                data-va-platform={platform.name.toLowerCase()}
                className="group block bg-brand-bg border border-brand-border rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
              >
                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 shrink-0 bg-brand-surface border border-brand-border rounded-lg overflow-hidden flex items-center justify-center group-hover:border-brand-primary transition-colors">
                    <img
                      src={`${import.meta.env.BASE_URL}${meta.img}`}
                      alt={platform.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-brand-primary">{platform.name}</h3>
                      <ExternalLink className="w-5 h-5 text-brand-accent group-hover:text-brand-primary transition-colors" />
                    </div>
                    <p  className="text-brand-text/70 text-sm leading-relaxed mb-4">
                      {platform.description}
                    </p>
                    <span className="mt-1 inline-flex items-center gap-1.5 rounded-md border border-brand-primary/40 bg-brand-primary/5 px-3 py-1.5 text-sm font-medium text-brand-primary transition-colors group-hover:border-brand-primary group-hover:bg-brand-primary group-hover:text-brand-surface">
                      {t.platforms.viewProfile}
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}