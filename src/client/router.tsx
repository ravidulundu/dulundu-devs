import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import { supportedLanguages, type SupportedLanguage } from '../lib/i18n/config';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { ProjectDetail } from './pages/ProjectDetail';

function getDefaultLanguage(): SupportedLanguage {
  const browserLang = navigator.language.toLowerCase();

  if (browserLang.startsWith('tr')) {
    return 'tr';
  }
  if (browserLang.startsWith('pt')) {
    return 'pt-br';
  }
  return 'en';
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to={`/${getDefaultLanguage()}`} replace />,
  },
  {
    path: '/:lang',
    element: <Outlet />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: <Home />,
          },
          {
            path: 'projects/:slug',
            element: <ProjectDetail />,
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);

export function isValidLanguage(lang: string): lang is SupportedLanguage {
  return supportedLanguages.includes(lang as SupportedLanguage);
}
