import { useLanguage } from '../contexts/LanguageContext';

const CONTENT = {
  fr: {
    eyebrow: 'Une approche concrète',
    title: <>Du besoin à une <em className="italic text-[#1F4A3E] dark:text-[#7EB8A6]">solution utile.</em></>,
    intro: "Je m’intéresse à la façon dont le web et l’intelligence artificielle peuvent simplifier le quotidien, rendre les idées plus accessibles et aider les projets à prendre forme. Mon travail consiste à transformer un besoin parfois complexe en une expérience numérique claire, cohérente et facile à utiliser.",
    pillars: [
      { number: '01', title: 'Concevoir', body: 'Clarifier l’objectif, organiser les fonctionnalités et imaginer un parcours simple avant de construire.' },
      { number: '02', title: 'Développer', body: 'Créer des sites et plateformes web responsives, en accordant de l’importance à la structure, à la lisibilité et à la fiabilité.' },
      { number: '03', title: 'Augmenter', body: 'Intégrer l’IA et l’automatisation lorsqu’elles apportent un bénéfice concret, sans ajouter de complexité inutile.' },
    ],
    noteLabel: 'Ma ligne directrice',
    note: 'La technologie doit servir l’usage. Une bonne solution n’est pas seulement moderne : elle répond à un vrai besoin.',
  },
  en: {
    eyebrow: 'A practical approach',
    title: <>From a need to a <em className="italic text-[#1F4A3E] dark:text-[#7EB8A6]">useful solution.</em></>,
    intro: 'I explore how the web and artificial intelligence can simplify everyday work, make ideas more accessible, and help projects take shape. My role is to turn sometimes complex needs into clear, coherent, and easy-to-use digital experiences.',
    pillars: [
      { number: '01', title: 'Shape', body: 'Clarify the goal, organize the features, and map a straightforward user journey before building.' },
      { number: '02', title: 'Build', body: 'Create responsive websites and platforms, with care for structure, readability, and reliability.' },
      { number: '03', title: 'Enhance', body: 'Integrate AI and automation when they bring tangible value, without adding unnecessary complexity.' },
    ],
    noteLabel: 'A guiding principle',
    note: 'Technology should serve people. A good solution is not simply modern; it solves a real need.',
  },
};

export function AboutApproachSection() {
  const { locale } = useLanguage();
  const content = CONTENT[locale];

  return (
    <section className="border-y border-[#DDD5C7] dark:border-[#2E2A25] bg-[#EFE9DE]/45 dark:bg-[#1C1A17]/50">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A544B] dark:text-[#B3AB9C] mb-5">{content.eyebrow}</p>
            <h2 className="font-serif font-normal text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.08] tracking-[-0.02em] text-[#1B1917] dark:text-[#F3EFE6]">{content.title}</h2>
            <p className="mt-6 text-[15px] leading-[1.8] text-[#5A544B] dark:text-[#B3AB9C]">{content.intro}</p>
          </div>
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#DDD5C7] dark:divide-[#2E2A25] border-t border-[#DDD5C7] dark:border-[#2E2A25]">
              {content.pillars.map((item) => (
                <article key={item.number} className="grid grid-cols-[42px_1fr] gap-4 py-5">
                  <span className="font-mono text-[11px] text-[#1F4A3E] dark:text-[#7EB8A6] pt-1">{item.number}</span>
                  <div>
                    <h3 className="font-serif text-[22px] text-[#1B1917] dark:text-[#F3EFE6]">{item.title}</h3>
                    <p className="mt-2 text-[14px] leading-[1.75] text-[#5A544B] dark:text-[#B3AB9C]">{item.body}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-7 border-l-2 border-[#1F4A3E] dark:border-[#7EB8A6] pl-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5A544B] dark:text-[#B3AB9C]">{content.noteLabel}</p>
              <p className="mt-2 font-serif text-[19px] leading-[1.45] text-[#1B1917] dark:text-[#F3EFE6]">{content.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
