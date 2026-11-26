import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { BUSINESS_INFO, FAQ_ITEMS, FaqItem } from '../data/businessData';

const FAQ_CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'Pricing',
  'Response & Emergency',
  'Building Contracts',
  'General',
];

export function FaqSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqItem['category']>('All');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const visibleItems =
    selectedCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-slate-200 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Intro + Category Filter */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-blue-700">
              Frequently Asked Questions
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B192C] sm:text-4xl [text-wrap:balance]"
            >
              Clear answers on pricing, response times, and plumbing contracts.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Have an urgent leak or planning a multi-floor installation? Review our
              standard procedures below or call us directly for immediate help.
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-slate-100 p-1">
              {FAQ_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(category);
                      const first =
                        category === 'All'
                          ? FAQ_ITEMS[0]
                          : FAQ_ITEMS.find((item) => item.category === category);
                      if (first) setOpenId(first.id);
                    }}
                    className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                      isActive
                        ? 'bg-[#0B192C] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#0B192C]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <p className="text-sm font-medium text-slate-700">
                Need immediate clarification?
              </p>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="mt-2 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B192C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Accessible FAQ Accordion */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {visibleItems.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `${item.id}-panel`;
                const buttonId = `${item.id}-button`;

                return (
                  <div key={item.id} className="px-6 py-5">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
                      >
                        <div>
                          <span className="block text-xs font-medium text-blue-700">
                            {item.category}
                          </span>
                          <span className="mt-1 block font-display text-base font-bold text-[#0B192C] sm:text-lg">
                            {item.question}
                          </span>
                        </div>
                        <ChevronDown
                          className={`mt-1 h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-blue-700' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="mt-3 pr-8 text-sm leading-relaxed text-slate-600 sm:text-base"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
