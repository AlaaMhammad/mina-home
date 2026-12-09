import { Link, useParams } from 'react-router';
import { Scissors, ArrowLeft, Calendar, Clock, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { getBlogPost } from '../data/blogPosts';
import { useEffect } from 'react';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPost(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">المقال غير موجود</h1>
          <Link to="/blog" className="text-orange-600 hover:text-orange-700">
            العودة للمدونة
          </Link>
        </div>
      </div>
    );
  }

  const shareUrl = window.location.href;
  const shareText = post.title;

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
              to="/blog" 
              className="text-gray-700 hover:text-orange-600 transition-colors flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              العودة للمدونة
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Image */}
      <div className="relative h-[400px] overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium mb-4">
              {post.category}
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">{post.title}</h1>
            <div className="flex items-center gap-6 text-white/90 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>بواسطة {post.author}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <article className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Share Buttons */}
          <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-200">
            <div className="flex items-center gap-2 text-gray-600">
              <Share2 className="w-5 h-5" />
              <span className="text-sm font-medium">شارك المقال:</span>
            </div>
            <div className="flex gap-2">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-sky-500 hover:bg-sky-600 text-white rounded-lg flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-700 hover:bg-blue-800 text-white rounded-lg flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            <div 
              className="text-gray-700 leading-relaxed space-y-6"
              dangerouslySetInnerHTML={{ __html: post.content.split('\n').map(line => {
                // Convert markdown to HTML (basic conversion)
                if (line.startsWith('# ')) {
                  return `<h1 class="text-3xl font-bold text-gray-900 mt-12 mb-6">${line.substring(2)}</h1>`;
                } else if (line.startsWith('## ')) {
                  return `<h2 class="text-2xl font-bold text-gray-900 mt-10 mb-4">${line.substring(3)}</h2>`;
                } else if (line.startsWith('### ')) {
                  return `<h3 class="text-xl font-bold text-gray-800 mt-8 mb-3">${line.substring(4)}</h3>`;
                } else if (line.startsWith('**') && line.endsWith('**')) {
                  return `<p class="font-bold text-gray-900 mt-6 mb-2">${line.substring(2, line.length - 2)}</p>`;
                } else if (line.startsWith('```')) {
                  return '';
                } else if (line.trim() === '') {
                  return '<div class="h-4"></div>';
                } else if (line.startsWith('-')) {
                  return `<li class="mr-6 mb-2">${line.substring(2)}</li>`;
                } else {
                  // Replace markdown links [text](url) with HTML links
                  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
                  const processedLine = line.replace(linkRegex, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-orange-600 hover:text-orange-700 underline font-medium">$1</a>');
                  
                  // Replace **bold** with <strong>
                  const boldRegex = /\*\*([^*]+)\*\*/g;
                  const finalLine = processedLine.replace(boldRegex, '<strong class="font-bold text-gray-900">$1</strong>');
                  
                  // Replace code blocks `code` with <code>
                  const codeRegex = /`([^`]+)`/g;
                  const codeProcessed = finalLine.replace(codeRegex, '<code class="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-orange-600">$1</code>');
                  
                  return `<p class="mb-4 leading-relaxed">${codeProcessed}</p>`;
                }
              }).join('') }}
            />
          </div>

          {/* Hoska Dev CTA */}
          <div className="mt-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 lg:p-12 text-white">
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-4">هل أعجبك المقال؟</h3>
              <p className="text-xl text-orange-100 mb-8">
                تابع المزيد من المقالات التقنية على موقع Hoska Dev
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block bg-white text-orange-600 px-8 py-4 rounded-xl font-bold hover:bg-orange-50 transition-all shadow-lg hover:shadow-xl"
                >
                  زيارة موقع Hoska Dev
                </a>
                <Link 
                  to="/blog"
                  className="inline-block bg-orange-700 text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-800 transition-all"
                >
                  قراءة المزيد من المقالات
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 mt-16">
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
