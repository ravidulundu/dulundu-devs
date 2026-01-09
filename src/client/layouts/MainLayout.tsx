import { motion } from 'framer-motion';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, useNavigate, useParams } from 'react-router-dom';
import { Footer } from '../../components/organisms/Footer';
import { Header } from '../../components/organisms/Header';
import { isValidLanguage } from '../router';

export function MainLayout(): React.ReactElement {
  const { lang } = useParams<{ lang: string }>();
  const { i18n } = useTranslation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!lang || !isValidLanguage(lang)) {
      navigate('/en', { replace: true });
      return;
    }

    if (i18n.language !== lang) {
      i18n.changeLanguage(lang);
    }
  }, [lang, i18n, navigate]);

  return (
    <div className='min-h-screen bg-surface text-white flex flex-col'>
      <Header />
      <motion.main
        className='flex-1'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Outlet />
      </motion.main>
      <Footer />
    </div>
  );
}
