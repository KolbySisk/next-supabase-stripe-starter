import { ImagePlaceholder, type SceneVariant } from '@/components/ui/image-placeholder';

export function PageHero({
  eyebrow,
  title,
  lead,
  scene,
  imageNote,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  scene?: SceneVariant;
  imageNote: string;
}) {
  return (
    <div className='border-b border-deep/5'>
      <div className='container grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:items-center'>
        <div className={scene ? 'lg:col-span-6' : 'lg:col-span-9'}>
          <p className='eyebrow mb-6 animate-fade-up'>{eyebrow}</p>
          <h1 className='display animate-fade-up text-[26px] md:text-[40px]'>{title}</h1>
          <div className='hairline mt-8' aria-hidden />
          <p className='mt-8 max-w-prose text-[15px] leading-loose text-charcoal/90 md:text-base'>{lead}</p>
        </div>
        {scene && (
          <div className='lg:col-span-6'>
            <ImagePlaceholder variant={scene} label={imageNote} ratio='aspect-[4/3]' />
          </div>
        )}
      </div>
    </div>
  );
}
