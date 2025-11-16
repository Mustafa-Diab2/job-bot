'use client';

import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { ExternalLink, ShoppingCart, Rocket, Code, Zap, Building2 } from 'lucide-react';
import { useState } from 'react';

export default function Projects() {
  const t = useTranslations('projects');
  const locale = useLocale();
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 'ecommerce1',
      category: 'ecommerce',
      icon: ShoppingCart,
      gradient: 'from-blue-500 to-cyan-500',
      image: 'bg-gradient-to-br from-blue-600 to-cyan-400',
    },
    {
      id: 'ecommerce2',
      category: 'ecommerce',
      icon: ShoppingCart,
      gradient: 'from-blue-600 to-indigo-600',
      image: 'bg-gradient-to-br from-indigo-600 to-blue-400',
    },
    {
      id: 'landing1',
      category: 'landing',
      icon: Rocket,
      gradient: 'from-purple-500 to-pink-500',
      image: 'bg-gradient-to-br from-purple-600 to-pink-400',
    },
    {
      id: 'landing2',
      category: 'landing',
      icon: Rocket,
      gradient: 'from-pink-500 to-rose-500',
      image: 'bg-gradient-to-br from-rose-600 to-pink-400',
    },
    {
      id: 'custom1',
      category: 'custom',
      icon: Code,
      gradient: 'from-orange-500 to-red-500',
      image: 'bg-gradient-to-br from-orange-600 to-red-400',
    },
    {
      id: 'custom2',
      category: 'custom',
      icon: Code,
      gradient: 'from-red-500 to-pink-500',
      image: 'bg-gradient-to-br from-red-600 to-orange-400',
    },
    {
      id: 'automation1',
      category: 'automation',
      icon: Zap,
      gradient: 'from-green-500 to-emerald-500',
      image: 'bg-gradient-to-br from-green-600 to-emerald-400',
    },
    {
      id: 'automation2',
      category: 'automation',
      icon: Zap,
      gradient: 'from-emerald-500 to-teal-500',
      image: 'bg-gradient-to-br from-teal-600 to-emerald-400',
    },
    {
      id: 'corporate1',
      category: 'corporate',
      icon: Building2,
      gradient: 'from-indigo-500 to-purple-500',
      image: 'bg-gradient-to-br from-indigo-600 to-purple-400',
    },
    {
      id: 'corporate2',
      category: 'corporate',
      icon: Building2,
      gradient: 'from-violet-500 to-purple-500',
      image: 'bg-gradient-to-br from-violet-600 to-indigo-400',
    },
  ];

  const categories = [
    { key: 'all', label: locale === 'ar' ? 'الكل' : 'All' },
    { key: 'ecommerce', label: locale === 'ar' ? 'متاجر إلكترونية' : 'E-Commerce' },
    { key: 'landing', label: locale === 'ar' ? 'صفحات هبوط' : 'Landing Pages' },
    { key: 'custom', label: locale === 'ar' ? 'مواقع مخصصة' : 'Custom Websites' },
    { key: 'automation', label: locale === 'ar' ? 'أتمتة' : 'Automation' },
    { key: 'corporate', label: locale === 'ar' ? 'مواقع تعريفية' : 'Corporate' },
  ];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section
      id="projects"
      className={`py-24 bg-gray-50 dark:bg-gray-950 ${locale === 'ar' ? 'rtl' : 'ltr'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
            {t('title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
            {t('subtitle')}
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setFilter(category.key)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  filter === category.key
                    ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg scale-105'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:shadow-md'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -10 }}
                className="group relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Project Image/Gradient */}
                <div className={`relative h-64 ${project.image} flex items-center justify-center`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300" />
                  <Icon className="w-24 h-24 text-white/80 group-hover:scale-110 transition-transform duration-300 relative z-10" />

                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <button className="flex items-center gap-2 text-white font-semibold hover:gap-3 transition-all">
                      {t('viewProject')}
                      <ExternalLink className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${project.gradient}`} />
                    <span className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary-600 group-hover:to-accent-600 group-hover:bg-clip-text transition-all duration-300">
                    {t(`${project.id}.title`)}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {t(`${project.id}.description`)}
                  </p>
                </div>

                {/* Border Glow Effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none`} />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
