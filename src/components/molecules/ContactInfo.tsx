import { Mail, MapPin } from 'lucide-react';
import React from 'react';

interface ContactInfoProps {
  email: string;
  location: string;
}

export function ContactInfo({ email, location }: ContactInfoProps): React.ReactElement {
  return (
    <div className='flex flex-col justify-center space-y-6'>
      <div className='flex items-start gap-4'>
        <div className='p-3 bg-primary/10 rounded-lg'>
          <Mail className='w-6 h-6 text-primary' />
        </div>
        <div>
          <h3 className='text-white font-medium mb-1'>Email</h3>
          <a
            href={`mailto:${email}`}
            className='text-gray-400 hover:text-primary transition-colors'
          >
            {email}
          </a>
        </div>
      </div>

      <div className='flex items-start gap-4'>
        <div className='p-3 bg-primary/10 rounded-lg'>
          <MapPin className='w-6 h-6 text-primary' />
        </div>
        <div>
          <h3 className='text-white font-medium mb-1'>Location</h3>
          <p className='text-gray-400'>{location}</p>
        </div>
      </div>

      <div className='p-6 bg-gradient-to-r from-primary/10 to-transparent rounded-xl border border-primary/20'>
        <p className='text-gray-300 text-sm'>
          💡 <span className='text-primary font-medium'>Pro tip:</span> Include project details for
          faster response!
        </p>
      </div>
    </div>
  );
}
