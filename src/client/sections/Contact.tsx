import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Container } from '../../components/atoms/Container';
import { GlassCard } from '../../components/atoms/GlassCard';
import { Heading } from '../../components/atoms/Heading';
import { ContactInfo } from '../../components/molecules/ContactInfo';
import { SubmitButton } from '../../components/molecules/SubmitButton';
import {
  ANIMATION_DURATION,
  FORM_SUBMIT_DELAY,
  FORM_SUCCESS_RESET_DELAY,
} from '../../lib/constants';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export function Contact(): React.ReactElement {
  const { t } = useTranslation();
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setFormStatus('sending');

    await new Promise((resolve) => setTimeout(resolve, FORM_SUBMIT_DELAY));
    setFormStatus('success');

    setTimeout(() => setFormStatus('idle'), FORM_SUCCESS_RESET_DELAY);
  };

  const formLabels = {
    submit: t('contact.form.submit'),
    sending: t('contact.form.sending'),
    success: t('contact.form.success'),
    error: t('contact.form.error'),
  };

  return (
    <section id='contact' className='py-20 sm:py-28'>
      <Container size='md'>
        <motion.div
          initial={{ opacity: 0, y: ANIMATION_DURATION.slow }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: ANIMATION_DURATION.slow }}
        >
          <Heading as='h2' className='text-center mb-4'>
            {t('contact.title')}
          </Heading>

          <p className='text-gray-400 text-center mb-12 max-w-md mx-auto'>
            {t('contact.description')}
          </p>

          <div className='grid md:grid-cols-2 gap-8'>
            <GlassCard className='p-8'>
              <form onSubmit={handleSubmit} className='space-y-6'>
                <FormField
                  id='name'
                  label={t('contact.form.name')}
                  type='text'
                  placeholder='John Doe'
                />
                <FormField
                  id='email'
                  label={t('contact.form.email')}
                  type='email'
                  placeholder='john@example.com'
                />
                <FormTextarea id='message' label={t('contact.form.message')} placeholder='...' />
                <SubmitButton status={formStatus} labels={formLabels} />
              </form>
            </GlassCard>

            <ContactInfo email='contact@dulundu.dev' location='Brazil' />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

interface FormFieldProps {
  id: string;
  label: string;
  type: string;
  placeholder: string;
}

function FormField({ id, label, type, placeholder }: FormFieldProps): React.ReactElement {
  return (
    <div>
      <label htmlFor={id} className='block text-sm font-medium text-gray-300 mb-2'>
        {label}
      </label>
      <input
        type={type}
        id={id}
        name={id}
        required
        className='w-full px-4 py-3 bg-surface border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors'
        placeholder={placeholder}
      />
    </div>
  );
}

interface FormTextareaProps {
  id: string;
  label: string;
  placeholder: string;
}

function FormTextarea({ id, label, placeholder }: FormTextareaProps): React.ReactElement {
  const TEXTAREA_ROWS = 5;

  return (
    <div>
      <label htmlFor={id} className='block text-sm font-medium text-gray-300 mb-2'>
        {label}
      </label>
      <textarea
        id={id}
        name={id}
        rows={TEXTAREA_ROWS}
        required
        className='w-full px-4 py-3 bg-surface border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors resize-none'
        placeholder={placeholder}
      />
    </div>
  );
}
