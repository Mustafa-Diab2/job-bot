'use client';

import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { Award, Users, Clock, Star } from 'lucide-react';

export default function About() {
  const t = useTranslations('about');
  const locale = useLocale();

  const stats = [
    {
      icon: Award,
      value: '150+',
      label: t('stats.projects'),
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Users,
      value: '50+',
      label: t('stats.clients'),
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Clock,
      value: '5+',
      label: t('stats.experience'),
      gradient: 'from-orange-500 to-red-500',
    },
    {
      icon: Star,
      value: '98%',
      label: t('stats.satisfaction'),
      gradient: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <section
      id="about"
      className={`py-24 bg-white dark:bg-gray-900 ${locale === 'ar' ? 'rtl' : 'ltr'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              {t('title')}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
              {t('subtitle')}
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
              {t('description')}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="relative group"
                  >
                    <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300">
                      <div className={`w-12 h-12 bg-gradient-to-br ${stat.gradient} rounded-lg flex items-center justify-center mb-4`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className={`text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-1`}>
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {stat.label}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Card */}
              <div className="relative bg-gradient-to-br from-primary-500 to-accent-500 rounded-3xl p-12 shadow-2xl">
                <div className="absolute inset-0 bg-black/10 rounded-3xl" />
                <div className="relative">
                  <div className="text-white text-6xl font-bold mb-4">xfuse</div>
                  <div className="text-white/90 text-xl">
                    {locale === 'ar' ? 'نصنع التميز الرقمي' : 'Crafting Digital Excellence'}
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-6 -right-6 w-24 h-24 bg-white dark:bg-gray-900 rounded-2xl shadow-xl flex items-center justify-center"
                >
                  <Award className="w-12 h-12 text-primary-600" />
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                  className="absolute -bottom-6 -left-6 w-24 h-24 bg-white dark:bg-gray-900 rounded-2xl shadow-xl flex items-center justify-center"
                >
                  <Star className="w-12 h-12 text-accent-600" />
                </motion.div>
              </div>

              {/* Background Elements */}
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -z-10" />
              <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
