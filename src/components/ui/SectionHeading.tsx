import Reveal from './Reveal';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const alignment =
    align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <Reveal className={`mb-10 flex flex-col gap-3 ${alignment}`}>
      {eyebrow && <span className='label-caps text-primary'>{eyebrow}</span>}
      <h2 className='display text-[clamp(2.4rem,1.6rem+2.6vw,4rem)] text-base-content'>
        {title}
      </h2>
      {subtitle && (
        <p className='max-w-2xl text-base leading-relaxed text-base-content/70 sm:text-lg'>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
