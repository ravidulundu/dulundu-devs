import { motion } from 'framer-motion';
import type { TFunction } from 'i18next';
import { Briefcase, Calendar } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Container } from '../../components/atoms/Container';
import { Heading } from '../../components/atoms/Heading';
import { ANIMATION_DELAY, MOTION_OFFSET } from '../../lib/constants';
import { experiences } from '../../lib/data/experience';

export function Experience(): React.ReactElement {
  const { t } = useTranslation();

  return (
    <section id='experience' className='py-20 sm:py-28 bg-elevated/30'>
      <Container size='md'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Heading as='h2' className='text-center mb-12'>
            {t('experience.title')}
          </Heading>

          <div className='relative'>
            <div className='absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gray-800 md:-translate-x-1/2' />

            <div className='space-y-12'>
              {experiences.map((exp, index) => (
                <ExperienceItem key={exp.id} experience={exp} index={index} translate={t} />
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

interface ExperienceItemProps {
  experience: (typeof experiences)[number];
  index: number;
  translate: TFunction;
}

function ExperienceItem({ experience, index, translate }: ExperienceItemProps): React.ReactElement {
  const isEven = index % 2 === 0;
  const xOffset = isEven ? -MOTION_OFFSET.medium : MOTION_OFFSET.medium;

  return (
    <motion.div
      initial={{ opacity: 0, x: xOffset }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * ANIMATION_DELAY.stagger }}
      className={`relative flex items-start gap-6 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
    >
      <div className='absolute left-0 md:left-1/2 w-3 h-3 bg-primary rounded-full md:-translate-x-1/2 -translate-y-0.5 ring-4 ring-surface' />

      <div className={`flex-1 ml-8 md:ml-0 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
        <ExperienceCard experience={experience} isEven={isEven} translate={translate} />
      </div>

      <div className='hidden md:block flex-1' />
    </motion.div>
  );
}

interface ExperienceCardProps {
  experience: (typeof experiences)[number];
  isEven: boolean;
  translate: TFunction;
}

function ExperienceCard({
  experience,
  isEven,
  translate,
}: ExperienceCardProps): React.ReactElement {
  return (
    <div className='p-6 bg-elevated/50 rounded-xl border border-gray-800 hover:border-primary/50 transition-colors'>
      <div
        className={`flex items-center gap-2 text-primary mb-2 ${isEven ? 'md:justify-end' : ''}`}
      >
        <Briefcase className='w-4 h-4' />
        <span className='font-semibold'>
          {translate(`experience.items.${experience.id}.role`, { defaultValue: 'Developer' })}
        </span>
      </div>

      <h3 className='text-lg font-medium text-white mb-2'>
        {translate(`experience.items.${experience.id}.company`, {
          defaultValue: experience.company,
        })}
      </h3>

      <div
        className={`flex items-center gap-2 text-sm text-gray-500 mb-4 ${isEven ? 'md:justify-end' : ''}`}
      >
        <Calendar className='w-4 h-4' />
        <span>
          {experience.startDate} - {experience.endDate ?? translate('experience.present')}
        </span>
      </div>

      <p className='text-gray-400 text-sm'>
        {translate(`experience.items.${experience.id}.description`, {
          defaultValue: 'Working on exciting projects.',
        })}
      </p>
    </div>
  );
}
