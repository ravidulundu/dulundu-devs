import { Menu, X } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useScrollState } from '../../hooks/useScrollState';
import { SCROLL_THRESHOLD } from '../../lib/constants';
import { Container } from '../atoms/Container';
import { LanguageDropdown } from '../molecules/LanguageDropdown';
import { MobileMenu } from '../molecules/MobileMenu';

const NAV_ITEMS = ['about', 'skills', 'projects', 'experience', 'contact'] as const;

export function Header(): React.ReactElement {
  const { lang } = useParams<{ lang: string }>();
  const location = useLocation();
  const { t } = useTranslation();
  const isScrolled = useScrollState(SCROLL_THRESHOLD);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const scrollToSection = (sectionId: string): void => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const headerClasses = `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
    isScrolled ? 'bg-surface/80 backdrop-blur-lg border-b border-gray-800' : 'bg-transparent'
  }`;

  return (
    <header className={headerClasses}>
      <Container>
        <nav className='flex items-center justify-between h-16 sm:h-20'>
          <Logo lang={lang} />

          <DesktopNav items={NAV_ITEMS} onNavigate={scrollToSection} translate={t} />

          <div className='flex items-center gap-3'>
            <LanguageDropdown lang={lang} currentPath={location.pathname} />

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className='md:hidden p-2 text-gray-400 hover:text-white'
            >
              {isMobileMenuOpen ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6' />}
            </button>
          </div>
        </nav>
      </Container>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        items={NAV_ITEMS}
        onNavigate={scrollToSection}
        translate={t}
      />
    </header>
  );
}

interface LogoProps {
  lang: string | undefined;
}

function Logo({ lang }: LogoProps): React.ReactElement {
  return (
    <Link
      to={`/${lang}`}
      className='text-xl font-bold text-white hover:text-primary transition-colors'
    >
      <span className='font-mono text-primary'>&lt;</span>
      dulundu
      <span className='font-mono text-primary'>/&gt;</span>
    </Link>
  );
}

interface DesktopNavProps {
  items: readonly string[];
  onNavigate: (id: string) => void;
  translate: (key: string) => string;
}

function DesktopNav({ items, onNavigate, translate }: DesktopNavProps): React.ReactElement {
  return (
    <div className='hidden md:flex items-center gap-8'>
      {items.map((item) => (
        <button
          key={item}
          onClick={() => onNavigate(item)}
          className='text-gray-400 hover:text-white transition-colors text-sm font-medium'
        >
          {translate(`nav.${item}`)}
        </button>
      ))}
    </div>
  );
}
