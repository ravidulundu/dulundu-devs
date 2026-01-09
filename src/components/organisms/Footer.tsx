import { Code2, Github, Heart, Linkedin, Mail } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Container } from '../atoms/Container';

const socialLinks = [
  { icon: Github, href: 'https://github.com/osmandulundu', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/osmandulundu', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:contact@dulundu.dev', label: 'Email' },
];

export function Footer(): React.ReactElement {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className='py-8 border-t border-gray-800'>
      <Container>
        <div className='flex flex-col sm:flex-row items-center justify-between gap-4'>
          <div className='flex items-center gap-4'>
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target='_blank'
                rel='noopener noreferrer'
                className='p-2 text-gray-400 hover:text-primary transition-colors'
                aria-label={label}
              >
                <Icon className='w-5 h-5' />
              </a>
            ))}
          </div>

          <div className='flex items-center gap-1 text-sm text-gray-400'>
            <span>{t('footer.built')}</span>
            <Heart className='w-4 h-4 text-error' />
            <span>{t('footer.and')}</span>
            <Code2 className='w-4 h-4 text-primary' />
          </div>

          <p className='text-sm text-gray-500'>
            © {currentYear} Osman Dulundu. {t('footer.copyright')}
          </p>
        </div>
      </Container>
    </footer>
  );
}
