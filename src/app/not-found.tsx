import type { Metadata } from 'next';
import Link from 'next/link';
import { HiArrowLeft } from 'react-icons/hi2';

export const metadata: Metadata = {
  title: 'Page Not Found',
};

export default function NotFound() {
  return (
    <section className='container-page section-space flex flex-1 items-center justify-center'>
      <div className='flex max-w-xl flex-col items-center gap-6 text-center'>
        <div className='relative flex items-center justify-center'>
          <p
            className='display text-[9rem] text-base-content/10 sm:text-[12rem]'
            aria-hidden='true'
          >
            404
          </p>
          <span className='stamp label-caps absolute px-4 py-2 text-base text-primary [--stamp-tilt:-8deg]'>
            Not on shelf
          </span>
        </div>
        <div className='flex flex-col gap-3'>
          <span className='label-caps text-primary'>Page not found</span>
          <h1 className='display text-[clamp(2.4rem,1.8rem+2vw,3.5rem)]'>
            This page has wandered off the shelf
          </h1>
          <p className='text-base-content/70'>
            The page you are looking for doesn&apos;t exist or may have been
            moved. Let&apos;s get you back to the books.
          </p>
        </div>
        <div className='flex flex-col gap-3 sm:flex-row'>
          <Link href='/' className='btn btn-primary px-8'>
            <HiArrowLeft className='size-5' />
            Back to Home
          </Link>
          <Link href='/books' className='btn btn-ghost px-6'>
            Browse All Books
          </Link>
        </div>
      </div>
    </section>
  );
}
