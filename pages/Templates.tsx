import React from 'react';
import { Download, FileSpreadsheet, FileText, FileCode } from 'lucide-react';
import { TemplateItem } from '../types';

const templates: TemplateItem[] = [
  { id: 1, title: 'فاتورة احترافية 2025', description: 'قالب فاتورة نظيف وحديث متوافق مع محاسبة أودو.', format: 'PDF', downloads: 1204 },
  { id: 2, title: 'ورقة استيراد المخزون', description: 'قالب Excel لاستيراد المنتجات والمتغيرات بكميات كبيرة.', format: 'XLSX', downloads: 856 },
  { id: 3, title: 'نشرة التسويق عبر البريد الإلكتروني', description: 'مقتطف HTML متجاوب للمراسلات الجماعية.', format: 'XML', downloads: 543 },
  { id: 4, title: 'عقد موظف', description: 'قالب عقد موارد بشرية قياسي مع متغيرات.', format: 'PDF', downloads: 230 },
  { id: 5, title: 'إعداد عرض جانت للمشروع', description: 'ملف تكوين لطرق عرض المشروع المتقدمة.', format: 'XML', downloads: 112 },
  { id: 6, title: 'عرض أسعار - الوضع الليلي', description: 'قالب عرض أسعار أنيق بوضع داكن.', format: 'PDF', downloads: 98 },
];

const Templates: React.FC = () => {
  const getIcon = (format: string) => {
    switch (format) {
      case 'PDF': return <FileText className="h-6 w-6 text-red-500" />;
      case 'XLSX': return <FileSpreadsheet className="h-6 w-6 text-green-500" />;
      default: return <FileCode className="h-6 w-6 text-orange-500" />;
    }
  };

  return (
    <div className="py-12 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">الموارد والقوالب</h1>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <div key={template.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col h-full">
              <div className="flex items-start justify-between mb-4">
                <div className="p-2 bg-gray-50 rounded-lg">
                  {getIcon(template.format)}
                </div>
                <span className="text-xs font-medium px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                  {template.format}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-2">{template.title}</h3>
              <p className="text-gray-500 text-sm mb-6 flex-grow">{template.description}</p>
              
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                <span className="text-xs text-gray-400">{template.downloads} تنزيل</span>
                <button className="flex items-center gap-2 text-sm font-medium text-odoo-primary hover:text-odoo-700 transition-colors">
                  <Download className="h-4 w-4" />
                  تحميل
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Templates;