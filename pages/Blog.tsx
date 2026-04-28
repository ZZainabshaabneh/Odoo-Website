import React from 'react';
import { BlogPost } from '../types';
import { Calendar, User } from 'lucide-react';

const posts: BlogPost[] = [
  {
    id: 1,
    title: '5 أسباب للترقية إلى أودو 18',
    excerpt: 'اكتشف تحسينات الأداء والميزات المحاسبية الجديدة التي تجعل الإصدار 18 ترقية لا غنى عنها.',
    date: '12 أكتوبر 2023',
    author: 'سارة جنكس',
    imageUrl: 'https://picsum.photos/800/600?random=10',
    category: 'استراتيجية'
  },
  {
    id: 2,
    title: 'تكوين بيئات متعددة الشركات',
    excerpt: 'دليل خطوة بخطوة للتعامل مع المعاملات بين الشركات والتقارير الموحدة.',
    date: '08 أكتوبر 2023',
    author: 'مايك روس',
    imageUrl: 'https://picsum.photos/800/600?random=11',
    category: 'تقني'
  },
  {
    id: 3,
    title: 'إتقان تطبيق الاستوديو',
    excerpt: 'كيفية إضافة حقول مخصصة وأتمتة الإجراءات دون كتابة كود بايثون.',
    date: '25 سبتمبر 2023',
    author: 'سارة جنكس',
    imageUrl: 'https://picsum.photos/800/600?random=12',
    category: 'درس تعليمي'
  },
  {
    id: 4,
    title: 'أودو للتجزئة: نصائح نقاط البيع',
    excerpt: 'تحسين إعداد أجهزة نقاط البيع الخاصة بك لتحقيق أقصى قدر من الإنتاجية خلال مواسم العطلات.',
    date: '15 سبتمبر 2023',
    author: 'جون دو',
    imageUrl: 'https://picsum.photos/800/600?random=13',
    category: 'تجزئة'
  }
];

const Blog: React.FC = () => {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-12 text-center">أحدث الرؤى</h1>
        
        <div className="grid md:grid-cols-2 gap-10">
          {posts.map((post) => (
            <article key={post.id} className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all">
              <div className="h-56 overflow-hidden">
                <img 
                  src={post.imageUrl} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow text-start">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                  <span className="px-2 py-1 bg-odoo-50 text-odoo-600 rounded-full font-medium">{post.category}</span>
                  <div className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</div>
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-odoo-primary transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-600 text-sm mb-4 flex-grow">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                   <div className="flex items-center gap-2 text-xs text-gray-500">
                      <User className="h-3 w-3" />
                      {post.author}
                   </div>
                   <button className="text-sm font-medium text-odoo-primary hover:underline">اقرأ المقال</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;