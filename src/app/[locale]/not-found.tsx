import Link from 'next/link';

export default function NotFound() {
  return (
    <div className='container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center'>
      <p className='eyebrow mb-6'>404</p>
      <h1 className='display text-2xl md:text-3xl'>ページが見つかりません / Page not found</h1>
      <p className='mt-6 text-sm text-stone'>お探しのページは移動または削除された可能性があります。</p>
      <Link href='/ja' className='link-underline mt-10 text-sm'>
        トップページへ / Home
      </Link>
    </div>
  );
}
