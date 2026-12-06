import React from 'react';
import { Link2, ExternalLink, Calendar } from 'lucide-react';
import { RelatedLink } from '../types';

interface RelatedLinksSectionProps {
  links: RelatedLink[];
}

const formatDate = (iso?: string) => {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });
  } catch {
    return iso;
  }
};

/** Public list of external links about the book, managed from the admin panel. */
export const RelatedLinksSection: React.FC<RelatedLinksSectionProps> = ({ links }) => (
  <section id="links" className="py-16 lg:py-24 border-b border-[#E8E2D6] bg-[#F7F4EE]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-10 text-right">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#268F0C] mb-2">
          <Link2 className="w-4 h-4" aria-hidden="true" />
          <span>قالوا عن الكتاب</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900">روابط ذات صلة</h2>
        <p className="text-stone-600 text-base mt-2 max-w-2xl leading-relaxed">
          مقالات ومراجعات ولقاءات تناولت كتاب «مدن الإنسان» وأفكاره في الصحف والمواقع ومنصات التواصل.
        </p>
      </div>

      {links.length === 0 ? (
        <div className="text-center py-14 bg-white rounded-2xl border border-dashed border-[#DDD5C7] p-8">
          <Link2 className="w-12 h-12 text-stone-300 mx-auto mb-3" aria-hidden="true" />
          <h3 className="text-lg font-bold text-stone-800">لا توجد روابط بعد</h3>
          <p className="text-sm text-stone-500 mt-1">ستُضاف هنا قريباً مقالات ومراجعات عن الكتاب.</p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group h-full flex flex-col p-5 sm:p-6 bg-white rounded-2xl border border-[#E5DDD0] hover:border-[#268F0C] hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-bold text-[#268F0C] truncate">{link.source}</span>
                  {link.date && (
                    <span className="flex items-center gap-1 text-stone-400 whitespace-nowrap tabular-nums">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {formatDate(link.date)}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-lg font-extrabold text-stone-900 leading-snug group-hover:text-[#268F0C] transition-colors">
                  {link.title}
                </h3>
                {link.description && (
                  <p className="mt-2 text-base text-stone-600 leading-relaxed line-clamp-3">{link.description}</p>
                )}
                <span className="mt-auto pt-4 flex items-center gap-1.5 text-sm font-bold text-stone-700 group-hover:text-[#268F0C]">
                  اقرأ في المصدر
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span className="sr-only">(يفتح في نافذة جديدة)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  </section>
);
