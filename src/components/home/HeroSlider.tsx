'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  A11y,
  Autoplay,
  EffectFade,
  Keyboard,
  Navigation,
  Pagination,
} from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { HiArrowRight } from 'react-icons/hi2';
import DueSlip from './DueSlip';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const slides = [
  {
    image: '/images/hero/library-lights.webp',
    eyebrow: 'On the shelf',
    title: 'Borrow a book. Bring it back in seven days.',
    text: "Novels, science, history and children's books, all shared by the readers who use BookNook. No library card and no fees.",
  },
  {
    image: '/images/hero/classic-shelves.webp',
    eyebrow: 'Issued in one click',
    title: 'Every loan comes with its due date.',
    text: 'Confirm a borrow and the return date is set seven days out. My Borrows keeps every book and its date in one place.',
  },
  {
    image: '/images/hero/curved-library.webp',
    eyebrow: 'Lend from your shelf',
    title: 'Your finished books deserve a second reader.',
    text: 'Add a book with a photo of its cover. Readers borrow it, bring it back, and it goes out again.',
  },
  {
    image: '/images/hero/book-spines.webp',
    eyebrow: 'Returns',
    title: 'Done reading? Return it, pick the next.',
    text: 'Return a book from My Borrows in one click. The copy goes straight back on the shelf for the next reader.',
  },
];

export default function HeroSlider() {
  return (
    <section
      aria-labelledby='hero-heading'
      className='hero-slider relative border-b border-base-300'
    >
      <h1 id='hero-heading' className='sr-only'>
        BookNook, a small online lending library
      </h1>
      <div className='container-page grid pt-8 pb-12 sm:pt-12 lg:grid-cols-12 lg:gap-x-6 lg:pt-14 lg:pb-14'>
        <Swiper
          modules={[
            A11y,
            Autoplay,
            EffectFade,
            Keyboard,
            Navigation,
            Pagination,
          ]}
          effect='fade'
          fadeEffect={{ crossFade: true }}
          loop
          speed={700}
          autoplay={{
            delay: 6500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          keyboard={{ enabled: true }}
          pagination={{ clickable: true }}
          navigation
          className='w-full min-w-0 lg:col-span-full lg:row-start-1'
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={slide.title} className='bg-base-100'>
              <div className='grid h-full gap-8 lg:grid-cols-12 lg:items-center lg:gap-x-6'>
                <div className='flex flex-col items-start gap-6 lg:col-span-7 lg:pr-8'>
                  <span className='label-caps text-primary motion-safe:animate-rise'>
                    {slide.eyebrow}
                  </span>
                  <h2 className='display text-[clamp(3rem,1.4rem+5vw,5.75rem)] text-base-content motion-safe:animate-settle'>
                    {slide.title}
                  </h2>
                  <p className='max-w-[44ch] text-lg leading-relaxed text-base-content/70 motion-safe:animate-rise motion-safe:[animation-delay:120ms]'>
                    {slide.text}
                  </p>
                  <Link
                    href='/books'
                    className='group btn btn-primary btn-lg gap-3 px-7 motion-safe:animate-rise motion-safe:[animation-delay:220ms]'
                  >
                    Browse Books
                    <HiArrowRight className='size-5 transition-transform duration-200 ease-out group-hover:translate-x-1' />
                  </Link>
                </div>
                <div className='relative lg:col-span-5'>
                  <div className='relative aspect-4/3 overflow-hidden rounded-box bg-base-200 sm:aspect-2/1 lg:aspect-4/5'>
                    <Image
                      src={slide.image}
                      alt=''
                      fill
                      priority={index === 0}
                      sizes='(min-width: 1024px) 40vw, 100vw'
                      className='object-cover grayscale-[30%]'
                    />
                    <div className='absolute inset-0 bg-primary/12 mix-blend-multiply' />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <DueSlip className='relative z-10 mx-auto mt-4 rotate-1 lg:col-span-3 lg:col-start-7 lg:row-start-1 lg:mx-0 lg:mt-0 lg:-mb-24 lg:self-end lg:rotate-0' />
      </div>
    </section>
  );
}
