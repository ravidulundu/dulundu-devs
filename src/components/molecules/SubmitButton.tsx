import { CheckCircle, Send, XCircle } from 'lucide-react';
import React from 'react';
import { Button } from '../../components/atoms/Button';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

interface SubmitButtonProps {
  status: FormStatus;
  labels: {
    submit: string;
    sending: string;
    success: string;
    error: string;
  };
}

export function SubmitButton({ status, labels }: SubmitButtonProps): React.ReactElement {
  const renderContent = (): React.ReactElement => {
    switch (status) {
      case 'sending':
        return <>{labels.sending}</>;
      case 'success':
        return (
          <>
            <CheckCircle className='w-4 h-4' />
            {labels.success}
          </>
        );
      case 'error':
        return (
          <>
            <XCircle className='w-4 h-4' />
            {labels.error}
          </>
        );
      default:
        return (
          <>
            <Send className='w-4 h-4' />
            {labels.submit}
          </>
        );
    }
  };

  return (
    <Button type='submit' className='w-full' disabled={status === 'sending'}>
      {renderContent()}
    </Button>
  );
}
