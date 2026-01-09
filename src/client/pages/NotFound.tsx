import { motion } from 'framer-motion';
import { Home, Terminal } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '../../components/atoms/Button';
import { Container } from '../../components/atoms/Container';

export function NotFound(): React.ReactElement {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'en';

  return (
    <div className='min-h-screen bg-surface text-white flex items-center justify-center'>
      <Container>
        <motion.div
          className='text-center max-w-lg mx-auto'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className='mb-8 p-6 bg-elevated/50 rounded-xl border border-gray-800 font-mono text-left'>
            <div className='flex items-center gap-2 text-gray-500 mb-4'>
              <Terminal className='w-4 h-4' />
              <span className='text-sm'>terminal</span>
            </div>
            <div className='space-y-2 text-sm'>
              <p>
                <span className='text-gray-500'>$</span>{' '}
                <span className='text-white'>find /page</span>
              </p>
              <p className='text-error'>Error: Page not found</p>
              <p className='text-gray-500'>Code: 404</p>
              <p>
                <span className='text-gray-500'>$</span>{' '}
                <span className='text-primary animate-pulse'>_</span>
              </p>
            </div>
          </div>

          <h1 className='text-6xl font-bold text-primary mb-4'>{t('notFound.title')}</h1>

          <h2 className='text-2xl font-semibold text-white mb-4'>{t('notFound.message')}</h2>

          <p className='text-gray-400 mb-8'>{t('notFound.description')}</p>

          <Link to={`/${currentLang}`}>
            <Button size='lg'>
              <Home className='w-4 h-4' />
              {t('notFound.backHome')}
            </Button>
          </Link>
        </motion.div>
      </Container>
    </div>
  );
}
