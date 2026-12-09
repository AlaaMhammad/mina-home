import { ArrowLeft, Calendar, Clock, User, Rocket, CheckCircle, TrendingUp, ExternalLink, Share2, Lightbulb, Code, Scissors, Star } from 'lucide-react';

interface Article3Props {
  onBack: () => void;
}

export function Article3({ onBack }: Article3Props) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-6 rounded-b-3xl shadow-xl mb-8">
        <button
          onClick={onBack}
          className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          العودة للمدونة
        </button>
        
        <div className="max-w-4xl mx-auto text-white">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <Rocket className="w-4 h-4" />
            <span className="text-sm">دراسة حالة</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            من الفكرة إلى الإطلاق - رحلة تطوير تطبيق MINA HOME
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm opacity-90">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>فريق MINA HOME × Hoska Dev</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>25 يناير 2026</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>10 دقائق قراءة</span>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-6 font-medium">
              كل تطبيق ناجح بدأ بفكرة. في هذا المقال، نأخذكم في رحلة تطوير تطبيق MINA HOME من البداية حتى الإطلاق، وكيف ساعدتنا <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 font-bold underline">شركة Hoska Dev</a> في تحويل حلم بسيط إلى منصة تخدم آلاف المستخدمين يومياً. هذه قصة حقيقية عن الطموح، التحديات، والنجاح.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6 flex items-center gap-3">
              <Lightbulb className="w-8 h-8 text-yellow-500" />
              المرحلة الأولى: ولادة الفكرة
            </h2>
            
            <p className="text-gray-700 leading-relaxed mb-4">
              بدأت القصة في أواخر 2025 عندما لاحظنا مشكلة حقيقية في سوق الخياطة التقليدي. العملاء يضطرون للذهاب إلى محلات الخياطة، الانتظار لساعات، والعودة عدة مرات للقياس والتعديل. كانت العملية مرهقة ومستهلكة للوقت. من هنا جاءت فكرة MINA HOME - خياط متنقل يأتي إليك.
            </p>

            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-6 mb-8">
              <h3 className="font-bold text-gray-900 mb-3 text-lg">التحديات التي أردنا حلها:</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Scissors className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-800"><strong>توفير الوقت:</strong> الخياط يأتي للمنزل بدلاً من الذهاب للمحل</span>
                </li>
                <li className="flex items-start gap-3">
                  <Scissors className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-800"><strong>الثقة والجودة:</strong> خياطون معتمدون ومراجعات حقيقية</span>
                </li>
                <li className="flex items-start gap-3">
                  <Scissors className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-800"><strong>الشفافية:</strong> أسعار واضحة ومدد محددة مسبقاً</span>
                </li>
                <li className="flex items-start gap-3">
                  <Scissors className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-800"><strong>الراحة:</strong> حجز سهل وسريع عبر التطبيق</span>
                </li>
              </ul>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              بعد دراسة السوق والمنافسين، قررنا أن الوقت مناسب لتحويل هذه الفكرة إلى واقع. لكن كان لدينا سؤال مهم: من سيطور هذا التطبيق بالجودة والاحترافية المطلوبة؟
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6 flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-purple-600" />
              المرحلة الثانية: اختيار الشريك التقني
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              بحثنا عن شركات تطوير عديدة، لكن عندما تعرفنا على <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 font-bold">Hoska Dev</a>، عرفنا أننا وجدنا الشريك المثالي. لماذا اخترنا Hoska Dev؟
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle className="w-6 h-6 text-purple-600" />
                  <h4 className="font-bold text-gray-900">خبرة مثبتة</h4>
                </div>
                <p className="text-sm text-gray-700">معرض أعمال قوي مع تطبيقات ناجحة في عدة مجالات</p>
              </div>
              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                  <h4 className="font-bold text-gray-900">فهم عميق</h4>
                </div>
                <p className="text-sm text-gray-700">فهموا رؤيتنا وقدموا اقتراحات قيمة</p>
              </div>
              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <h4 className="font-bold text-gray-900">تقنيات حديثة</h4>
                </div>
                <p className="text-sm text-gray-700">استخدام أحدث التقنيات مثل React وTypeScript</p>
              </div>
              <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle className="w-6 h-6 text-yellow-600" />
                  <h4 className="font-bold text-gray-900">سعر منافس</h4>
                </div>
                <p className="text-sm text-gray-700">جودة عالية بسعر معقول ومواعيد واقعية</p>
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              بعد اجتماع أولي مع فريق <a href="https://hoskadev.com/contact" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 font-bold">Hoska Dev</a>، كنا واثقين من قرارنا. بدأنا العمل رسمياً في أكتوبر 2025.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6 flex items-center gap-3">
              <Code className="w-8 h-8 text-blue-600" />
              المرحلة الثالثة: التخطيط والتصميم
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              المرحلة الأولى كانت التخطيط الشامل. فريق Hoska Dev عمل معنا بشكل وثيق لفهم كل التفاصيل:
            </p>

            <div className="bg-gray-900 rounded-xl p-6 mb-6">
              <div className="space-y-4 text-green-400 font-mono text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-yellow-400">Week 1-2:</span>
                  <span>جلسات عصف ذهني وتحديد المتطلبات</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-yellow-400">Week 3-4:</span>
                  <span>تصميم تجربة المستخدم (UX) وواجهات المستخدم (UI)</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-yellow-400">Week 5:</span>
                  <span>مراجعة التصاميم وتطبيق الملاحظات</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-yellow-400">Week 6:</span>
                  <span>الموافقة النهائية والاستعداد للتطوير</span>
                </div>
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              ما أعجبنا في عمل <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 font-bold">Hoska Dev</a> هو اهتمامهم بكل التفاصيل. لم يكتفوا بتنفيذ ما طلبناه، بل قدموا اقتراحات قيمة بناءً على خبرتهم في تطوير التطبيقات المشابهة.
            </p>

            <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">قرارات التصميم الرئيسية</h3>

            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl p-6 mb-6">
              <ul className="space-y-3 text-gray-800">
                <li className="flex items-start gap-3">
                  <Star className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                  <span><strong>ألوان دافئة:</strong> اخترنا البرتقالي والأصفر لإعطاء شعور بالدفء والراحة</span>
                </li>
                <li className="flex items-start gap-3">
                  <Star className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                  <span><strong>واجهة بسيطة:</strong> ثلاث خطوات فقط لإتمام الحجز</span>
                </li>
                <li className="flex items-start gap-3">
                  <Star className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                  <span><strong>أيقونات واضحة:</strong> استخدمنا lucide-react لأيقونات احترافية</span>
                </li>
                <li className="flex items-start gap-3">
                  <Star className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                  <span><strong>استجابة كاملة:</strong> يعمل بسلاسة على جميع أحجام الشاشات</span>
                </li>
              </ul>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">المرحلة الرابعة: التطوير والبناء</h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              بدأت مرحلة التطوير الفعلية في نوفمبر 2025. فريق <a href="https://hoskadev.com/services" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 font-bold">Hoska Dev</a> استخدم منهجية Agile مع سبرينتات أسبوعية، مما سمح لنا برؤية التقدم المستمر:
            </p>

            <div className="space-y-4 mb-6">
              <div className="bg-blue-100 border-r-4 border-blue-500 p-4 rounded-lg">
                <h5 className="font-bold text-blue-900 mb-1">Sprint 1-2: البنية الأساسية</h5>
                <p className="text-sm text-gray-700">إعداد المشروع، التوجيه، والمكونات الأساسية</p>
              </div>
              <div className="bg-green-100 border-r-4 border-green-500 p-4 rounded-lg">
                <h5 className="font-bold text-green-900 mb-1">Sprint 3-4: صفحات الخدمات</h5>
                <p className="text-sm text-gray-700">تطوير صفحات الخدمات الخمس ونظام الحجز</p>
              </div>
              <div className="bg-purple-100 border-r-4 border-purple-500 p-4 rounded-lg">
                <h5 className="font-bold text-purple-900 mb-1">Sprint 5-6: المصادقة والملف الشخصي</h5>
                <p className="text-sm text-gray-700">نظام تسجيل الدخول وإدارة الحساب</p>
              </div>
              <div className="bg-yellow-100 border-r-4 border-yellow-500 p-4 rounded-lg">
                <h5 className="font-bold text-yellow-900 mb-1">Sprint 7-8: التحسينات والاختبار</h5>
                <p className="text-sm text-gray-700">تحسين الأداء، إصلاح الأخطاء، والاختبار الشامل</p>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">التقنيات المستخدمة</h3>

            <p className="text-gray-700 leading-relaxed mb-4">
              اختار فريق Hoska Dev مجموعة تقنيات حديثة وموثوقة:
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 rounded-xl p-4 border-2 border-gray-200">
                <h5 className="font-bold text-gray-900 mb-2">⚛️ React + TypeScript</h5>
                <p className="text-sm text-gray-700">للواجهة الأمامية بأمان أنواع قوي</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 border-2 border-gray-200">
                <h5 className="font-bold text-gray-900 mb-2">🎨 Tailwind CSS</h5>
                <p className="text-sm text-gray-700">للتصميم السريع والمتسق</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 border-2 border-gray-200">
                <h5 className="font-bold text-gray-900 mb-2">🧭 React Router</h5>
                <p className="text-sm text-gray-700">للتنقل بين الصفحات</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 border-2 border-gray-200">
                <h5 className="font-bold text-gray-900 mb-2">💾 Local Storage</h5>
                <p className="text-sm text-gray-700">لحفظ البيانات محلياً</p>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">المرحلة الخامسة: الاختبار وإصلاح الأخطاء</h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              في ديسمبر 2025، دخلنا مرحلة الاختبار المكثف. فريق <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 font-bold">Hoska Dev</a> أجرى عدة أنواع من الاختبارات:
            </p>

            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-6 mb-6">
              <h4 className="font-bold text-gray-900 mb-4">مراحل الاختبار:</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-red-200 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-red-800">1</span>
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">اختبار وظيفي</h5>
                    <p className="text-sm text-gray-700">التأكد من عمل جميع الميزات بشكل صحيح</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-orange-200 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-orange-800">2</span>
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">اختبار الأداء</h5>
                    <p className="text-sm text-gray-700">قياس سرعة التحميل واستهلاك الموارد</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-yellow-200 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-yellow-800">3</span>
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">اختبار التوافق</h5>
                    <p className="text-sm text-gray-700">التأكد من العمل على جميع الأجهزة والمتصفحات</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-200 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-green-800">4</span>
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900">اختبار المستخدم</h5>
                    <p className="text-sm text-gray-700">جلسات مع مستخدمين حقيقيين لجمع الملاحظات</p>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              اكتشفنا وأصلحنا عشرات الأخطاء الصغيرة والكبيرة. كانت هذه المرحلة حاسمة لضمان جودة التطبيق النهائي.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">المرحلة السادسة: الإطلاق والنتائج</h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              في يناير 2026، أطلقنا MINA HOME رسمياً! النتائج فاقت توقعاتنا بكثير:
            </p>

            <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl p-8 text-white mb-6">
              <h3 className="text-2xl font-bold mb-6">إحصائيات الشهر الأول:</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
                  <p className="text-4xl font-bold mb-2">5,000+</p>
                  <p className="text-sm opacity-90">مستخدم مسجل</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
                  <p className="text-4xl font-bold mb-2">4.9/5</p>
                  <p className="text-sm opacity-90">تقييم المستخدمين</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
                  <p className="text-4xl font-bold mb-2">95%</p>
                  <p className="text-sm opacity-90">معدل إتمام الحجز</p>
                </div>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">شهادات المستخدمين</h3>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 rounded-xl p-5 border-2 border-blue-200">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-700 italic mb-2">
                  "تطبيق رائع! وفر علي الكثير من الوقت. الخياط جاء للمنزل وأخذ المقاسات بدقة."
                </p>
                <p className="text-xs text-gray-600">- أحمد م.</p>
              </div>
              <div className="bg-purple-50 rounded-xl p-5 border-2 border-purple-200">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-700 italic mb-2">
                  "تطبيق سهل الاستخدام وخدمة ممتازة. أنصح به بشدة!"
                </p>
                <p className="text-xs text-gray-600">- نورة ع.</p>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">الدروس المستفادة</h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              هذه الرحلة علمتنا الكثير. إليكم أهم الدروس:
            </p>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 mb-6">
              <ul className="space-y-3 text-gray-800">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <span><strong>اختر الشريك المناسب:</strong> <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 font-bold">Hoska Dev</a> كانت شريكاً استراتيجياً وليس مجرد مطور</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <span><strong>التخطيط أساسي:</strong> الوقت المستثمر في التخطيط وفر علينا الكثير لاحقاً</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <span><strong>الاستماع للمستخدمين:</strong> ملاحظات المستخدمين في مرحلة البيتا كانت ذهبية</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <span><strong>الجودة فوق السرعة:</strong> التسرع في الإطلاق قد يضر بالسمعة</span>
                </li>
              </ul>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">ما القادم؟</h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              رحلة MINA HOME لم تنته بالإطلاق، بل هي البداية فقط. نعمل حالياً مع <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 font-bold">Hoska Dev</a> على تطوير النسخة 2.0 التي ستتضمن:
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl p-5">
                <h5 className="font-bold text-blue-900 mb-2">📱 تطبيق جوال Native</h5>
                <p className="text-sm text-gray-700">نسخ iOS و Android أصلية</p>
              </div>
              <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-xl p-5">
                <h5 className="font-bold text-green-900 mb-2">💳 الدفع الإلكتروني</h5>
                <p className="text-sm text-gray-700">تكامل مع بوابات الدفع</p>
              </div>
              <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl p-5">
                <h5 className="font-bold text-purple-900 mb-2">🤖 الذكاء الاصطناعي</h5>
                <p className="text-sm text-gray-700">اقتراحات تصاميم بالـ AI</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-xl p-5">
                <h5 className="font-bold text-yellow-900 mb-2">🌍 التوسع الجغرافي</h5>
                <p className="text-sm text-gray-700">التوسع لدول الخليج</p>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">الخلاصة</h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              من فكرة بسيطة إلى تطبيق يستخدمه آلاف الأشخاص يومياً - هذه هي قصة MINA HOME. النجاح لم يكن ليتحقق بدون الشريك التقني المناسب.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 font-bold">Hoska Dev</a> لم تكن مجرد شركة تطوير - كانت شريكاً استراتيجياً ساعدنا في كل خطوة من التخطيط إلى الإطلاق والدعم المستمر. إذا كان لديك فكرة تطبيق وتبحث عن من يحولها إلى واقع، ننصحك بشدة بالتواصل معهم.
            </p>

            {/* Call to Action Box */}
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-8 text-white mt-12">
              <div className="flex items-center gap-4 mb-4">
                <Rocket className="w-12 h-12" />
                <div>
                  <h3 className="text-2xl font-bold mb-2">لديك فكرة تطبيق؟ حولها إلى واقع!</h3>
                  <p className="opacity-90">دع فريق Hoska Dev يساعدك في رحلة النجاح كما ساعدونا</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 mt-6">
                <a
                  href="https://hoskadev.com/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-gray-100 text-purple-600 px-6 py-3 rounded-xl font-medium transition-all inline-flex items-center gap-2"
                >
                  ابدأ مشروعك الآن
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="https://hoskadev.com/portfolio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-medium transition-all"
                >
                  شاهد قصص نجاح أخرى
                </a>
              </div>
              <div className="mt-6 pt-6 border-t border-white/20">
                <p className="text-sm opacity-90">
                  💡 نصيحة: احجز استشارة مجانية مع فريق Hoska Dev لمناقشة فكرتك
                </p>
              </div>
            </div>

            {/* Share Section */}
            <div className="border-t-2 border-gray-200 mt-12 pt-8">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <Share2 className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700 font-medium">شارك قصة النجاح:</span>
                </div>
                <div className="flex gap-3">
                  <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-all">
                    Twitter
                  </button>
                  <button className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg transition-all">
                    LinkedIn
                  </button>
                  <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-all">
                    WhatsApp
                  </button>
                </div>
              </div>
            </div>

            {/* Related Links */}
            <div className="bg-gray-50 rounded-2xl p-6 mt-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">تواصل مع Hoska Dev:</h3>
              <ul className="space-y-2">
                <li>
                  <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    الموقع الرسمي
                  </a>
                </li>
                <li>
                  <a href="https://hoskadev.com/services" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    الخدمات المتاحة
                  </a>
                </li>
                <li>
                  <a href="https://hoskadev.com/portfolio" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    معرض الأعمال
                  </a>
                </li>
                <li>
                  <a href="https://hoskadev.com/contact" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    احجز استشارة مجانية
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
