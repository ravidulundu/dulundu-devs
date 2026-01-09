import { motion } from 'framer-motion';
import { Coffee, MapPin, User } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Container } from '../../components/atoms/Container';
import { GlassCard } from '../../components/atoms/GlassCard';
import { Heading } from '../../components/atoms/Heading';

export function About(): React.ReactElement {
  const { t } = useTranslation();

  const highlights = [
    { icon: User, label: 'Full Stack Developer' },
    { icon: MapPin, label: 'Brazil' },
    { icon: Coffee, label: 'Coffee Lover' },
  ];

  return (
    <section id='about' className='py-20 sm:py-28'>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Heading as='h2' className='text-center mb-12'>
            {t('about.title')}
          </Heading>

          <div className='grid md:grid-cols-2 gap-12 items-center'>
            <GlassCard className='p-8'>
              <p className='text-gray-300 text-lg leading-relaxed'>{t('about.description')}</p>

              <div className='mt-8 flex flex-wrap gap-4'>
                {highlights.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className='flex items-center gap-2 px-4 py-2 bg-surface rounded-lg border border-gray-800'
                  >
                    <Icon className='w-4 h-4 text-primary' />
                    <span className='text-sm text-gray-400'>{label}</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            <div className='relative'>
              <div className='aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-gray-800 flex items-center justify-center'>
                <div className='text-center'>
                  <div className='w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center'>
                    <span className='text-4xl font-bold'>OD</span>
                  </div>
                  <p className='text-gray-400 font-mono text-sm'>{'<developer />'}</p>
                </div>
              </div>

              <div className='absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl' />
              <div className='absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl' />
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
