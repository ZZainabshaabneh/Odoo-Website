import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('success');
    setTimeout(() => setStatus('idle'), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
          
          {/* Info Sidebar */}
          <div className="md:w-2/5 bg-odoo-primary text-white p-10 flex flex-col justify-between text-start">
            <div>
              <h2 className="text-2xl font-bold mb-6">تواصل معنا</h2>
              <p className="text-indigo-100 mb-8">
                هل لديك سؤال حول أودو؟ هل تحتاج إلى قالب مخصص؟ نود أن نسمع منك.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-indigo-300 mt-1" />
                  <div>
                    <p className="font-medium">البريد الإلكتروني</p>
                    <p className="text-indigo-200 text-sm">hello@odoonexus.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-indigo-300 mt-1" />
                  <div>
                    <p className="font-medium">الهاتف</p>
                    <p className="text-indigo-200 text-sm">+1 (555) 000-0000</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-indigo-300 mt-1" />
                  <div>
                    <p className="font-medium">المكتب</p>
                    <p className="text-indigo-200 text-sm">123 شارع التقنية، سان فرانسيسكو، كاليفورنيا</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-10 md:mt-0">
              <div className="flex gap-4">
                {/* Social Icons placeholder */}
                <div className="w-8 h-8 bg-white/20 rounded-full hover:bg-white/30 transition cursor-pointer"></div>
                <div className="w-8 h-8 bg-white/20 rounded-full hover:bg-white/30 transition cursor-pointer"></div>
                <div className="w-8 h-8 bg-white/20 rounded-full hover:bg-white/30 transition cursor-pointer"></div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="md:w-3/5 p-10 text-start">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-odoo-primary focus:border-transparent outline-none transition"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-odoo-primary focus:border-transparent outline-none transition"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الرسالة</label>
                <textarea
                  required
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-odoo-primary focus:border-transparent outline-none transition resize-none"
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors shadow-md"
              >
                إرسال الرسالة
              </button>

              {status === 'success' && (
                <div className="p-3 bg-green-50 text-green-700 rounded-lg text-center text-sm">
                  تم إرسال الرسالة بنجاح! سنعاود الاتصال بك قريباً.
                </div>
              )}
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;