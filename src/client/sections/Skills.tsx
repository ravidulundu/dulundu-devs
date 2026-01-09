import { motion } from 'framer-motion';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Badge } from '../../components/atoms/Badge';
import { Container } from '../../components/atoms/Container';
import { GlassCard } from '../../components/atoms/GlassCard';
import { Heading } from '../../components/atoms/Heading';
import { ANIMATION_DELAY, ANIMATION_DURATION } from '../../lib/constants';

interface SkillCategory {
  key: string;
  skills: string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    key: 'frontend',
    skills: ['React', 'TypeScript', 'Next.js', 'TailwindCSS', 'Framer Motion', 'Vite'],
  },
  {
    key: 'backend',
    skills: ['Node.js', 'Bun', 'PostgreSQL', 'GraphQL', 'REST API', 'Drizzle ORM'],
  },
  {
    key: 'tools',
    skills: ['Git', 'Docker', 'Linux', 'Vercel', 'Figma', 'VS Code'],
  },
];

export function Skills(): React.ReactElement {
  const { t } = useTranslation();

  return (
    <section id='skills' className='py-20 sm:py-28 bg-elevated/30'>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: ANIMATION_DURATION.slow }}
        >
          <Heading as='h2' className='text-center mb-12'>
            {t('skills.title')}
          </Heading>

          <div className='grid md:grid-cols-3 gap-6'>
            {SKILL_CATEGORIES.map(({ key, skills }, categoryIndex) => (
              <SkillCard
                key={key}
                categoryKey={key}
                skills={skills}
                categoryIndex={categoryIndex}
                translate={t}
              />
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

interface SkillCardProps {
  categoryKey: string;
  skills: string[];
  categoryIndex: number;
  translate: (key: string) => string;
}

function SkillCard({
  categoryKey,
  skills,
  categoryIndex,
  translate,
}: SkillCardProps): React.ReactElement {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: categoryIndex * ANIMATION_DELAY.stagger }}
    >
      <GlassCard className='p-6 h-full'>
        <h3 className='text-lg font-semibold text-primary mb-4'>
          {translate(`skills.categories.${categoryKey}`)}
        </h3>
        <div className='flex flex-wrap gap-2'>
          {skills.map((skill, skillIndex) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay:
                  categoryIndex * ANIMATION_DELAY.stagger +
                  skillIndex * ANIMATION_DELAY.staggerFast,
              }}
            >
              <Badge variant='primary' size='md'>
                {skill}
              </Badge>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}
