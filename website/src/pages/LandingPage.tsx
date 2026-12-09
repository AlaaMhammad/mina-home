import { Link } from 'react-router';
import { Scissors, Star, CheckCircle, Clock, Shield, Smartphone, ArrowLeft, Menu, X, MessageCircle, Mail, Phone, Facebook, Twitter, Instagram, Linkedin, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const features = [
    {
      icon: Scissors,
      title: 'خياطون محترفون',
      description: 'فريق من أمهر الخياطين المعتمدين بخبرة تزيد عن 10 سنوات'
    },
    {
      icon: Clock,
      title: 'خدمة سريعة',
      description: 'تنفيذ الطلبات من يوم واحد إلى 10 أيام حسب نوع الخدمة'
    },
    {
      icon: Shield,
      title: 'جودة مضمونة',
      description: 'ضمان الجودة العالية مع إمكانية التعديل مجاناً'
    },
    {
      icon: Smartphone,
      title: 'حجز سهل',
      description: 'احجز خياطك المتنقل بضغطة زر من تطبيق الجوال'
    }
  ];

  const testimonials = [
    {
      name: 'أحمد العتيبي',
      role: 'عميل دائم',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
      rating: 5,
      text: 'خدمة رائعة! الخياط جاء للمنزل بموعد محدد وأخذ المقاسات بدقة. البدلة طلعت روعة والسعر كان ممتاز مقارنة بالجودة.'
    },
    {
      name: 'فاطمة الشهري',
      role: 'عميلة جديدة',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
      rating: 5,
      text: 'أفضل تجربة خياطة! صممت فستان سهرة خاص وكان التنفيذ أكثر من رائع. التطبيق سهل والخدمة احترافية جداً.'
    },
    {
      name: 'خالد المطيري',
      role: 'عميل منذ 3 أشهر',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
      rating: 5,
      text: 'عملت عندهم تعديلات على 5 قطع والكل تمام. السرعة والاحترافية والسعر المناسب كلها عوامل خلتني أستمر معاهم.'
    }
  ];

  const services = [
    { name: 'تفصيل رجالي', price: 'من 250 ر.س', desc: 'ثياب وبدل رجالية بقصات عصرية' },
    { name: 'تفصيل نسائي', price: 'من 300 ر.س', desc: 'فساتين وملابس نسائية راقية' },
    { name: 'تعديلات وإصلاحات', price: 'من 50 ر.س', desc: 'تضييق وتوسيع وترقيع احترافي' },
    { name: 'عبايات وجلابيات', price: 'من 400 ر.س', desc: 'تفصيل فاخر بتصاميم أنيقة' },
    { name: 'ملابس أطفال', price: 'من 150 ر.س', desc: 'تفصيل مريح وعصري للأطفال' }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <Scissors className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
                MINA HOME
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-700 hover:text-orange-600 transition-colors">المميزات</a>
              <a href="#services" className="text-gray-700 hover:text-orange-600 transition-colors">الخدمات</a>
              <a href="#testimonials" className="text-gray-700 hover:text-orange-600 transition-colors">آراء العملاء</a>
              <Link to="/blog" className="text-gray-700 hover:text-orange-600 transition-colors">المدونة</Link>
              <Link to="/contact" className="text-gray-700 hover:text-orange-600 transition-colors">تواصل معنا</Link>
              <Link 
                to="/app" 
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-2 rounded-xl transition-all shadow-md hover:shadow-lg"
              >
                دخول التطبيق
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200 bg-white">
              <div className="flex flex-col gap-4">
                <a href="#features" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-orange-600 transition-colors">المميزات</a>
                <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-orange-600 transition-colors">الخدمات</a>
                <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-orange-600 transition-colors">آراء العملاء</a>
                <Link to="/blog" className="text-gray-700 hover:text-orange-600 transition-colors">المدونة</Link>
                <Link to="/contact" className="text-gray-700 hover:text-orange-600 transition-colors">تواصل معنا</Link>
                <Link 
                  to="/app" 
                  className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-xl text-center"
                >
                  دخول التطبيق
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-right order-2 lg:order-1">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                خياطك المتنقل
                <span className="block bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
                  في منزلك
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                احجز أفضل الخياطين المحترفين لتصل إليك أينما كنت. تفصيل وتعديل احترافي بجودة عالية وأسعار مناسبة.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link 
                  to="/app" 
                  className="group bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 rounded-xl text-lg font-medium transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  ابدأ الآن
                  <ArrowLeft className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a 
                  href="#services" 
                  className="bg-white hover:bg-gray-50 text-gray-700 px-8 py-4 rounded-xl text-lg font-medium transition-all shadow-md hover:shadow-lg border border-gray-200 flex items-center justify-center gap-2"
                >
                  اكتشف الخدمات
                  <ChevronDown className="w-5 h-5" />
                </a>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">500+</div>
                  <div className="text-sm text-gray-600 mt-1">عميل سعيد</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">50+</div>
                  <div className="text-sm text-gray-600 mt-1">خياط محترف</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">98%</div>
                  <div className="text-sm text-gray-600 mt-1">رضا العملاء</div>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative order-1 lg:order-2">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <img 
                  src="https://images.unsplash.com/photo-1591361795782-8b2a02c9f258?w=800&h=600&fit=crop" 
                  alt="خياط محترف يعمل على تفصيل ملابس فاخرة"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
                
                {/* Floating Badge */}
                <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                      <Scissors className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 font-medium">خدمة متميزة</div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Card */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-gray-600">آخر حجز</div>
                    <div className="text-lg font-bold text-gray-900">تفصيل بدلة رجالية - الرياض</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">لماذا MINA HOME؟</h2>
            <p className="text-xl text-gray-600">نوفر لك أفضل تجربة خياطة متنقلة</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-orange-100"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">خدماتنا</h2>
            <p className="text-xl text-gray-600">نقدم مجموعة متنوعة من خدمات الخياطة</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-gray-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{service.name}</h3>
                  <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-lg text-sm font-medium">
                    {service.price}
                  </span>
                </div>
                <p className="text-gray-600 mb-6">{service.desc}</p>
                <Link 
                  to="/app"
                  className="text-orange-600 hover:text-orange-700 font-medium flex items-center gap-2 group"
                >
                  احجز الآن
                  <ArrowLeft className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
            
            {/* CTA Card */}
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 text-white flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-4">هل لديك طلب خاص؟</h3>
              <p className="mb-6 text-orange-100">تواصل معنا وسنساعدك في تحقيق تصميمك المثالي</p>
              <Link 
                to="/contact"
                className="bg-white text-orange-600 px-6 py-3 rounded-xl font-medium hover:bg-orange-50 transition-colors text-center"
              >
                تواصل معنا
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600">ماذا يقول عملاؤنا عن خدماتنا</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl p-8 lg:p-12 border border-orange-100">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <img 
                  src={testimonials[activeTestimonial].image}
                  alt={testimonials[activeTestimonial].name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                />
                <div className="flex-1 text-center md:text-right">
                  <div className="flex justify-center md:justify-start gap-1 mb-4">
                    {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                    "{testimonials[activeTestimonial].text}"
                  </p>
                  <div>
                    <div className="font-bold text-gray-900">{testimonials[activeTestimonial].name}</div>
                    <div className="text-sm text-gray-600">{testimonials[activeTestimonial].role}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === activeTestimonial 
                      ? 'bg-orange-600 w-8' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Download App Section */}
      <section className="py-20 bg-gradient-to-br from-orange-500 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">حمل التطبيق الآن</h2>
            <p className="text-xl text-orange-100 mb-12">احجز خياطك المتنقل من هاتفك الجوال</p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href="#" 
                className="bg-white hover:bg-orange-50 text-gray-900 px-8 py-4 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl flex items-center gap-3 w-full sm:w-auto"
              >
                <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-600">متاح على</div>
                  <div className="text-lg font-bold">App Store</div>
                </div>
              </a>
              
              <a 
                href="#" 
                className="bg-white hover:bg-orange-50 text-gray-900 px-8 py-4 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl flex items-center gap-3 w-full sm:w-auto"
              >
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-600">متاح على</div>
                  <div className="text-lg font-bold">Google Play</div>
                </div>
              </a>
            </div>

            <div className="mt-8 text-orange-100">
              أو استخدم <Link to="/app" className="underline hover:text-white">النسخة الإلكترونية</Link> مباشرة
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* About */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <Scissors className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">MINA HOME</span>
              </div>
              <p className="text-sm leading-relaxed">
                خياطك المتنقل الأول في المملكة. نوفر أفضل الخياطين المحترفين لتصل إليك أينما كنت.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-bold mb-4">روابط سريعة</h3>
              <div className="space-y-2">
                <a href="#features" className="block hover:text-orange-400 transition-colors">المميزات</a>
                <a href="#services" className="block hover:text-orange-400 transition-colors">الخدمات</a>
                <Link to="/blog" className="block hover:text-orange-400 transition-colors">المدونة</Link>
                <Link to="/contact" className="block hover:text-orange-400 transition-colors">تواصل معنا</Link>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-white font-bold mb-4">تواصل معنا</h3>
              <div className="space-y-3">
                <a href="mailto:support@minahome.shop" className="flex items-center gap-2 hover:text-orange-400 transition-colors">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">support@minahome.shop</span>
                </a>
                <a href="tel:+966555789456" className="flex items-center gap-2 hover:text-orange-400 transition-colors">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">+966 555 789 456</span>
                </a>
                <a href="https://wa.me/966555789456" className="flex items-center gap-2 hover:text-orange-400 transition-colors">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">واتساب</span>
                </a>
              </div>
            </div>

            {/* Social Media & Hoska Dev */}
            <div>
              <h3 className="text-white font-bold mb-4">تابعنا</h3>
              <div className="flex gap-3 mb-6">
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-orange-600 rounded-lg flex items-center justify-center transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-orange-600 rounded-lg flex items-center justify-center transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-orange-600 rounded-lg flex items-center justify-center transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
              
              <div className="text-xs text-gray-500 mt-6 p-3 bg-gray-800 rounded-lg">
                <div className="mb-1">تطوير وتصميم:</div>
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:text-orange-300 font-medium transition-colors"
                >
                  Hoska Dev ⚡
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>© 2026 MINA HOME. جميع الحقوق محفوظة.</p>
            <p className="mt-2 text-gray-500">
              مُطوّر بواسطة{' '}
              <a 
                href="https://hoskadev.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-orange-400 hover:text-orange-300 transition-colors"
              >
                Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}