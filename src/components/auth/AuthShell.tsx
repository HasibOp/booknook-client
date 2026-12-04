import { LogoMark } from '@/components/layout/Logo';
import Reveal from '@/components/ui/Reveal';

type AuthShellProps = {
  title: string;
  subtitle: string;
  sideTitle: string;
  sideText: string;
  children: React.ReactNode;
};

export default function AuthShell({
  title,
  subtitle,
  sideTitle,
  sideText,
  children,
}: AuthShellProps) {
  return (
    <section className='container-page section-space flex flex-1 items-center justify-center'>
      <Reveal className='grid w-full max-w-5xl overflow-hidden rounded-box border border-base-300 bg-base-100 shadow-xl lg:grid-cols-[0.9fr_1.1fr]'>
        <aside className='relative hidden flex-col justify-between gap-10 overflow-hidden bg-primary p-10 text-primary-content lg:flex'>
          <LogoMark className='relative size-14' />
          <div className='relative flex flex-col gap-4'>
            <h2 className='display text-[2.6rem]'>{sideTitle}</h2>
            <p className='leading-relaxed text-primary-content/80'>
              {sideText}
            </p>
          </div>
          <span className='stamp label-caps relative self-start px-3 py-2 text-[0.72rem] text-primary-content [--stamp-tilt:-4deg]'>
            Add · Borrow · Return
          </span>
        </aside>

        <div className='flex flex-col gap-8 p-6 sm:p-10'>
          <div className='flex flex-col gap-2'>
            <h1 className='display text-[clamp(2.4rem,1.8rem+2vw,3.4rem)]'>
              {title}
            </h1>
            <p className='text-base-content/70'>{subtitle}</p>
          </div>
          {children}
        </div>
      </Reveal>
    </section>
  );
}
