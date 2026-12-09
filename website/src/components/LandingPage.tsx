import { Scissors, Star, Shield, Clock, Users, Smartphone, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowLeft, CheckCircle, Sparkles, TrendingUp } from 'lucide-react';
import { useState } from 'react';

interface LandingPageProps {
  onGetStarted: () => void;
  onGoToBlog: () => void;
}

export function LandingPage({ onGetStarted, onGoToBlog }: LandingPageProps) {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const features = [
    {
      icon: Scissors,
      title: 'خياطون محترفون',
      description: 'فريق من أمهر الخياطين المعتمدين مع خبرة تزيد عن 10 سنوات'
    },
    {
      icon: Clock,
      title: 'خدمة سريعة',
      description: 'تفصيل سريع من يوم إلى 10 أيام حسب نوع الخدمة'
    },
    {
      icon: Shield,
      title: 'ضمان الجودة',
      description: 'ضمان كامل على جودة التفصيل والخياطة'
    },
    {
      icon: Users,
      title: 'خدمة منزلية',
      description: 'الخياط يأتي إليك في منزلك لأخذ المقاسات'
    }
  ];

  const testimonials = [
    {
      name: 'أحمد العتيبي',
      rating: 5,
      comment: 'خدمة ممتازة! الخياط جاء للمنزل وأخذ المقاسات بدقة. الثوب جاهز خلال 5 أيام وبجودة عالية جداً.',
      image: '👨‍💼',
      service: 'تفصيل رجالي'
    },
    {
      name: 'نورة المطيري',
      rating: 5,
      comment: 'أفضل تجربة تفصيل مررت بها! التصميم راقي والتنفيذ احترافي. شكراً لفريق MINA HOME.',
      image: '👩',
      service: 'تفصيل نسائي'
    },
    {
      name: 'خالد السعيد',
      rating: 5,
      comment: 'سرعة في التنفيذ ودقة في العمل. عدلوا لي البدلة خلال يوم واحد بشكل ممتاز.',
      image: '👨',
      service: 'تعديلات وإصلاحات'
    },
    {
      name: 'فاطمة القحطاني',
      rating: 5,
      comment: 'العبايات جاءت بتصميم فاخر وخياطة متقنة. التطبيق سهل الاستخدام والخدمة رائعة.',
      image: '👩‍🦰',
      service: 'عبايات وجلابيات'
    }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // في التطبيق الحقيقي، سيتم إرسال البيانات إلى الخادم
    console.log('Contact form submitted:', contactForm);
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-white" dir="rtl">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <Scissors className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">MINA HOME</h1>
                <p className="text-xs text-gray-600">خياط متنقل احترافي</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a href="#features" className="hidden md:block text-gray-700 hover:text-orange-600 transition-colors">المميزات</a>
              <a href="#testimonials" className="hidden md:block text-gray-700 hover:text-orange-600 transition-colors">آراء العملاء</a>
              <a href="#download" className="hidden md:block text-gray-700 hover:text-orange-600 transition-colors">التحميل</a>
              <button
                onClick={onGoToBlog}
                className="hidden md:block text-gray-700 hover:text-orange-600 transition-colors"
              >
                المدونة
              </button>
              <a href="#contact" className="hidden md:block text-gray-700 hover:text-orange-600 transition-colors">تواصل معنا</a>
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-2 rounded-xl transition-all shadow-lg hover:shadow-xl"
              >
                ابدأ الآن
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-100/50 to-yellow-100/50"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-full">
                <Sparkles className="w-4 h-4 text-orange-600" />
                <span className="text-sm text-orange-600 font-medium">خدمة خياطة احترافية</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                خياطك المتنقل
                <br />
                <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">في منزلك</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                احجز خياطاً محترفاً يأتي إلى منزلك لتفصيل وتعديل ملابسك بأعلى جودة وأسرع وقت. خدمة خمس نجوم في راحة منزلك.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={onGetStarted}
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 rounded-2xl font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105 flex items-center gap-2"
                >
                  احجز الآن
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={onGoToBlog}
                  className="bg-white hover:bg-gray-50 text-gray-800 px-8 py-4 rounded-2xl font-medium transition-all shadow-lg hover:shadow-xl border-2 border-gray-200"
                >
                  اقرأ مدونتنا
                </button>
              </div>
              <div className="flex items-center gap-8 pt-6">
                <div>
                  <p className="text-3xl font-bold text-gray-900">5000+</p>
                  <p className="text-sm text-gray-600">عميل سعيد</p>
                </div>
                <div className="w-px h-12 bg-gray-300"></div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">4.9</p>
                  <p className="text-sm text-gray-600">تقييم العملاء</p>
                </div>
                <div className="w-px h-12 bg-gray-300"></div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">24/7</p>
                  <p className="text-sm text-gray-600">خدمة العملاء</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl transform rotate-3"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 transform -rotate-1">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center">
                      <Scissors className="w-8 h-8 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">خدماتنا</h3>
                      <p className="text-sm text-gray-600">5 أنواع من الخياطة</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {['تفصيل رجالي', 'تفصيل نسائي', 'تعديلات وإصلاحات', 'عبايات وجلابيات', 'ملابس أطفال'].map((service, index) => (
                      <div key={index} className="flex items-center gap-3 bg-gradient-to-r from-orange-50 to-yellow-50 p-3 rounded-xl">
                        <CheckCircle className="w-5 h-5 text-orange-600" />
                        <span className="text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={onGetStarted}
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3 rounded-xl font-medium transition-all"
                  >
                    ابدأ الآن
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">لماذا تختار MINA HOME؟</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نقدم خدمة خياطة متنقلة احترافية تجمع بين الجودة والسرعة والراحة
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-orange-50 to-yellow-50 p-6 rounded-2xl hover:shadow-xl transition-all hover:scale-105 group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-b from-orange-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">ماذا يقول عملاؤنا؟</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              آراء حقيقية من عملائنا الذين جربوا خدماتنا
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-4xl">{testimonial.image}</div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-xs text-gray-600">{testimonial.service}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{testimonial.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 bg-gradient-to-br from-orange-500 to-orange-600">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center text-white">
            <Smartphone className="w-20 h-20 mx-auto mb-6 opacity-90" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">حمّل التطبيق الآن</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              متوفر قريباً على متجر التطبيقات. سجل بريدك الإلكتروني لتصلك الأخبار
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                className="w-full px-6 py-4 rounded-xl text-gray-800 focus:outline-none focus:ring-4 focus:ring-orange-300"
              />
              <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-orange-600 px-8 py-4 rounded-xl font-medium transition-all whitespace-nowrap">
                أخبرني عند الإطلاق
              </button>
            </div>
            <div className="mt-12 flex flex-wrap gap-4 justify-center">
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl">
                <p className="text-sm opacity-90">قريباً على</p>
                <p className="font-bold">App Store</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl">
                <p className="text-sm opacity-90">قريباً على</p>
                <p className="font-bold">Google Play</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">تواصل معنا</h2>
              <p className="text-xl text-gray-600 mb-8">
                لديك سؤال أو استفسار؟ نحن هنا لمساعدتك على مدار الساعة
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">البريد الإلكتروني</h3>
                    <p className="text-gray-600">support@minahome.shop</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">الهاتف</h3>
                    <p className="text-gray-600">+966 555 789 456</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">الموقع</h3>
                    <p className="text-gray-600">الرياض، المملكة العربية السعودية</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <h3 className="font-bold text-gray-900 mb-4">تابعنا على</h3>
                <div className="flex gap-3">
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-orange-100 hover:bg-orange-200 rounded-lg flex items-center justify-center transition-all">
                    <Facebook className="w-5 h-5 text-orange-600" />
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-orange-100 hover:bg-orange-200 rounded-lg flex items-center justify-center transition-all">
                    <Twitter className="w-5 h-5 text-orange-600" />
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-orange-100 hover:bg-orange-200 rounded-lg flex items-center justify-center transition-all">
                    <Instagram className="w-5 h-5 text-orange-600" />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-orange-100 hover:bg-orange-200 rounded-lg flex items-center justify-center transition-all">
                    <Linkedin className="w-5 h-5 text-orange-600" />
                  </a>
                </div>
              </div>
            </div>
            <div>
              <form onSubmit={handleContactSubmit} className="bg-gradient-to-br from-orange-50 to-yellow-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">أرسل لنا رسالة</h3>
                {formSubmitted ? (
                  <div className="bg-green-100 border border-green-300 rounded-xl p-6 text-center">
                    <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
                    <p className="text-green-800 font-medium">تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">الاسم</label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-orange-200 focus:border-orange-500 focus:outline-none"
                        placeholder="أدخل اسمك"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">البريد الإلكتروني</label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-orange-200 focus:border-orange-500 focus:outline-none"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">رقم الجوال</label>
                      <input
                        type="tel"
                        required
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-orange-200 focus:border-orange-500 focus:outline-none"
                        placeholder="+966 5XX XXX XXX"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">الرسالة</label>
                      <textarea
                        required
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border-2 border-orange-200 focus:border-orange-500 focus:outline-none resize-none"
                        placeholder="اكتب رسالتك هنا..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl"
                    >
                      إرسال الرسالة
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <Scissors className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">MINA HOME</span>
              </div>
              <p className="text-gray-400 text-sm">خياط متنقل احترافي يأتي إليك في منزلك</p>
            </div>
            <div>
              <h3 className="font-bold mb-4">روابط سريعة</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#features" className="hover:text-orange-400 transition-colors">المميزات</a></li>
                <li><a href="#testimonials" className="hover:text-orange-400 transition-colors">آراء العملاء</a></li>
                <li><a href="#download" className="hover:text-orange-400 transition-colors">التحميل</a></li>
                <li><button onClick={onGoToBlog} className="hover:text-orange-400 transition-colors">المدونة</button></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">الخدمات</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>تفصيل رجالي</li>
                <li>تفصيل نسائي</li>
                <li>تعديلات وإصلاحات</li>
                <li>عبايات وجلابيات</li>
                <li>ملابس أطفال</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">تواصل معنا</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>support@minahome.shop</li>
                <li>+966 555 789 456</li>
                <li>الرياض، السعودية</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">© 2026 MINA HOME. جميع الحقوق محفوظة.</p>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <a href="#" className="hover:text-orange-400 transition-colors">سياسة الخصوصية</a>
              <a href="#" className="hover:text-orange-400 transition-colors">الشروط والأحكام</a>
              <div className="flex items-center gap-2">
                <span>مطور بواسطة</span>
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:text-orange-300 font-medium flex items-center gap-1 transition-colors"
                >
                  Hoska Dev
                  <TrendingUp className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
