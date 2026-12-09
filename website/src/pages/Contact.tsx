import { Link } from 'react-router';
import { Scissors, ArrowLeft, Mail, Phone, MessageCircle, MapPin, Send, Clock, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // في الإنتاج، يجب إرسال البيانات لـ backend أو خدمة email
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // إعادة تعيين النموذج بعد 3 ثواني
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setIsSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'البريد الإلكتروني',
      value: 'support@minahome.shop',
      link: 'mailto:support@minahome.shop',
      color: 'orange'
    },
    {
      icon: Phone,
      title: 'رقم الجوال',
      value: '+966 555 789 456',
      link: 'tel:+966555789456',
      color: 'blue'
    },
    {
      icon: MessageCircle,
      title: 'واتساب',
      value: 'تواصل معنا',
      link: 'https://wa.me/966555789456',
      color: 'green'
    },
    {
      icon: MapPin,
      title: 'الموقع',
      value: 'الرياض، المملكة العربية السعودية',
      link: '#',
      color: 'red'
    }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <Scissors className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
                MINA HOME
              </span>
            </Link>

            <Link 
              to="/" 
              className="text-gray-700 hover:text-orange-600 transition-colors flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              العودة للرئيسية
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl mb-6">
            <MessageCircle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">تواصل معنا</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            نسعد بتواصلك معنا. فريقنا جاهز للإجابة على جميع استفساراتك
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">معلومات التواصل</h2>
                <p className="text-gray-600 leading-relaxed">
                  يمكنك التواصل معنا عبر أي من القنوات التالية، وسنكون سعداء بخدمتك
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.link}
                    target={info.link.startsWith('http') ? '_blank' : undefined}
                    rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="block bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-6 hover:shadow-lg transition-all border border-orange-100 group"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 bg-gradient-to-br from-${info.color}-500 to-${info.color}-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm text-gray-600 mb-1">{info.title}</div>
                        <div className="font-medium text-gray-900">{info.value}</div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Working Hours */}
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-6 h-6" />
                  <h3 className="text-lg font-bold">ساعات العمل</h3>
                </div>
                <div className="space-y-2 text-orange-100">
                  <p>السبت - الخميس: 8:00 ص - 10:00 م</p>
                  <p>الجمعة: 2:00 م - 10:00 م</p>
                </div>
              </div>

              {/* Hoska Dev Link */}
              <div className="bg-gray-900 rounded-2xl p-6 text-white">
                <div className="text-sm text-gray-400 mb-2">تطوير وتصميم:</div>
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:text-orange-300 font-bold text-lg transition-colors flex items-center gap-2 group"
                >
                  Hoska Dev ⚡
                  <ArrowLeft className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <p className="text-sm text-gray-400 mt-2">
                  نبني تطبيقات ويب وموبايل احترافية
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-gray-200 p-8 lg:p-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">أرسل لنا رسالة</h2>
                
                {isSubmitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-4">
                      <CheckCircle className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-green-900 mb-2">تم إرسال رسالتك بنجاح!</h3>
                    <p className="text-green-700">سنتواصل معك في أقرب وقت ممكن</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block text-gray-800 font-medium mb-2">
                        الاسم الكامل <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="أدخل اسمك الكامل"
                        className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-orange-500 focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Email and Phone */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="email" className="block text-gray-800 font-medium mb-2">
                          البريد الإلكتروني <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="example@email.com"
                          className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-gray-800 font-medium mb-2">
                          رقم الجوال
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+966 5XX XXX XXX"
                          className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className="block text-gray-800 font-medium mb-2">
                        الموضوع <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="subject"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-orange-500 focus:outline-none transition-colors"
                      >
                        <option value="">اختر الموضوع</option>
                        <option value="general">استفسار عام</option>
                        <option value="booking">حجز خدمة</option>
                        <option value="complaint">شكوى</option>
                        <option value="suggestion">اقتراح</option>
                        <option value="partnership">شراكة</option>
                        <option value="other">أخرى</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-gray-800 font-medium mb-2">
                        الرسالة <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={6}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="اكتب رسالتك هنا..."
                        className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-orange-500 focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
                    >
                      <span>إرسال الرسالة</span>
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">الأسئلة الشائعة</h2>
              <p className="text-gray-600">قد تجد إجابة سؤالك هنا</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {[
                {
                  q: 'كيف يمكنني حجز خدمة خياطة؟',
                  a: 'يمكنك حجز خدمة خياطة من خلال التطبيق أو التواصل معنا مباشرة عبر الواتساب أو الهاتف.'
                },
                {
                  q: 'ما هي مناطق الخدمة المتوفرة؟',
                  a: 'نغطي جميع أحياء مدينة الرياض ونعمل على التوسع لمدن أخرى قريباً.'
                },
                {
                  q: 'هل يمكنني إلغاء أو تعديل الحجز؟',
                  a: 'نعم، يمكنك إلغاء أو تعديل الحجز قبل 24 ساعة من موعد الزيارة دون أي رسوم.'
                },
                {
                  q: 'كيف يتم الدفع؟',
                  a: 'حالياً نوفر الدفع النقدي عند استلام العمل. قريباً سنضيف طرق دفع إلكترونية متعددة.'
                }
              ].map((faq, index) => (
                <div 
                  key={index}
                  className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-6 border border-orange-100"
                >
                  <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">
            © 2026 MINA HOME. مُطوّر بواسطة{' '}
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
      </footer>
    </div>
  );
}
