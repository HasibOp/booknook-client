import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi2';
import type { Book } from '@/types';
import BookCover from './BookCover';

type BookCardProps = {
  book: Book;
  priority?: boolean;
};

export default function BookCard({ book, priority }: BookCardProps) {
  const available = book.availableCopies > 0;

  return (
    <article className='group flex h-full flex-row overflow-hidden rounded-box border border-base-300 bg-base-100 transition-[border-color,box-shadow] duration-200 ease-out hover:border-primary/40 hover:shadow-xl hover:shadow-primary/8 sm:flex-col'>
      <div className='relative w-30 shrink-0 self-start sm:w-auto sm:self-auto'>
        <BookCover
          src={book.image}
          title={book.title}
          author={book.author}
          priority={priority}
        />
        <span className='label-caps absolute top-2 left-2 rounded-selector bg-base-100 px-1.5 py-1 text-[0.6rem] text-base-content shadow-sm sm:top-3 sm:left-3 sm:px-2 sm:py-1.5 sm:text-[0.66rem]'>
          {book.category}
        </span>
      </div>

      <div className='flex min-w-0 flex-1 flex-col gap-3 p-4 sm:gap-4 sm:p-5'>
        <div className='flex flex-col gap-1.5'>
          <h3
            className='line-clamp-2 text-[1.3rem] leading-[1.05] font-bold sm:min-h-13 sm:text-[1.55rem]'
            title={book.title}
          >
            {book.title}
          </h3>
          <p className='truncate text-sm text-base-content/70'>
            by {book.author}
          </p>
        </div>

        <dl className='flex items-center justify-between border-y border-dashed border-base-300 py-2.5'>
          <dt className='label-caps text-[0.66rem] text-base-content/60'>
            {available ? 'On shelf' : 'On loan'}
          </dt>
          <dd
            className={`slip-date text-xs font-semibold ${available ? 'text-success' : 'text-error'}`}
          >
            {book.availableCopies} of {book.totalCopies}{' '}
            {book.totalCopies === 1 ? 'copy' : 'copies'}
          </dd>
        </dl>

        <Link
          href={`/books/${book._id}`}
          className='btn btn-outline btn-primary btn-sm mt-auto w-full sm:btn-md'
          aria-label={`View details of ${book.title}`}
        >
          View Details
          <HiArrowRight className='size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5' />
        </Link>
      </div>
    </article>
  );
}
