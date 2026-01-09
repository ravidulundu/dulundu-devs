import { AnimatePresence, motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import React, { useState } from 'react';
import { languageNames, type SupportedLanguage } from '../../lib/i18n/config';
import { Button } from '../atoms/Button';

interface LanguageDropdownProps {
  lang: string | undefined;
  currentPath: string;
}

export function LanguageDropdown({ lang, currentPath }: LanguageDropdownProps): React.ReactElement {
  const [isOpen, setIsOpen] = useState(false);

  const handleLanguageChange = (newLang: SupportedLanguage): void => {
    const pathWithoutLang = currentPath.replace(`/${lang}`, '');
    window.location.assign(`/${newLang}${pathWithoutLang}`);
  };

  return (
    <div className='relative'>
      <Button variant='ghost' size='sm' onClick={() => setIsOpen(!isOpen)} className='gap-1.5'>
        <Globe className='w-4 h-4' />
        <span className='hidden sm:inline'>{languageNames[lang as SupportedLanguage]}</span>
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className='absolute right-0 mt-2 py-2 w-36 bg-elevated border border-gray-700 rounded-lg shadow-xl'
          >
            {Object.entries(languageNames).map(([code, name]) => (
              <button
                key={code}
                onClick={() => {
                  handleLanguageChange(code as SupportedLanguage);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-2 text-left text-sm transition-colors ${
                  lang === code
                    ? 'text-primary bg-primary/10'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                {name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
