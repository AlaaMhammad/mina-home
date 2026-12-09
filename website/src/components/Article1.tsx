import { ArrowLeft, Calendar, Clock, User, Code, CheckCircle, TrendingUp, ExternalLink, Share2 } from 'lucide-react';

interface Article1Props {
  onBack: () => void;
}

export function Article1({ onBack }: Article1Props) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-b-3xl shadow-xl mb-8">
        <button
          onClick={onBack}
          className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          العودة للمدونة
        </button>
        
        <div className="max-w-4xl mx-auto text-white">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <Code className="w-4 h-4" />
            <span className="text-sm">تطوير الويب</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            كيف تبني تطبيق ويب احترافي مع React وTypeScript
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm opacity-90">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>فريق Hoska Dev</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>15 يناير 2026</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>12 دقيقة قراءة</span>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
          {/* Intro */}
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-6 font-medium">
              في عالم تطوير الويب الحديث، أصبح بناء تطبيقات ويب احترافية وقابلة للتطوير أمراً ضرورياً لنجاح أي مشروع رقمي. في هذا المقال، سنستكشف كيفية بناء تطبيق ويب متكامل باستخدام React وTypeScript، وهي التقنيات التي تعتمد عليها <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold underline">شركة Hoska Dev</a> في تطوير مشاريعها الناجحة.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6 flex items-center gap-3">
              <Code className="w-8 h-8 text-orange-600" />
              لماذا React وTypeScript؟
            </h2>
            
            <p className="text-gray-700 leading-relaxed mb-4">
              قبل أن نبدأ في رحلة التطوير، من المهم أن نفهم لماذا نختار هذه التقنيات بالذات. React هي مكتبة JavaScript قوية طورتها Facebook لبناء واجهات المستخدم التفاعلية، بينما TypeScript يضيف طبقة من الأمان والوضوح إلى كودك من خلال نظام الأنواع القوي.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a>، نستخدم هذه التقنيات لأنها توفر:
            </p>

            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl p-6 mb-8">
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-800"><strong>أداء عالي:</strong> React تستخدم Virtual DOM مما يجعل التطبيقات سريعة ومستجيبة</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-800"><strong>إعادة استخدام المكونات:</strong> يمكنك بناء مكونات قابلة لإعادة الاستخدام توفر الوقت والجهد</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-800"><strong>أمان الكود:</strong> TypeScript يكتشف الأخطاء قبل التشغيل مما يقلل من البقز في الإنتاج</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-800"><strong>مجتمع ضخم:</strong> دعم مستمر ومكتبات وأدوات لا حصر لها</span>
                </li>
              </ul>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">الخطوات الأساسية لبناء تطبيق احترافي</h2>

            <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">1. إعداد البيئة التطويرية</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              أول خطوة في بناء أي تطبيق هي إعداد بيئة العمل بشكل صحيح. في Hoska Dev، نوصي باستخدام Vite كأداة بناء حديثة وسريعة بدلاً من Create React App التقليدي. Vite يوفر سرعة تطوير فائقة وبناء محسّن للإنتاج.
            </p>

            <div className="bg-gray-900 rounded-xl p-6 mb-6 overflow-x-auto">
              <code className="text-green-400 font-mono text-sm">
                npm create vite@latest my-app -- --template react-ts<br />
                cd my-app<br />
                npm install<br />
                npm run dev
              </code>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              هذه الأوامر البسيطة ستنشئ لك مشروع React مع TypeScript جاهز للعمل في ثوانٍ معدودة. خبراء <a href="https://hoskadev.com/services" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a> يستخدمون هذه الطريقة في جميع مشاريعهم الحديثة.
            </p>

            <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">2. بنية المشروع الاحترافية</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              تنظيم الكود هو أساس أي مشروع ناجح. بعد سنوات من الخبرة في تطوير عشرات التطبيقات، طور فريق <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a> بنية محددة للمشاريع تضمن قابلية الصيانة والتوسع:
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-6 border-2 border-gray-200">
              <pre className="text-sm text-gray-800 font-mono overflow-x-auto">
{`src/
├── components/      # المكونات القابلة لإعادة الاستخدام
│   ├── ui/          # مكونات واجهة المستخدم الأساسية
│   └── features/    # مكونات مرتبطة بميزات محددة
├── pages/           # صفحات التطبيق
├── hooks/           # Custom React Hooks
├── services/        # استدعاءات API والمنطق التجاري
├── types/           # تعريفات TypeScript
├── utils/           # دوال مساعدة
└── styles/          # ملفات التنسيق`}
              </pre>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              هذه البنية المنظمة تسمح للفريق بالعمل بكفاءة وتسهل إضافة ميزات جديدة دون التأثير على الكود الموجود. كما أنها تتبع أفضل الممارسات التي تطبقها الشركات الرائدة في التطوير.
            </p>

            <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">3. إنشاء المكونات بطريقة احترافية</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              المكونات هي لبنات بناء تطبيقات React. في Hoska Dev، نتبع نهجاً محدداً لإنشاء مكونات قوية وقابلة لإعادة الاستخدام. دعونا نرى مثالاً على مكون Button احترافي:
            </p>

            <div className="bg-gray-900 rounded-xl p-6 mb-6 overflow-x-auto">
              <code className="text-green-400 font-mono text-sm whitespace-pre">
{`interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  disabled = false
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={\`btn btn-\${variant} btn-\${size}\`}
    >
      {children}
    </button>
  );
}`}
              </code>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              هذا المثال يوضح كيفية استخدام TypeScript لتحديد أنواع الخصائص بوضوح، مما يمنع الأخطاء ويحسن تجربة التطوير. هذا النهج المتبع في <a href="https://hoskadev.com/portfolio" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">مشاريع Hoska Dev</a> يضمن كوداً نظيفاً وآمناً.
            </p>

            <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">4. إدارة الحالة بذكاء</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              إدارة الحالة (State Management) هي أحد أهم جوانب تطبيقات React. للتطبيقات الصغيرة والمتوسطة، يكفي استخدام useState و useContext المدمجين في React. أما للتطبيقات الكبيرة، فننصح باستخدام مكتبات مثل Zustand أو Redux Toolkit.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              فريق <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a> يفضل Zustand لبساطته وقوته. إليك مثال على استخدامه:
            </p>

            <div className="bg-gray-900 rounded-xl p-6 mb-6 overflow-x-auto">
              <code className="text-green-400 font-mono text-sm whitespace-pre">
{`import { create } from 'zustand';

interface UserStore {
  user: User | null;
  setUser: (user: User) => void;
  logout: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  logout: () => set({ user: null })
}));`}
              </code>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">5. التعامل مع البيانات والـ API</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              معظم التطبيقات الحديثة تحتاج للتواصل مع الخوادم للحصول على البيانات أو إرسالها. في Hoska Dev، نستخدم React Query (TanStack Query) لإدارة البيانات من الخوادم بطريقة فعالة ومع ميزات متقدمة مثل التخزين المؤقت وإعادة المحاولة التلقائية.
            </p>

            <div className="bg-gray-900 rounded-xl p-6 mb-6 overflow-x-auto">
              <code className="text-green-400 font-mono text-sm whitespace-pre">
{`import { useQuery } from '@tanstack/react-query';

function UserProfile() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['user'],
    queryFn: () => fetch('/api/user').then(r => r.json())
  });

  if (isLoading) return <div>جاري التحميل...</div>;
  if (error) return <div>حدث خطأ</div>;

  return <div>{data.name}</div>;
}`}
              </code>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">6. التنسيق والتصميم مع Tailwind CSS</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              التصميم الجميل والمستجيب ضروري لنجاح أي تطبيق. Tailwind CSS هو إطار عمل CSS يسمح لك ببناء واجهات مخصصة بسرعة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a>، نستخدم Tailwind في جميع مشاريعنا الحديثة لأنه يوفر:
            </p>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 mb-6">
              <ul className="space-y-2 text-gray-800">
                <li>• تطوير سريع دون الحاجة لكتابة CSS مخصص</li>
                <li>• تصميم متسق عبر التطبيق بالكامل</li>
                <li>• استجابة تلقائية لجميع الأجهزة</li>
                <li>• حجم ملف CSS نهائي صغير جداً</li>
              </ul>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">7. الأمان وأفضل الممارسات</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              الأمان ليس خياراً، بل ضرورة. عند بناء تطبيقات الويب، يجب أن تأخذ في الاعتبار عدة نقاط أمنية:
            </p>

            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 mb-6">
              <h4 className="font-bold text-red-900 mb-3">نصائح أمنية من خبراء Hoska Dev:</h4>
              <ul className="space-y-2 text-gray-800">
                <li>✓ لا تخزن معلومات حساسة في localStorage</li>
                <li>✓ استخدم HTTPS دائماً</li>
                <li>✓ نظف وتحقق من جميع المدخلات</li>
                <li>✓ استخدم مكتبات موثوقة ومحدثة</li>
                <li>✓ طبق مبدأ الصلاحيات الأقل (Principle of Least Privilege)</li>
              </ul>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">8. الاختبار والجودة</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              الكود الجيد هو الكود المُختبر. في <a href="https://hoskadev.com/services" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a>، نكتب اختبارات لجميع المكونات والوظائف المهمة. نستخدم Vitest وReact Testing Library:
            </p>

            <div className="bg-gray-900 rounded-xl p-6 mb-6 overflow-x-auto">
              <code className="text-green-400 font-mono text-sm whitespace-pre">
{`import { render, screen } from '@testing-library/react';
import { Button } from './Button';

test('يعرض زر بالنص الصحيح', () => {
  render(<Button>انقر هنا</Button>);
  expect(screen.getByText('انقر هنا')).toBeInTheDocument();
});`}
              </code>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">9. الأداء والتحسين</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              التطبيق السريع هو تطبيق ناجح. هناك عدة تقنيات لتحسين أداء تطبيقات React:
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-green-50 rounded-xl p-4 border-2 border-green-200">
                <h4 className="font-bold text-green-900 mb-2">React.memo</h4>
                <p className="text-sm text-gray-700">لمنع إعادة رسم المكونات غير الضرورية</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-4 border-2 border-blue-200">
                <h4 className="font-bold text-blue-900 mb-2">useMemo & useCallback</h4>
                <p className="text-sm text-gray-700">لتخزين العمليات والدوال المكلفة</p>
              </div>
              <div className="bg-purple-50 rounded-xl p-4 border-2 border-purple-200">
                <h4 className="font-bold text-purple-900 mb-2">Code Splitting</h4>
                <p className="text-sm text-gray-700">لتحميل الكود حسب الحاجة</p>
              </div>
              <div className="bg-yellow-50 rounded-xl p-4 border-2 border-yellow-200">
                <h4 className="font-bold text-yellow-900 mb-2">Image Optimization</h4>
                <p className="text-sm text-gray-700">لتقليل حجم الصور وتحسين التحميل</p>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">10. النشر والصيانة</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              بعد الانتهاء من التطوير، حان وقت نشر التطبيق. في Hoska Dev، نستخدم Vercel أو Netlify للنشر السريع والسهل. كلاهما يوفر:
            </p>

            <ul className="space-y-2 text-gray-700 mb-6 mr-6">
              <li>• نشر تلقائي عند كل تحديث في Git</li>
              <li>• شهادات SSL مجانية</li>
              <li>• CDN عالمي لسرعة فائقة</li>
              <li>• معاينات للفروع (Branch Previews)</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">الخلاصة</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              بناء تطبيق ويب احترافي مع React وTypeScript يتطلب فهماً عميقاً للتقنيات والأدوات المتاحة. من خلال اتباع أفضل الممارسات والاستفادة من خبرات الخبراء، يمكنك بناء تطبيقات قوية وقابلة للتطوير.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold">Hoska Dev</a>، نساعد الشركات والأفراد على تحويل أفكارهم إلى تطبيقات ناجحة باستخدام أحدث التقنيات. سواء كنت تبدأ مشروعاً جديداً أو تريد تطوير تطبيق موجود، فريقنا مستعد لمساعدتك.
            </p>

            {/* Call to Action Box */}
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 text-white mt-12">
              <div className="flex items-center gap-4 mb-4">
                <TrendingUp className="w-12 h-12" />
                <div>
                  <h3 className="text-2xl font-bold mb-2">هل تحتاج مساعدة في مشروعك؟</h3>
                  <p className="opacity-90">تواصل مع فريق Hoska Dev للحصول على استشارة مجانية</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 mt-6">
                <a
                  href="https://hoskadev.com/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-gray-100 text-orange-600 px-6 py-3 rounded-xl font-medium transition-all inline-flex items-center gap-2"
                >
                  تواصل معنا الآن
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="https://hoskadev.com/portfolio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-medium transition-all"
                >
                  شاهد أعمالنا
                </a>
              </div>
            </div>

            {/* Share Section */}
            <div className="border-t-2 border-gray-200 mt-12 pt-8">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <Share2 className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700 font-medium">شارك المقال:</span>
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
              <h3 className="text-xl font-bold text-gray-900 mb-4">روابط مفيدة:</h3>
              <ul className="space-y-2">
                <li>
                  <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    موقع Hoska Dev الرسمي
                  </a>
                </li>
                <li>
                  <a href="https://hoskadev.com/services" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    خدمات Hoska Dev
                  </a>
                </li>
                <li>
                  <a href="https://hoskadev.com/portfolio" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    معرض أعمال Hoska Dev
                  </a>
                </li>
                <li>
                  <a href="https://hoskadev.com/contact" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    تواصل مع Hoska Dev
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
