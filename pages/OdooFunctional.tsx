import React from 'react';

const OdooFunctional: React.FC = () => {
  return (
    <div className="py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
            <span className="text-odoo-primary font-semibold tracking-wide uppercase text-sm">حصرياً لأودو 18</span>
            <h1 className="text-4xl font-bold text-gray-900 mt-2">أبرز الوظائف</h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
                <img 
                    src="https://picsum.photos/600/400?random=1" 
                    alt="واجهة أودو 18" 
                    className="rounded-2xl shadow-lg border border-gray-100"
                />
            </div>
            <div className="space-y-6">
                <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">واجهة جوال محسنة</h3>
                    <p className="text-gray-600">
                        يقدم أودو 18 تجربة جوال مصقولة بالكامل. الماسح الضوئي للباركود أسرع بمرتين، وتم تبسيط واجهة نقاط البيع (POS) لزيادة الكفاءة على الشاشات الصغيرة.
                    </p>
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">رؤى مدعومة بالذكاء الاصطناعي</h3>
                    <p className="text-gray-600">
                        يتم الآن تشغيل تسجيل العملاء المحتملين التنبئي ورقمنة فواتير الموردين الآلية من خلال تكاملات نماذج اللغة الكبيرة (LLM) المحسنة مباشرة داخل التدفق الوظيفي.
                    </p>
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">أتمتة التسويق</h3>
                    <p className="text-gray-600">
                        تسمح أدوات بناء الرحلات الجديدة بمنطق تفرع معقد في حملات التسويق عبر البريد الإلكتروني بناءً على محفزات سلوك العملاء.
                    </p>
                </div>
            </div>
        </div>

        <div className="border-t border-gray-200 pt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">مقارنة: الإصدار 17 مقابل 18</h2>
            <div className="overflow-x-auto">
                <table className="w-full text-start border-collapse">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                            <th className="p-4 font-semibold text-gray-900 text-start">الميزة</th>
                            <th className="p-4 font-semibold text-gray-500 text-start">أودو 17</th>
                            <th className="p-4 font-semibold text-odoo-primary text-start">أودو 18</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        <tr>
                            <td className="p-4 font-medium text-gray-900">سرعة البحث</td>
                            <td className="p-4 text-gray-600">قياسي</td>
                            <td className="p-4 text-gray-600">فهرسة محسنة (أسرع بنسبة 40%)</td>
                        </tr>
                        <tr>
                            <td className="p-4 font-medium text-gray-900">منشئ الموقع</td>
                            <td className="p-4 text-gray-600">كتل (Blocks)</td>
                            <td className="p-4 text-gray-600">أقسام مولدة بالذكاء الاصطناعي</td>
                        </tr>
                        <tr>
                            <td className="p-4 font-medium text-gray-900">جداول البيانات</td>
                            <td className="p-4 text-gray-600">صيغ أساسية</td>
                            <td className="p-4 text-gray-600">تعاون لحظي ورسوم بيانية متقدمة</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
      </div>
    </div>
  );
};

export default OdooFunctional;