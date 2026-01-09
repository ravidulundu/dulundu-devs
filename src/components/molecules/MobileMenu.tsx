import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import { Container } from '../atoms/Container';

interface MobileMenuProps {
  isOpen: boolean;
  items: readonly string[];
  onNavigate: (id: string) => void;
  translate: (key: string) => string;
}

export function MobileMenu({
  isOpen,
  items,
  onNavigate,
  translate,
}: MobileMenuProps): React.ReactElement {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className='md:hidden bg-elevated border-b border-gray-800 overflow-hidden'
        >
          <Container className='py-4'>
            <div className='flex flex-col gap-2'>
              {items.map((item) => (
                <button
                  key={item}
                  onClick={() => onNavigate(item)}
                  className='text-gray-400 hover:text-white transition-colors py-2 text-left'
                >
                  {translate(`nav.${item}`)}
                </button>
              ))}
            </div>
          </Container>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
