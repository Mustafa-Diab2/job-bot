'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Github, Linkedin, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  const t = useTranslations('footer');
  const locale = useLocale();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: '#', label: 'Github' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  return (
    <footer className={`bg-gray-900 dark:bg-black text-white py-12 ${locale === 'ar' ? 'rtl' : 'ltr'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="text-3xl font-bold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent mb-4">
              xfuse
            </div>
            <p className="text-gray-400 mb-4">
              {t('description')}
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gradient-to-r hover:from-primary-600 hover:to-accent-600 transition-all duration-300 hover:scale-110"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {locale === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <ul className="space-y-2">
              {['home', 'services', 'projects', 'about', 'contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item}`}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {locale === 'ar'
                      ? item === 'home' ? 'الرئيسية'
                      : item === 'services' ? 'الخدمات'
                      : item === 'projects' ? 'المشاريع'
                      : item === 'about' ? 'من نحن'
                      : 'اتصل بنا'
                      : item.charAt(0).toUpperCase() + item.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {locale === 'ar' ? 'خدماتنا' : 'Our Services'}
            </h3>
            <ul className="space-y-2 text-gray-400">
              <li>{locale === 'ar' ? 'المتاجر الإلكترونية' : 'E-Commerce Stores'}</li>
              <li>{locale === 'ar' ? 'صفحات الهبوط' : 'Landing Pages'}</li>
              <li>{locale === 'ar' ? 'المواقع المخصصة' : 'Custom Websites'}</li>
              <li>{locale === 'ar' ? 'الأتمتة' : 'Automation'}</li>
              <li>{locale === 'ar' ? 'المواقع التعريفية' : 'Corporate Websites'}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>
            © {currentYear} xfuse. {t('rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
