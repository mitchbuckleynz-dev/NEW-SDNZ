/**
 * Links to the home fire sprinkler guides on resiguard.co.nz, our
 * residential brand. Plain URLs, no utm_* tags, so search engines see the
 * same address the guides declare as canonical.
 */

const RESIGUARD = 'https://www.resiguard.co.nz';

const GUIDES = [
  {
    href: `${RESIGUARD}/home-fire-sprinkler-cost`,
    title: 'Home fire sprinkler cost in NZ',
    desc: "What you're paying for, what moves the price, and how to get a firm one.",
  },
  {
    href: `${RESIGUARD}/home-fire-sprinklers`,
    title: 'How home fire sprinklers work',
    desc: 'The NZS 4517 standard, building consent, water supply and who can install them.',
  },
  {
    href: `${RESIGUARD}/firefighting-water-tank`,
    title: 'Firefighting water tank rules',
    desc: 'What the firefighting water code asks for on a rural site, and how councils apply it.',
  },
];

export function HomeSprinklerGuides() {
  return (
    <section className="py-16 md:py-20 bg-slate-50 border-t border-slate-200" aria-labelledby="home-guides-heading">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="eyebrow justify-center mb-4">Sprinklers for Houses</p>
          <h2 id="home-guides-heading" className="text-2xl font-semibold text-slate-900 tracking-tight mb-4">
            Building or renovating a house?
          </h2>
          <p className="text-[15px] text-slate-600 leading-relaxed">
            We design home sprinkler systems under our residential brand, Resiguard. These guides cover the basics.
          </p>
        </div>
        <ul className="grid md:grid-cols-3 gap-5 list-none p-0 m-0">
          {GUIDES.map((g) => (
            <li key={g.href} className="card p-6 transition-colors duration-150 hover:border-slate-300">
              <h3 className="text-base font-semibold mb-2 leading-snug">
                <a
                  href={g.href}
                  target="_blank"
                  rel="noopener"
                  className="text-[#3e7d1c] underline underline-offset-2 transition-opacity duration-150 hover:opacity-80"
                >
                  {g.title}
                </a>
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed m-0">{g.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
