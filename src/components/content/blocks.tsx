import { ImagePlaceholder } from '@/components/ui/image-placeholder';
import { Notice } from '@/components/ui/notice';
import type { Block } from '@/content/types';

export function ContentBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className='space-y-20 md:space-y-28'>
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </div>
  );
}

function H2({ children }: { children: string }) {
  return <h2 className='display mb-8 text-xl md:text-[28px]'>{children}</h2>;
}

function BlockView({ block: b }: { block: Block }) {
  switch (b.type) {
    case 'text':
      return (
        <section data-reveal className='max-w-prose'>
          {b.heading && <H2>{b.heading}</H2>}
          <div className='space-y-5 text-[15px] leading-loose md:text-base'>
            {b.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      );
    case 'list':
      return (
        <section data-reveal className='max-w-prose'>
          {b.heading && <H2>{b.heading}</H2>}
          {b.intro && <p className='mb-6'>{b.intro}</p>}
          <ul className='space-y-4 text-[15px] leading-relaxed'>
            {b.items.map((it, i) => (
              <li key={i} className='flex gap-4'>
                <span aria-hidden className='mt-[0.8em] h-px w-4 shrink-0 bg-gold' />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </section>
      );
    case 'cards':
      return (
        <section data-reveal>
          {b.heading && <H2>{b.heading}</H2>}
          {b.intro && <p className='mb-8 max-w-prose'>{b.intro}</p>}
          <ul className='grid gap-px bg-deep/10 sm:grid-cols-2 lg:grid-cols-3'>
            {b.items.map((c) => (
              <li key={c.title} className='bg-ivory p-8 md:p-10'>
                <h3 className='font-serif text-lg tracking-[0.06em] text-forest'>{c.title}</h3>
                <p className='mt-4 text-sm leading-loose text-charcoal/90'>{c.body}</p>
              </li>
            ))}
          </ul>
        </section>
      );
    case 'steps':
      return (
        <section data-reveal>
          {b.heading && <H2>{b.heading}</H2>}
          <ol className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
            {b.items.map((s, i) => (
              <li key={s.title} className='border-t border-gold/60 pt-6'>
                <span className='font-serif text-sm tracking-luxe text-gold-ink'>{String(i + 1).padStart(2, '0')}</span>
                <h3 className='mt-3 font-serif text-lg tracking-[0.06em]'>{s.title}</h3>
                <p className='mt-3 text-sm leading-loose text-charcoal/90'>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>
      );
    case 'schedule':
      return (
        <section data-reveal className='max-w-2xl'>
          {b.heading && <H2>{b.heading}</H2>}
          <ol className='border-l border-gold/60'>
            {b.items.map((s) => (
              <li key={s.time} className='relative flex gap-6 py-3 pl-8'>
                <span aria-hidden className='absolute -left-[4px] top-[1.35rem] h-2 w-2 rounded-full bg-gold' />
                <time className='w-14 shrink-0 font-serif tracking-wider text-gold-ink'>{s.time}</time>
                <span>{s.label}</span>
              </li>
            ))}
          </ol>
        </section>
      );
    case 'image':
      return (
        <div data-reveal>
          <ImagePlaceholder variant={b.variant} label={b.caption ?? ''} ratio='aspect-[16/9]' />
        </div>
      );
    case 'note':
      return (
        <div data-reveal className='max-w-prose'>
          <Notice tone={b.tone}>{b.text}</Notice>
        </div>
      );
    case 'table':
      return (
        <section data-reveal className='max-w-3xl'>
          {b.heading && <H2>{b.heading}</H2>}
          <dl className='divide-y divide-deep/10 border-y border-deep/10'>
            {b.rows.map(([k, v]) => (
              <div key={k} className='grid gap-2 py-5 sm:grid-cols-3 sm:gap-6'>
                <dt className='text-sm font-medium text-forest'>{k}</dt>
                <dd className='text-sm leading-relaxed sm:col-span-2'>{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      );
  }
}
