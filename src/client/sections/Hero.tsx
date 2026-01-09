import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/atoms/Button';
import { Container } from '../../components/atoms/Container';
import { Heading } from '../../components/atoms/Heading';
import { ANIMATION_DURATION, HERO_BOUNCE_OFFSET, MOTION_OFFSET } from '../../lib/constants';

export function Hero(): React.ReactElement {
  const { t } = useTranslation();

  const scrollToProjects = (): void => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = (): void => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className='relative min-h-screen flex items-center justify-center overflow-hidden'>
      <HeroBackground />

      <Container className='relative z-10 py-20'>
        <motion.div
          className='text-center max-w-4xl mx-auto'
          initial={{ opacity: 0, y: MOTION_OFFSET.large }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: ANIMATION_DURATION.verySlow }}
        >
          <HeroBadge text={t('hero.greeting')} />

          <Heading as='h1' gradient className='mb-6'>
            {t('hero.name')}
          </Heading>

          <HeroRole role={t('hero.role')} />

          <motion.p
            className='text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl mx-auto'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: ANIMATION_DURATION.slow }}
          >
            {t('hero.description')}
          </motion.p>

          <HeroCTA
            onProjectsClick={scrollToProjects}
            onContactClick={scrollToContact}
            projectsLabel={t('hero.cta.projects')}
            contactLabel={t('hero.cta.contact')}
          />
        </motion.div>

        <ScrollIndicator />
      </Container>
    </section>
  );
}

function HeroBackground(): React.ReactElement {
  return (
    <>
      <div className='absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent' />
      <div className='absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse' />
      <div className='absolute bottom-1/4 right-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse delay-1000' />
    </>
  );
}

function HeroBadge({ text }: { text: string }): React.ReactElement {
  return (
    <motion.div
      className='inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm mb-8'
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: ANIMATION_DURATION.fast }}
    >
      <Sparkles className='w-4 h-4' />
      <span>{text}</span>
    </motion.div>
  );
}

function HeroRole({ role }: { role: string }): React.ReactElement {
  return (
    <motion.div
      className='mb-6'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: ANIMATION_DURATION.normal }}
    >
      <span className='text-2xl sm:text-3xl font-mono text-primary'>
        {'> '}
        <span className='text-gray-400'>{role}</span>
        <span className='animate-pulse'>_</span>
      </span>
    </motion.div>
  );
}

interface HeroCTAProps {
  onProjectsClick: () => void;
  onContactClick: () => void;
  projectsLabel: string;
  contactLabel: string;
}

function HeroCTA({
  onProjectsClick,
  onContactClick,
  projectsLabel,
  contactLabel,
}: HeroCTAProps): React.ReactElement {
  return (
    <motion.div
      className='flex flex-col sm:flex-row items-center justify-center gap-4'
      initial={{ opacity: 0, y: MOTION_OFFSET.medium }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: ANIMATION_DURATION.verySlow }}
    >
      <Button onClick={onProjectsClick} size='lg'>
        {projectsLabel}
      </Button>
      <Button onClick={onContactClick} variant='outline' size='lg'>
        {contactLabel}
      </Button>
    </motion.div>
  );
}

function ScrollIndicator(): React.ReactElement {
  const ANIMATION_REPEAT_DURATION = 2;

  return (
    <motion.div
      className='absolute bottom-8 left-1/2 -translate-x-1/2'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: [0, HERO_BOUNCE_OFFSET, 0] }}
      transition={{ delay: 1.2, y: { repeat: Infinity, duration: ANIMATION_REPEAT_DURATION } }}
    >
      <ArrowDown className='w-6 h-6 text-gray-500' />
    </motion.div>
  );
}
