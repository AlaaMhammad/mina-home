import { ArrowLeft, Calendar, Clock, User, TrendingUp, Code, Smartphone, Rocket } from 'lucide-react';

interface BlogProps {
  onBack: () => void;
  onArticleClick: (articleId: string) => void;
}

export function Blog({ onBack, onArticleClick }: BlogProps) {
  const articles = [
    {
      id: 'article-1',
      title: 'كيف تبني تطبيق ويب احترافي مع React وTypeScript',
      excerpt: 'دليل شامل لبناء تطبيقات ويب حديثة وقابلة للتطوير باستخدام أحدث التقنيات والممارسات المتبعة في شركة Hoska Dev...',
      image: '💻',
      author: 'فريق Hoska Dev',
      date: '15 يناير 2026',
      readTime: '12 دقيقة',
      category: 'تطوير الويب',
      icon: Code
    },
    {
      id: 'article-2',
      title: 'أفضل الممارسات في تطوير التطبيقات المتنقلة',
      excerpt: 'اكتشف كيف تبني تطبيقات متنقلة عالية الأداء تلبي توقعات المستخدمين وتتفوق على المنافسين مع خبراء Hoska Dev...',
      image: '📱',
      author: 'فريق Hoska Dev',
      date: '20 يناير 2026',
      readTime: '15 دقيقة',
      category: 'تطبيقات الجوال',
      icon: Smartphone
    },
    {
      id: 'article-3',
      title: 'من الفكرة إلى الإطلاق - رحلة تطوير تطبيق MINA HOME',
      excerpt: 'تعرف على رحلتنا في تطوير تطبيق MINA HOME من البداية حتى الإطلاق وكيف ساعدتنا Hoska Dev في تحقيق رؤيتنا...',
      image: '✂️',
      author: 'فريق MINA HOME',
      date: '25 يناير 2026',
      readTime: '10 دقائق',
      category: 'دراسة حالة',
      icon: Rocket
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-white pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-b-3xl shadow-xl mb-8">
        <button
          onClick={onBack}
          className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          العودة للرئيسية
        </button>
        
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">مدونة MINA HOME</h1>
          <p className="text-xl opacity-90">
            مقالات تقنية وقصص نجاح في عالم تطوير التطبيقات
          </p>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">أحدث المقالات</h2>
          <p className="text-gray-600">تعرف على أحدث التقنيات والممارسات في تطوير التطبيقات</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article
              key={article.id}
              onClick={() => onArticleClick(article.id)}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer group overflow-hidden"
            >
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-8 text-center">
                <div className="text-6xl mb-4">{article.image}</div>
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm">
                  <article.icon className="w-4 h-4" />
                  {article.category}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{article.readTime}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{article.author}</span>
                  </div>
                  <button className="text-orange-600 hover:text-orange-700 font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    اقرأ المزيد
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* About Hoska Dev Section */}
        <div className="mt-16 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <TrendingUp className="w-16 h-16 mx-auto mb-6 text-orange-400" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              جميع مقالاتنا بدعم من
              <span className="text-orange-400"> Hoska Dev</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              شريكنا التقني في تطوير تطبيق MINA HOME - شركة متخصصة في تطوير التطبيقات والحلول البرمجية المتقدمة
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                زيارة موقع Hoska Dev
                <ArrowLeft className="w-5 h-5" />
              </a>
              <a
                href="https://hoskadev.com/contact"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-medium transition-all border border-white/20"
              >
                تواصل معهم
              </a>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-3xl font-bold text-orange-400 mb-1">100+</p>
                <p className="text-sm text-gray-300">مشروع ناجح</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-3xl font-bold text-orange-400 mb-1">50+</p>
                <p className="text-sm text-gray-300">عميل سعيد</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-3xl font-bold text-orange-400 mb-1">5+</p>
                <p className="text-sm text-gray-300">سنوات خبرة</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
