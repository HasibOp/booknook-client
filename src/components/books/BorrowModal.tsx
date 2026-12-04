'use client';

import { useEffect, useRef } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { HiOutlineCalendarDays, HiOutlineXMark } from 'react-icons/hi2';
import { apiErrorMessage, secureApi } from '@/lib/api';
import { BORROW_DAYS } from '@/lib/config';
import type { Book, Borrow } from '@/types';
import BookCover from './BookCover';

const DAY_MS = 24 * 60 * 60 * 1000;
const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' });
const stampFormat = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

type BorrowModalProps = {
  book: Pick<Book, '_id' | 'title' | 'author' | 'image'>;
  user: { name: string; email: string };
  openedAt: number;
  onClose: () => void;
};

export default function BorrowModal({
  book,
  user,
  openedAt,
  onClose,
}: BorrowModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const queryClient = useQueryClient();
  const borrowDate = dateFormat.format(openedAt);
  const returnDate = dateFormat.format(openedAt + BORROW_DAYS * DAY_MS);
  const stampDate = stampFormat.format(openedAt + BORROW_DAYS * DAY_MS);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const { mutate, isPending } = useMutation({
    mutationFn: async () =>
      (await secureApi.post<Borrow>('/borrows', { bookId: book._id })).data,
    onSuccess: (borrow) => {
      toast.success(
        `You borrowed "${borrow.bookTitle}". Please return it by ${dateFormat.format(new Date(borrow.returnDate))}.`,
      );
      onClose();
    },
    onError: (error) => {
      toast.error(
        apiErrorMessage(error, 'Could not borrow this book. Please try again.'),
      );
      onClose();
    },
    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['book', book._id] }),
        queryClient.invalidateQueries({ queryKey: ['my-borrows'] }),
      ]),
  });

  const requestClose = () => {
    if (!isPending) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className='modal modal-bottom sm:modal-middle'
      aria-labelledby='borrow-title'
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
    >
      <div className='modal-box flex max-w-lg flex-col gap-5 p-6 sm:p-8'>
        <div className='flex items-start justify-between gap-4'>
          <div>
            <p className='label-caps text-primary'>Borrow request</p>
            <h2 id='borrow-title' className='display text-[2.2rem]'>
              Borrow this book
            </h2>
          </div>
          <button
            type='button'
            onClick={requestClose}
            disabled={isPending}
            className='btn btn-circle btn-ghost btn-sm'
            aria-label='Close'
          >
            <HiOutlineXMark className='size-5' />
          </button>
        </div>

        <div className='flex items-center gap-4 rounded-box bg-base-200/60 p-3'>
          <div className='w-16 shrink-0'>
            <BookCover
              src={book.image}
              title={book.title}
              sizes='64px'
              className='rounded-field'
            />
          </div>
          <div className='min-w-0'>
            <p className='line-clamp-2 font-display text-xl leading-tight font-bold font-stretch-condensed'>
              {book.title}
            </p>
            <p className='truncate text-sm text-base-content/70'>
              by {book.author}
            </p>
          </div>
        </div>

        <div className='grid gap-4 sm:grid-cols-2'>
          <label className='flex flex-col gap-1.5'>
            <span className='text-sm font-semibold'>Your Name</span>
            <input
              value={user.name}
              readOnly
              className='input w-full bg-base-200/60'
            />
          </label>
          <label className='flex flex-col gap-1.5'>
            <span className='text-sm font-semibold'>Your Email</span>
            <input
              value={user.email}
              readOnly
              className='input w-full bg-base-200/60'
            />
          </label>
        </div>

        <div className='slip flex items-center justify-between gap-4 p-4 sm:p-5'>
          <dl className='flex flex-col gap-2 text-sm'>
            <div className='flex flex-col'>
              <dt className='label-caps text-[0.64rem] opacity-80'>Borrowed</dt>
              <dd className='slip-date font-semibold'>{borrowDate}</dd>
            </div>
            <div className='flex flex-col'>
              <dt className='label-caps text-[0.64rem] opacity-80'>
                Loan period
              </dt>
              <dd className='slip-date font-semibold'>{BORROW_DAYS} days</dd>
            </div>
          </dl>
          <span
            role='img'
            aria-label={`Return by ${returnDate}`}
            className='stamp shrink-0 text-primary motion-safe:animate-stamp motion-safe:[animation-delay:180ms]'
          >
            <span className='label-caps text-[0.72rem] tracking-[0.3em]'>
              Due
            </span>
            <span className='slip-date text-base leading-none font-semibold'>
              {stampDate}
            </span>
          </span>
        </div>

        <p className='flex items-start gap-2 text-sm text-base-content/70'>
          <HiOutlineCalendarDays className='mt-0.5 size-5 shrink-0 text-primary' />
          Return it from My Borrows when you are done.
        </p>

        <div className='modal-action mt-0 flex-col-reverse gap-2 sm:flex-row'>
          <button
            type='button'
            onClick={requestClose}
            disabled={isPending}
            className='btn btn-ghost'
          >
            Cancel
          </button>
          <button
            type='button'
            onClick={() => mutate()}
            disabled={isPending}
            className='btn btn-primary px-6'
          >
            {isPending && (
              <span className='loading loading-spinner loading-sm' />
            )}
            {isPending ? 'Borrowing...' : 'Confirm Borrow'}
          </button>
        </div>
      </div>
      <div className='modal-backdrop'>
        <button
          type='button'
          onClick={requestClose}
          aria-label='Close'
          tabIndex={-1}
        >
          close
        </button>
      </div>
    </dialog>
  );
}
