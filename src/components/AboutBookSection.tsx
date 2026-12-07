/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BookOpen, Layers, CheckCircle, ArrowLeft, MapPin, Sparkles } from 'lucide-react';

interface AboutBookSectionProps {
  onExploreChapters: () => void;
}

export const AboutBookSection: React.FC<AboutBookSectionProps> = ({ onExploreChapters }) => {
  return (
    <section id="about" className="py-16 lg:py-24 border-b border-[#E8E2D6] bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Architectural visual showcase & Full Book Jacket */}
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-4">
            {/* Back-cover blurb (the cover itself is shown as the 3D book at the top of the page) */}
            <div className="relative rounded-2xl overflow-hidden border border-[#DDD5C7] shadow-sm bg-white">
              <div className="absolute top-0 right-0 w-1.5 h-full bg-[#268F0C]" />
              <div className="p-5 sm:p-6 text-right">
                <p className="text-xs text-stone-500 font-semibold mb-1">كلمة الغلاف الخلفي للكتاب</p>
                <p className="text-sm sm:text-base font-bold text-stone-800 leading-loose">
                  «لم تعد المدن تُقام من أجل الإنسان، بل صارت ممرات مزعجة للسيارات، وفقدت ذلك الألق الذي ميّز المدن العريقة ذات الأحياء الحميمة والدروب العامرة، فقد كانت المدن تُبنى للإنسان، وتُخطط على وقع خطواته...»
                </p>
                <span className="block text-xs font-semibold text-[#268F0C] mt-2">
                  — من غلاف كتاب مدن الإنسان، عثمان الطيب
                </span>
              </div>
            </div>

            {/* Endorsement Card */}
            <div className="p-4 rounded-xl bg-white border border-[#E8E2D6] text-right space-y-2">
              <p className="text-xs text-stone-700 italic leading-relaxed">
                «إن كتاب "مدن الإنسان" ليس مجرد دراسة في التخطيط العمراني، بل هو دعوة للتفكير في شكل الحياة الحضرية التي نريدها لأجيالنا القادمة.»
              </p>
              <div className="flex items-center justify-between text-xs text-stone-500 font-semibold border-t border-[#F2ECE3] pt-2">
                <span>د. أمجد إبراهيم سلمان</span>
                <span className="text-[#268F0C]">شهادة نقدية</span>
              </div>
            </div>
          </div>

          {/* Text and book information */}
          <div className="lg:col-span-7 space-y-6 text-right order-1 lg:order-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#268F0C]">
              <BookOpen className="w-4 h-4" />
              <span>عن الكتاب ورسالته</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 leading-tight">
              كتاب «مدن الإنسان» للمؤلف عثمان الطيب
            </h2>

            <p className="text-base sm:text-lg text-stone-700 leading-relaxed">
              يقدم كتاب <strong className="text-stone-900">«مدن الإنسان»</strong> قراءة نقدية وبصرية عميقة للتحولات الدراماتيكية التي طرأت على مدننا العربية والعالمية منذ مطلع القرن العشرين حين تم تسليم مقاليد التخطيط لحساب حركة المركبات الخاصة على حساب راحة وأمان المشاة.
            </p>

            <p className="text-base text-stone-600 leading-relaxed">
              <strong className="text-stone-900 font-bold">10 فصول مترابطة</strong>، من أخطار الطرق السريعة والزحام إلى مدن الغد الإنسانية.
            </p>

            {/* Core themes: titles only, details live on the chapters page */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
              {['استعادة المقياس الإنساني', 'تفكيك وهم توسيع الطرق', 'إحياء الساحات العامة والأرصفة', 'تجارب ونماذج عالمية رائدة'].map((theme) => (
                <li key={theme} className="flex items-center gap-2.5 text-base font-bold text-stone-900">
                  <CheckCircle className="w-5 h-5 text-[#268F0C] shrink-0" aria-hidden="true" />
                  {theme}
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <button
                onClick={onExploreChapters}
                className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-stone-900 hover:bg-stone-800 text-white font-bold text-lg sm:text-xl rounded-2xl transition-all flex items-center justify-center gap-3 cursor-pointer shadow-md whitespace-nowrap"
              >
                <Layers className="w-6 h-6 text-[#C1E2B9]" aria-hidden="true" />
                <span>استعراض فصول الكتاب</span>
                <ArrowLeft className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
