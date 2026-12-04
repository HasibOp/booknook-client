'use client';

import { useSyncExternalStore } from 'react';
import { BORROW_DAYS } from '@/lib/config';

const DAY_MS = 24 * 60 * 60 * 1000;
const stampDate = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});
const spokenDate = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' });

const subscribe = () => () => {};
const getToday = () => new Date().setHours(0, 0, 0, 0);
const getServerToday = () => null;

type DueSlipProps = {
  className?: string;
};

export default function DueSlip({ className = '' }: DueSlipProps) {
  const today = useSyncExternalStore(subscribe, getToday, getServerToday);
  const due = today === null ? null : today + BORROW_DAYS * DAY_MS;

  return (
    <figure
      className={`slip w-70 p-5 pb-4 ${due !== null ? 'motion-safe:animate-thump motion-safe:[animation-delay:420ms]' : ''} ${className}`}
    >
      <div className='slip-rule flex items-baseline justify-between gap-3 border-b-2 pb-2'>
        <span className='label-caps text-[0.68rem]'>BookNook Library</span>
        <span className='slip-date text-[0.68rem] opacity-80'>
          Loan {BORROW_DAYS} days
        </span>
      </div>
      <p className='display mt-3 text-[1.7rem] leading-none'>Date due</p>
      <div className='relative mt-1.5' aria-hidden={due === null}>
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className='slip-rule h-9 border-b' />
        ))}
        {due !== null && (
          <div className='absolute inset-x-0 top-2 flex justify-center'>
            <span
              role='img'
              aria-label={`Due ${spokenDate.format(due)}`}
              className='stamp text-primary motion-safe:animate-stamp motion-safe:[animation-delay:420ms]'
            >
              <span className='label-caps text-[0.78rem] tracking-[0.32em]'>
                Due
              </span>
              <span className='slip-date text-[1.15rem] leading-none font-semibold'>
                {stampDate.format(due)}
              </span>
            </span>
          </div>
        )}
      </div>
      <figcaption className='mt-3 text-[0.72rem] leading-snug opacity-80'>
        Borrow a book today and this is the day it comes back.
      </figcaption>
    </figure>
  );
}
