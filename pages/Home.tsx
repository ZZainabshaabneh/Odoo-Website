import React from 'react';
import { Link } from 'react-router-dom';
import { PageRoute } from '../types';
import { ArrowLeft, CheckCircle2, Zap, BookOpen, Layers } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden bg-gradient-to-br from-odoo-primary to-purple-900 text-white">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080?blur=2')] opacity-10 bg-cover bg-center" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-start">
          <div className="lg:w-2/3">
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-6">
              احترف أودو 18 <br className="hidden lg:block" /> بكل ثقة
            </h1>
            <p className="text-lg lg:text-xl text-indigo-100 mb-8 max-w-2xl">
              دليلك الشامل لأسرع نظام ERP مفتوح المصدر نمواً في العالم.
              احصل على دروس، قوالب، ونصائح وظيفية متخصصة لنظام أودو 18.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to={PageRoute.BASICS}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-white text-odoo-primary font-semibold hover:bg-indigo-50 transition-colors"
              >
                ابدأ التعلم
                <ArrowLeft className="me-2 h-5 w-5" />
              </Link>
              <Link
                to={PageRoute.TEMPLATES}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-indigo-300 text-white font-semibold hover:bg-white/10 transition-colors"
              >
                تصفح القوالب
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">كل ما تحتاجه للنجاح</h2>
            <p className="mt-4 text-gray-600">موارد شاملة للمطورين والمستشارين الوظيفيين.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<BookOpen className="h-8 w-8 text-odoo-primary" />}
              title="أساسيات أودو"
              description="افهم المفاهيم الأساسية لأودو، من البنية التحتية إلى هيكل الوحدات البرمجية."
              link={PageRoute.BASICS}
            />
            <FeatureCard
              icon={<Zap className="h-8 w-8 text-yellow-500" />}
              title="وظائف أودو 18"
              description="تعمق في أحدث ميزات أودو 18. اكتشف واجهة المستخدم الجديدة والمزايا المخفية."
              link={PageRoute.FUNCTIONAL}
            />
            <FeatureCard
              icon={<Layers className="h-8 w-8 text-teal-500" />}
              title="قوالب جاهزة"
              description="قم بتنزيل قوالب احترافية لعروض الأسعار، الفواتير، والتسويق عبر البريد الإلكتروني."
              link={PageRoute.TEMPLATES}
            />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gray-50 border-y border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">هل تحتاج إلى حل مخصص؟</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            يمكن لفريق خبرائنا مساعدتك في تنفيذ أودو بما يتناسب مع احتياجات عملك.
          </p>
          <Link
            to={PageRoute.CONTACT}
            className="inline-flex items-center px-6 py-3 rounded-full bg-odoo-primary text-white font-semibold hover:bg-odoo-700 transition-shadow shadow-lg hover:shadow-xl"
          >
            اتصل بنا
          </Link>
        </div>
      </section>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, link }) => (
  <div className="p-6 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow text-start">
    <div className="mb-4 p-3 bg-gray-50 rounded-xl w-fit">{icon}</div>
    <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 mb-4">{description}</p>
    <Link to={link} className="text-odoo-primary font-medium hover:underline inline-flex items-center">
      اقرأ المزيد <ArrowLeft className="ms-1 h-4 w-4" />
    </Link>
  </div>
);

export default Home;