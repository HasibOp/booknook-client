import SectionHeading from '@/components/ui/SectionHeading';
import { BORROW_DAYS } from '@/lib/config';

const steps = [
  {
    status: 'On shelf',
    title: 'Find a book',
    text: 'Browse All Books or open a shelf. Every card shows how many copies are free right now.',
  },
  {
    status: 'Issued',
    title: 'Borrow it',
    text: 'Open the book, press Borrow This Book and confirm. One copy is set aside for you straight away.',
  },
  {
    status: `Due in ${BORROW_DAYS} days`,
    title: 'Keep it for a week',
    text: 'The book and its return date appear in My Borrows, so you always know when it is due back.',
  },
  {
    status: 'Returned',
    title: 'Bring it back',
    text: 'Finished reading? Return it in one click and the copy goes straight back on the shelf.',
  },
];

export default function HowItWorks() {
  return (
    <section className='border-y border-base-300 bg-base-200'>
      <div className='container-page section-space grid gap-6 lg:grid-cols-12 lg:gap-x-6'>
        <div className='lg:col-span-4'>
          <SectionHeading
            eyebrow='The loan, step by step'
            title='How Borrowing Works'
            subtitle={`No library card and no fees. A loan takes less than a minute to start and lasts ${BORROW_DAYS} days.`}
          />
        </div>

        <div className='lg:col-span-8 lg:pt-2'>
          <div className='label-caps hidden grid-cols-[3rem_11rem_1fr] gap-6 border-b-2 border-base-content pb-3 text-[0.68rem] text-base-content/60 sm:grid'>
            <span>No.</span>
            <span>Status</span>
            <span>What happens</span>
          </div>
          <ol className='border-t-2 border-base-content sm:border-t-0'>
            {steps.map(({ status, title, text }, index) => (
              <li
                key={title}
                className='grid gap-3 border-b border-base-300 py-6 sm:grid-cols-[3rem_11rem_1fr] sm:items-start sm:gap-6 sm:py-7'
              >
                <span className='slip-date pt-1 text-sm text-base-content/50'>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className='stamp label-caps text-primary px-2.5 py-1.5 text-[0.7rem] [--stamp-tilt:-3deg]'>
                    {status}
                  </span>
                </span>
                <div className='flex flex-col gap-1.5'>
                  <h3 className='text-2xl leading-tight font-bold'>{title}</h3>
                  <p className='max-w-[52ch] leading-relaxed text-base-content/70'>
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
