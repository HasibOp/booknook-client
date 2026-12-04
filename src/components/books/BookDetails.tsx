'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import {
  HiArrowLeft,
  HiOutlineBookOpen,
  HiOutlineCalendarDays,
  HiOutlineCheckCircle,
  HiOutlineNoSymbol,
  HiOutlineSquare3Stack3D,
} from 'react-icons/hi2';
import Avatar from '@/components/ui/Avatar';
import EmptyState from '@/components/ui/EmptyState';
import Spinner from '@/components/ui/Spinner';
import { apiErrorMessage } from '@/lib/api';
import { BORROW_DAYS } from '@/lib/config';
import { bookQuery, isMissing, myBorrowsQuery } from '@/lib/queries';
import BookCover from './BookCover';
import BorrowModal from './BorrowModal';

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long' });
const stampFormat = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

type BookDetailsProps = {
  id: string;
  user: { name: string; email: string };
};

export default function BookDetails({ id, user }: BookDetailsProps) {
  const [borrowOpenedAt, setBorrowOpenedAt] = useState<number | null>(null);

  const {
    data: book,
    error,
    isPending,
    isFetching,
    refetch,
  } = useQuery(bookQuery(id));

  const myBorrows = useQuery(myBorrowsQuery);

  if (isPending) return <Spinner label='Opening the book...' fullPage />;

  if (error) {
    if (isMissing(error)) {
      return (
        <EmptyState
          title='Book not found'
          text='This book may have been removed by its owner, or the link is not quite right.'
          actionHref='/books'
          actionLabel='Browse All Books'
        />
      );
    }
    return (
      <div
        role='alert'
        className='alert alert-warning alert-soft mx-auto flex max-w-xl flex-col gap-3 text-center'
      >
        <p>{apiErrorMessage(error, "We couldn't load this book right now.")}</p>
        <button
          type='button'
          onClick={() => refetch()}
          disabled={isFetching}
          className='btn btn-sm btn-warning'
        >
          {isFetching && (
            <span className='loading loading-spinner loading-xs' />
          )}
          Try again
        </button>
      </div>
    );
  }

  const available = book.availableCopies > 0;
  const copyWord = book.totalCopies === 1 ? 'copy' : 'copies';
  const myBorrow = myBorrows.data?.find((borrow) => borrow.bookId === book._id);

  return (
    <div className='flex flex-col gap-8'>
      <nav className='breadcrumbs text-sm' aria-label='Breadcrumb'>
        <ul>
          <li>
            <Link href='/'>Home</Link>
          </li>
          <li>
            <Link href='/books'>All Books</Link>
          </li>
          <li
            className='max-w-48 truncate text-base-content/60 sm:max-w-xs'
            aria-current='page'
          >
            {book.title}
          </li>
        </ul>
      </nav>

      <article className='grid gap-8 md:grid-cols-[minmax(0,20rem)_1fr] lg:gap-14'>
        <div className='mx-auto w-full max-w-xs md:sticky md:top-24 md:max-w-none md:self-start'>
          <BookCover
            src={book.image}
            title={book.title}
            author={book.author}
            priority
            sizes='(min-width: 768px) 20rem, 80vw'
            className='rounded-box shadow-xl ring-1 ring-base-300'
          />
        </div>

        <div className='flex flex-col gap-6'>
          <div className='flex flex-col gap-3'>
            <Link
              href={`/books?category=${book.category}`}
              className='label-caps w-fit rounded-selector border border-base-300 px-2 py-1.5 text-[0.68rem] transition-colors duration-150 hover:border-primary hover:text-primary'
            >
              {book.category}
            </Link>
            <h1 className='display text-[clamp(2.6rem,1.8rem+3vw,4.5rem)]'>
              {book.title}
            </h1>
            <p className='text-lg text-base-content/70'>
              by{' '}
              <span className='font-semibold text-base-content'>
                {book.author}
              </span>
            </p>
          </div>

          <div className='slip flex flex-col gap-3 p-5'>
            <div className='slip-rule flex items-baseline justify-between gap-3 border-b-2 pb-2'>
              <span className='label-caps text-[0.68rem]'>Loan card</span>
              <span className='slip-date text-xs font-semibold'>
                Loan {BORROW_DAYS} days
              </span>
            </div>
            <p className='flex items-center gap-2 font-semibold'>
              <HiOutlineSquare3Stack3D className='size-5 shrink-0' />
              {available
                ? `${book.availableCopies} of ${book.totalCopies} ${copyWord} available`
                : book.totalCopies === 1
                  ? 'The only copy is borrowed right now'
                  : `All ${book.totalCopies} copies are borrowed right now`}
            </p>
            <progress
              className={`progress h-2 w-full bg-accent-content/15 ${available ? 'progress-primary' : 'progress-error'}`}
              value={book.availableCopies}
              max={book.totalCopies}
              aria-label='Copies available'
            />
          </div>

          <div className='flex flex-col gap-2'>
            <h2 className='text-2xl font-semibold'>About this book</h2>
            <p className='whitespace-pre-line leading-relaxed text-base-content/80'>
              {book.description}
            </p>
          </div>

          <dl className='grid gap-4 sm:grid-cols-2'>
            <div className='flex items-center gap-3 rounded-box bg-base-200/60 p-4'>
              <Avatar name={book.addedBy.name} size={44} />
              <div className='min-w-0'>
                <dt className='label-caps text-[0.66rem] text-base-content/60'>
                  Added by
                </dt>
                <dd className='truncate font-semibold'>{book.addedBy.name}</dd>
                <dd className='truncate text-sm text-base-content/70'>
                  {book.addedBy.email}
                </dd>
              </div>
            </div>
            <div className='flex items-center gap-3 rounded-box bg-base-200/60 p-4'>
              <span className='flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary'>
                <HiOutlineCalendarDays className='size-6' />
              </span>
              <div>
                <dt className='label-caps text-[0.66rem] text-base-content/60'>
                  Date added
                </dt>
                <dd className='slip-date text-sm font-semibold'>
                  {dateFormat.format(new Date(book.createdAt))}
                </dd>
              </div>
            </div>
          </dl>

          {myBorrow && (
            <div
              role='status'
              className='flex flex-col gap-4 rounded-box border border-primary/30 bg-primary/5 p-4 sm:flex-row sm:items-center'
            >
              <span className='stamp shrink-0 self-start text-primary [--stamp-tilt:-4deg] sm:self-center'>
                <span className='label-caps text-[0.7rem] tracking-[0.3em]'>
                  Due
                </span>
                <span className='slip-date text-sm font-semibold leading-none'>
                  {stampFormat.format(new Date(myBorrow.returnDate))}
                </span>
              </span>
              <span className='text-sm leading-relaxed'>
                You borrowed this book on{' '}
                {dateFormat.format(new Date(myBorrow.borrowDate))}. Please
                return it by{' '}
                <strong>
                  {dateFormat.format(new Date(myBorrow.returnDate))}
                </strong>
                .{' '}
                <Link href='/my-borrows' className='font-semibold underline'>
                  Go to My Borrows
                </Link>
              </span>
            </div>
          )}

          <div className='flex flex-col gap-3 sm:flex-row'>
            {myBorrows.isPending ? (
              <button type='button' disabled className='btn btn-lg px-8'>
                <span className='loading loading-spinner loading-sm' />
                Checking your borrows...
              </button>
            ) : myBorrow ? (
              <button type='button' disabled className='btn btn-lg px-8'>
                <HiOutlineCheckCircle className='size-5' />
                Already Borrowed
              </button>
            ) : available ? (
              <button
                type='button'
                onClick={() => setBorrowOpenedAt(Date.now())}
                className='btn btn-primary btn-lg px-8'
              >
                <HiOutlineBookOpen className='size-5' />
                Borrow This Book
              </button>
            ) : (
              <button type='button' disabled className='btn btn-lg px-8'>
                <HiOutlineNoSymbol className='size-5' />
                Not Available
              </button>
            )}
            <Link href='/books' className='btn btn-ghost btn-lg'>
              <HiArrowLeft className='size-5' />
              Back to All Books
            </Link>
          </div>
        </div>
      </article>

      {borrowOpenedAt !== null && (
        <BorrowModal
          book={book}
          user={user}
          openedAt={borrowOpenedAt}
          onClose={() => setBorrowOpenedAt(null)}
        />
      )}
    </div>
  );
}
