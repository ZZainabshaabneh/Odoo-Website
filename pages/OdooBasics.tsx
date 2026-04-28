import React from 'react';
import { Database, Box, Users, FileText, Settings, ShoppingCart } from 'lucide-react';

const OdooBasics: React.FC = () => {
  const modules = [
    { icon: <Users />, title: 'إدارة العملاء (CRM)', desc: 'تتبع العملاء المحتملين، أغلق الفرص، واحصل على توقعات دقيقة.' },
    { icon: <Box />, title: 'المخزون', desc: 'عزز كفاءة المستودعات مع إدارة مخزون حديثة.' },
    { icon: <FileText />, title: 'المحاسبة', desc: 'أنجز المزيد في وقت أقل. أتمتة الفواتير والمصروفات.' },
    { icon: <ShoppingCart />, title: 'المبيعات', desc: 'أرسل عروض أسعار مصقولة مع التوقيع الإلكتروني والدفع عبر الإنترنت.' },
    { icon: <Database />, title: 'ستوديو', desc: 'أنشئ تطبيقات مخصصة دون كتابة سطر واحد من التعليمات البرمجية.' },
    { icon: <Settings />, title: 'الإعدادات', desc: 'تكوين المستخدمين والشركات ومعلمات النظام العامة.' },
  ];

  return (
    <div className="py-12 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900">أساسيات أودو</h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            جديد في أودو؟ ابدأ من هنا. افهم اللبنات الأساسية للنظام.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {modules.map((mod, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-odoo-300 transition-colors">
              <div className="w-12 h-12 bg-odoo-50 rounded-lg flex items-center justify-center text-odoo-primary mb-4">
                {mod.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{mod.title}</h3>
              <p className="text-gray-600 text-sm">{mod.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">المفاهيم الجوهرية</h2>
            <div className="space-y-6">
                <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">1</div>
                    <div>
                        <h4 className="text-lg font-semibold">النماذج وطرق العرض</h4>
                        <p className="text-gray-600 mt-1">كل شيء في أودو هو نموذج (جدول قاعدة بيانات). تحدد طرق العرض كيفية رؤية تلك البيانات (قائمة، نموذج، كانبان).</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">2</div>
                    <div>
                        <h4 className="text-lg font-semibold">سير العمل</h4>
                        <p className="text-gray-600 mt-1">تنقل العمليات التجارية السجلات عبر الحالات. على سبيل المثال: مسودة عرض أسعار -> تم الإرسال -> أمر بيع.</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">3</div>
                    <div>
                        <h4 className="text-lg font-semibold">التقارير</h4>
                        <p className="text-gray-600 mt-1">تسمح لك الجداول المحورية والرسوم البيانية الديناميكية بتحليل البيانات في الوقت الفعلي دون التصدير إلى Excel.</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default OdooBasics;