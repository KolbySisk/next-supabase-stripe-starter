/** 稼働監視用のヘルスチェック。内部情報（バージョン・環境変数等）は返さない */
export function GET() {
  return Response.json({ status: 'ok' }, { headers: { 'Cache-Control': 'no-store' } });
}
