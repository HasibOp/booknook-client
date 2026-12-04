import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi2';
import BookGrid from '@/components/books/BookGrid';
import SectionHeading from '@/components/ui/SectionHeading';
import { getLatestBooks } from '@/lib/books';
import type { Book } from '@/types';

export default async function NewArrivals() {
  let books: Book[] = [];
  let failed = false;

  try {
    books = await getLatestBooks(6);
  } catch {
    failed = true;
  }

  return (
    <section className='container-page section-space'>
      <SectionHeading
        eyebrow='Fresh on the shelf'
        title='New Arrivals'
        subtitle='The six books most recently added to the shelf. Each card shows how many copies are free right now.'
      />

      {failed ? (
        <div
          role='alert'
          className='alert alert-warning alert-soft mx-auto max-w-xl justify-center text-center'
        >
          We couldn&apos;t load the newest books right now. Please refresh the
          page in a moment.
        </div>
      ) : books.length === 0 ? (
        <p className='text-base-content/70'>
          No books on the shelf yet. Be the first to add one!
        </p>
      ) : (
        <BookGrid books={books} />
      )}

      <div className='mt-12 flex'>
        <Link href='/books' className='group btn btn-primary btn-lg gap-3 px-7'>
          See All Books
          <HiArrowRight className='size-5 transition-transform duration-200 ease-out group-hover:translate-x-1' />
        </Link>
      </div>
    </section>
  );
}
