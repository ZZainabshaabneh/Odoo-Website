import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-start">
          <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">عن OdooNexus</h1>
          
          <div className="prose prose-lg prose-indigo text-gray-600 mx-auto">
            <p className="lead text-xl text-gray-800 mb-6">
              نحن فريق متفانٍ من عشاق أودو، والمطورين، والمستشارين الوظيفيين الشغوفين بتبسيط تنفيذ أنظمة تخطيط موارد المؤسسات (ERP) للشركات في جميع أنحاء العالم.
            </p>
            
            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">مهمتنا</h3>
            <p>
              مهمتنا هي سد الفجوة بين التعقيد التقني وتجربة المستخدم. نظام أودو قوي، لكنه قد يكون مربكاً. نسعى جاهدين لإنشاء محتوى واضح ومختصر وقابل للتطبيق لمساعدتك على إتقان أودو، مع التركيز بشكل خاص على الإمكانيات الجديدة للإصدار 18.
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">لماذا أودو 18؟</h3>
            <p>
              يمثل أودو 18 قفزة نوعية كبيرة في السرعة وسهولة الاستخدام. نحن نؤمن بأن هذا الإصدار هو مستقبل أنظمة ERP مفتوحة المصدر، ونحن ملتزمون بتقديم أفضل الموارد لمساعدتك في الترقية والتكيف.
            </p>

            <div className="mt-12 p-6 bg-odoo-50 rounded-2xl border border-odoo-100">
              <h4 className="text-lg font-bold text-odoo-primary mb-2">تعرف على الفريق</h4>
              <p className="text-sm">
                تأسست المنصة بواسطة كبار مهندسي الواجهة الأمامية وقادة تقنيين في أودو، لنقدم مزيجاً فريداً من خبرة واجهة المستخدم/تجربة المستخدم والمنطق الخلفي لعالم ERP.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;