import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, LayoutGrid, Github, Linkedin, Twitter } from 'lucide-react';
import { NavItem, PageRoute } from '../types';
import GeminiAssistant from './GeminiAssistant';

const NAV_ITEMS: NavItem[] = [
  { label: 'الرئيسية', path: PageRoute.HOME },
  { label: 'من نحن', path: PageRoute.ABOUT },
  { label: 'أساسيات أودو', path: PageRoute.BASICS },
  { label: 'وظائف أودو 18', path: PageRoute.FUNCTIONAL },
  { label: 'القوالب', path: PageRoute.TEMPLATES },
  { label: 'المدونة', path: PageRoute.BLOG },
  { label: 'اتصل بنا', path: PageRoute.CONTACT },
];

const Layout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="bg-odoo-primary p-2 rounded-lg">
                <LayoutGrid className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">Odoo<span className="text-odoo-secondary">Nexus</span></span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors hover:text-odoo-primary ${
                      isActive ? 'text-odoo-primary font-semibold' : 'text-gray-600'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-md"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-200">
            <nav className="flex flex-col p-4 space-y-2">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-md text-base font-medium ${
                      isActive
                        ? 'bg-odoo-50 text-odoo-primary'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-odoo-primary'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Gemini Assistant Widget */}
      <GeminiAssistant />

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
             <div className="flex items-center gap-2">
                <LayoutGrid className="h-6 w-6 text-odoo-300" />
                <span className="text-xl font-bold text-white">OdooNexus</span>
              </div>
            <p className="text-sm text-gray-400">
              مصدرك الأول لتدريب Odoo ERP والموارد ودعم المجتمع.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">الموارد</h3>
            <ul className="space-y-2 text-sm">
              <li><NavLink to={PageRoute.BASICS} className="hover:text-odoo-300">أساسيات أودو</NavLink></li>
              <li><NavLink to={PageRoute.FUNCTIONAL} className="hover:text-odoo-300">وظائف 18</NavLink></li>
              <li><NavLink to={PageRoute.TEMPLATES} className="hover:text-odoo-300">القوالب</NavLink></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">الشركة</h3>
            <ul className="space-y-2 text-sm">
              <li><NavLink to={PageRoute.ABOUT} className="hover:text-odoo-300">من نحن</NavLink></li>
              <li><NavLink to={PageRoute.BLOG} className="hover:text-odoo-300">المدونة</NavLink></li>
              <li><NavLink to={PageRoute.CONTACT} className="hover:text-odoo-300">اتصل بنا</NavLink></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">تواصل معنا</h3>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <a href="#" className="hover:text-white transition-colors"><Github className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} OdooNexus. جميع الحقوق محفوظة.
        </div>
      </footer>
    </div>
  );
};

export default Layout;