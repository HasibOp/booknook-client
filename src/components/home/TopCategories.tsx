import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi2';
import SectionHeading from '@/components/ui/SectionHeading';
import { getBooks } from '@/lib/books';
import type { Category } from '@/types';

const categories: { name: Category; code: string; text: string }[] = [
  {
    name: 'Fiction',
    code: 'FIC',
    text: 'Novels and stories that pull you into another world.',
  },
  {
    name: 'Science',
    code: 'SCI',
    text: 'Space, nature and the big ideas behind how things work.',
  },
  {
    name: 'History',
    code: 'HIS',
    text: 'True stories of the people and events that shaped us.',
  },
  {
    name: 'Kids',
    code: 'KID',
    text: 'Bright, playful books for young and curious readers.',
  },
  {
    name: 'Others',
    code: 'OTH',
    text: 'Self-help, psychology and everything in between.',
  },
];

async function getShelfCounts() {
  try {
    const books = await getBooks();
    return books.reduce<Partial<Record<Category, number>>>((counts, book) => {
      counts[book.category] = (counts[book.category] ?? 0) + 1;
      return counts;
    }, {});
  } catch {
    return null;
  }
}

export default async function TopCategories() {
  const counts = await getShelfCounts();

  return (
    <section className='container-page section-space'>
      <SectionHeading
        eyebrow='Explore the shelves'
        title='Top Categories'
        subtitle='Know what you are in the mood for? Pick a shelf and see every book on it.'
      />

      <ul className='border-t-2 border-base-content'>
        {categories.map(({ name, code, text }) => {
          const count = counts?.[name] ?? 0;
          return (
            <li key={name} className='border-b border-base-300'>
              <Link
                href={`/books?category=${name}`}
                className='group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-2 py-6 transition-colors duration-150 hover:bg-base-200/60 sm:py-7 md:grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,1.1fr)_auto]'
              >
                <span className='slip-date hidden pl-2 text-xs text-base-content/50 md:block'>
                  {code}
                </span>
                <span className='display text-[clamp(2.4rem,1.6rem+2.4vw,3.75rem)] transition-[color,translate] duration-200 ease-out group-hover:translate-x-2 group-hover:text-primary'>
                  {name}
                </span>
                <span className='col-span-2 row-start-2 max-w-[40ch] text-sm leading-relaxed text-base-content/70 md:col-span-1 md:row-start-auto'>
                  {text}
                </span>
                <span className='slip-date flex items-center gap-3 pr-2 text-sm text-base-content/70'>
                  {counts
                    ? `${count} ${count === 1 ? 'book' : 'books'}`
                    : 'Browse'}
                  <span className='flex size-9 items-center justify-center rounded-field border border-base-300 text-base-content transition-colors duration-150 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-content'>
                    <HiArrowRight className='size-4' />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
